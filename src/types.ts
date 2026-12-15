export interface GeoLocation {
  id?: number;
  name: string;
  country: string;
  countryCode?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  isDay: boolean;
  weatherCode: number;
  conditionText: string;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  cloudCover: number;
  precipitation: number;
  precipitationProbability: number;
  dewPoint: number;
  tempMax: number;
  tempMin: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyForecastItem {
  time: string;
  timestamp: number;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  conditionText: string;
  precipitationProbability: number;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  uvIndex: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string;
  dayName: string;
  weatherCode: number;
  conditionText: string;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  precipitationSum: number;
  windSpeedMax: number;
  uvIndexMax: number;
  sunrise: string;
  sunset: string;
}

export interface AirQualityData {
  aqiUs: number;
  aqiEu: number;
  category: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  categoryColor: string;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
  pollen: {
    alder?: number;
    birch?: number;
    grass?: number;
    mugwort?: number;
    olive?: number;
    ragweed?: number;
  };
}

export interface WeatherAlert {
  id: string;
  severity: 'info' | 'warning' | 'severe';
  headline: string;
  description: string;
  instruction?: string;
  validUntil?: string;
}

export interface WeatherData {
  location: GeoLocation;
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  airQuality?: AirQualityData;
  alerts: WeatherAlert[];
  fetchedAt: number;
}

export type TempUnit = 'celsius' | 'fahrenheit';
export type WindUnit = 'kmh' | 'mph' | 'ms';
export type PressureUnit = 'hPa' | 'inHg';
export type PrecipitationUnit = 'mm' | 'inch';
export type ThemeMode = 'dark' | 'light' | 'system';

export interface UserSettings {
  tempUnit: TempUnit;
  windUnit: WindUnit;
  pressureUnit: PressureUnit;
  precipUnit: PrecipitationUnit;
  theme: ThemeMode;
  autoRefresh: boolean;
  autoRefreshIntervalMinutes: number;
}

export interface FavoriteLocation extends GeoLocation {
  cachedTemp?: number;
  cachedCondition?: string;
  cachedWeatherCode?: number;
  savedAt: number;
}

export interface ActivityRecommendation {
  id: string;
  title: string;
  category: 'sports' | 'leisure' | 'travel';
  score: 'ideal' | 'good' | 'fair' | 'poor';
  reason: string;
  iconName: string;
}

export interface ClothingRecommendation {
  summary: string;
  layers: string[];
  accessories: string[];
  footwear: string;
  umbrellaNeeded: boolean;
  sunscreenNeeded: boolean;
  warningNote?: string;
}
