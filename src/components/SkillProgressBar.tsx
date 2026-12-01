import React from 'react';

interface SkillProgressBarProps {
  percentage: number;
  heightClass?: string;
  id?: string;
}

export default function SkillProgressBar({ percentage, heightClass = 'h-1.5', id }: SkillProgressBarProps) {
  // Clamp between 0 and 100
  const clampedPercentage = Math.max(0, Math.min(100, percentage));

  return (
    <div id={id} className="w-full space-y-1">
      <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
        <div
          className={`bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300 ease-out ${heightClass}`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
    </div>
  );
}
