import React, { useCallback, useEffect, useState } from 'react';
import { AirQualityCard } from './components/AirQualityCard';
import { DailyForecast } from './components/DailyForecast';
import { FavoritesPage } from './components/FavoritesPage';
import { HeroWeatherCard } from './components/HeroWeatherCard';
import { HourlyForecast } from './components/HourlyForecast';
import { ActivePage, NavigationBar } from './components/NavigationBar';
import { OutfitAndActivities } from './components/OutfitAndActivities';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SearchBar } from './components/SearchBar';
import { SearchPage } from './components/SearchPage';
import { SettingsModal } from './components/SettingsModal';
import { ShareWeatherModal } from './components/ShareWeatherModal';
import { WeatherAlertsBanner } from './components/WeatherAlertsBanner';
import { WeatherBackground } from './components/WeatherBackground';
import { WeatherLoadingState } from './components/WeatherLoadingState';
import { WeatherMap } from './components/WeatherMap';
import { WeatherMetricsGrid } from './components/WeatherMetricsGrid';
import { fetchWeatherData, getPopularCities, reverseGeocode } from './services/weatherApi';
import { FavoriteLocation, GeoLocation, UserSettings, WeatherData } from './types';

const DEFAULT_LOCATION: GeoLocation = {
  id: 1,
  name: 'London',
  country: 'United Kingdom',
  countryCode: 'GB',
  admin1: 'England',
  latitude: 51.5074,
  longitude: -0.1278,
  timezone: 'Europe/London',
};

const DEFAULT_SETTINGS: UserSettings = {
  tempUnit: 'celsius',
  windUnit: 'kmh',
  pressureUnit: 'hPa',
  precipUnit: 'mm',
  theme: 'system',
  autoRefresh: true,
  autoRefreshIntervalMinutes: 15,
};

