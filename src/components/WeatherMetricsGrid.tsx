import React from 'react';
import {
  Compass,
  Droplets,
  Eye,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
  Thermometer,
  Umbrella,
  Wind,
} from 'lucide-react';
import { PressureUnit, TempUnit, WeatherData, WindUnit } from '../types';
import { formatPressure, formatTemp, formatWind, getUVDescription, getWindDirection } from '../utils/weather';

interface WeatherMetricsGridProps {
  weather: WeatherData;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  pressureUnit: PressureUnit;
}

export const WeatherMetricsGrid: React.FC<WeatherMetricsGridProps> = ({
  weather,
  tempUnit,
  windUnit,
  pressureUnit,
}) => {
  const { current } = weather;
  const uv = getUVDescription(current.uvIndex);
  const windDir = getWindDirection(current.windDirection);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* 1. Humidity */}
      <div
        id="metric-humidity"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Humidity</span>
          <Droplets className="w-4 h-4 text-blue-500" />
        </div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
          {current.humidity}%
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          The dew point is {formatTemp(current.dewPoint, tempUnit)}
        </p>
      </div>

      {/* 2. Wind Speed & Direction */}
      <div
        id="metric-wind"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Wind</span>
          <Wind className="w-4 h-4 text-cyan-500" />
        </div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
          {formatWind(current.windSpeed, windUnit)}
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Compass className="w-3.5 h-3.5 text-slate-400" />
          <span>{windDir} ({current.windDirection}°)</span>
          {current.windGusts > current.windSpeed && (
            <span className="text-slate-400">· Gusts {formatWind(current.windGusts, windUnit)}</span>
          )}
        </div>
      </div>

      {/* 3. UV Index */}
      <div
        id="metric-uv-index"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">UV Index</span>
          <Sun className="w-4 h-4 text-amber-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
            {current.uvIndex.toFixed(1)}
          </span>
          <span className={`text-xs font-bold ${uv.color}`}>
            {uv.text}
          </span>
        </div>
        {/* UV meter visual bar */}
        <div className="mt-2 w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500"
            style={{ width: `${Math.min(100, (current.uvIndex / 12) * 100)}%` }}
          />
        </div>
      </div>

      {/* 4. Atmospheric Pressure */}
      <div
        id="metric-pressure"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Pressure</span>
          <Gauge className="w-4 h-4 text-indigo-500" />
        </div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
          {formatPressure(current.pressure, pressureUnit)}
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {current.pressure > 1013 ? 'High pressure system' : 'Low pressure system'}
        </p>
      </div>

      {/* 5. Visibility */}
      <div
        id="metric-visibility"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Visibility</span>
          <Eye className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
          {current.visibility.toFixed(1)} km
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {current.visibility >= 10 ? 'Crystal clear atmospheric range' : 'Reduced optical clarity'}
        </p>
      </div>

      {/* 6. Precipitation Chance */}
      <div
        id="metric-precipitation"
        className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Precipitation</span>
          <Umbrella className="w-4 h-4 text-blue-500" />
        </div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display">
          {current.precipitationProbability}%
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {current.precipitation > 0 ? `${current.precipitation} mm expected today` : 'No precipitation detected'}
        </p>
      </div>

      {/* 7. Sunrise & Sunset */}
      <div
        id="metric-sun-cycle"
        className="col-span-2 p-5 rounded-2xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/70 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider">Sun Cycle</span>
          <Thermometer className="w-4 h-4 text-orange-500" />
        </div>

        <div className="grid grid-cols-2 gap-4 my-auto">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
              <Sunrise className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-medium">Sunrise</span>
              <div className="text-lg font-bold text-slate-800 dark:text-white">
                {current.sunrise}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500">
              <Sunset className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-medium">Sunset</span>
              <div className="text-lg font-bold text-slate-800 dark:text-white">
                {current.sunset}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 text-xs text-slate-400 dark:text-slate-500 text-center">
          {current.isDay ? 'Currently daylight hours' : 'Currently nighttime'}
        </div>
      </div>
    </div>
  );
};
