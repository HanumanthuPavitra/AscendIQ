import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="min-h-screen ambient-light-bg flex flex-col items-center justify-center p-6 text-center" id="error-boundary-view">
          <div className="max-w-md w-full glass-panel rounded-3xl p-8 space-y-6">
            <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50 rounded-2xl flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">Workspace Exception Occurred</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                A component has failed to compile or render safely. Standard offline data controls can recovery local activities.
              </p>
            </div>

            {this.state.error && (
              <div className="glass-inset p-4 rounded-2xl text-left overflow-auto max-h-40">
                <code className="text-xs font-mono text-rose-600 dark:text-rose-400 block whitespace-pre-wrap">
                  {this.state.error.message || String(this.state.error)}
                </code>
              </div>
            )}

            <button
              onClick={() => window.location.reload()}
              className="glass-btn-primary w-full inline-flex justify-center items-center px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer"
            >
              Restart Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