export default function App() {
  // Settings & Theme
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('weather_user_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Effective dark mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (settings.theme === 'dark') return true;
    if (settings.theme === 'light') return false;
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync theme changes with document body / html class
  useEffect(() => {
    let dark = false;
    if (settings.theme === 'dark') {
      dark = true;
    } else if (settings.theme === 'light') {
      dark = false;
    } else {
      dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    setIsDarkMode(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Current active location
  const [currentLocation, setCurrentLocation] = useState<GeoLocation>(() => {
    try {
      const saved = localStorage.getItem('weather_current_location');
      return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  // Saved favorites
  const [favorites, setFavorites] = useState<FavoriteLocation[]>(() => {
    try {
      const saved = localStorage.getItem('weather_saved_favorites');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn(e);
    }
    // Default initial favorites
    return [
      { ...DEFAULT_LOCATION, savedAt: Date.now() },
      { id: 2, name: 'Tokyo', country: 'Japan', admin1: 'Tokyo', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo', savedAt: Date.now() },
      { id: 3, name: 'New York', country: 'United States', admin1: 'New York', latitude: 40.7128, longitude: -74.0060, timezone: 'America/New_York', savedAt: Date.now() },
    ];
  });

  // Weather data and load states
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Navigation & Modals
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);

  // Load weather for a given location
  const loadWeather = useCallback(async (loc: GeoLocation, force = false) => {
    if (force) setIsRefreshing(true);
    else setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await fetchWeatherData(loc, force);
      setWeatherData(data);
      setCurrentLocation(loc);
      try {
        localStorage.setItem('weather_current_location', JSON.stringify(loc));
      } catch (err) {
        console.warn('Could not save current location to localStorage:', err);
      }
    } catch (err: any) {
      console.error('Error fetching weather:', err);
      setErrorMessage(err.message || 'Failed to retrieve live weather data. Please try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Use browser geolocation API
  const handleUseCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const loc = await reverseGeocode(latitude, longitude);
          await loadWeather(loc, true);
          setActivePage('home');
        } catch (err) {
          console.error('Reverse geocoding error:', err);
          await loadWeather({
            name: 'Current Location',
            country: '',
            latitude,
            longitude,
            timezone: 'auto',
          }, true);
          setActivePage('home');
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.warn('Geolocation denied or error:', err);
        setIsLocating(false);
        if (err.code === 1) {
          // Permission denied - continue with current location
          console.info('Location permission denied; staying with selected city.');
        } else {
          setErrorMessage('Unable to determine your GPS location. You can search for your city directly.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, [loadWeather]);

  // Initial load
  useEffect(() => {
    // Attempt automatic geolocation once on fresh start if no saved preference, or load current location
    const hasDetectedBefore = localStorage.getItem('weather_has_detected_gps');
    if (!hasDetectedBefore && navigator.geolocation) {
      localStorage.setItem('weather_has_detected_gps', 'true');
      handleUseCurrentLocation();
    } else {
      loadWeather(currentLocation);
    }
  }, []);

  // Auto-refresh timer
  useEffect(() => {
    if (!settings.autoRefresh) return;
    const intervalMs = (settings.autoRefreshIntervalMinutes || 15) * 60 * 1000;
    const timer = setInterval(() => {
      if (currentLocation) {
        loadWeather(currentLocation, true);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [settings.autoRefresh, settings.autoRefreshIntervalMinutes, currentLocation, loadWeather]);

  // Toggle favorite location
  const handleToggleFavorite = (loc: GeoLocation) => {
    const isAlready = favorites.some((f) => f.latitude === loc.latitude && f.longitude === loc.longitude);
    let next: FavoriteLocation[];

    if (isAlready) {
      next = favorites.filter((f) => !(f.latitude === loc.latitude && f.longitude === loc.longitude));
    } else {
      const newFav: FavoriteLocation = {
        ...loc,
        cachedTemp: weatherData?.current.temperature,
        cachedCondition: weatherData?.current.conditionText,
        cachedWeatherCode: weatherData?.current.weatherCode,
        savedAt: Date.now(),
      };
      next = [newFav, ...favorites];
    }

    setFavorites(next);
    try {
      localStorage.setItem('weather_saved_favorites', JSON.stringify(next));
    } catch (e) {
      console.warn(e);
    }
  };

  const handleRemoveFavorite = (loc: GeoLocation) => {
    const next = favorites.filter((f) => !(f.latitude === loc.latitude && f.longitude === loc.longitude));
    setFavorites(next);
    try {
      localStorage.setItem('weather_saved_favorites', JSON.stringify(next));
    } catch (e) {
      console.warn(e);
    }
  };

  const handleSelectLocation = (loc: GeoLocation) => {
    loadWeather(loc);
    setActivePage('home');
  };

  const handleUpdateSettings = (updated: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...updated };
      try {
        localStorage.setItem('weather_user_settings', JSON.stringify(next));
      } catch (e) {
        console.warn(e);
      }
      return next;
    });
  };

  const handleToggleTempUnit = () => {
    handleUpdateSettings({
      tempUnit: settings.tempUnit === 'celsius' ? 'fahrenheit' : 'celsius',
    });
  };

  const handleToggleTheme = () => {
    handleUpdateSettings({
      theme: isDarkMode ? 'light' : 'dark',
    });
  };

  const isCurrentFavorite = Boolean(
    weatherData &&
    favorites.some(
      (f) =>
        Math.abs(f.latitude - weatherData.location.latitude) < 0.05 &&
        Math.abs(f.longitude - weatherData.location.longitude) < 0.05
    )
  );

  return (
    <div className={`min-h-screen relative flex flex-col ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Dynamic Animated Background */}
      {weatherData && (
        <WeatherBackground
          weatherCode={weatherData.current.weatherCode}
          isDay={weatherData.current.isDay}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Top and Mobile Navigation Bar */}
      <NavigationBar
        activePage={activePage}
        onSelectPage={(page) => setActivePage(page)}
        tempUnit={settings.tempUnit}
        onToggleTempUnit={handleToggleTempUnit}
        theme={settings.theme}
        onToggleTheme={handleToggleTheme}
        onOpenSettings={() => setIsSettingsOpen(true)}
        favoritesCount={favorites.length}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
        {/* Global Live Weather Search Bar in Preview */}
        <div className="mb-6">
          <SearchBar
            onSelectLocation={handleSelectLocation}
            onUseCurrentLocation={handleUseCurrentLocation}
            isLocating={isLocating}
            currentLocationName={weatherData?.location.name}
          />
        </div>

        {/* Loading skeleton / Error state */}
        {isLoading && !weatherData ? (
          <WeatherLoadingState />
        ) : errorMessage && !weatherData ? (
          <WeatherLoadingState
            error={errorMessage}
            onRetry={() => loadWeather(currentLocation, true)}
            onSelectDefault={() => loadWeather(DEFAULT_LOCATION, true)}
          />
        ) : weatherData ? (
          <>
            {/* VIEW 1: HOME DASHBOARD */}
            {activePage === 'home' && (
              <div className="space-y-6">
                {/* Weather Alerts Banner */}
                {weatherData.alerts && weatherData.alerts.length > 0 && (
                  <WeatherAlertsBanner alerts={weatherData.alerts} />
                )}

                {/* Hero Weather Card */}
                <HeroWeatherCard
                  weather={weatherData}
                  tempUnit={settings.tempUnit}
                  isFavorite={isCurrentFavorite}
                  isRefreshing={isRefreshing}
                  onToggleFavorite={handleToggleFavorite}
                  onRefresh={() => loadWeather(currentLocation, true)}
                  onOpenShare={() => setIsShareOpen(true)}
                />

                {/* 24-Hour Timeline */}
                <HourlyForecast
                  hourly={weatherData.hourly}
                  tempUnit={settings.tempUnit}
                  windUnit={settings.windUnit}
                />

                {/* Weather Key Metrics Grid */}
                <WeatherMetricsGrid
                  weather={weatherData}
                  tempUnit={settings.tempUnit}
                  windUnit={settings.windUnit}
                  pressureUnit={settings.pressureUnit}
                />

                {/* 2-Column Section: 7-Day Quick Preview & Clothing / Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7">
                    <DailyForecast
                      daily={weatherData.daily}
                      tempUnit={settings.tempUnit}
                      windUnit={settings.windUnit}
                    />
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    <OutfitAndActivities weather={weatherData} />

                    {weatherData.airQuality && (
                      <AirQualityCard airQuality={weatherData.airQuality} />
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 2: 7-DAY FORECAST DETAILED */}
            {activePage === 'forecast' && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">
                      Detailed 7-Day Meteorological Forecast
                    </h2>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Comprehensive temperature bands, precipitation probabilities, and atmospheric indices for {weatherData.location.name}
                    </p>
                  </div>
                </div>

                <DailyForecast
                  daily={weatherData.daily}
                  tempUnit={settings.tempUnit}
                  windUnit={settings.windUnit}
                />

                <HourlyForecast
                  hourly={weatherData.hourly}
                  tempUnit={settings.tempUnit}
                  windUnit={settings.windUnit}
                />
              </div>
            )}

            {/* VIEW 3: INTERACTIVE RADAR & TEMPERATURE MAP */}
            {activePage === 'map' && (
              <div className="space-y-6 max-w-5xl mx-auto">
                <WeatherMap
                  location={weatherData.location}
                  currentTemp={weatherData.current.temperature}
                  tempUnit={settings.tempUnit}
                  isDarkMode={isDarkMode}
                  onSelectCoordinates={async (lat, lon) => {
                    const loc = await reverseGeocode(lat, lon);
                    loadWeather(loc);
                  }}
                />
              </div>
            )}

            {/* VIEW 4: AIR QUALITY & POLLEN */}
            {activePage === 'air' && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <AirQualityCard airQuality={weatherData.airQuality} />

                {/* Key Metrics */}
                <WeatherMetricsGrid
                  weather={weatherData}
                  tempUnit={settings.tempUnit}
                  windUnit={settings.windUnit}
                  pressureUnit={settings.pressureUnit}
                />
              </div>
            )}

            {/* VIEW 5: FAVORITES */}
            {activePage === 'favorites' && (
              <FavoritesPage
                favorites={favorites}
                tempUnit={settings.tempUnit}
                onSelectLocation={handleSelectLocation}
                onRemoveFavorite={handleRemoveFavorite}
                onOpenSearch={() => setActivePage('search')}
              />
            )}

            {/* VIEW 6: SEARCH & EXPLORE */}
            {activePage === 'search' && (
              <SearchPage
                onSelectLocation={handleSelectLocation}
                onUseCurrentLocation={handleUseCurrentLocation}
                isLocating={isLocating}
              />
            )}
          </>
        ) : null}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Share Weather Modal */}
      {weatherData && (
        <ShareWeatherModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          weather={weatherData}
          tempUnit={settings.tempUnit}
        />
      )}

      {/* Offline Status Badge */}
      <OfflineIndicator />
    </div>
  );
}
