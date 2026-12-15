import React from 'react';
import { Bookmark, BookmarkCheck, MapPin, RefreshCw, Share2, Sparkles } from 'lucide-react';
import { GeoLocation, TempUnit, WeatherData } from '../types';
import { formatTemp, getWeatherCondition } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface HeroWeatherCardProps {
  weather: WeatherData;
  tempUnit: TempUnit;
  isFavorite: boolean;
  isRefreshing: boolean;
  onToggleFavorite: (location: GeoLocation) => void;
  onRefresh: () => void;
  onOpenShare: () => void;
}

export const HeroWeatherCard: React.FC<HeroWeatherCardProps> = ({
  weather,
  tempUnit,
  isFavorite,
  isRefreshing,
  onToggleFavorite,
  onRefresh,
  onOpenShare,
}) => {
  const { current, location } = weather;
  const condition = getWeatherCondition(current.weatherCode, current.isDay);

  // Time formatter for current location
  const formattedTime = new Intl.DateTimeFormat([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  return (
    <div
      id="hero-weather-card"
      className="relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/40 p-6 md:p-8 transition-all duration-300"
    >
      {/* Decorative gradient glow on card edge */}
      <div
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none bg-gradient-to-br ${condition.bgGradientDay}`}
      />

      {/* Top action header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
              {location.name}
            </h1>
            <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-toggle-favorite"
            onClick={() => onToggleFavorite(location)}
            className={`p-2.5 rounded-xl border transition-all ${
              isFavorite
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-500 dark:bg-amber-400/20 dark:border-amber-400/40'
                : 'bg-slate-100/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-amber-500'
            }`}
            title={isFavorite ? 'Remove from saved favorites' : 'Save location to favorites'}
            aria-label="Toggle favorite"
          >
            {isFavorite ? <BookmarkCheck className="w-4 h-4 fill-current" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <button
            id="btn-share-weather"
            onClick={onOpenShare}
            className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 hover:border-sky-300 transition-all"
            title="Share weather report"
            aria-label="Share weather"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            id="btn-refresh-weather"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 hover:border-sky-300 transition-all disabled:opacity-50"
            title="Refresh current weather data"
            aria-label="Refresh weather data"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-sky-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Temperature and Condition Display */}
      <div className="relative z-10 mt-6 grid grid-cols-1 md:grid-cols-12 items-center gap-6">
        <div className="md:col-span-7 flex flex-col items-start">
          <div className="flex items-baseline gap-4">
            <span className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 dark:text-white font-display">
              {formatTemp(current.temperature, tempUnit)}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Feels like
              </span>
              <span className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-200">
                {formatTemp(current.apparentTemperature, tempUnit)}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              {current.conditionText}
            </span>

            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              H: <span className="font-bold">{formatTemp(current.tempMax, tempUnit)}</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              L: <span className="font-bold">{formatTemp(current.tempMin, tempUnit)}</span>
            </span>

            {current.precipitationProbability > 0 && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-500/20">
                🌧 {current.precipitationProbability}% Rain Chance
              </span>
            )}
          </div>
        </div>

        {/* Large Condition Icon & Atmosphere */}
        <div className="md:col-span-5 flex flex-col items-start md:items-end justify-center">
          <div className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-100/70 to-slate-200/50 dark:from-slate-800/60 dark:to-slate-900/60 border border-slate-200/60 dark:border-slate-700/60 shadow-inner flex items-center justify-center">
            <WeatherIcon
              code={current.weatherCode}
              isDay={current.isDay}
              className="w-20 h-20 md:w-24 md:h-24 drop-shadow-md animate-float-slow"
            />
          </div>
          <span className="mt-2 text-xs font-medium text-slate-400 dark:text-slate-500 text-right">
            Local time: {formattedTime}
          </span>
        </div>
      </div>
    </div>
  );
};
