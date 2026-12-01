import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Cpu, Mail, Lock, AlertCircle, ArrowLeft, ArrowRight, Eye, EyeOff, 
  Loader2 
} from 'lucide-react';

export default function StudentLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, userProfile, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load Remember Me email if exists
  useEffect(() => {
    const savedEmail = localStorage.getItem('ascendiq_remember_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  // Automatically redirect authenticated user
  useEffect(() => {
    if (userProfile && !authLoading) {
      if (userProfile.onboardingCompleted) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }
  }, [userProfile, authLoading, navigate]);

  const handleUseGuest = async () => {
    setEmail('student@ascendiq.com');
    setPassword('password');
    setError('');
  };

  const validateForm = () => {
    if (!email) {
      setError('Email address is required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email address (e.g. name@domain.com).');
      return false;
    }
    if (!password) {
      setError('Password is required.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setLoading(true);
    try {
      await login(email, password, rememberMe);
      // Manual navigation removed. AuthProvider onAuthStateChanged and ProtectedRoute / auto-redirect handle routing.
    } catch (err: any) {
      console.error('Firebase Auth Error Code:', err.code, err.message);
      
      // Match specific requested error types
      if (err.code === 'auth/invalid-email') {
        setError('Invalid Email: The format of this email is incorrect.');
      } else if (err.code === 'auth/user-not-found') {
        setError('User Not Found: No student is registered under this email.');
      } else if (err.code === 'auth/wrong-password') {
        setError('Wrong Password: The password provided is incorrect.');
      } else if (err.code === 'auth/invalid-credential') {
        // Broaden description for modern Firebase responses combining both
        setError('Wrong Password or User Not Found. Double-check your details and retry.');
      } else {
        setError(err.message || 'An unexpected error occurred during database lookup.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col justify-center items-center px-4 py-10 relative overflow-hidden" id="student-login-view">
      {/* Dynamic backdrop bubble */}
      <div className="absolute top-1/3 left-1/4 w-[480px] h-[380px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[380px] h-[340px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Brand Launcher Logo */}
      <div 
        onClick={() => navigate('/')} 
        className="flex items-center space-x-2.5 cursor-pointer group mb-8"
        id="student-login-logo"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <span className="font-sans font-extrabold tracking-tight text-xl text-slate-900 dark:text-white">
          Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span>
        </span>
      </div>

      {/* Center Sign-In Box */}
      <div className="glass-panel p-8 rounded-3xl max-w-sm w-full space-y-6 relative" id="student-login-card">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Student Sign In</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
            Authenticate to access your automated resume matching and AI mock test blueprints.
          </p>
        </div>

        {/* Quick Guest Fill Banner */}
        <div className="glass-inset bg-indigo-50/65 dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-800/50 p-4 rounded-2xl flex items-center justify-between text-xs text-indigo-950 dark:text-indigo-100" id="student-guest-banner">
          <div className="space-y-0.5 pr-2">
            <span className="font-bold block">Quick Test Mode Available</span>
            <span className="text-slate-600 dark:text-slate-300 text-[11px]">Sign in instantly with a test account.</span>
          </div>
          <button 
            type="button" 
            onClick={handleUseGuest}
            className="glass-btn-primary px-3 py-1.5 rounded-lg font-bold cursor-pointer flex-shrink-0"
            id="btn-use-guest"
          >
            Auto Fill
          </button>
        </div>

        {error && (
          <div className="bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-4 py-3 rounded-xl flex items-center space-x-2 text-rose-700 dark:text-rose-300 text-xs text-left" id="login-error-box">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-500 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" id="login-form">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300" htmlFor="login-input-email">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-sm placeholder:text-slate-400"
                placeholder="you@domain.com"
                id="login-input-email"
                required
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300" htmlFor="login-input-password">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input block w-full pl-10 pr-10 py-2.5 rounded-xl text-sm placeholder:text-slate-400"
                placeholder="••••••••"
                id="login-input-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                id="login-btn-password-toggle"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me Toggle */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-300 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                id="login-input-remember"
              />
              <span className="font-medium text-slate-600 dark:text-slate-300">Remember Me</span>
            </label>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={loading}
            className="glass-btn-primary w-full inline-flex items-center justify-center py-3 px-4 text-sm font-bold rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 text-center font-sans cursor-pointer disabled:opacity-50"
            id="login-btn-submit"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Authenticating User...</span>
              </>
            ) : (
              <>
                <span>Sign In Only</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-800/70 pt-4">
          <span>Are you new here? </span>
          <Link to="/student/register" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-bold underline" id="link-to-register">
            Create an Account and Onboard
          </Link>
        </div>
      </div>

      <button 
        onClick={() => navigate('/auth')}
        className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pt-6 hover:underline gap-1.5 cursor-pointer"
        id="btn-back-auth"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Change Workspace Type</span>
      </button>
    </div>
  );
}
