import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';
import { showToast } from './Toast';

export default function OfflineDetector() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      showToast('Your network connection has been restored. Cloud services successfully resume.', 'success');
    };

    const handleOffline = () => {
      setIsOffline(true);
      showToast('You are currently offline. AscendIQ was prepared for this: offline controls keep you studying.', 'warning');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div 
      className="fixed bottom-6 left-6 z-50 glass-pill bg-amber-50/90 dark:bg-amber-950/85 text-amber-800 dark:text-amber-200 px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2 border border-amber-200/80 dark:border-amber-800/60 font-semibold text-xs"
      role="status"
      id="offline-tracker-badge"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
      <span>Offline Mode Connected</span>
    </div>
  );
}
