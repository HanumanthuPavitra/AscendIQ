import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { auth } from '../lib/firebase';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
}

export default function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // 1. Check local session
    const adminSession = localStorage.getItem('ascendiq_admin');
    if (!adminSession) {
      setIsAdmin(false);
      setChecking(false);
      return;
    }

    try {
      const session = JSON.parse(adminSession);
      if (session && (session.role === 'ADMIN' || session.role === 'admin')) {
        // Local session verified
        setIsAdmin(true);
      }
    } catch (e) {
      console.error("Failed to parse admin session:", e);
    }

    // 2. We can also lazily check if a Firebase Authenticated user is logged in
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const idTokenResult = await user.getIdTokenResult();
          const role = idTokenResult.claims.role || idTokenResult.claims.admin;
          if (role === 'admin' || role === true) {
            setIsAdmin(true);
          }
        } catch (tokErr) {
          console.warn("Could not lazily verify custom admin claims on token:", tokErr);
        }
      }
      setChecking(false);
    });

    return () => unsubscribe();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6">
        <div className="glass-panel rounded-2xl px-8 py-7 flex flex-col items-center space-y-3.5 text-center">
          <Loader2 className="w-9 h-9 text-rose-600 dark:text-rose-400 animate-spin" />
          <p className="text-slate-600 dark:text-slate-300 font-sans font-medium text-sm">Reviewing root console authority records...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    // Redirect unauthenticated admin access attempts to /admin/login
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
