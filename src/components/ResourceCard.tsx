import React from 'react';
import { ExternalLink, Check, BookOpen, Code } from 'lucide-react';

interface ResourceCardProps {
  title: string;
  url: string;
  type: 'Learn' | 'Practice';
  isCompleted: boolean;
  onToggle: () => void;
  id?: string;
}

export default function ResourceCard({ title, url, type, isCompleted, onToggle, id }: ResourceCardProps) {
  return (
    <div
      id={id || `resource-card-${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      className={`group flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
        isCompleted
          ? 'bg-emerald-500/10 border-emerald-300/70 dark:border-emerald-500/35 shadow-xs'
          : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-500/40'
      }`}
    >
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        {/* Type Icon */}
        <div className={`p-1.5 rounded-lg shrink-0 ${
          isCompleted 
            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' 
            : type === 'Learn' 
              ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-500/20' 
              : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500/20'
        }`}>
          {type === 'Learn' ? (
            <BookOpen className="w-3.5 h-3.5" />
          ) : (
            <Code className="w-3.5 h-3.5" />
          )}
        </div>

        {/* Title & Link */}
        <div className="flex-1 min-w-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="flex items-center space-x-1 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <span className="truncate">{title}</span>
            <ExternalLink className="w-3 h-3 text-slate-400 dark:text-slate-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mt-0.5">
            {type} Resource
          </span>
        </div>
      </div>

      {/* Complete Button Checkbox */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
        className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-150 shrink-0 cursor-pointer ${
          isCompleted
            ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm hover:bg-emerald-600 hover:border-emerald-600'
            : 'border-slate-300 dark:border-slate-600 bg-white/80 dark:bg-slate-800/80 hover:border-indigo-400 hover:bg-indigo-500/10'
        }`}
        title={isCompleted ? "Mark incomplete" : "Mark completed"}
        id={id ? `btn-toggle-${id}` : undefined}
      >
        {isCompleted && (
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        )}
      </button>
    </div>
  );
}
