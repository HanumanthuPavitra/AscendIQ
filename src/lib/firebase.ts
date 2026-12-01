import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { initializeFirestore, Firestore, doc, getDoc, getDocFromServer, setLogLevel } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../firebase-applet-config.json';
import { logEnvValidation } from './envValidation';

// Suppress noisy Firestore internal logs (especially connection/idle errors in sandbox runtimes)
setLogLevel('silent');

// Run environment validations on initialization
if (typeof window !== 'undefined') {
  logEnvValidation();
}

const metaEnv = (import.meta as any).env || {};

// Resolve configuration: dynamic environmental variables or applet default configs
export const resolvedConfig = {
  apiKey: metaEnv.VITE_FIREBASE_API_KEY || firebaseConfig.apiKey,
  authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || firebaseConfig.authDomain,
  projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || firebaseConfig.projectId,
  storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || firebaseConfig.storageBucket,
  messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || firebaseConfig.messagingSenderId,
  appId: metaEnv.VITE_FIREBASE_APP_ID || firebaseConfig.appId,
  measurementId: metaEnv.VITE_FIREBASE_MEASUREMENT_ID || firebaseConfig.measurementId,
  firestoreDatabaseId: firebaseConfig.firestoreDatabaseId,
};

// Add startup logs
console.log("Project ID:", resolvedConfig.projectId);
console.log("Database ID:", resolvedConfig.firestoreDatabaseId);

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(resolvedConfig) : getApp();

// Get services (ensuring standard host variables are passed)
export const db = initializeFirestore(
  app,
  { experimentalForceLongPolling: true },
  resolvedConfig.firestoreDatabaseId
);
export const auth: Auth = getAuth(app);
export const storage = getStorage(app);

// Placeholders for Analytics & Performance to maintain backwards compatibility
export let analytics: any = null;
export let performance: any = null;

// Check if we are running with mock compilation credentials
export const isMockFirebase = resolvedConfig.apiKey.includes('MockKeyForCompilationOnly');


export let isFirebaseOffline = false;

// Connection test as requested by user
async function testConnection() {
  if (isMockFirebase) {
    console.warn("AscendIQ is currently using compilation placeholders for Firebase. Live cloud sync requires setup.");
    isFirebaseOffline = true;
    return;
  }
  try {
    const testRef = doc(db, "company_skills", "google");
    const testSnap = await getDoc(testRef);

    console.log("Test connection successful. Document exists:", testSnap.exists());
    isFirebaseOffline = false;
  } catch (error: any) {
    isFirebaseOffline = true;
    const msg = error?.message || '';
    if (msg.includes('offline') || msg.includes('unavailable') || msg.includes('reach') || msg.includes('failed') || error?.code === 'unavailable') {
      console.warn("Test connection: Firestore client is offline or rate-limited (expected in sandbox environment). High-fidelity sandbox seed mode active.");
    } else {
      console.error("Test connection failed:", error);
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

// Mandatory Custom Firestore error formatter
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
          })) || []
    },
    operationType,
    path
  };
  
  console.error('Firestore Hardened Error Encoded: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
