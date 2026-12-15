import React, { useState } from 'react';
import { Clock, Droplets, Wind } from 'lucide-react';
import { HourlyForecastItem, TempUnit, WindUnit } from '../types';
import { formatTemp, formatWind } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  hourly: HourlyForecastItem[];
  tempUnit: TempUnit;
  windUnit: WindUnit;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly, tempUnit, windUnit }) => {
  const [selectedHour, setSelectedHour] = useState<HourlyForecastItem | null>(hourly[0] || null);

  if (!hourly || hourly.length === 0) return null;

  return (
    <div
      id="hourly-forecast-container"
      className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-sky-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
            Hourly Forecast
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Next 24 Hours
        </span>
      </div>

      {/* Horizontal scroll rail */}
      <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scroll-smooth focus:outline-none">
        {hourly.map((item, index) => {
          const isSelected = selectedHour?.timestamp === item.timestamp;
          return (
            <button
              key={`${item.time}-${index}`}
              onClick={() => setSelectedHour(item)}
              className={`flex-shrink-0 flex flex-col items-center justify-between py-3 px-3.5 rounded-2xl transition-all cursor-pointer min-w-[76px] ${
                isSelected
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 scale-105'
                  : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60'
              }`}
            >
              <span
                className={`text-xs font-bold ${
                  isSelected ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.time}
              </span>

              <div className="my-2">
                <WeatherIcon
                  code={item.weatherCode}
                  isDay={item.isDay}
                  className="w-7 h-7"
                />
              </div>

              <span className="text-sm font-extrabold font-display">
                {formatTemp(item.temperature, tempUnit)}
              </span>

              {/* Rain chance pill */}
              <div className="mt-1.5 flex items-center gap-0.5 text-[10px] font-semibold">
                <Droplets
                  className={`w-3 h-3 ${
                    isSelected
                      ? 'text-sky-100'
                      : item.precipitationProbability > 30
                      ? 'text-blue-500'
                      : 'text-slate-400 opacity-60'
                  }`}
                />
                <span
                  className={
                    isSelected
                      ? 'text-sky-100'
                      : item.precipitationProbability > 30
                      ? 'text-blue-500 font-bold'
                      : 'text-slate-400'
                  }
                >
                  {item.precipitationProbability}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Hour Details Inspector */}
      {selectedHour && (
        <div className="mt-4 p-3.5 rounded-2xl bg-sky-50/60 dark:bg-slate-800/40 border border-sky-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sky-700 dark:text-sky-400">
              {selectedHour.time}:
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {selectedHour.conditionText}
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
            <span>
              Feels like:{' '}
              <strong className="text-slate-900 dark:text-white">
                {formatTemp(selectedHour.apparentTemperature, tempUnit)}
              </strong>
            </span>
            <span className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-cyan-500" />
              {formatWind(selectedHour.windSpeed, windUnit)}
            </span>
            <span>
              UV:{' '}
              <strong className="text-slate-900 dark:text-white">
                {selectedHour.uvIndex.toFixed(0)}
              </strong>
            </span>
            <span>
              Humidity:{' '}
              <strong className="text-slate-900 dark:text-white">
                {selectedHour.humidity}%
              </strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
