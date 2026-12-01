import React from 'react';
import { Bookmark, CheckCircle, Flame, Circle, Briefcase, Tag } from 'lucide-react';
import { InterviewQuestion } from '../data/seedInterviewQuestions';

interface QuestionCardProps {
  question: InterviewQuestion;
  progress?: { status: string; bookmarked?: boolean };
  companyFriendlyName?: string;
  onBookmark?: (id: string, currentBookmarked: boolean) => void;
  onStatusUpdate?: (id: string, newStatus: 'Not Practiced' | 'Practicing' | 'Completed') => void;
}

export default function QuestionCard({ 
  question, 
  progress, 
  companyFriendlyName = 'Company',
  onBookmark = () => {}, 
  onStatusUpdate = () => {} 
}: QuestionCardProps) {
  const status = progress?.status || 'Not Practiced';
  const isBookmarked = progress?.bookmarked || false;

  // Badge styles based on difficulty
  const difficultyColors = {
    Easy: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    Medium: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30',
    Hard: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30'
  };

  return (
    <div 
      className={`glass-card glass-card-interactive rounded-2xl block overflow-hidden ${
        status === 'Completed' 
          ? 'border-emerald-300/80 dark:border-emerald-500/40' 
          : status === 'Practicing'
            ? 'border-amber-300/80 dark:border-amber-500/40'
            : ''
      }`}
      id={`question-card-${question.id}`}
    >
      <div className="p-5 md:p-6 space-y-4">
        {/* Header Tags & Metadata */}
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Company Badge */}
            <span 
              className="px-2.5 py-1 rounded-full glass-inset text-slate-800 dark:text-slate-100 flex items-center font-bold tracking-tight whitespace-nowrap"
              id={`card-company-${question.id}`}
            >
              <Briefcase className="w-3.5 h-3.5 mr-1 text-slate-500 dark:text-slate-400 shrink-0" />
              {companyFriendlyName}
            </span>

            {/* Category Tag */}
            <span 
              className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/30 flex items-center font-bold tracking-wide whitespace-nowrap"
              id={`card-category-${question.id}`}
            >
              <Tag className="w-3.5 h-3.5 mr-1 text-indigo-500 dark:text-indigo-400 shrink-0" />
              {question.category}
            </span>

            {/* Difficulty Indicator */}
            <span 
              className={`px-2.5 py-1 rounded-full border font-bold whitespace-nowrap ${difficultyColors[question.difficulty] || 'glass-inset text-slate-700 dark:text-slate-200'}`}
              id={`card-diff-${question.id}`}
            >
              {question.difficulty}
            </span>
          </div>

          {/* Quick Action: Bookmark */}
          <button
            type="button"
            onClick={() => onBookmark(question.id, isBookmarked)}
            className={`p-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
              isBookmarked 
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-300/80 dark:border-amber-500/40 shadow-xs' 
                : 'glass-inset text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            id={`btn-bookmark-${question.id}`}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark Question"}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
          </button>
        </div>

        {/* Question Heading Statement */}
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400 font-bold text-xs">
            Q
          </div>
          <h4 className="text-sm md:text-base font-bold text-slate-900 dark:text-white tracking-tight leading-relaxed">
            {question.question}
          </h4>
        </div>

        {/* Action Controls & Progress Status Update */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center pt-3 border-t border-slate-200/70 dark:border-slate-800/70 gap-4">
          <div className="flex flex-wrap items-center gap-1.5" id={`status-panel-${question.id}`}>
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mr-1.5 font-mono">My Prep Status:</span>
            
            {/* Status Option: Not Practiced */}
            <button
              onClick={() => onStatusUpdate(question.id, 'Not Practiced')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center min-h-[32px] whitespace-nowrap shrink-0 ${
                status === 'Not Practiced'
                  ? 'bg-slate-700 dark:bg-slate-600 text-white shadow-xs font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
              id={`btn-status-idle-${question.id}`}
            >
              <Circle className="w-3.5 h-3.5 mr-1" />
              <span>Backlog</span>
            </button>

            {/* Status Option: Practicing */}
            <button
              onClick={() => onStatusUpdate(question.id, 'Practicing')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center min-h-[32px] whitespace-nowrap shrink-0 ${
                status === 'Practicing'
                  ? 'bg-amber-500 text-white shadow-xs font-extrabold'
                  : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 border border-transparent hover:border-amber-300/40'
              }`}
              id={`btn-status-active-${question.id}`}
            >
              <Flame className="w-3.5 h-3.5 mr-1" />
              <span>Practicing</span>
            </button>

            {/* Status Option: Completed */}
            <button
              onClick={() => onStatusUpdate(question.id, 'Completed')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center min-h-[32px] whitespace-nowrap shrink-0 ${
                status === 'Completed'
                  ? 'bg-emerald-600 text-white shadow-xs font-extrabold'
                  : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-300/40'
              }`}
              id={`btn-status-done-${question.id}`}
            >
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              <span>Completed</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
