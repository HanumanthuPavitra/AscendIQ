import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import { useAuth } from '../context/AuthContext';
import { 
  Settings as SettingsIcon, Save, ClipboardCheck, 
  Bell, Shield, Eye, Database, Cpu, Mail, User
} from 'lucide-react';

export default function Settings() {
  const { userProfile, updateProfile } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  
  // Settings visual toggles
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [matchNotifications, setMatchNotifications] = useState(true);
  const [profilePublicity, setProfilePublicity] = useState(false);

  // Form states
  const [name, setName] = useState(userProfile?.name || '');

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(false);
    try {
      await updateProfile({
        name
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col md:flex-row relative ambient-light-bg overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* REUSABLE SIDEBAR */}
      <StudentSidebar activeTab="settings" />

      {/* MAIN CONTENT */}
      <main className="flex-grow p-6 md:p-10 max-w-4xl w-full md:h-screen overflow-y-auto relative z-10" id="settings-workspace">
        <div className="space-y-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
                Applet Settings
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Calibrate security credentials, notification channels, and matching parameters.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-xl">
            {isSaved && (
              <div className="bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/50 p-4 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs flex items-center space-x-2 font-semibold">
                <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Configuration synced successfully!</span>
              </div>
            )}

            {/* Profile Block */}
            <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-2">
                <User className="w-4 h-4 text-slate-400" />
                Personal Registry Fields
              </h3>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-1">
                    <Mail className="w-3 h-3" /> Candidate Registered Email
                  </label>
                  <input
                    type="email"
                    value={userProfile?.email || ''}
                    disabled
                    className="glass-inset block w-full px-3 py-2 rounded-lg text-xs text-slate-500 dark:text-slate-400 font-mono cursor-not-allowed outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-600 dark:text-slate-300 font-semibold">Full Candidate Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="glass-input block w-full px-3 py-2 rounded-lg text-xs font-semibold"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Security preferences section */}
            <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-2">
                <Shield className="w-4 h-4 text-slate-400" />
                Notification & Privacy Matrix
              </h3>

              <div className="space-y-3">
                <label className="glass-inset flex items-center justify-between p-3.5 hover:border-indigo-300/60 dark:hover:border-indigo-700/60 rounded-2xl cursor-pointer transition-colors">
                  <div className="space-y-0.5 text-left max-w-[80%]">
                    <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                      Email Activity Alerts
                    </span>
                    <span className="text-[10px] block font-normal text-slate-500 dark:text-slate-400">
                      Sync weekly digest summaries regarding company hiring briefs and gaps.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                </label>

                <label className="glass-inset flex items-center justify-between p-3.5 hover:border-indigo-300/60 dark:hover:border-indigo-700/60 rounded-2xl cursor-pointer transition-colors">
                  <div className="space-y-0.5 text-left max-w-[80%]">
                    <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                      Instant Matching Refined
                    </span>
                    <span className="text-[10px] block font-normal text-slate-500 dark:text-slate-400">
                      Notify immediately when resume evaluation models capture new corporate matches.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={matchNotifications}
                    onChange={(e) => setMatchNotifications(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                </label>

                <label className="glass-inset flex items-center justify-between p-3.5 hover:border-indigo-300/60 dark:hover:border-indigo-700/60 rounded-2xl cursor-pointer transition-colors">
                  <div className="space-y-0.5 text-left max-w-[80%]">
                    <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                      Public Candidate Profile
                    </span>
                    <span className="text-[10px] block font-normal text-slate-500 dark:text-slate-400">
                      Enable verified recruiters to view your skill badges and technical roadmap metrics.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={profilePublicity}
                    onChange={(e) => setProfilePublicity(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="glass-btn-primary inline-flex items-center justify-center py-2.5 px-6 text-xs font-bold rounded-xl cursor-pointer"
                id="btn-settings-save"
              >
                <Save className="w-3.5 h-3.5 mr-2" />
                <span>Save Registry Changes</span>
              </button>
            </div>
          </form>

        </div>
      </main>

    </div>
  );
}
