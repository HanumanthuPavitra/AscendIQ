import React from 'react';

export default function DashboardSkeleton() {
  return (
    <div className="space-y-8 text-slate-400" id="dashboard-loading-skeleton">
      
      {/* 1. Header Row Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/70 dark:border-slate-800/70 pb-6">
        <div className="space-y-2 w-full max-w-sm">
          <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-lg w-3/4"></div>
          <div className="h-4 bg-slate-200/60 dark:bg-slate-800/60 animate-shimmer rounded-lg w-1/2"></div>
        </div>
        <div className="h-9 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-xl w-32 shrink-0"></div>
      </div>

      {/* 2. Welcome & General Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Welcome Card Box Skeleton */}
        <div className="md:col-span-8 glass-card rounded-3xl p-6 space-y-4">
          <div className="space-y-2">
            <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/4"></div>
            <div className="h-6 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-2/3"></div>
          </div>
          <div className="space-y-2 pt-2">
            <div className="h-3 bg-slate-200/60 dark:bg-slate-800/60 animate-shimmer rounded w-full"></div>
            <div className="h-3 bg-slate-200/60 dark:bg-slate-800/60 animate-shimmer rounded w-5/6"></div>
          </div>
        </div>

        {/* Resume status block skeleton */}
        <div className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/3"></div>
            <div className="h-6 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-3/4"></div>
          </div>
          <div className="h-8 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-xl w-full"></div>
        </div>

      </div>

      {/* 3. Core Analytical Block Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Left 2/3 Area - Readiness, Companies & Roles */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          
          {/* Readiness scorecard skeleton */}
          <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200/60 dark:border-slate-800/60 pb-4">
              <div className="h-5 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/3"></div>
              <div className="h-6 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-24"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-4 flex justify-center">
                <div className="w-28 h-28 rounded-full bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer flex items-center justify-center">
                  <div className="w-18 h-18 rounded-full bg-white/85 dark:bg-slate-900/85"></div>
                </div>
              </div>
              <div className="sm:col-span-8 space-y-3">
                <div className="h-5 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-3.5 bg-slate-200/60 dark:bg-slate-800/60 animate-shimmer rounded w-full"></div>
                  <div className="h-3.5 bg-slate-200/60 dark:bg-slate-800/60 animate-shimmer rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Targets Block (Companies & Roles) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Companies skeleton */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/2"></div>
              <div className="flex flex-wrap gap-2">
                <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-16"></div>
                <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-20"></div>
                <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-14"></div>
              </div>
            </div>
            
            {/* Roles skeleton */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/2"></div>
              <div className="flex flex-wrap gap-2">
                <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-24"></div>
                <div className="h-7 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded-full w-28"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Right 1/3 Area - Missing Skills & Actions */}
        <div className="space-y-6 md:space-y-8">
          
          {/* Missing Skills list skeleton */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-2/3"></div>
            <div className="space-y-3 pt-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glass-inset flex justify-between items-center p-2.5 rounded-xl">
                  <div className="flex items-center space-x-2 w-3/4">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300/80 dark:bg-slate-700/80"></div>
                    <div className="h-3.5 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-5/6"></div>
                  </div>
                  <div className="h-5 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-10"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended actions skeleton */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="h-4 bg-slate-200/70 dark:bg-slate-800/80 animate-shimmer rounded w-1/2"></div>
            <div className="space-y-3 pt-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-inset h-14 rounded-xl animate-shimmer"></div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
