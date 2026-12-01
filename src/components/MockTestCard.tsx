import React from 'react';
import { BookOpen, Clock, Award, CheckCircle, RefreshCcw, Landmark, Zap } from 'lucide-react';
import { MockTest } from '../data/seedMockTests';

interface MockTestCardProps {
  test: MockTest;
  bestResult?: { score: number; percentage: number; attemptedAt: string };
  onStart: (test: MockTest) => void;
}

export default function MockTestCard({ test, bestResult, onStart }: MockTestCardProps) {
  // Map category to aesthetic colors matching current system design
  const categoryColors = {
    'Aptitude': 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30',
    'DSA': 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30',
    'Programming': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    'CS Fundamentals': 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-500/30',
    'System Design': 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-500/30',
    'Company Specific': 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30'
  }[test.category] || 'glass-inset text-slate-700 dark:text-slate-200';

  return (
    <div 
      className={`glass-card glass-card-interactive rounded-2xl flex flex-col justify-between overflow-hidden relative ${
        bestResult 
          ? 'border-indigo-300/80 dark:border-indigo-500/40' 
          : ''
      }`}
      id={`mock-test-card-${test.id}`}
    >
      {/* Visual background indicator if solved */}
      {bestResult && (
        <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 bg-emerald-500 text-white p-4 rounded-full shadow-sm">
          <CheckCircle className="w-4 h-4 ml-2 mt-2" />
        </div>
      )}

      <div className="p-5 md:p-6 space-y-4">
        {/* Topic Header Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category */}
          <span 
            className={`px-2.5 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${categoryColors}`}
            id={`test-cat-${test.id}`}
          >
            {test.category}
          </span>

          {/* Company ID if matching Specific */}
          {test.companyId && (
            <span 
              className="px-2.5 py-1 rounded-full text-xs font-bold glass-inset text-slate-700 dark:text-slate-200 flex items-center whitespace-nowrap"
              id={`test-company-${test.id}`}
            >
              <Landmark className="w-3 h-3 mr-1" />
              {test.companyId.toUpperCase()} Match
            </span>
          )}
        </div>

        {/* Title */}
        <div className="space-y-1 block">
          <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
            {test.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comprehensive mock check custom curated for placement rounds.
          </p>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-200/70 dark:border-slate-800/70 text-slate-600 dark:text-slate-300">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
            <div className="block">
              <p className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase leading-none">TIME ALLOTTED</p>
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 tabular-nums">{test.duration} Minutes</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Award className="w-4 h-4 text-slate-400 dark:text-slate-500" />
            <div className="block">
              <p className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase leading-none">MAXIMUM SCORES</p>
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 tabular-nums">{test.totalMarks} Marks</p>
            </div>
          </div>
        </div>

        {/* Score achieved previously */}
        {bestResult && (
          <div className="bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/30 p-3 rounded-xl flex items-center justify-between text-xs">
            <div className="block">
              <span className="text-[9px] font-mono font-black text-indigo-600 dark:text-indigo-400 uppercase block tracking-wider">YOUR BEST ATTEMPT</span>
              <p className="font-extrabold text-slate-900 dark:text-white tabular-nums">
                {bestResult.score} / {test.totalMarks} Marks <span className="text-indigo-600 dark:text-indigo-400 font-bold">({bestResult.percentage}%)</span>
              </p>
            </div>
            <div className="text-[10px] font-mono text-slate-600 dark:text-slate-300 glass-pill px-2 py-0.5 rounded-md font-bold whitespace-nowrap">
              Pass
            </div>
          </div>
        )}
      </div>

      {/* Footer trigger */}
      <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 block">
        <button
          type="button"
          onClick={() => onStart(test)}
          className={`w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap ${
            bestResult 
              ? 'glass-btn-secondary text-indigo-600 dark:text-indigo-300' 
              : 'glass-btn-primary'
          }`}
          id={`btn-action-test-${test.id}`}
        >
          {bestResult ? (
            <>
              <RefreshCcw className="w-3.5 h-3.5 mr-1.5" />
              <span>Retake Mock Test</span>
            </>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 mr-1.5 fill-white text-white" />
              <span>Start Mock Test</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
