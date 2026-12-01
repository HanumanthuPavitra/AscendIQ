import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Cpu, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onScrollToSection?: (sectionId: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (onScrollToSection) {
      onScrollToSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHome = location.pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'py-3' : 'py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`glass-panel rounded-full px-5 sm:px-6 h-14 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-white/86 dark:bg-slate-950/85 shadow-lg shadow-slate-900/5 border-white/90 dark:border-slate-800/80'
            : 'bg-white/72 dark:bg-slate-950/65 border-white/80 dark:border-white/10'
        }`}>
          {/* Logo */}
          <div 
            onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center space-x-2.5 cursor-pointer group shrink-0"
            id="nav-logo"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <Cpu className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-200" />
            </div>
            <span className="font-sans font-extrabold tracking-tight text-xl text-slate-900 dark:text-white">
              Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <button 
              onClick={() => { if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' }); else navigate('/'); }}
              className={`text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                isHome ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-indigo-800/50' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
              }`}
              id="nav-link-home"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('features')}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/60 dark:hover:bg-slate-800/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              id="nav-link-features"
            >
              Features
            </button>
            <button 
              onClick={() => handleNavClick('companies')}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/60 dark:hover:bg-slate-800/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              id="nav-link-companies"
            >
              Companies
            </button>
            <div className="h-4 w-[1px] bg-slate-200/80 dark:bg-slate-800/80 shrink-0"></div>
            <button 
              onClick={() => navigate('/student/login')}
              className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800/70 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              id="nav-link-student"
            >
              Student Portal
            </button>
            <button 
              onClick={() => navigate('/admin/login')}
              className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800/70 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              id="nav-link-admin"
            >
              Admin Portal
            </button>
            <button 
              onClick={() => navigate('/auth')}
              className="glass-btn-primary px-5 py-2 text-xs font-bold rounded-full cursor-pointer text-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50"
              id="nav-btn-start"
            >
              Get Started
            </button>
          </div>
 
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="glass-btn-secondary inline-flex items-center justify-center p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
              id="nav-toggle-mobile"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
 
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden max-w-7xl mx-auto px-4 sm:px-6 mt-2">
          <div className="glass-dropdown rounded-2xl py-4 px-4 space-y-1.5">
            <button
              onClick={() => { setIsOpen(false); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
              id="mobile-nav-home"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('features')}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
              id="mobile-nav-features"
            >
              Features
            </button>
            <button
              onClick={() => handleNavClick('companies')}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
              id="mobile-nav-companies"
            >
              Companies
            </button>
            <div className="border-t border-slate-200/70 dark:border-slate-800/70 my-2"></div>
            <button
              onClick={() => { setIsOpen(false); navigate('/student/login'); }}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
              id="mobile-nav-student"
            >
              Student Login
            </button>
            <button
              onClick={() => { setIsOpen(false); navigate('/admin/login'); }}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/70 cursor-pointer transition-colors"
              id="mobile-nav-admin"
            >
              Admin Login
            </button>
            <button
              onClick={() => { setIsOpen(false); navigate('/auth'); }}
              className="glass-btn-primary flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer mt-1"
              id="mobile-nav-getstarted"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
