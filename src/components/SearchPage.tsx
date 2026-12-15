import React, { useEffect, useState } from 'react';
import { Clock, Globe2, Loader2, MapPin, Navigation, Search, Trash2, X } from 'lucide-react';
import { getPopularCities, searchLocations } from '../services/weatherApi';
import { GeoLocation } from '../types';

interface SearchPageProps {
  onSelectLocation: (location: GeoLocation) => void;
  onUseCurrentLocation: () => void;
  isLocating: boolean;
}

export const SearchPage: React.FC<SearchPageProps> = ({
  onSelectLocation,
  onUseCurrentLocation,
  isLocating,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState<GeoLocation[]>(() => {
    try {
      const saved = localStorage.getItem('weather_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const popularCities = getPopularCities();

  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const found = await searchLocations(query);
        setResults(found);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (loc: GeoLocation) => {
    // Add to recent searches
    const updated = [loc, ...recentSearches.filter((r) => r.name !== loc.name || r.country !== loc.country)].slice(0, 8);
    setRecentSearches(updated);
    try {
      localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save recent search:', e);
    }

    onSelectLocation(loc);
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('weather_recent_searches');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (results.length > 0) {
      handleSelect(results[0]);
      return;
    }

    setIsSearching(true);
    try {
      const found = await searchLocations(trimmed);
      if (found.length > 0) {
        handleSelect(found[0]);
      }
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div id="search-explore-view" className="space-y-6 max-w-4xl mx-auto">
      {/* Search Bar Input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-slate-400" />
          <input
            id="city-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city name, state, or country (e.g. Kyoto, Vancouver, Cairo)..."
            className="w-full pl-12 pr-28 py-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-base font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
            autoFocus
          />
          <div className="absolute right-3 flex items-center gap-1.5">
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            {isSearching && (
              <Loader2 className="w-4 h-4 text-sky-500 animate-spin mr-1" />
            )}
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-sm transition-all"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Geolocation Button */}
      <button
        id="btn-use-gps-location"
        onClick={onUseCurrentLocation}
        disabled={isLocating}
        className="w-full p-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-sky-500/25 transition-all cursor-pointer disabled:opacity-60"
      >
        <Navigation className={`w-5 h-5 ${isLocating ? 'animate-spin' : ''}`} />
        <span>{isLocating ? 'Detecting Your Exact GPS Location...' : 'Use My Current Location'}</span>
      </button>

      {/* Search Results */}
      {query.trim().length >= 2 && (
        <div className="p-4 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 pb-2 border-b border-slate-100 dark:border-slate-800">
            {isSearching ? 'Searching...' : `Search Results (${results.length})`}
          </div>

          {results.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80 mt-2">
              {results.map((item, idx) => (
                <button
                  key={`${item.latitude}-${item.longitude}-${idx}`}
                  onClick={() => handleSelect(item)}
                  className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        {[item.admin1, item.country].filter(Boolean).join(', ')}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-semibold text-sky-500">View Weather →</span>
                </button>
              ))}
            </div>
          ) : !isSearching ? (
            <div className="p-8 text-center text-slate-400">
              <p className="text-sm">No locations found for "{query}".</p>
              <p className="text-xs mt-1">Please try checking your spelling or search for a nearby major city.</p>
            </div>
          ) : null}
        </div>
      )}

      {/* Recent Searches */}
      {recentSearches.length > 0 && !query && (
        <div className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Recent Searches
              </h3>
            </div>

            <button
              onClick={clearRecent}
              className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear History
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {recentSearches.map((item, idx) => (
              <button
                key={`recent-${idx}`}
                onClick={() => onSelectLocation(item)}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 text-left flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div className="truncate">
                    <div className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">
                      {item.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">{item.country}</div>
                  </div>
                </div>
                <span className="text-xs text-sky-500 font-bold ml-2">Select</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popular Global Destinations */}
      {!query && (
        <div className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Globe2 className="w-4 h-4 text-sky-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Popular Global Cities
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {popularCities.map((city) => (
              <button
                key={city.id}
                onClick={() => onSelectLocation(city)}
                className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 hover:bg-sky-50 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 hover:border-sky-300 dark:hover:border-sky-600 text-left transition-all cursor-pointer group"
              >
                <div className="font-extrabold text-sm text-slate-900 dark:text-white font-display group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {city.name}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {city.country}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
