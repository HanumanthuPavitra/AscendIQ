import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, ArrowUpRight, ChevronRight, GraduationCap } from 'lucide-react';
import { CompanySkill } from '../types';

interface SkillsCardProps {
  companyId: string;
  skills: CompanySkill[];
}

export default function SkillsCard({ companyId, skills }: SkillsCardProps) {
  const navigate = useNavigate();
  const topFiveSkills = skills.slice(0, 5);

  const handleNavigate = () => {
    navigate(`/companies/${companyId}/skills`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="glass-card glass-card-interactive rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden"
      id={`skills-nav-card-${companyId}`}
    >
      {/* Decorative hover gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-colors"></div>

      <div className="space-y-6 relative z-10">
        {/* Header Section */}
        <div className="flex items-start justify-between border-b border-slate-200/70 dark:border-slate-800/70 pb-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/25 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0 group-hover:scale-105 transition-transform">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">Required Skills</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-medium uppercase tracking-wider">Technical Syllabus</p>
            </div>
          </div>
          <span className="glass-pill px-2.5 py-1 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold rounded-lg shrink-0 tabular-nums whitespace-nowrap">
            {skills.length} Total
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
          Identify core tech proficiencies, frameworks, testing competencies, and syllabus outlines assessed during hiring filters.
        </p>

        {/* Top 5 Preview List */}
        <div className="space-y-3">
          <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono block">
            Top Skills Preview
          </span>
          {topFiveSkills.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 italic pl-1">No target skills listed for this company profile.</p>
          ) : (
            <div className="space-y-2">
              {topFiveSkills.map((skill, idx) => (
                <div 
                  key={skill.id || idx} 
                  className="flex items-center justify-between glass-inset p-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-300/70 dark:hover:border-indigo-500/40 transition-colors"
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/15 dark:bg-indigo-500/25 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="truncate text-slate-800 dark:text-slate-100 font-sans font-medium">{skill.skillName}</span>
                  </div>
                  {skill.importanceLevel && (
                    <span className={`text-[9px] font-mono font-bold uppercase shrink-0 px-1.5 py-0.5 rounded border whitespace-nowrap ${
                      skill.importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30' :
                      skill.importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30' :
                      'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30'
                    }`}>
                      {skill.importanceLevel}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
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
          id="btn-explore-skills-action"
        >
          <span>Explore Skills</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        
        {/* Navigation Indicator Icon */}
        <div className="w-8 h-8 rounded-full glass-inset flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:border-indigo-300/70 dark:group-hover:border-indigo-500/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-all shrink-0">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
