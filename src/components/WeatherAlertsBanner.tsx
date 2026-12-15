import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, ChevronDown, ChevronUp, Info, X } from 'lucide-react';
import { WeatherAlert } from '../types';

interface WeatherAlertsBannerProps {
  alerts: WeatherAlert[];
}

export const WeatherAlertsBanner: React.FC<WeatherAlertsBannerProps> = ({ alerts }) => {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const activeAlerts = alerts.filter((a) => !dismissedIds.has(a.id));
  if (activeAlerts.length === 0) return null;

  const toggleExpand = (id: string) => {
    const next = new Set(expandedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedIds(next);
  };

  const dismiss = (id: string) => {
    const next = new Set(dismissedIds);
    next.add(id);
    setDismissedIds(next);
  };

  return (
    <div className="space-y-3">
      {activeAlerts.map((alert) => {
        const isExpanded = expandedIds.has(alert.id);
        const isSevere = alert.severity === 'severe';
        const isWarning = alert.severity === 'warning';

        return (
          <div
            key={alert.id}
            id={`weather-alert-${alert.id}`}
            className={`rounded-2xl p-4 border transition-all ${
              isSevere
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-200'
                : isWarning
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200'
                : 'bg-sky-500/10 border-sky-500/30 text-sky-900 dark:text-sky-200'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`p-1.5 rounded-lg flex-shrink-0 mt-0.5 ${
                    isSevere
                      ? 'bg-rose-500 text-white'
                      : isWarning
                      ? 'bg-amber-500 text-white'
                      : 'bg-sky-500 text-white'
                  }`}
                >
                  {isSevere ? (
                    <AlertCircle className="w-4 h-4" />
                  ) : isWarning ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Info className="w-4 h-4" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{alert.headline}</span>
                    <span
                      className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full ${
                        isSevere
                          ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300'
                          : isWarning
                          ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                          : 'bg-sky-500/20 text-sky-600 dark:text-sky-300'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-xs mt-1 text-slate-700 dark:text-slate-300">
                    {alert.description}
                  </p>

                  {isExpanded && alert.instruction && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-200/50 dark:border-slate-700/50 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <strong>Recommended Action:</strong> {alert.instruction}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {alert.instruction && (
                  <button
                    onClick={() => toggleExpand(alert.id)}
                    className="p-1 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                    title={isExpanded ? 'Hide safety instructions' : 'View safety instructions'}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                )}

                <button
                  onClick={() => dismiss(alert.id)}
                  className="p-1 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  title="Dismiss notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
