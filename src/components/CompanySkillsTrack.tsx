import React from 'react';
import { 
  CheckCircle2, PlayCircle, HelpCircle, GraduationCap, 
  ExternalLink, Sparkles, AlertCircle, BookOpen, Star 
} from 'lucide-react';

export type SkillStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface CompanySkill {
  id: string;
  companyId: string;
  skillName: string;
  description: string;
  importanceLevel: 'High' | 'Medium' | 'Low';
  learningResources: string;
}

export interface StudentSkillProgress {
  userId: string;
  companyId: string;
  skillName: string;
  status: SkillStatus;
  updatedAt: string;
}

interface ReusableProgressProps {
  percentage: number;
  totalSkills: number;
  completedCount: number;
}

export function CompanyProgressBar({ percentage, totalSkills, completedCount }: ReusableProgressProps) {
  return (
    <div className="glass-panel rounded-2xl p-5 space-y-3" id="reusable-progress-tracker">
      <div className="flex justify-between items-center">
        <div className="space-y-0.5">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 font-mono tracking-wider">Preparation Status</span>
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-sans">Corporate Alignment Index</h4>
        </div>
        <div className="text-right">
          <span className="text-lg font-black text-indigo-700 dark:text-indigo-300 font-mono tabular-nums">{Math.round(percentage)}%</span>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium font-mono tabular-nums">
            {completedCount} of {totalSkills} Completed
          </p>
        </div>
      </div>

      {/* Progress Track line */}
      <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300/50 dark:border-slate-700/50 h-2.5 rounded-full overflow-hidden relative">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 dark:from-indigo-400 dark:to-indigo-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 font-semibold font-mono pt-1">
        <span className="flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
          Keep updating tasks to align roadmap metrics
        </span>
        {percentage === 100 ? (
          <span className="text-emerald-700 dark:text-emerald-300 font-bold flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
            <Sparkles className="w-3 h-3" /> Fully Prepared
          </span>
        ) : (
          <span className="tabular-nums">Targeting 100%</span>
        )}
      </div>
    </div>
  );
}

interface StatusBadgeProps {
  status: SkillStatus;
  onClick?: () => void;
  interactive?: boolean;
}

export function SkillStatusBadge({ status, onClick, interactive = false }: StatusBadgeProps) {
  const baseClasses = "px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center space-x-1.5 border whitespace-nowrap shrink-0 ";
  
  const statusStyles = {
    'Completed': "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20",
    'In Progress': "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25 hover:bg-indigo-500/20",
    'Not Started': "glass-inset text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600"
  };

  const statusIcons = {
    'Completed': <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />,
    'In Progress': <PlayCircle className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />,
    'Not Started': <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
  };

  return (
    <button
      type="button"
      disabled={!interactive}
      onClick={onClick}
      className={`${baseClasses} ${statusStyles[status]} ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
      id={`status-badge-toggle-${status.toLowerCase().replace(' ', '-')}`}
    >
      {statusIcons[status]}
      <span>{status}</span>
    </button>
  );
}

interface SkillCardProps {
  skill: CompanySkill;
  status: SkillStatus;
  onStatusChange: (newStatus: SkillStatus) => void;
}

export function SkillCard({ skill, status, onStatusChange }: SkillCardProps) {
  return (
    <div 
      className="glass-card glass-card-interactive rounded-2xl p-5 space-y-4 flex flex-col justify-between"
      id={`skill-card-${skill.id}`}
    >
      <div className="space-y-2.5">
        <div className="flex justify-between items-start gap-2">
          <div className="space-y-1">
            <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Required Competency</h4>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {skill.skillName}
            </h3>
          </div>
          
          <span className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
            skill.importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20' :
            skill.importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20' :
            'bg-slate-500/10 text-slate-600 dark:text-slate-300 border border-slate-500/20'
          }`}>
            {skill.importanceLevel} Priority
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
          {skill.description}
        </p>
      </div>

      <div className="space-y-3 pt-3 border-t border-slate-200/70 dark:border-slate-700/60">
        {/* Learning Resources */}
        {skill.learningResources && (
          <div className="glass-inset rounded-xl p-3 text-[11px] space-y-1.5">
            <span className="flex items-center gap-1.5 font-bold text-slate-500 dark:text-slate-400 font-mono text-[9px] uppercase tracking-wider">
              <BookOpen className="w-3 h-3 text-slate-400 dark:text-slate-500" /> Reference & Study Materials
            </span>
            <p className="text-slate-600 dark:text-slate-300 font-sans leading-normal font-medium">
              {skill.learningResources}
            </p>
          </div>
        )}

        {/* Change Progress state */}
        <div className="flex flex-wrap justify-between items-center gap-3">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider">Preparation STAGE:</span>
          
          <div className="flex items-center space-x-1" id="status-toggle-container">
            {(['Not Started', 'In Progress', 'Completed'] as const).map(option => {
              const active = status === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onStatusChange(option)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all border whitespace-nowrap shrink-0 cursor-pointer ${
                    active 
                      ? option === 'Completed' ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm' :
                        option === 'In Progress' ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm' :
                        'bg-slate-700 dark:bg-slate-600 border-slate-600 dark:border-slate-500 text-white shadow-sm'
                      : 'glass-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  id={`btn-${skill.id}-${option.toLowerCase().replace(' ', '-')}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
