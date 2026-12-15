import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Compass,
  Globe2,
  History,
  Loader2,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { getPopularCities, searchLocations } from '../services/weatherApi';
import { GeoLocation } from '../types';

interface SearchBarProps {
  onSelectLocation: (location: GeoLocation) => void;
  onUseCurrentLocation?: () => void;
  isLocating?: boolean;
  currentLocationName?: string;
  className?: string;
  autoFocus?: boolean;
  compact?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  onUseCurrentLocation,
  isLocating = false,
  currentLocationName,
  className = '',
  autoFocus = false,
  compact = false,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Recent searches saved in localStorage
  const [recentSearches, setRecentSearches] = useState<GeoLocation[]>(() => {
    try {
      const saved = localStorage.getItem('weather_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const popularCities = getPopularCities();

  // Handle clicking outside to close autocomplete dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced live geocoding search
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length < 2) {
      setResults([]);
      setIsSearching(false);
      setSelectedIndex(-1);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const found = await searchLocations(trimmed);
        setResults(found);
        setSelectedIndex(found.length > 0 ? 0 : -1);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // When a location is selected
  const handleSelectLocation = (loc: GeoLocation) => {
    // Add to recent searches
    const updated = [
      loc,
      ...recentSearches.filter((r) => r.name !== loc.name || r.country !== loc.country),
    ].slice(0, 8);

    setRecentSearches(updated);
    try {
      localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save recent search:', e);
    }

    setQuery('');
    setIsOpen(false);
    setSelectedIndex(-1);
    onSelectLocation(loc);
  };

  // Immediate Enter-key submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    // 1. If user currently highlighted an option in dropdown
    if (selectedIndex >= 0 && results[selectedIndex]) {
      handleSelectLocation(results[selectedIndex]);
      return;
    }

    // 2. If results already exist, select first one
    if (results.length > 0) {
      handleSelectLocation(results[0]);
      return;
    }

    // 3. Otherwise perform immediate lookup
    setIsSearching(true);
    try {
      const found = await searchLocations(trimmed);
      if (found.length > 0) {
        handleSelectLocation(found[0]);
      }
    } catch (err) {
      console.error('Immediate search failed:', err);
    } finally {
      setIsSearching(false);
    }
  };

  // Keyboard navigation inside dropdown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setSelectedIndex((prev) => {
        const total = results.length > 0 ? results.length : recentSearches.length;
        if (total === 0) return -1;
        return prev < total - 1 ? prev + 1 : 0;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) return;
      setSelectedIndex((prev) => {
        const total = results.length > 0 ? results.length : recentSearches.length;
        if (total === 0) return -1;
        return prev > 0 ? prev - 1 : total - 1;
      });
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const clearRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    try {
      localStorage.removeItem('weather_recent_searches');
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Search Bar Form */}
      <form onSubmit={handleSubmit} className="relative z-30 flex items-center gap-2">
        <div className="relative flex-1 flex items-center shadow-lg shadow-slate-900/5 dark:shadow-black/20 rounded-2xl">
          {/* Search Icon */}
          <div className="absolute left-4 pointer-events-none text-slate-400 dark:text-slate-500 flex items-center justify-center">
            {isSearching ? (
              <Loader2 className="w-5 h-5 text-sky-500 animate-spin" />
            ) : (
              <Search className="w-5 h-5 text-sky-500/80" />
            )}
          </div>

          {/* Main Search Input */}
          <input
            ref={inputRef}
            id="global-weather-search-input"
            type="text"
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search any city, state, or country (e.g. Tokyo, Paris, New York, India)..."
            className={`w-full pl-12 pr-28 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all ${
              compact ? 'py-2.5 text-sm' : 'py-3.5 md:py-4 text-sm md:text-base'
            }`}
          />

          {/* Right Input Actions */}
          <div className="absolute right-2.5 flex items-center gap-1.5">
            {/* Clear button */}
            {query && (
              <button
                type="button"
                id="search-clear-query-btn"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  setIsOpen(false);
                  inputRef.current?.focus();
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Clear input"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* GPS Locate Me Button */}
            {onUseCurrentLocation && (
              <button
                type="button"
                id="search-locate-gps-btn"
                onClick={onUseCurrentLocation}
                disabled={isLocating}
                className="p-2 rounded-xl text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200/60 dark:border-sky-800/60 hover:bg-sky-100 dark:hover:bg-sky-900/80 transition-all flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50"
                title="Use current GPS location"
              >
                {isLocating ? (
                  <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">GPS</span>
              </button>
            )}
          </div>
        </div>

        {/* Explicit Search Button */}
        <button
          type="submit"
          id="search-submit-btn"
          className={`shrink-0 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold shadow-md shadow-sky-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
            compact ? 'px-4 py-2.5 text-xs' : 'px-5 md:px-6 py-3.5 md:py-4 text-xs md:text-sm'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Get Weather</span>
        </button>
      </form>

      {/* Quick Suggestion Chips */}
      {!compact && (
        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto no-scrollbar py-0.5 text-xs">
          <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <TrendingUp className="w-3 h-3 text-sky-500" />
            Popular:
          </span>
          {[
            { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, tz: 'Asia/Tokyo' },
            { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, tz: 'Europe/London' },
            { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
            { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris' },
            { name: 'New Delhi', country: 'India', lat: 28.6139, lon: 77.209, tz: 'Asia/Kolkata' },
            { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney' },
            { name: 'Dubai', country: 'UAE', lat: 25.2048, lon: 55.2708, tz: 'Asia/Dubai' },
            { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, tz: 'Asia/Singapore' },
          ].map((city) => (
            <button
              key={city.name}
              type="button"
              id={`quick-chip-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() =>
                handleSelectLocation({
                  name: city.name,
                  country: city.country,
                  latitude: city.lat,
                  longitude: city.lon,
                  timezone: city.tz,
                })
              }
              className="px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-slate-800/80 hover:bg-sky-50 dark:hover:bg-sky-950/60 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 border border-slate-200/80 dark:border-slate-700/80 hover:border-sky-300 dark:hover:border-sky-700 shrink-0 font-medium transition-all cursor-pointer flex items-center gap-1"
            >
              <span>{city.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Autocomplete Dropdown Popup */}
      {isOpen && (
        <div
          id="search-autocomplete-dropdown"
          className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {/* Results List */}
          {results.length > 0 ? (
            <div className="py-2 max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
              <div className="px-4 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Matching Locations ({results.length})</span>
                <span className="text-[10px] text-slate-400 lowercase font-normal">Press Enter to select</span>
              </div>
              {results.map((loc, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={`${loc.name}-${loc.latitude}-${loc.longitude}-${idx}`}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`p-2 rounded-xl shrink-0 ${
                          isSelected
                            ? 'bg-sky-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-sm truncate flex items-center gap-1.5">
                          <span>{loc.name}</span>
                          {loc.countryCode && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase font-mono font-bold">
                              {loc.countryCode}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 ml-3">
                      <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                        View Weather →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : query.trim().length >= 2 && !isSearching ? (
            /* No Results Found */
            <div className="p-6 text-center">
              <Globe2 className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                No matching location found
              </div>
              <p className="text-xs text-slate-400 mt-1">
                We couldn't find &quot;{query}&quot;. Try searching with a major city or country name.
              </p>
            </div>
          ) : (
            /* Default Empty State: Recent Searches & Quick Options */
            <div className="p-3 divide-y divide-slate-100 dark:divide-slate-800/60 max-h-80 overflow-y-auto">
              {recentSearches.length > 0 && (
                <div className="pb-3">
                  <div className="px-3 py-1.5 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5" /> Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearRecent}
                      className="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 lowercase font-medium transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {recentSearches.map((rec, idx) => (
                      <button
                        key={`recent-${rec.name}-${rec.latitude}-${idx}`}
                        type="button"
                        onClick={() => handleSelectLocation(rec)}
                        className="w-full px-3 py-2 rounded-xl text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer text-xs"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="font-semibold truncate">{rec.name}</span>
                          <span className="text-slate-400 truncate">{rec.country}</span>
                        </div>
                        <span className="text-[10px] text-sky-500 font-bold shrink-0">Select</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Destinations */}
              <div className={recentSearches.length > 0 ? 'pt-3' : ''}>
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Top Global Cities
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1">
                  {popularCities.slice(0, 6).map((city) => (
                    <button
                      key={`top-${city.name}`}
                      type="button"
                      onClick={() => handleSelectLocation(city)}
                      className="px-3 py-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer text-xs flex items-center gap-2"
                    >
                      <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                      <div className="truncate">
                        <div className="font-semibold truncate">{city.name}</div>
                        <div className="text-[10px] text-slate-400 truncate">{city.country}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
