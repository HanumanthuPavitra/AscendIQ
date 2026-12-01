import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, ShieldAlert, Cpu, ArrowRight, CornerDownLeft } from 'lucide-react';

export default function AuthSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Subtle Background highlights */}
      <div className="absolute top-1/4 left-1/2 w-[480px] h-[480px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[110px] pointer-events-none -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 left-1/3 w-[380px] h-[380px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Top Brand Logo */}
      <div 
        onClick={() => navigate('/')} 
        className="flex items-center space-x-2.5 cursor-pointer group mb-12"
        id="auth-brand-logo"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <span className="font-sans font-extrabold tracking-tight text-2xl text-slate-900 dark:text-white">
          Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span>
        </span>
      </div>

      {/* Selector Wrapper */}
      <div className="max-w-4xl w-full text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight" id="auth-title">
          Select Your Workspace Portal
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
          Please select the appropriate access terminal to prepare for tech companies or utilize admin panel settings.
        </p>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 max-w-3xl mx-auto">
          
          {/* Card 1: Student Portal */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="glass-card glass-card-interactive p-8 rounded-3xl flex flex-col items-center justify-between space-y-6 relative group overflow-hidden"
            id="student-portal-card"
          >
            <div className="w-16 h-16 bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/50 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-2 shadow-2xs">
              <GraduationCap className="w-8 h-8" />
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Student Portal</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Scan your resume, view competency matches, prepare for key interview blueprints, and practice under live real-time AI critique.
              </p>
            </div>

            <button 
              onClick={() => navigate('/student/login')}
              className="glass-btn-primary w-full inline-flex items-center justify-center py-3 px-5 text-sm font-bold rounded-xl cursor-pointer"
              id="student-portal-btn"
            >
              Continue as Student
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </motion.div>

          {/* Card 2: Admin Portal */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="glass-card glass-card-interactive p-8 rounded-3xl flex flex-col items-center justify-between space-y-6 relative group overflow-hidden"
            id="admin-portal-card"
          >
            <div className="w-16 h-16 glass-inset rounded-2xl flex items-center justify-center text-slate-700 dark:text-slate-200 mb-2">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Admin Portal</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Review platform statistics, update target competency blue prints, monitor generated candidate logs, and test system variables.
              </p>
            </div>

            <button 
              onClick={() => navigate('/admin/login')}
              className="glass-btn-secondary w-full inline-flex items-center justify-center py-3 px-5 text-sm font-bold rounded-xl cursor-pointer"
              id="admin-portal-btn"
            >
              Continue as Admin
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </motion.div>

        </div>

        {/* Back to Home action */}
        <button 
          onClick={() => navigate('/')}
          className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pt-8 hover:underline gap-1.5 cursor-pointer"
          id="btn-back-home"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
          <span>Back to Landing Page</span>
        </button>
      </div>
    </div>
  );
}
