import React, { useState } from 'react';
import {
  Bike,
  Camera,
  CheckCircle2,
  Coffee,
  Footprints,
  Layers,
  Sparkles,
  Sun,
  Umbrella,
  Utensils,
} from 'lucide-react';
import { WeatherData } from '../types';
import { getActivityRecommendations, getClothingRecommendations } from '../utils/weather';

interface OutfitAndActivitiesProps {
  weather: WeatherData;
}

export const OutfitAndActivities: React.FC<OutfitAndActivitiesProps> = ({ weather }) => {
  const [activeTab, setActiveTab] = useState<'outfit' | 'activities'>('outfit');
  const clothing = getClothingRecommendations(weather.current);
  const activities = getActivityRecommendations(weather.current);

  const getActivityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return <Footprints className="w-5 h-5" />;
      case 'Bike':
        return <Bike className="w-5 h-5" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Camera':
        return <Camera className="w-5 h-5" />;
      case 'Coffee':
        return <Coffee className="w-5 h-5" />;
      default:
        return <Sun className="w-5 h-5" />;
    }
  };

  const getScoreBadge = (score: string) => {
    switch (score) {
      case 'ideal':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            Ideal
          </span>
        );
      case 'good':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            Good
          </span>
        );
      case 'fair':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            Fair
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            Poor
          </span>
        );
    }
  };

  return (
    <div
      id="outfit-activities-card"
      className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm"
    >
      {/* Tab toggle */}
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('outfit')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'outfit'
                ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            What to Wear
          </button>

          <button
            onClick={() => setActiveTab('activities')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'activities'
                ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Activity Advice
          </button>
        </div>

        <span className="text-xs text-slate-400 hidden sm:inline">
          {activeTab === 'outfit' ? 'Smart wardrobe planner' : 'Outdoor conditions score'}
        </span>
      </div>

      {/* Outfit View */}
      {activeTab === 'outfit' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-sky-50 dark:bg-slate-800/60 border border-sky-100 dark:border-slate-700/60">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {clothing.summary}
            </p>
            {clothing.warningNote && (
              <p className="text-xs font-medium text-amber-600 dark:text-amber-400 mt-1">
                ⚠️ {clothing.warningNote}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Clothing layers */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Recommended Layers
              </span>
              <ul className="space-y-2">
                {clothing.layers.map((layer, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accessories & Footwear */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Accessories & Footwear
              </span>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {clothing.accessories.map((acc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>{acc}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span>{clothing.footwear}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick status reminders */}
          <div className="flex flex-wrap gap-2 pt-1">
            {clothing.umbrellaNeeded ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Umbrella className="w-3.5 h-3.5" /> Umbrella strongly recommended
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                No umbrella needed today
              </span>
            )}

            {clothing.sunscreenNeeded && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Sun className="w-3.5 h-3.5" /> Apply SPF Sunscreen
              </span>
            )}
          </div>
        </div>
      )}

      {/* Activities View */}
      {activeTab === 'activities' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activities.map((act) => (
            <div
              key={act.id}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start gap-3"
            >
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm border border-slate-200/60 dark:border-slate-700/60">
                {getActivityIcon(act.iconName)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {act.title}
                  </span>
                  {getScoreBadge(act.score)}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {act.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
