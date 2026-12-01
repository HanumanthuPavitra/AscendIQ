import React from 'react';
import { Award, BookOpen, CheckCircle, Flame, BarChart2, Briefcase, Zap, Star } from 'lucide-react';
import { InterviewQuestion } from '../data/seedInterviewQuestions';

interface PrepAnalyticsProps {
  questions: InterviewQuestion[];
  progressMap: Record<string, { status: string; bookmarked?: boolean }>;
  companies: { id: string; name: string }[];
}

export default function PrepAnalytics({ questions, progressMap, companies }: PrepAnalyticsProps) {
  // 1. Calculate general counts
  const totalQuestions = questions.length;
  const progressEntries = Object.values(progressMap);
  const practicedCount = progressEntries.filter(p => p.status === 'Practicing').length;
  const completedCount = progressEntries.filter(p => p.status === 'Completed').length;
  const bookmarkedCount = progressEntries.filter(p => p.bookmarked).length;

  const completionPercentage = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;
  const practicedPercentage = totalQuestions > 0 ? Math.round((practicedCount / totalQuestions) * 100) : 0;

  // 2. Category-wise calculations
  const categories = Array.from(new Set(questions.map(q => q.category)));
  const categoryStats = categories.map(cat => {
    const catQuestions = questions.filter(q => q.category === cat);
    const total = catQuestions.length;
    const completed = catQuestions.filter(q => progressMap[q.id]?.status === 'Completed').length;
    const practicing = catQuestions.filter(q => progressMap[q.id]?.status === 'Practicing').length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { name: cat, total, completed, practicing, percentage };
  }).sort((a, b) => b.percentage - a.percentage); // Sort by highest completion

  // 3. Company-wise progress
  const companyStats = companies.map(comp => {
    const compQuestions = questions.filter(q => q.companyId === comp.id);
    const total = compQuestions.length;
    const completed = compQuestions.filter(q => progressMap[q.id]?.status === 'Completed').length;
    const practicing = compQuestions.filter(q => progressMap[q.id]?.status === 'Practicing').length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { id: comp.id, name: comp.name, total, completed, practicing, percentage };
  }).sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="prep-analytics-container">
      {/* Total Aggregated Questions Card */}
      <div 
        className="glass-card glass-card-interactive rounded-2xl p-5 flex flex-col justify-between" 
        id="stat-card-total-questions"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Total Catalog</span>
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight tabular-nums">{totalQuestions}</h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Aggregated questions for your dream track</p>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
          <span>Bookmarked Items:</span>
          <span className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center tabular-nums">
            <Star className="w-3 h-3 mr-0.5 fill-indigo-600 dark:fill-indigo-400" />
            {bookmarkedCount}
          </span>
        </div>
      </div>

      {/* Practiced Statistics Card */}
      <div 
        className="glass-card glass-card-interactive rounded-2xl p-5 flex flex-col justify-between" 
        id="stat-card-practicing"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Under Practice</span>
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/25 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Flame className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight tabular-nums">
            {practicedCount} <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">({practicedPercentage}%)</span>
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Active drills currently being rehearsed</p>
        </div>
        
        <div className="mt-3 w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-amber-500 h-1.5 rounded-full transition-all duration-500" 
            style={{ width: `${Math.min(100, practicedPercentage)}%` }}
          />
        </div>
      </div>

      {/* Completed Questions Card (Primary Success KPI) */}
      <div 
        className="glass-card glass-card-interactive rounded-2xl p-5 flex flex-col justify-between col-span-1 md:col-span-2" 
        id="stat-card-completed"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono uppercase tracking-wider">Target Preparedness</span>
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight tabular-nums">
              {completedCount} <span className="text-slate-500 dark:text-slate-400 text-sm font-semibold">/ {totalQuestions}</span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Completion clearance level</p>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-bold mb-1">
              <span>PROGRESS</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-mono font-black tabular-nums">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, completionPercentage)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
          <p className="truncate">Aim for <strong className="text-slate-800 dark:text-slate-100">80%+ completion</strong> for robust interview confidence.</p>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-black whitespace-nowrap shrink-0 border ${
            completionPercentage >= 80
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30'
              : 'glass-inset text-slate-600 dark:text-slate-300'
          }`}>
            {completionPercentage >= 80 ? 'Ready' : 'In Progress'}
          </span>
        </div>
      </div>

      {/* Company Wise list progress */}
      <div className="glass-card rounded-2xl p-5 md:col-span-2 space-y-3" id="company-progress-board">
        <div className="flex items-center space-x-2 pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
          <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h5 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-widest font-mono">Company Readiness</h5>
        </div>
        <div className="space-y-3 overflow-y-auto max-h-[140px] pr-1">
          {companyStats.map(comp => (
            <div key={comp.id} className="space-y-1 block" id={`comp-progress-item-${comp.id}`}>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100">{comp.name}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {comp.completed} / {comp.total} completed ({comp.percentage}%)
                </span>
              </div>
              <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-indigo-600 dark:bg-indigo-500 h-1.5 rounded-full transition-all duration-500" 
                  style={{ width: `${comp.percentage}%` }}
                />
              </div>
            </div>
          ))}
          {companyStats.length === 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400 italic py-2">Select companies on Overview tab to see tracking.</p>
          )}
        </div>
      </div>

      {/* Category Wise progress */}
      <div className="glass-card rounded-2xl p-5 md:col-span-2 space-y-3" id="category-progress-board">
        <div className="flex items-center space-x-2 pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
          <BarChart2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h5 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-widest font-mono">Topic Mastery</h5>
        </div>
        <div className="space-y-3 overflow-y-auto max-h-[140px] pr-1">
          {categoryStats.map(cat => (
            <div key={cat.name} className="space-y-1 block" id={`cat-progress-item-${cat.name.replace(/\s+/g, '-')}`}>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100">{cat.name}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {cat.completed} / {cat.total} completed ({cat.percentage}%)
                </span>
              </div>
              <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    cat.percentage >= 100 ? 'bg-emerald-500' : 'bg-indigo-500/70 dark:bg-indigo-400/70'
                  }`} 
                  style={{ width: `${cat.percentage}%` }}
                />
              </div>
            </div>
          ))}
          {categoryStats.length === 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400 italic py-2">Loading categories...</p>
          )}
        </div>
      </div>
    </div>
  );
}
