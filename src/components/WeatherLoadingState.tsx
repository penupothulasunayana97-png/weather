import React from 'react';
import { AlertCircle, CloudOff, RefreshCw } from 'lucide-react';

interface WeatherLoadingStateProps {
  error?: string | null;
  onRetry?: () => void;
  onSelectDefault?: () => void;
}

export const WeatherLoadingState: React.FC<WeatherLoadingStateProps> = ({
  error,
  onRetry,
  onSelectDefault,
}) => {
  if (error) {
    return (
      <div className="p-8 md:p-12 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-rose-200 dark:border-rose-900/40 text-center max-w-lg mx-auto shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-4">
          <CloudOff className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
          Weather Data Unavailable
        </h3>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6 leading-relaxed">
          {error}
        </p>
        <div className="flex items-center justify-center gap-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs md:text-sm shadow-md shadow-sky-500/25 flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
          )}

          {onSelectDefault && (
            <button
              onClick={onSelectDefault}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs md:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Load London Default
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-pulse">
      {/* Hero Skeleton */}
      <div className="h-64 rounded-3xl bg-slate-200/70 dark:bg-slate-800/60" />

      {/* Metrics Grid Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
          />
        ))}
      </div>

      {/* Hourly Skeleton */}
      <div className="h-44 rounded-3xl bg-slate-200/70 dark:bg-slate-800/60" />

      {/* 7-Day Skeleton */}
      <div className="h-72 rounded-3xl bg-slate-200/70 dark:bg-slate-800/60" />
    </div>
  );
};
