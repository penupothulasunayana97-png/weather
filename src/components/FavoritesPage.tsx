import React, { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, MapPin, Plus, Trash2 } from 'lucide-react';
import { fetchWeatherData } from '../services/weatherApi';
import { FavoriteLocation, GeoLocation, TempUnit } from '../types';
import { formatTemp } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface FavoritesPageProps {
  favorites: FavoriteLocation[];
  tempUnit: TempUnit;
  onSelectLocation: (location: GeoLocation) => void;
  onRemoveFavorite: (location: GeoLocation) => void;
  onOpenSearch: () => void;
}

interface FavoriteCardState {
  [key: string]: {
    temp?: number;
    weatherCode?: number;
    condition?: string;
    high?: number;
    low?: number;
    loading: boolean;
  };
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favorites,
  tempUnit,
  onSelectLocation,
  onRemoveFavorite,
  onOpenSearch,
}) => {
  const [cardsState, setCardsState] = useState<FavoriteCardState>({});

  // Pre-load live weather data for favorite cards
  useEffect(() => {
    favorites.forEach((fav) => {
      const key = `${fav.latitude.toFixed(2)},${fav.longitude.toFixed(2)}`;
      if (cardsState[key]) return;

      setCardsState((prev) => ({
        ...prev,
        [key]: { loading: true },
      }));

      fetchWeatherData(fav)
        .then((res) => {
          setCardsState((prev) => ({
            ...prev,
            [key]: {
              temp: res.current.temperature,
              weatherCode: res.current.weatherCode,
              condition: res.current.conditionText,
              high: res.current.tempMax,
              low: res.current.tempMin,
              loading: false,
            },
          }));
        })
        .catch(() => {
          setCardsState((prev) => ({
            ...prev,
            [key]: { loading: false },
          }));
        });
    });
  }, [favorites]);

  return (
    <div id="favorites-view" className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">
            Saved Favorite Locations
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Instant meteorological monitoring for your key destinations
          </p>
        </div>

        <button
          id="btn-add-favorite-location"
          onClick={onOpenSearch}
          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs md:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Location
        </button>
      </div>

      {favorites.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No saved locations yet
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2 mb-6">
            Keep track of multiple cities around the world. Bookmark your home town, vacation destinations, or places your loved ones live.
          </p>
          <button
            onClick={onOpenSearch}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs md:text-sm font-bold shadow-md shadow-sky-500/25 cursor-pointer"
          >
            Explore & Search Cities
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((fav) => {
            const key = `${fav.latitude.toFixed(2)},${fav.longitude.toFixed(2)}`;
            const weather = cardsState[key];

            return (
              <div
                key={`fav-${fav.name}-${fav.latitude}`}
                className="group relative p-5 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-sky-300 dark:hover:border-sky-600 transition-all flex flex-col justify-between"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div
                    onClick={() => onSelectLocation(fav)}
                    className="cursor-pointer flex-1"
                  >
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {fav.name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {[fav.admin1, fav.country].filter(Boolean).join(', ')}
                    </p>
                  </div>

                  <button
                    onClick={() => onRemoveFavorite(fav)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
                    title="Remove from favorites"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Weather Display */}
                <div
                  onClick={() => onSelectLocation(fav)}
                  className="mt-6 flex items-center justify-between cursor-pointer"
                >
                  <div>
                    {weather?.temp !== undefined ? (
                      <div className="text-3xl font-black text-slate-900 dark:text-white font-display">
                        {formatTemp(weather.temp, tempUnit)}
                      </div>
                    ) : (
                      <div className="h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
                    )}

                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                      {weather?.condition || (weather?.loading ? 'Loading...' : 'Current')}
                    </div>
                  </div>

                  {weather?.weatherCode !== undefined && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60">
                      <WeatherIcon code={weather.weatherCode} className="w-8 h-8" />
                    </div>
                  )}
                </div>

                {/* Bottom high/low badge */}
                {weather?.high !== undefined && weather?.low !== undefined && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      H: <strong className="text-slate-800 dark:text-slate-200">{formatTemp(weather.high, tempUnit)}</strong> / L: <strong className="text-slate-800 dark:text-slate-200">{formatTemp(weather.low, tempUnit)}</strong>
                    </span>

                    <span className="text-[11px] font-bold text-sky-500 group-hover:underline">
                      Open Outlook →
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
