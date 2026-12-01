import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Search, Bell, Moon, Sun, User, LogOut, 
  Settings as SettingsIcon, Shield, CheckSquare, Sparkles, Building, Compass 
} from 'lucide-react';
import { COMPANIES_DATA } from '../data/companies';

interface TopNavProps {
  onSearch?: (term: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export default function DashboardTopNav({ onSearch, isDarkMode, setIsDarkMode }: TopNavProps) {
  const navigate = useNavigate();
  const { userProfile, logout } = useAuth();
  
  // Custom interactive dropdown states
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "Resume analysis compiled: High compatibility with Google (82%).",
      time: "2h ago",
      read: false,
      type: "success"
    },
    {
      id: 2,
      text: "Dynamic week-by-week Skills Roadmap generated.",
      time: "1d ago",
      read: false,
      type: "info"
    },
    {
      id: 3,
      text: "System design mock practice module is ready.",
      time: "2d ago",
      read: true,
      type: "alert"
    }
  ]);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside clicks
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleItemSelect = (type: 'company' | 'skill', param: string) => {
    setSearchTerm('');
    setSearchFocused(false);
    navigate('/companies');
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/student/login');
  };

  // Predefined search options
  const searchSuggestions = [
    { name: "Google", type: "company" as const, subtitle: "Tier 1 Search & Cloud Dossier" },
    { name: "Meta", type: "company" as const, subtitle: "Tier 1 Social Networking Dossier" },
    { name: "Stripe", type: "company" as const, subtitle: "API Integration & Payments Dossier" },
    { name: "Netflix", type: "company" as const, subtitle: "Distributed Systems & Streaming Dossier" },
    { name: "React & Microfrontends", type: "skill" as const, subtitle: "Frontend Architecture Matrix" },
    { name: "TypeScript Type Safety", type: "skill" as const, subtitle: "Defensive Coding Pattern" },
    { name: "Docker Containerization", type: "skill" as const, subtitle: "Automated Orchestration Track" },
    { name: "System Design Patterns", type: "skill" as const, subtitle: "Distributed Architecture Block" },
  ];

  const filteredSuggestions = searchTerm.trim() === '' 
    ? searchSuggestions 
    : searchSuggestions.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between glass-nav px-4 md:px-8 transition-all duration-200" id="dashboard-header-bar">
      
      {/* Search Input Bar with floating autocomplete suggestions */}
      <div ref={searchRef} className="relative flex-1 max-w-md" id="header-search-container">
        <div className="relative group">
          <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search companies, tracked skills, dossiers, and targets..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (onSearch) onSearch(e.target.value);
            }}
            onFocus={() => setSearchFocused(true)}
            className="glass-input w-full rounded-full py-2 pl-10 pr-4 text-xs font-sans text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            id="search-input-field"
          />
        </div>

        {/* Floating suggestion card */}
        {searchFocused && (
          <div className="glass-dropdown absolute top-full left-0 mt-2 w-full max-h-80 overflow-y-auto rounded-2xl p-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50" id="search-dropdown-results">
            <h4 className="px-3 py-1.5 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest font-mono">
              Quick Suggestions
            </h4>
            <div className="space-y-0.5 mt-1">
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleItemSelect(item.type, item.name)}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-slate-100/80 dark:hover:bg-slate-800/80 font-sans flex items-center justify-between gap-2 transition-all cursor-pointer"
                  >
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{item.subtitle}</span>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-lg uppercase font-extrabold tracking-wider bg-indigo-50/80 text-indigo-700 border border-indigo-100/60 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/40 h-fit shrink-0">
                      {item.type}
                    </span>
                  </button>
                ))
              ) : (
                <p className="p-3 text-xs text-slate-400 text-center">No matches found for "{searchTerm}"</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action utilities (Dark Mode, Notifications, Profile) */}
      <div className="flex items-center space-x-3" id="header-utility-actions">
        
        {/* Dark Mode switcher */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="glass-btn-secondary rounded-xl p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 cursor-pointer"
          title="Toggle Themes"
          id="btn-theme-toggle"
          type="button"
        >
          {isDarkMode ? (
            <Sun className="h-4 w-4 text-amber-500" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-600" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div ref={notifRef} className="relative" id="notifications-wrapper">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="glass-btn-secondary relative rounded-xl p-2 text-slate-600 dark:text-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 cursor-pointer"
            title="Notifications"
            id="btn-notifications-trigger"
            type="button"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" id="unread-notif-dot" />
            )}
          </button>

          {showNotifications && (
            <div className="glass-dropdown absolute right-0 mt-2 w-80 rounded-2xl p-3 z-50 animate-in fade-in slide-in-from-top-1 duration-150" id="notifications-dropdown">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 mb-2 dark:border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  Notifications
                </h4>
                {unreadCount > 0 && (
                  <button 
                    onClick={handleMarkAllRead}
                    className="text-[10px] text-indigo-600 hover:underline font-bold dark:text-indigo-400 cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-2.5 rounded-xl border text-[11px] leading-relaxed transition-all ${
                      notif.read 
                        ? 'border-slate-200/60 bg-slate-50/70 text-slate-500 dark:border-slate-800/60 dark:bg-slate-900/50 dark:text-slate-400' 
                        : 'border-indigo-200/70 bg-indigo-50/70 text-slate-800 font-medium dark:border-indigo-800/40 dark:bg-indigo-950/30 dark:text-slate-200'
                    }`}
                  >
                    <p className="font-sans">{notif.text}</p>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono mt-1 block text-right">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Vertical Divider line */}
        <span className="h-5 w-[1px] bg-slate-200/80 dark:bg-slate-800/80" />

        {/* User Profile dropdown panel */}
        <div ref={profileRef} className="relative" id="profile-trigger-wrapper">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 rounded-xl p-1 hover:bg-white/75 dark:hover:bg-slate-800/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 transition-colors cursor-pointer"
            id="btn-profile-trigger"
            type="button"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 font-sans font-extrabold text-white text-xs flex items-center justify-center shadow-sm">
              {userProfile?.name?.charAt(0) || 'C'}
            </div>
            <div className="hidden lg:block text-left max-w-[110px]" id="header-user-text">
              <span className="block text-xs font-bold text-slate-800 truncate leading-none dark:text-slate-100">
                {userProfile?.name?.split(' ')[0] || 'Candidate'}
              </span>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 font-mono truncate block mt-0.5 max-w-[100px]">
                {userProfile?.dreamRoles?.[0] || 'Tech Specialist'}
              </span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="glass-dropdown absolute right-0 mt-2 w-56 rounded-2xl p-3 z-50 animate-in fade-in slide-in-from-top-1 duration-150" id="profile-dropdown-menu">
              {/* Profile details header */}
              <div className="border-b border-slate-200/70 pb-2 gap-1 flex flex-col dark:border-slate-800/80">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate block">
                  {userProfile?.name || 'Student Candidate'}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate block">
                  {userProfile?.email}
                </span>
              </div>

              {/* Action list */}
              <div className="space-y-1 mt-2">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/profile');
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-600 hover:bg-slate-100/80 transition-colors dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-slate-800/80 cursor-pointer text-left"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>My Student Profile</span>
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/settings');
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-600 hover:bg-slate-100/80 transition-colors dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-slate-800/80 cursor-pointer text-left"
                >
                  <SettingsIcon className="h-3.5 w-3.5" />
                  <span>Account Settings</span>
                </button>

                <div className="h-[1px] bg-slate-200/70 dark:bg-slate-800/70 my-1" />

                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50/70 dark:hover:bg-rose-950/30 transition-colors dark:text-rose-400 cursor-pointer text-left"
                >
                  <LogOut className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                  <span>Log Out Session</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
