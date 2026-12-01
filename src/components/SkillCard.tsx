import React from 'react';
import { Clock, Sparkles, BookOpen, Code2 } from 'lucide-react';
import { CompanySkill } from '../types';
import ResourceCard from './ResourceCard';
import SkillProgressBar from './SkillProgressBar';

interface SkillCardProps {
  skill: CompanySkill;
  completedResources: string[]; // List of completed resource titles for this skill
  onResourceToggle: (resourceTitle: string, resourceType: 'Learn' | 'Practice') => void;
  id?: string;
}

export default function SkillCard({ skill, completedResources, onResourceToggle, id }: SkillCardProps) {
  const { skillName, description, importanceLevel, learningResources, practiceResources, estimatedHours } = skill;

  // Calculate percentage dynamically from completed resources
  const totalResourcesCount = (learningResources?.length || 0) + (practiceResources?.length || 0);
  const completedCount = completedResources.filter(title => 
    learningResources?.some(r => r.title === title) || practiceResources?.some(r => r.title === title)
  ).length;

  const percentage = totalResourcesCount > 0 ? Math.round((completedCount / totalResourcesCount) * 100) : 0;

  return (
    <div
      id={id || `skill-card-${skill.id}`}
      className="glass-card glass-card-interactive rounded-2xl p-5 space-y-4 flex flex-col justify-between"
    >
      <div className="space-y-3">
        {/* Card Header: Type Badge, Priority Indicator, and Hours */}
        <div className="flex justify-between items-start gap-2">
          <div className="space-y-1">
            <span className="text-[10px] font-bold font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest block">
              Syllabus Competency
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {skillName}
            </h3>
          </div>

          <span className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded shrink-0 whitespace-nowrap border ${
            importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30' :
            importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30' :
            'glass-inset text-slate-600 dark:text-slate-300'
          }`}>
            {importanceLevel} Priority
          </span>
        </div>

        {/* Skill Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
          {description}
        </p>

        {/* Metadata info: estimated duration */}
        {estimatedHours && (
          <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 dark:text-slate-300 font-mono tracking-wide glass-inset px-2.5 py-1 rounded-lg w-fit tabular-nums">
            <Clock className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>EST. INVESTMENT: {estimatedHours} HOURS</span>
          </div>
        )}

        {/* Two separate sections: Learn and Practice */}
        <div className="space-y-4 pt-2">
          {/* Learn Section */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Learn & Study</span>
            </span>
            {!learningResources || learningResources.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
            ) : (
              <div className="space-y-2">
                {learningResources.map((res, index) => {
                  const isCompleted = completedResources.includes(res.title);
                  return (
                    <ResourceCard
                      key={index}
                      title={res.title}
                      url={res.url}
                      type="Learn"
                      isCompleted={isCompleted}
                      onToggle={() => onResourceToggle(res.title, 'Learn')}
                      id={`res-learn-${skill.id}-${index}`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Practice Section */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Practice Gaps</span>
            </span>
            {!practiceResources || practiceResources.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
            ) : (
              <div className="space-y-2">
                {practiceResources.map((res, index) => {
                  const isCompleted = completedResources.includes(res.title);
                  return (
                    <ResourceCard
                      key={index}
                      title={res.title}
                      url={res.url}
                      type="Practice"
                      isCompleted={isCompleted}
                      onToggle={() => onResourceToggle(res.title, 'Practice')}
                      id={`res-practice-${skill.id}-${index}`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Metrics Indicator and SkillProgressBar */}
      <div className="border-t border-slate-200/70 dark:border-slate-800/70 pt-3 mt-4 space-y-2 shrink-0">
        <div className="flex items-center justify-between text-[10px] font-bold font-mono">
          <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">Skill Completion:</span>
          <span className={`${percentage === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'} flex items-center gap-1 tabular-nums`}>
            {percentage === 100 && <Sparkles className="w-3 h-3 text-amber-500" />}
            {percentage}% COMPLETE ({completedCount}/{totalResourcesCount})
          </span>
        </div>
        <SkillProgressBar percentage={percentage} id={`skill-progress-${skill.id}`} />
      </div>
    </div>
  );
}
