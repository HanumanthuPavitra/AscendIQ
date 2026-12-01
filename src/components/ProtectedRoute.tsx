import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, userProfile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6" id="protected-loading-screen">
        <div className="glass-panel rounded-2xl px-8 py-7 flex flex-col items-center space-y-3.5 text-center">
          <Loader2 className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-600 dark:text-slate-300 font-sans font-medium text-sm">Validating professional session parameters...</p>
        </div>
      </div>
    );
  }

  // If user is null, redirect to /student/login
  if (user === null) {
    return <Navigate to="/student/login" state={{ from: location }} replace />;
  }

  // If onboardingCompleted is false, redirect to /onboarding
  if (userProfile && userProfile.onboardingCompleted === false) {
    if (location.pathname !== '/onboarding') {
      return <Navigate to="/onboarding" replace />;
    }
  }

  // Otherwise, render the protected page
  return <>{children}</>;
}
