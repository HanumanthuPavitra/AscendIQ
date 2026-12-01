import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="inline-flex items-center space-x-2 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 select-none mb-4 glass-pill px-3.5 py-1.5 rounded-full" aria-label="Breadcrumbs">
      <Link 
        to="/student/dashboard" 
        className="flex items-center hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
      >
        <Home className="w-3.5 h-3.5 shrink-0" />
      </Link>
      
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
            {isLast || !item.path ? (
              <span className="text-slate-900 dark:text-slate-100 font-sans font-bold truncate max-w-[150px] sm:max-w-xs">
                {item.label}
              </span>
            ) : (
              <Link 
                to={item.path} 
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hover:underline"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
