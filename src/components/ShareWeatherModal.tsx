import React, { useState } from 'react';
import { Check, Copy, Share2, Sparkles, X } from 'lucide-react';
import { TempUnit, WeatherData } from '../types';
import { formatTemp } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface ShareWeatherModalProps {
  isOpen: boolean;
  onClose: () => void;
  weather: WeatherData;
  tempUnit: TempUnit;
}

export const ShareWeatherModal: React.FC<ShareWeatherModalProps> = ({
  isOpen,
  onClose,
  weather,
  tempUnit,
}) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;

  const { location, current } = weather;

  const shareText = `🌦️ Current Weather in ${location.name}, ${location.country}:
🌡️ Temp: ${formatTemp(current.temperature, tempUnit)} (Feels like ${formatTemp(current.apparentTemperature, tempUnit)})
☁️ Condition: ${current.conditionText}
📊 High/Low: ${formatTemp(current.tempMax, tempUnit)} / ${formatTemp(current.tempMin, tempUnit)}
💧 Humidity: ${current.humidity}% | 🌧️ Rain Chance: ${current.precipitationProbability}%
💨 Wind: ${Math.round(current.windSpeed)} km/h | ☀️ UV Index: ${current.uvIndex.toFixed(1)}
Checked via Weather App`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy share text:', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Weather in ${location.name}`,
          text: shareText,
        });
      } catch (err) {
        console.warn('Native share canceled:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-sky-500" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white font-display">
              Share Weather Report
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Share Card Preview */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-xl shadow-sky-500/20 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 opacity-20 pointer-events-none">
            <WeatherIcon code={current.weatherCode} className="w-40 h-40" />
          </div>

          <div className="relative z-10">
            <div className="text-xs uppercase font-extrabold tracking-widest text-sky-100">
              Live Weather Snapshot
            </div>
            <div className="text-2xl font-black font-display mt-1">{location.name}</div>
            <div className="text-xs text-sky-100">
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </div>

            <div className="flex items-center justify-between mt-4">
              <div>
                <div className="text-4xl font-black font-display">
                  {formatTemp(current.temperature, tempUnit)}
                </div>
                <div className="text-xs font-semibold text-sky-100 mt-0.5">
                  {current.conditionText}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20">
                <WeatherIcon code={current.weatherCode} className="w-10 h-10" />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-sky-100 font-medium">
              <span>H: {formatTemp(current.tempMax, tempUnit)} / L: {formatTemp(current.tempMin, tempUnit)}</span>
              <span>Rain: {current.precipitationProbability}%</span>
              <span>Humidity: {current.humidity}%</span>
            </div>
          </div>
        </div>

        {/* Formatted Text Preview */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs font-mono text-slate-600 dark:text-slate-300 max-h-32 overflow-y-auto whitespace-pre-wrap">
          {shareText}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopy}
            className="py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handleNativeShare}
            className="py-3 rounded-xl bg-sky-500 hover:bg-sky-600 font-bold text-xs text-white flex items-center justify-center gap-2 shadow-md shadow-sky-500/25 transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
