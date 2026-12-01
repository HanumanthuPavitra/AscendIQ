import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, ShieldAlert, Key, AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuickFill = () => {
    setEmail('admin@ascendiq.com');
    setPassword('admin123');
    setAccessCode('ASCEND_ADMIN_2026');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !accessCode) {
      setError('Please specify admin email, passcode, and admin access code.');
      return;
    }

    setLoading(true);

    try {
      let user: any = null;

      // Local quick dev fallback or mock mode bypass definition
      const isQuickAdmin = email.toLowerCase() === 'admin@ascendiq.com' && password === 'admin123' && (accessCode === 'admin123' || accessCode === 'ASCEND_ADMIN_2026');
      
      // Try Firebase Login / Register flow
      try {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        user = credential.user;
      } catch (authErr: any) {
        // If user not found, auto-create admin if accessCode is correct
        if (authErr.code === 'auth/user-not-found' || authErr.code === 'auth/invalid-credential' || authErr.code === 'auth/user-disabled' || authErr.code === 'auth/invalid-email') {
          try {
            console.log("No existing user found. Creating credentials automatically...");
            const credential = await createUserWithEmailAndPassword(auth, email, password);
            user = credential.user;
          } catch (createErr: any) {
            if (isQuickAdmin) {
              console.warn("Firebase sign-up failed, bypassing via local sandbox mode", createErr);
            } else {
              throw new Error(createErr.message || "Failed to authenticate/provision administrative credentials.");
            }
          }
        } else {
          if (isQuickAdmin) {
            console.warn("Firebase sign-in failed, bypassing via local sandbox mode", authErr);
          } else {
            throw authErr;
          }
        }
      }

      if (user) {
        // Post details to `/api/admin/claim` service to set Custom Claims on Firebase auth
        const claimRes = await fetch('/api/admin/claim', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: user.uid, email: user.email, accessCode })
        });

        if (!claimRes.ok) {
          const errData = await claimRes.json();
          throw new Error(errData.error || 'Server rejected administrative verification check.');
        }

        // Force a token refresh to update custom claims in the ID token
        try {
          await user.getIdToken(true);
        } catch (tokErr) {
          console.warn("Could not reload token claims automatically:", tokErr);
        }

        // Verify result claims (allowing local authorization if server succeeded)
        const adminSession = {
          role: 'ADMIN',
          email: user.email,
          name: user.email.split('@')[0].toUpperCase(),
          uid: user.uid,
          authenticatedAt: new Date().toISOString()
        };

        localStorage.setItem('ascendiq_admin', JSON.stringify(adminSession));
        navigate('/admin/dashboard');
      } else if (isQuickAdmin) {
        // Offline / Sandbox fallback mode if Firebase is not responsive or blocked
        const adminSession = {
          role: 'ADMIN',
          email: 'admin@ascendiq.com',
          name: 'Chief Moderator',
          uid: 'admin-guest-uid',
          authenticatedAt: new Date().toISOString()
        };
        localStorage.setItem('ascendiq_admin', JSON.stringify(adminSession));
        navigate('/admin/dashboard');
      } else {
        throw new Error('Authentication returned empty user record.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Unauthorized administrator credentials or bad access code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col justify-center items-center px-4 py-10 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-1/2 left-1/2 w-[450px] h-[450px] bg-rose-500/8 dark:bg-rose-600/18 rounded-full filter blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>

      {/* Brand logo */}
      <div 
         onClick={() => navigate('/')} 
         className="flex items-center space-x-2.5 cursor-pointer group mb-10"
         id="admin-login-logo"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center shadow-sm shadow-rose-500/20 group-hover:scale-105 transition-transform">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <span className="font-sans font-extrabold tracking-tight text-xl text-slate-900 dark:text-white">
          Ascend<span className="text-rose-600 dark:text-rose-400">IQ</span> <span className="text-[10px] bg-rose-50/90 dark:bg-rose-950/60 border border-rose-200/70 dark:border-rose-800/60 px-1.5 py-0.5 rounded-md text-rose-600 dark:text-rose-300 font-bold font-mono">SYS</span>
        </span>
      </div>

      {/* Login Box */}
      <div className="glass-panel p-8 rounded-3xl max-w-md w-full space-y-6 relative" id="admin-login-card">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            Admin Console Access
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
            Restricted administrative system login for monitoring system logs and blueprint parameters.
          </p>
        </div>

        {/* Credentials shortcut */}
        <div className="glass-inset bg-rose-50/55 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/50 p-4 rounded-2xl flex items-center justify-between text-xs text-rose-950 dark:text-rose-100" id="admin-guest-banner">
          <div className="space-y-0.5 pr-2">
            <span className="font-bold block">Dev/Demo Mode Verified</span>
            <span className="text-slate-600 dark:text-slate-300 text-[11px]">Bypass authenticators using template parameters.</span>
          </div>
          <button 
            type="button" 
            onClick={handleQuickFill}
            className="glass-btn-primary !bg-none px-3.5 py-1.5 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 rounded-lg font-bold cursor-pointer flex-shrink-0 shadow-xs"
            id="btn-fill-admin"
          >
            Fill Demo
          </button>
        </div>

        {error && (
          <div className="bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-4 py-3 rounded-xl flex items-center space-x-2 text-rose-700 dark:text-rose-300 text-xs text-left" id="admin-error-box">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Admin Email ID</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <ShieldAlert className="h-4 w-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input block w-full pl-10 pr-4 py-3 rounded-xl text-sm placeholder:text-slate-400 focus:border-rose-500 focus:ring-rose-500/15"
                placeholder="developer@ascendiq.local"
                id="admin-input-email"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Moderator Passkey</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Key className="h-4 w-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input block w-full pl-10 pr-4 py-3 rounded-xl text-sm placeholder:text-slate-400 focus:border-rose-500 focus:ring-rose-500/15"
                placeholder="••••••••"
                id="admin-input-password"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Admin Access Code</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                className="glass-input block w-full pl-10 pr-4 py-3 rounded-xl text-sm placeholder:text-slate-400 font-mono focus:border-rose-500 focus:ring-rose-500/15"
                placeholder="ASCEND_ADMIN_xxxx"
                id="admin-input-access-code"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glass-btn-primary !bg-none !text-[#0f0e0e] w-full inline-flex items-center justify-center py-3 px-4 text-sm font-bold rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 mt-2 text-center shadow-md shadow-rose-600/20 cursor-pointer disabled:opacity-50"
            id="admin-btn-submit"
          >
            {loading ? 'Validating Root Console...' : 'Log Into Console'}
            {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
          </button>
        </form>
      </div>

      <button 
        onClick={() => navigate('/auth')}
        className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors pt-6 hover:underline gap-1.5 cursor-pointer"
        id="admin-back-auth"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Change Workspace Type</span>
      </button>
    </div>
  );
}
