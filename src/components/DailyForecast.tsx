import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Droplets, Sun, Sunrise, Sunset, Wind } from 'lucide-react';
import { DailyForecastItem, TempUnit, WindUnit } from '../types';
import { formatTemp, formatWind } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface DailyForecastProps {
  daily: DailyForecastItem[];
  tempUnit: TempUnit;
  windUnit: WindUnit;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily, tempUnit, windUnit }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (!daily || daily.length === 0) return null;

  // Calculate week min and max to render proportional temperature range bars
  const weekMin = Math.min(...daily.map((d) => d.tempMin));
  const weekMax = Math.max(...daily.map((d) => d.tempMax));
  const totalRange = weekMax - weekMin || 1;

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div
      id="daily-forecast-container"
      className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
            7-Day Forecast
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Weekly Outlook
        </span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
        {daily.map((day, idx) => {
          const isExpanded = expandedIndex === idx;
          // Calculate bar offsets
          const leftPercent = ((day.tempMin - weekMin) / totalRange) * 100;
          const widthPercent = Math.max(12, ((day.tempMax - day.tempMin) / totalRange) * 100);

          return (
            <div key={day.date} className="py-3 first:pt-0 last:pb-0">
              <button
                onClick={() => toggleExpand(idx)}
                className="w-full flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/50 p-2 rounded-xl transition-colors cursor-pointer"
              >
                {/* Day name & date */}
                <div className="w-24 flex-shrink-0">
                  <div className="font-bold text-sm text-slate-900 dark:text-white font-display">
                    {day.dayName}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {new Date(day.date + 'T12:00:00').toLocaleDateString([], {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>

                {/* Condition icon & label */}
                <div className="flex items-center gap-2 w-32 flex-shrink-0">
                  <WeatherIcon code={day.weatherCode} className="w-6 h-6 flex-shrink-0" />
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate">
                    {day.conditionText}
                  </span>
                </div>

                {/* Rain probability */}
                <div className="w-14 flex items-center gap-1 text-xs">
                  {day.precipitationProbability > 10 ? (
                    <span className="text-blue-500 font-semibold flex items-center gap-0.5">
                      <Droplets className="w-3.5 h-3.5" />
                      {day.precipitationProbability}%
                    </span>
                  ) : (
                    <span className="text-slate-300 dark:text-slate-600 text-[11px]">0%</span>
                  )}
                </div>

                {/* Proportional Temperature Range Bar */}
                <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[200px]">
                  <span className="text-xs font-bold text-slate-500 w-9 text-right font-display">
                    {formatTemp(day.tempMin, tempUnit)}
                  </span>

                  <div className="relative flex-1 h-2 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-400"
                      style={{
                        left: `${Math.max(0, leftPercent)}%`,
                        width: `${Math.min(100 - leftPercent, widthPercent)}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-bold text-slate-900 dark:text-white w-9 font-display">
                    {formatTemp(day.tempMax, tempUnit)}
                  </span>
                </div>

                {/* Mobile temp preview */}
                <div className="sm:hidden text-right">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {formatTemp(day.tempMax, tempUnit)}
                  </span>
                  <span className="text-xs text-slate-400 ml-1">
                    {formatTemp(day.tempMin, tempUnit)}
                  </span>
                </div>

                {/* Expand toggle icon */}
                <div className="text-slate-400 pl-1">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Expandable day detailed drawer */}
              {isExpanded && (
                <div className="mt-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Wind className="w-4 h-4 text-cyan-500" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Max Wind</div>
                      <div className="font-bold">{formatWind(day.windSpeedMax, windUnit)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Max UV Index</div>
                      <div className="font-bold">{day.uvIndexMax.toFixed(1)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Sunrise className="w-4 h-4 text-amber-500" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Sunrise</div>
                      <div className="font-bold">{day.sunrise}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Sunset className="w-4 h-4 text-orange-500" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Sunset</div>
                      <div className="font-bold">{day.sunset}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
