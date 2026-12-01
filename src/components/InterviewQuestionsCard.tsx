import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, ArrowUpRight, ChevronRight } from 'lucide-react';
import { InterviewQuestion } from '../data/seedInterviewQuestions';

interface InterviewQuestionsCardProps {
  companyId: string;
  questions: InterviewQuestion[];
}

export default function InterviewQuestionsCard({ companyId, questions }: InterviewQuestionsCardProps) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/companies/${companyId}/interview-questions`);
  };

  // Helper to normalize and count questions in each target category precisely as requested
  const getCategoryCount = (groupName: string) => {
    return questions.filter(q => {
      const cat = q.category?.toLowerCase() || '';
      if (groupName === 'DSA') {
        return cat === 'dsa';
      }
      if (groupName === 'Technical') {
        return ['programming', 'databases', 'operating systems', 'computer networks', 'company specific'].includes(cat) || 
               (!['dsa', 'system design', 'behavioral', 'hr questions'].includes(cat));
      }
      if (groupName === 'System Design') {
        return cat === 'system design';
      }
      if (groupName === 'Behavioral') {
        return cat === 'behavioral';
      }
      if (groupName === 'HR') {
        return cat.includes('hr') || cat.includes('human') || cat === 'hr questions';
      }
      return false;
    }).length;
  };

  const categoriesToShow = [
    { name: 'DSA', desc: 'Algorithms & Structures' },
    { name: 'Technical', desc: 'Syllabus Core & Concepts' },
    { name: 'System Design', desc: 'Scalable System Scopes' },
    { name: 'Behavioral', desc: 'Leadership & Situations' },
    { name: 'HR', desc: 'Cultural Fit & Identity' }
  ];

  return (
    <div 
      onClick={handleNavigate}
      className="glass-card glass-card-interactive hover:border-amber-300/70 dark:hover:border-amber-500/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden"
      id={`questions-nav-card-${companyId}`}
    >
      {/* Decorative hover gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full filter blur-2xl pointer-events-none group-hover:bg-amber-500/20 transition-colors"></div>

      <div className="space-y-6 relative z-10">
        {/* Header Section */}
        <div className="flex items-start justify-between border-b border-slate-200/70 dark:border-slate-800/70 pb-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-200/70 dark:border-amber-500/25 text-amber-600 dark:text-amber-400 rounded-xl shrink-0 group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">Interview Q&As</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-medium uppercase tracking-wider">Candidate Assessments</p>
            </div>
          </div>
          <span className="glass-pill px-2.5 py-1 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold rounded-lg shrink-0 tabular-nums whitespace-nowrap">
            {questions.length} Items
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
          Study categorized actual interview problem reconstructions, coding expectations, and cultural expectations.
        </p>

        {/* Categories checklist preview */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono block">
            Available Categories
          </span>
          <div className="grid grid-cols-1 gap-1.5">
            {categoriesToShow.map((catSpec) => {
              const count = getCategoryCount(catSpec.name);
              return (
                <div 
                  key={catSpec.name} 
                  className="flex items-center justify-between glass-inset p-2.5 rounded-xl hover:border-amber-300/60 dark:hover:border-amber-500/35 transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{catSpec.name}</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 font-medium truncate font-sans">{catSpec.desc}</p>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md tabular-nums whitespace-nowrap shrink-0 border ${
                    count > 0
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-300/70 dark:border-amber-500/30'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border-slate-200/70 dark:border-slate-700/60'
                  }`}>
                    {count} {count === 1 ? 'Q' : 'Qs'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-slate-200/70 dark:border-slate-800/70 mt-6 flex items-center justify-between relative z-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNavigate();
          }}
          className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
          id="btn-prepare-interviews-action"
        >
          <span>Prepare for Interviews</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        
        {/* Navigation Indicator Icon */}
        <div className="w-8 h-8 rounded-full glass-inset flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:border-amber-300/70 dark:group-hover:border-amber-500/40 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-all shrink-0">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
