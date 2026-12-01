import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, FileCode, MessageSquare, Compass, GraduationCap, Map, User, 
  LogOut, CornerDownLeft, Settings as SettingsIcon, Menu, X, CheckSquare, Zap, BookOpen 
} from 'lucide-react';

interface StudentSidebarProps {
  activeTab: 'overview' | 'dashboard' | 'companies' | 'mock-tests' | 'profile' | 'settings' | string;
}

export default function StudentSidebar({ activeTab }: StudentSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { userProfile, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/student/login');
  };

  if (!userProfile) return null;

  // Derive preferred labels
  const primaryRole = userProfile.dreamRoles?.[0] || 'Unconfigured Role';
  const displayCompany = userProfile.dreamCompanies?.[0] || 'Global Tech';

  // Master sidebar items list precisely ordered as requested
  const navigationItems = [
    {
      id: 'overview',
      label: 'Overview',
      path: '/student/dashboard',
      icon: FileCode, // Representing audit summary
      aliases: ['dashboard']
    },
    {
      id: 'companies',
      label: 'Companies',
      path: '/companies',
      icon: Compass,
      aliases: []
    },
    {
      id: 'mock-tests',
      label: 'Mock Tests',
      path: '/mock-tests',
      icon: MessageSquare,
      aliases: []
    },
    {
      id: 'profile',
      label: 'Profile',
      path: '/profile',
      icon: User,
      aliases: []
    },
    {
      id: 'settings',
      label: 'Settings',
      path: '/settings',
      icon: SettingsIcon,
      aliases: []
    }
  ];

  const isTabActive = (item: typeof navigationItems[0]) => {
    return activeTab === item.id || item.aliases.includes(activeTab);
  };

  const navContent = (isMobile: boolean = false) => (
    <div className="flex flex-col h-full justify-between" id={isMobile ? "mobile-nav" : "desktop-nav"}>
      <div className="space-y-6">
        {/* Brand Header */}
        <div 
          onClick={() => {
            navigate('/student/dashboard');
            if (isMobile) setMobileMenuOpen(false);
          }} 
          className="flex items-center space-x-2.5 cursor-pointer group pb-2" 
          id={`${isMobile ? 'mobile' : 'desktop'}-sidebar-logo`}
        >
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-indigo-500/25 transition-all">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">
            Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span>
          </span>
        </div>

        {/* Candidate Profile Details */}
        <div className="glass-inset bg-gradient-to-br from-indigo-50/75 via-white/75 to-sky-50/70 dark:from-indigo-950/55 dark:via-slate-900/75 dark:to-slate-900/85 border border-indigo-200/55 dark:border-indigo-800/45 p-4 rounded-2xl space-y-1 block shadow-2xs" id={`${isMobile ? 'mobile' : 'desktop'}-profile-details`}>
          <div className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-300">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Candidate Workspace</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate" title={userProfile.name}>
            {userProfile.name}
          </h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 font-mono truncate font-medium" title={primaryRole}>
            {primaryRole}
          </p>
          
          <div className="h-px bg-indigo-200/50 dark:bg-indigo-800/50 my-2.5"></div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-600 dark:text-slate-300 font-semibold">
            <span>Target:</span>
            <span className="text-indigo-700 dark:text-indigo-300 font-bold truncate max-w-[100px]" title={displayCompany}>{displayCompany}</span>
          </div>
        </div>

        {/* Dynamic Navigation Links */}
        <nav className="space-y-1.5" id={`${isMobile ? 'mobile' : 'desktop'}-nav-links`}>
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = isTabActive(item);
            return (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-sans tracking-wide transition-all cursor-pointer border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  isActive 
                    ? 'bg-white/90 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60 shadow-xs font-bold' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/65 dark:hover:bg-slate-800/55 border-transparent font-semibold'
                }`}
                id={`${isMobile ? 'mobile' : 'desktop'}-nav-item-${item.id}`}
              >
                <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : ''}`} />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Operations */}
      <div className="space-y-3 pt-6 border-t border-slate-200/70 dark:border-slate-800/70" id={`${isMobile ? 'mobile' : 'desktop'}-footer-ops`}>
        <button 
          onClick={() => {
            navigate('/');
            if (isMobile) setMobileMenuOpen(false);
          }}
          className="w-full flex items-center space-x-2 text-[11px] text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-1 cursor-pointer font-semibold border-0 bg-transparent"
          id={`${isMobile ? 'mobile' : 'desktop'}-btn-to-landing`}
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
          <span>Exit Applet Workspace</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 text-[11px] text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors py-1 cursor-pointer font-bold border-0 bg-transparent"
          id={`${isMobile ? 'mobile' : 'desktop'}-btn-sidebar-signout`}
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Session</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. MOBILE RESPONSIVE NAVIGATION BAR (Top Bar + Sliding Drawer Overlay) */}
      <div className="md:hidden w-full glass-nav px-6 py-4 flex justify-between items-center z-40 shrink-0 sticky top-0" id="mobile-top-bar">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/student/dashboard')}>
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-sm">
            <Cpu className="w-4 h-4 text-white" />
          </div>
          <span className="font-sans font-bold tracking-tight text-slate-900 dark:text-white">
            Ascend<span className="text-indigo-600 dark:text-indigo-400 font-extrabold">IQ</span>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="glass-btn-secondary p-2 text-slate-600 dark:text-slate-300 rounded-xl cursor-pointer"
            id="mobile-hamburger"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile sliding Drawer overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/35 dark:bg-slate-950/65 backdrop-blur-xs z-50 md:hidden"
              id="mobile-drawer-backdrop"
            />
            {/* Sliding navigation column */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 glass-modal max-w-[85vw] p-6 flex flex-col justify-between z-50 border-r border-slate-200/70 dark:border-slate-800/80 overflow-y-auto"
              id="mobile-drawer-panel"
            >
              <button 
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 rounded-lg cursor-pointer transition-colors"
                id="btn-close-mobile-drawer"
                title="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>

              {navContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 2. DESKTOP PERMANENT SIDEBAR */}
      <aside className="hidden md:flex w-64 glass-panel border-y-0 border-l-0 border-r border-slate-200/60 dark:border-slate-800/75 p-6 flex-col justify-between shrink-0 h-screen sticky top-0" id="student-sidebar">
        {navContent(false)}
      </aside>
    </>
  );
}
