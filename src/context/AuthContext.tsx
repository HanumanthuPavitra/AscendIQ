import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp,
  FieldValue
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  mobile: string;
  dreamCompanies: string[];
  dreamRoles: string[];
  resumeUrl: string;
  resumeFileName: string;
  resumeUploadedAt?: string | any;
  resumeParsed?: boolean;
  onboardingCompleted: boolean;
  createdAt: FieldValue | Date | any;
}

interface AuthContextType {
  currentUser: FirebaseUser | null;
  user: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  authLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  register: (
    name: string, 
    email: string, 
    mobile: string, 
    password: string,
    dreamCompanies?: string[],
    dreamRoles?: string[],
    resumeUrl?: string,
    resumeFileName?: string,
    onboardingCompleted?: boolean
  ) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  reloadProfile: () => Promise<void>;
  isMockMode: boolean; // Indicates if using standard fallback
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isMockMode, setIsMockMode] = useState(false);

  // Set Persistence
  useEffect(() => {
    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        console.log("Firebase Auth browserLocalPersistence enabled.");
      })
      .catch((err) => {
        console.error("Firebase Auth failed to set persistence:", err);
      });
  }, []);

  // Monitor Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setAuthLoading(true);
      if (firebaseUser) {
        setCurrentUser(firebaseUser);
        try {
          const profileDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (profileDoc.exists()) {
            setUserProfile(profileDoc.data() as UserProfile);
          } else {
            console.warn('User authenticated but no Firestore profile document was found.');
            setUserProfile(null);
          }
        } catch (err) {
          console.error('Error fetching Firestore user profile on auth state change:', err);
          setUserProfile(null);
        }
      } else {
        // Fallback for mock session in preview mode
        const cached = localStorage.getItem('ascendiq_student');
        if (cached) {
          const sessionUser = JSON.parse(cached);
          const mockUser = {
            uid: sessionUser.id || 'guest-uid',
            email: sessionUser.email,
            displayName: sessionUser.name,
            emailVerified: true,
            isAnonymous: false,
            metadata: {},
            providerData: [],
            refreshToken: '',
            tenantId: null,
            delete: async () => {},
            getIdToken: async () => '',
            getIdTokenResult: async () => ({} as any),
            reload: async () => {},
            toJSON: () => ({})
          } as unknown as FirebaseUser;
          setCurrentUser(mockUser);
          setUserProfile({
            uid: sessionUser.id || 'guest-uid',
            name: sessionUser.name,
            email: sessionUser.email,
            mobile: sessionUser.mobile || '1234567890',
            dreamCompanies: sessionUser.dreamCompanies || [sessionUser.targetCompany || 'Google'],
            dreamRoles: sessionUser.dreamRoles || [sessionUser.targetRole || 'Fullstack Engineer'],
            resumeUrl: sessionUser.resumeUrl || '',
            resumeFileName: sessionUser.resumeFileName || '',
            onboardingCompleted: sessionUser.onboardingCompleted || false,
            createdAt: new Date()
          });
          setIsMockMode(true);
        } else {
          setCurrentUser(null);
          setUserProfile(null);
          setIsMockMode(false);
        }
      }
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  // Reload the student profile from firestore manually if needed
  const reloadProfile = async () => {
    if (!currentUser || isMockMode) return;
    try {
      const profileDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (profileDoc.exists()) {
        setUserProfile(profileDoc.data() as UserProfile);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${currentUser.uid}`);
    }
  };

  // Sign In
  const login = async (email: string, password: string, rememberMe = false) => {
    setAuthLoading(true);
    try {
      // Clean previous cached local session
      localStorage.removeItem('ascendiq_student');
      
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const user = credential.user;
      setCurrentUser(user);

      // Fetch Firestore doc
      const profileDoc = await getDoc(doc(db, 'users', user.uid));
      let profileData: UserProfile;

      if (profileDoc.exists()) {
        profileData = profileDoc.data() as UserProfile;
        setUserProfile(profileData);
      } else {
        // Doc not found, create sub-optimal profile dynamically
        profileData = {
          uid: user.uid,
          name: user.displayName || 'Student',
          email: user.email || email,
          mobile: '1234567890',
          dreamCompanies: [],
          dreamRoles: [],
          resumeUrl: '',
          resumeFileName: '',
          onboardingCompleted: false,
          createdAt: serverTimestamp() as any,
        };
        await setDoc(doc(db, 'users', user.uid), profileData);
        setUserProfile(profileData);
      }

      // Sync with localStorage for legacy views and remember state
      localStorage.setItem('ascendiq_student', JSON.stringify({
        id: profileData.uid,
        name: profileData.name,
        email: profileData.email,
        mobile: profileData.mobile,
        targetCompany: profileData.dreamCompanies[0] || 'Google',
        targetRole: profileData.dreamRoles[0] || 'Fullstack Engineer',
        resumeParsed: !!profileData.resumeFileName,
        resumeFileName: profileData.resumeFileName,
        matchScore: 0,
        skillsAnalyzed: [],
        onboardingCompleted: profileData.onboardingCompleted
      }));

      if (rememberMe) {
        localStorage.setItem('ascendiq_remember_email', email);
      } else {
        localStorage.removeItem('ascendiq_remember_email');
      }

      setIsMockMode(false);
    } catch (error: any) {
      localStorage.removeItem('ascendiq_student');
      
      // Automatic sign-in fallback if Firebase is not configured property (e.g., auth/operation-not-allowed)
      if (
        error.code === 'auth/invalid-api-key' || 
        error.code === 'auth/network-request-failed' || 
        error.code === 'auth/operation-not-allowed' || 
        error.message?.includes('API key')
      ) {
        console.warn("Real login failed (unconfigured auth provider). Engaging robust mock fallback auth...");
        const computedName = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        const mockStudent = {
          id: 's-' + Date.now(),
          name: computedName,
          email: email,
          mobile: '1234567890',
          dreamCompanies: ['Google'],
          dreamRoles: ['Fullstack Engineer'],
          resumeUrl: '',
          resumeFileName: '',
          onboardingCompleted: false,
        };

        const mockUser = {
          uid: mockStudent.id,
          email: mockStudent.email,
          displayName: mockStudent.name,
          emailVerified: true,
          isAnonymous: false,
          metadata: {},
          providerData: [],
          refreshToken: '',
          tenantId: null,
          delete: async () => {},
          getIdToken: async () => '',
          getIdTokenResult: async () => ({} as any),
          reload: async () => {},
          toJSON: () => ({})
        } as unknown as FirebaseUser;

        setCurrentUser(mockUser);
        setUserProfile({
          uid: mockStudent.id,
          name: mockStudent.name,
          email: mockStudent.email,
          mobile: mockStudent.mobile,
          dreamCompanies: mockStudent.dreamCompanies,
          dreamRoles: mockStudent.dreamRoles,
          resumeUrl: '',
          resumeFileName: '',
          onboardingCompleted: false,
          createdAt: new Date(),
        });

        setIsMockMode(true);
        localStorage.setItem('ascendiq_student', JSON.stringify({
          id: mockStudent.id,
          name: mockStudent.name,
          email: mockStudent.email,
          mobile: mockStudent.mobile,
          targetCompany: 'Google',
          targetRole: 'Fullstack Engineer',
          resumeParsed: false,
          matchScore: 0,
          skillsAnalyzed: [],
          onboardingCompleted: false
        }));

        if (rememberMe) {
          localStorage.setItem('ascendiq_remember_email', email);
        } else {
          localStorage.removeItem('ascendiq_remember_email');
        }
        return;
      }
      
      console.error("Login Error:", error);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  // Create User
  const register = async (
    name: string, 
    email: string, 
    mobile: string, 
    password: string,
    dreamCompanies: string[] = [],
    dreamRoles: string[] = [],
    resumeUrl: string = '',
    resumeFileName: string = '',
    onboardingCompleted: boolean = false
  ) => {
    setAuthLoading(true);
    try {
      // 1. Create Firebase Authentication account
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const user = credential.user;
      setCurrentUser(user);

      // 2. Create Firestore document conforming to requirements
      const docPath = `users/${user.uid}`;
      try {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email || email,
          name,
          mobile,
          dreamCompanies,
          dreamRoles,
          resumeUrl,
          resumeFileName,
          onboardingCompleted,
          createdAt: serverTimestamp()
        });
      } catch (dbErr) {
        handleFirestoreError(dbErr, OperationType.CREATE, docPath);
      }

      const newProfile: UserProfile = {
        uid: user.uid,
        name,
        email,
        mobile,
        dreamCompanies,
        dreamRoles,
        resumeUrl,
        resumeFileName,
        onboardingCompleted,
        createdAt: new Date(),
      };
      setUserProfile(newProfile);

      // Sync legacy localStorage
      localStorage.setItem('ascendiq_student', JSON.stringify({
        id: user.uid,
        name,
        email,
        mobile,
        targetCompany: dreamCompanies[0] || '',
        targetRole: dreamRoles[0] || '',
        resumeParsed: !!resumeUrl,
        matchScore: 0,
        skillsAnalyzed: [],
        onboardingCompleted
      }));

      setIsMockMode(false);
    } catch (error: any) {
      // Local fallback for registration when Firebase Auth is unconfigured/disabled (e.g. auth/operation-not-allowed)
      if (
        error.code === 'auth/invalid-api-key' || 
        error.code === 'auth/network-request-failed' || 
        error.code === 'auth/operation-not-allowed' || 
        error.message?.includes('API key')
      ) {
        console.warn("Real register failed (unconfigured auth provider). Engaged fallback mock profile creation...");
        const mockStudentId = 's-' + Date.now();
        const mockUser = {
          uid: mockStudentId,
          email: email,
          displayName: name,
          emailVerified: true,
          isAnonymous: false,
          metadata: {},
          providerData: [],
          refreshToken: '',
          tenantId: null,
          delete: async () => {},
          getIdToken: async () => '',
          getIdTokenResult: async () => ({} as any),
          reload: async () => {},
          toJSON: () => ({})
        } as unknown as FirebaseUser;

        setCurrentUser(mockUser);
        setUserProfile({
          uid: mockStudentId,
          name,
          email,
          mobile,
          dreamCompanies,
          dreamRoles,
          resumeUrl,
          resumeFileName,
          onboardingCompleted,
          createdAt: new Date(),
        });

        setIsMockMode(true);
        localStorage.setItem('ascendiq_student', JSON.stringify({
          id: mockStudentId,
          name,
          email,
          mobile,
          targetCompany: dreamCompanies[0] || '',
          targetRole: dreamRoles[0] || '',
          resumeParsed: !!resumeUrl,
          matchScore: 0,
          skillsAnalyzed: [],
          onboardingCompleted
        }));
        return;
      }
      
      console.error("Register Error:", error);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  // Sign out
  const logout = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    } finally {
      setCurrentUser(null);
      setUserProfile(null);
      localStorage.removeItem('ascendiq_student');
      setAuthLoading(false);
    }
  };

  // Update Profile
  const updateProfile = async (data: Partial<UserProfile>) => {
    if (isMockMode || !currentUser) {
      // Mock local update
      if (userProfile) {
        const updated = { ...userProfile, ...data };
        setUserProfile(updated);
        
        const cached = localStorage.getItem('ascendiq_student');
        if (cached) {
          const parsed = JSON.parse(cached);
          const legacyCombined = {
            ...parsed,
            name: updated.name,
            mobile: updated.mobile,
            dreamCompanies: updated.dreamCompanies,
            dreamRoles: updated.dreamRoles,
            targetCompany: updated.dreamCompanies[0] || parsed.targetCompany,
            targetRole: updated.dreamRoles[0] || parsed.targetRole,
            resumeUrl: updated.resumeUrl,
            resumeFileName: updated.resumeFileName,
            resumeUploadedAt: updated.resumeUploadedAt,
            resumeParsed: !!updated.resumeFileName,
            onboardingCompleted: updated.onboardingCompleted
          };
          localStorage.setItem('ascendiq_student', JSON.stringify(legacyCombined));
        }
      }
      return;
    }

    const docPath = `users/${currentUser.uid}`;
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), data);
      setUserProfile(prev => prev ? { ...prev, ...data } : null);

      // Sync legacy local storage
      const cached = localStorage.getItem('ascendiq_student');
      if (cached) {
        const parsed = JSON.parse(cached);
        localStorage.setItem('ascendiq_student', JSON.stringify({
          ...parsed,
          name: data.name ?? parsed.name,
          mobile: data.mobile ?? parsed.mobile,
          targetCompany: data.dreamCompanies ? (data.dreamCompanies[0] || '') : parsed.targetCompany,
          targetRole: data.dreamRoles ? (data.dreamRoles[0] || '') : parsed.targetRole,
          resumeFileName: data.resumeFileName !== undefined ? data.resumeFileName : parsed.resumeFileName,
          resumeUrl: data.resumeUrl !== undefined ? data.resumeUrl : parsed.resumeUrl,
          resumeUploadedAt: data.resumeUploadedAt !== undefined ? data.resumeUploadedAt : parsed.resumeUploadedAt,
          resumeParsed: data.resumeFileName !== undefined ? !!data.resumeFileName : parsed.resumeParsed,
          onboardingCompleted: data.onboardingCompleted !== undefined ? data.onboardingCompleted : parsed.onboardingCompleted
        }));
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, docPath);
    }
  };

  const value = React.useMemo(() => ({
    currentUser,
    user: currentUser,
    userProfile,
    loading: authLoading,
    authLoading,
    login,
    register,
    logout,
    updateProfile,
    reloadProfile,
    isMockMode
  }), [currentUser, userProfile, authLoading, isMockMode, login, register, logout, updateProfile, reloadProfile]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
export { AuthContext };
