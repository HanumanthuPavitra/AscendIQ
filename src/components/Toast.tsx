import React, { useState, useEffect } from 'react';
import { Check, X, AlertTriangle, Info } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

const toastListeners: Set<(toasts: ToastItem[]) => void> = new Set();
let globalToasts: ToastItem[] = [];

/**
 * Trigger a toast notification from anywhere in the application.
 */
export const showToast = (message: string, type: ToastItem['type'] = 'info') => {
  const id = Math.random().toString(36).substring(2, 9);
  const newToast: ToastItem = { id, message, type };
  globalToasts = [...globalToasts, newToast];
  toastListeners.forEach(listener => listener(globalToasts));
  
  // Auto dismiss after 4 seconds
  setTimeout(() => {
    globalToasts = globalToasts.filter(t => t.id !== id);
    toastListeners.forEach(listener => listener(globalToasts));
  }, 4000);
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    setToasts(globalToasts);
    const listener = (newToasts: ToastItem[]) => {
      setToasts(newToasts);
    };
    toastListeners.add(listener);
    return () => {
      toastListeners.delete(listener);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none" id="toast-portal-container">
      {toasts.map(t => (
        <div
          key={t.id}
          role="alert"
          aria-live="assertive"
          className={`glass-dropdown p-4 rounded-2xl flex items-start gap-3 transition-all duration-300 pointer-events-auto ${
            t.type === 'success' ? 'border-emerald-200/70 dark:border-emerald-800/50' :
            t.type === 'error' ? 'border-rose-200/70 dark:border-rose-800/50' :
            t.type === 'warning' ? 'border-amber-200/70 dark:border-amber-800/50' :
            'border-indigo-200/70 dark:border-indigo-800/50'
          }`}
        >
          {/* Status Indicator vector icon */}
          <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
            t.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50' :
            t.type === 'error' ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50' :
            t.type === 'warning' ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50' :
            'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/50'
          }`}>
            {t.type === 'success' && <Check className="w-3.5 h-3.5 stroke-[2.5px]" />}
            {t.type === 'error' && <X className="w-3.5 h-3.5 stroke-[2.5px]" />}
            {t.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5" />}
            {t.type === 'info' && <Info className="w-3.5 h-3.5" />}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
              {t.type}
            </p>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">{t.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
