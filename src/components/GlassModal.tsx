import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, HelpCircle, CheckCircle2 } from 'lucide-react';

export type GlassModalWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
export type GlassModalTone = 'indigo' | 'amber' | 'rose' | 'emerald';

export interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  iconTone?: GlassModalTone;
  maxWidth?: GlassModalWidth;
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  footer?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
  bodyClassName?: string;
}

const MAX_WIDTH_MAP: Record<GlassModalWidth, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
};

const ICON_TONE_MAP: Record<GlassModalTone, string> = {
  indigo: 'bg-indigo-500/10 border-indigo-200/80 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400',
  amber: 'bg-amber-500/10 border-amber-200/80 dark:border-amber-500/30 text-amber-600 dark:text-amber-400',
  rose: 'bg-rose-500/10 border-rose-200/80 dark:border-rose-500/30 text-rose-600 dark:text-rose-400',
  emerald: 'bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
};

export function GlassModal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  iconTone = 'indigo',
  maxWidth = 'md',
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  footer,
  children,
  id,
  bodyClassName = 'p-6 md:p-8',
}: GlassModalProps) {
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEscape, onClose]);

  const hasHeader = Boolean(title || subtitle || icon);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          id={id}
          role="dialog"
          aria-modal="true"
        >
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => {
              if (closeOnBackdropClick) onClose();
            }}
            className="absolute inset-0 bg-slate-900/50 dark:bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Glass Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 12, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 360 }}
            onClick={(e) => e.stopPropagation()}
            className={`glass-modal relative w-full ${MAX_WIDTH_MAP[maxWidth]} rounded-3xl flex flex-col max-h-[88vh] overflow-hidden`}
          >
            {hasHeader && (
              <div className="px-6 py-5 border-b border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between gap-4 bg-white/55 dark:bg-slate-900/55 shrink-0">
                <div className="flex items-center space-x-3 min-w-0">
                  {icon && (
                    <span className={`p-2 rounded-xl border shrink-0 flex items-center justify-center ${ICON_TONE_MAP[iconTone]}`}>
                      {icon}
                    </span>
                  )}
                  <div className="min-w-0">
                    {title && (
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate mt-0.5">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {showCloseButton && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="glass-btn-secondary p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer flex items-center justify-center shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Scrollable Body */}
            <div className={`flex-grow overflow-y-auto ${bodyClassName}`}>
              {children}
            </div>

            {/* Optional Footer */}
            {footer && (
              <div className="px-6 py-4 bg-white/55 dark:bg-slate-900/55 border-t border-slate-200/70 dark:border-slate-700/60 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'primary' | 'danger' | 'success';
  icon?: React.ReactNode;
  loading?: boolean;
  id?: string;
  confirmButtonId?: string;
  cancelButtonId?: string;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary',
  icon,
  loading = false,
  id,
  confirmButtonId,
  cancelButtonId,
}: ConfirmDialogProps) {
  const tone: GlassModalTone =
    variant === 'danger' ? 'rose' : variant === 'success' ? 'emerald' : 'indigo';

  const defaultIcon =
    variant === 'danger' ? (
      <AlertTriangle className="w-6 h-6" />
    ) : variant === 'success' ? (
      <CheckCircle2 className="w-6 h-6" />
    ) : (
      <HelpCircle className="w-6 h-6" />
    );

  const confirmClassName =
    variant === 'danger'
      ? 'glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 shadow-sm shadow-rose-600/20'
      : variant === 'success'
        ? 'glass-btn-primary !bg-none bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-sm'
        : 'glass-btn-primary';

  return (
    <GlassModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="sm"
      showCloseButton={false}
      closeOnBackdropClick={!loading}
      closeOnEscape={!loading}
      id={id}
      bodyClassName="p-6 md:p-8"
    >
      <div className="space-y-5 text-center">
        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto ${ICON_TONE_MAP[tone]}`}>
          {icon || defaultIcon}
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h3>
          <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="glass-btn-secondary py-2.5 px-4 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50"
            id={cancelButtonId}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`${confirmClassName} py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50`}
            id={confirmButtonId}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </GlassModal>
  );
}

export default GlassModal;
