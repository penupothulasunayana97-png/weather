import { AirQualityData, CurrentWeather, DailyForecastItem, GeoLocation, HourlyForecastItem, WeatherData } from '../types';
import { detectSevereAlerts, getAirQualityLevel, getWeatherCondition } from '../utils/weather';

const DEFAULT_CITIES: GeoLocation[] = [
  { id: 1, name: 'London', country: 'United Kingdom', countryCode: 'GB', admin1: 'England', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London' },
  { id: 2, name: 'New York', country: 'United States', countryCode: 'US', admin1: 'New York', latitude: 40.7128, longitude: -74.0060, timezone: 'America/New_York' },
  { id: 3, name: 'Tokyo', country: 'Japan', countryCode: 'JP', admin1: 'Tokyo', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo' },
  { id: 4, name: 'Paris', country: 'France', countryCode: 'FR', admin1: 'Île-de-France', latitude: 48.8566, longitude: 2.3522, timezone: 'Europe/Paris' },
  { id: 5, name: 'Sydney', country: 'Australia', countryCode: 'AU', admin1: 'New South Wales', latitude: -33.8688, longitude: 151.2093, timezone: 'Australia/Sydney' },
  { id: 6, name: 'San Francisco', country: 'United States', countryCode: 'US', admin1: 'California', latitude: 37.7749, longitude: -122.4194, timezone: 'America/Los_Angeles' },
  { id: 7, name: 'Singapore', country: 'Singapore', countryCode: 'SG', admin1: 'Singapore', latitude: 1.3521, longitude: 103.8198, timezone: 'Asia/Singapore' },
  { id: 8, name: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', admin1: 'Dubai', latitude: 25.2048, longitude: 55.2708, timezone: 'Asia/Dubai' },
];

export function getPopularCities(): GeoLocation[] {
  return DEFAULT_CITIES;
}

// In-memory cache for API requests (10-minute cache)
const CACHE_TTL_MS = 10 * 60 * 1000;
const weatherCache = new Map<string, { data: WeatherData; timestamp: number }>();

const COUNTRY_CAPITALS: Record<string, GeoLocation> = {
  'india': { id: 9001, name: 'New Delhi', country: 'India', countryCode: 'IN', admin1: 'Delhi', latitude: 28.6139, longitude: 77.2090, timezone: 'Asia/Kolkata' },
  'united states': { id: 9002, name: 'Washington, D.C.', country: 'United States', countryCode: 'US', admin1: 'District of Columbia', latitude: 38.8951, longitude: -77.0364, timezone: 'America/New_York' },
  'usa': { id: 9002, name: 'Washington, D.C.', country: 'United States', countryCode: 'US', admin1: 'District of Columbia', latitude: 38.8951, longitude: -77.0364, timezone: 'America/New_York' },
  'united kingdom': { id: 9003, name: 'London', country: 'United Kingdom', countryCode: 'GB', admin1: 'England', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London' },
  'uk': { id: 9003, name: 'London', country: 'United Kingdom', countryCode: 'GB', admin1: 'England', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London' },
  'japan': { id: 9004, name: 'Tokyo', country: 'Japan', countryCode: 'JP', admin1: 'Tokyo', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo' },
  'france': { id: 9005, name: 'Paris', country: 'France', countryCode: 'FR', admin1: 'Île-de-France', latitude: 48.8566, longitude: 2.3522, timezone: 'Europe/Paris' },
  'germany': { id: 9006, name: 'Berlin', country: 'Germany', countryCode: 'DE', admin1: 'Berlin', latitude: 52.5200, longitude: 13.4050, timezone: 'Europe/Berlin' },
  'canada': { id: 9007, name: 'Ottawa', country: 'Canada', countryCode: 'CA', admin1: 'Ontario', latitude: 45.4215, longitude: -75.6972, timezone: 'America/Toronto' },
  'australia': { id: 9008, name: 'Sydney', country: 'Australia', countryCode: 'AU', admin1: 'New South Wales', latitude: -33.8688, longitude: 151.2093, timezone: 'Australia/Sydney' },
  'china': { id: 9009, name: 'Beijing', country: 'China', countryCode: 'CN', admin1: 'Beijing', latitude: 39.9042, longitude: 116.4074, timezone: 'Asia/Shanghai' },
  'brazil': { id: 9010, name: 'Brasília', country: 'Brazil', countryCode: 'BR', admin1: 'Federal District', latitude: -15.7975, longitude: -47.8919, timezone: 'America/Sao_Paulo' },
  'russia': { id: 9011, name: 'Moscow', country: 'Russia', countryCode: 'RU', admin1: 'Moscow', latitude: 55.7558, longitude: 37.6173, timezone: 'Europe/Moscow' },
  'italy': { id: 9012, name: 'Rome', country: 'Italy', countryCode: 'IT', admin1: 'Lazio', latitude: 41.9028, longitude: 12.4964, timezone: 'Europe/Rome' },
  'spain': { id: 9013, name: 'Madrid', country: 'Spain', countryCode: 'ES', admin1: 'Madrid', latitude: 40.4168, longitude: -3.7038, timezone: 'Europe/Madrid' },
  'mexico': { id: 9014, name: 'Mexico City', country: 'Mexico', countryCode: 'MX', admin1: 'CDMX', latitude: 19.4326, longitude: -99.1332, timezone: 'America/Mexico_City' },
  'south korea': { id: 9015, name: 'Seoul', country: 'South Korea', countryCode: 'KR', admin1: 'Seoul', latitude: 37.5665, longitude: 126.9780, timezone: 'Asia/Seoul' },
  'korea': { id: 9015, name: 'Seoul', country: 'South Korea', countryCode: 'KR', admin1: 'Seoul', latitude: 37.5665, longitude: 126.9780, timezone: 'Asia/Seoul' },
  'uae': { id: 9016, name: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', admin1: 'Dubai', latitude: 25.2048, longitude: 55.2708, timezone: 'Asia/Dubai' },
  'united arab emirates': { id: 9016, name: 'Abu Dhabi', country: 'United Arab Emirates', countryCode: 'AE', admin1: 'Abu Dhabi', latitude: 24.4539, longitude: 54.3773, timezone: 'Asia/Dubai' },
  'singapore': { id: 9017, name: 'Singapore', country: 'Singapore', countryCode: 'SG', admin1: 'Singapore', latitude: 1.3521, longitude: 103.8198, timezone: 'Asia/Singapore' },
  'egypt': { id: 9018, name: 'Cairo', country: 'Egypt', countryCode: 'EG', admin1: 'Cairo', latitude: 30.0444, longitude: 31.2357, timezone: 'Africa/Cairo' },
  'south africa': { id: 9019, name: 'Cape Town', country: 'South Africa', countryCode: 'ZA', admin1: 'Western Cape', latitude: -33.9249, longitude: 18.4241, timezone: 'Africa/Johannesburg' },
  'turkey': { id: 9020, name: 'Istanbul', country: 'Turkey', countryCode: 'TR', admin1: 'Istanbul', latitude: 41.0082, longitude: 28.9784, timezone: 'Europe/Istanbul' },
  'indonesia': { id: 9021, name: 'Jakarta', country: 'Indonesia', countryCode: 'ID', admin1: 'Jakarta', latitude: -6.2088, longitude: 106.8456, timezone: 'Asia/Jakarta' },
  'switzerland': { id: 9022, name: 'Zurich', country: 'Switzerland', countryCode: 'CH', admin1: 'Zurich', latitude: 47.3769, longitude: 8.5417, timezone: 'Europe/Zurich' },
  'netherlands': { id: 9023, name: 'Amsterdam', country: 'Netherlands', countryCode: 'NL', admin1: 'North Holland', latitude: 52.3676, longitude: 4.9041, timezone: 'Europe/Amsterdam' },
  'sweden': { id: 9024, name: 'Stockholm', country: 'Sweden', countryCode: 'SE', admin1: 'Stockholm', latitude: 59.3293, longitude: 18.0686, timezone: 'Europe/Stockholm' },
  'argentina': { id: 9025, name: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', admin1: 'Buenos Aires', latitude: -34.6037, longitude: -58.3816, timezone: 'America/Argentina/Buenos_Aires' },
  'saudi arabia': { id: 9026, name: 'Riyadh', country: 'Saudi Arabia', countryCode: 'SA', admin1: 'Riyadh', latitude: 24.7136, longitude: 46.6753, timezone: 'Asia/Riyadh' },
  'pakistan': { id: 9027, name: 'Islamabad', country: 'Pakistan', countryCode: 'PK', admin1: 'Islamabad', latitude: 33.6844, longitude: 73.0479, timezone: 'Asia/Karachi' },
  'bangladesh': { id: 9028, name: 'Dhaka', country: 'Bangladesh', countryCode: 'BD', admin1: 'Dhaka', latitude: 23.8103, longitude: 90.4125, timezone: 'Asia/Dhaka' },
  'thailand': { id: 9029, name: 'Bangkok', country: 'Thailand', countryCode: 'TH', admin1: 'Bangkok', latitude: 13.7563, longitude: 100.5018, timezone: 'Asia/Bangkok' },
  'vietnam': { id: 9030, name: 'Hanoi', country: 'Vietnam', countryCode: 'VN', admin1: 'Hanoi', latitude: 21.0285, longitude: 105.8542, timezone: 'Asia/Ho_Chi_Minh' },
  'philippines': { id: 9031, name: 'Manila', country: 'Philippines', countryCode: 'PH', admin1: 'Metro Manila', latitude: 14.5995, longitude: 120.9842, timezone: 'Asia/Manila' },
  'malaysia': { id: 9032, name: 'Kuala Lumpur', country: 'Malaysia', countryCode: 'MY', admin1: 'Kuala Lumpur', latitude: 3.1390, longitude: 101.6869, timezone: 'Asia/Kuala_Lumpur' },
  'new zealand': { id: 9033, name: 'Auckland', country: 'New Zealand', countryCode: 'NZ', admin1: 'Auckland', latitude: -36.8485, longitude: 174.7633, timezone: 'Pacific/Auckland' },
  'ireland': { id: 9034, name: 'Dublin', country: 'Ireland', countryCode: 'IE', admin1: 'Leinster', latitude: 53.3498, longitude: -6.2603, timezone: 'Europe/Dublin' },
  'greece': { id: 9035, name: 'Athens', country: 'Greece', countryCode: 'GR', admin1: 'Attica', latitude: 37.9838, longitude: 23.7275, timezone: 'Europe/Athens' },
  'portugal': { id: 9036, name: 'Lisbon', country: 'Portugal', countryCode: 'PT', admin1: 'Lisbon', latitude: 38.7223, longitude: -9.1393, timezone: 'Europe/Lisbon' },
  'poland': { id: 9037, name: 'Warsaw', country: 'Poland', countryCode: 'PL', admin1: 'Masovian', latitude: 52.2297, longitude: 21.0122, timezone: 'Europe/Warsaw' },
  'norway': { id: 9038, name: 'Oslo', country: 'Norway', countryCode: 'NO', admin1: 'Oslo', latitude: 59.9139, longitude: 10.7522, timezone: 'Europe/Oslo' },
  'denmark': { id: 9039, name: 'Copenhagen', country: 'Denmark', countryCode: 'DK', admin1: 'Capital Region', latitude: 55.6761, longitude: 12.5683, timezone: 'Europe/Copenhagen' },
  'finland': { id: 9040, name: 'Helsinki', country: 'Finland', countryCode: 'FI', admin1: 'Uusimaa', latitude: 60.1699, longitude: 24.9384, timezone: 'Europe/Helsinki' },
  'austria': { id: 9041, name: 'Vienna', country: 'Austria', countryCode: 'AT', admin1: 'Vienna', latitude: 48.2082, longitude: 16.3738, timezone: 'Europe/Vienna' },
  'belgium': { id: 9042, name: 'Brussels', country: 'Belgium', countryCode: 'BE', admin1: 'Brussels', latitude: 50.8503, longitude: 4.3517, timezone: 'Europe/Brussels' },
  'nigeria': { id: 9043, name: 'Lagos', country: 'Nigeria', countryCode: 'NG', admin1: 'Lagos', latitude: 6.5244, longitude: 3.3792, timezone: 'Africa/Lagos' },
  'kenya': { id: 9044, name: 'Nairobi', country: 'Kenya', countryCode: 'KE', admin1: 'Nairobi', latitude: -1.2921, longitude: 36.8219, timezone: 'Africa/Nairobi' },
  'colombia': { id: 9045, name: 'Bogotá', country: 'Colombia', countryCode: 'CO', admin1: 'Bogotá D.C.', latitude: 4.7110, longitude: -74.0721, timezone: 'America/Bogota' },
  'chile': { id: 9046, name: 'Santiago', country: 'Chile', countryCode: 'CL', admin1: 'Santiago Metropolitan', latitude: -33.4489, longitude: -70.6693, timezone: 'America/Santiago' },
  'peru': { id: 9047, name: 'Lima', country: 'Peru', countryCode: 'PE', admin1: 'Lima', latitude: -12.0464, longitude: -77.0428, timezone: 'America/Lima' },
};

export async function searchLocations(query: string): Promise<GeoLocation[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const lower = trimmed.toLowerCase();
  const matchedCountry = COUNTRY_CAPITALS[lower];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=10&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding error: ${response.status}`);
    }

    const data = await response.json();
    const results: GeoLocation[] = [];

    if (matchedCountry) {
      results.push(matchedCountry);
    }

    if (data.results && Array.isArray(data.results)) {
      data.results.forEach((item: any) => {
        // Skip duplicate if country capital already matches
        if (
          matchedCountry &&
          Math.abs(item.latitude - matchedCountry.latitude) < 0.1 &&
          Math.abs(item.longitude - matchedCountry.longitude) < 0.1
        ) {
          return;
        }

        results.push({
          id: item.id,
          name: item.name,
          country: item.country || '',
          countryCode: item.country_code || '',
          admin1: item.admin1 || '',
          latitude: item.latitude,
          longitude: item.longitude,
          elevation: item.elevation,
          timezone: item.timezone || 'UTC',
        });
      });
    }

    // Also look for partial country matches if results are few
    if (results.length < 5) {
      for (const [cName, cLoc] of Object.entries(COUNTRY_CAPITALS)) {
        if (cName.includes(lower) && !results.some((r) => r.id === cLoc.id)) {
          results.push(cLoc);
        }
      }
    }

    return results;
  } catch (error) {
    console.error('Error searching locations:', error);
    // Return country match or filtered popular cities as local fallback if offline
    if (matchedCountry) return [matchedCountry];

    return DEFAULT_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.country.toLowerCase().includes(lower)
    );
  }
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<GeoLocation> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const addr = data.address || {};
      const cityName = addr.city || addr.town || addr.village || addr.municipality || addr.county || 'Current Location';
      const country = addr.country || '';
      const countryCode = (addr.country_code || '').toUpperCase();
      const admin1 = addr.state || addr.region || '';

      return {
        name: cityName,
        country,
        countryCode,
        admin1,
        latitude,
        longitude,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'auto',
      };
    }
  } catch (err) {
    console.warn('Reverse geocode fallback:', err);
  }

  return {
    name: 'Current Location',
    country: '',
    latitude,
    longitude,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'auto',
  };
}

export async function fetchWeatherData(location: GeoLocation, forceRefresh: boolean = false): Promise<WeatherData> {
  const cacheKey = `${location.latitude.toFixed(3)},${location.longitude.toFixed(3)}`;
  const now = Date.now();

  if (!forceRefresh) {
    const cached = weatherCache.get(cacheKey);
    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
      return {
        ...cached.data,
        location, // Use the latest location object with name
      };
    }
  }

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,surface_pressure,visibility,wind_speed_10m,wind_direction_10m,uv_index,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;

  const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen&timezone=auto`;

  const [weatherRes, airRes] = await Promise.allSettled([
    fetch(weatherUrl),
    fetch(airQualityUrl),
  ]);

  if (weatherRes.status === 'rejected' || !weatherRes.value.ok) {
    throw new Error('Unable to retrieve meteorological data for this location. Please check your network connection.');
  }

  const weatherDataRaw = await weatherRes.value.json();
  let airDataRaw: any = null;
  if (airRes.status === 'fulfilled' && airRes.value.ok) {
    try {
      airDataRaw = await airRes.value.json();
    } catch {
      airDataRaw = null;
    }
  }

  const currentRaw = weatherDataRaw.current;
  const hourlyRaw = weatherDataRaw.hourly;
  const dailyRaw = weatherDataRaw.daily;

  // Process current weather
  const weatherCode = currentRaw.weather_code ?? 0;
  const isDay = Boolean(currentRaw.is_day);
  const conditionInfo = getWeatherCondition(weatherCode, isDay);

  const todaySunrise = dailyRaw?.sunrise?.[0] ? dailyRaw.sunrise[0].split('T')[1] : '06:00';
  const todaySunset = dailyRaw?.sunset?.[0] ? dailyRaw.sunset[0].split('T')[1] : '18:30';
  const tempMax = dailyRaw?.temperature_2m_max?.[0] ?? currentRaw.temperature_2m;
  const tempMin = dailyRaw?.temperature_2m_min?.[0] ?? currentRaw.temperature_2m;

  // Find current index in hourly array
  const currentTimeIso = currentRaw.time;
  let currentIndex = 0;
  if (hourlyRaw?.time && Array.isArray(hourlyRaw.time)) {
    const idx = hourlyRaw.time.findIndex((t: string) => t >= currentTimeIso);
    if (idx !== -1) currentIndex = idx;
  }

  const currentUvIndex = hourlyRaw?.uv_index?.[currentIndex] ?? 0;
  const currentVisibilityKm = hourlyRaw?.visibility?.[currentIndex] ? (hourlyRaw.visibility[currentIndex] / 1000) : 10;
  const currentPrecipProb = hourlyRaw?.precipitation_probability?.[currentIndex] ?? 0;

  const current: CurrentWeather = {
    temperature: currentRaw.temperature_2m ?? 20,
    apparentTemperature: currentRaw.apparent_temperature ?? currentRaw.temperature_2m ?? 20,
    isDay,
    weatherCode,
    conditionText: conditionInfo.label,
    humidity: currentRaw.relative_humidity_2m ?? 50,
    windSpeed: currentRaw.wind_speed_10m ?? 10,
    windDirection: currentRaw.wind_direction_10m ?? 0,
    windGusts: currentRaw.wind_gusts_10m ?? currentRaw.wind_speed_10m ?? 10,
    pressure: currentRaw.pressure_msl ?? currentRaw.surface_pressure ?? 1013,
    visibility: currentVisibilityKm,
    uvIndex: currentUvIndex,
    cloudCover: currentRaw.cloud_cover ?? 0,
    precipitation: currentRaw.precipitation ?? 0,
    precipitationProbability: currentPrecipProb,
    dewPoint: Math.round((currentRaw.temperature_2m ?? 20) - ((100 - (currentRaw.relative_humidity_2m ?? 50)) / 5)),
    tempMax,
    tempMin,
    sunrise: todaySunrise,
    sunset: todaySunset,
  };

  // Next 24 hours
  const hourly: HourlyForecastItem[] = [];
  const totalHours = Math.min(24, (hourlyRaw?.time?.length ?? 0) - currentIndex);
  for (let i = 0; i < totalHours; i++) {
    const hIdx = currentIndex + i;
    const timeIso = hourlyRaw.time[hIdx];
    const hourDate = new Date(timeIso);
    const hourFormatted = hourDate.toLocaleTimeString([], { hour: 'numeric', hour12: true });
    const code = hourlyRaw.weather_code?.[hIdx] ?? 0;
    const hIsDay = Boolean(hourlyRaw.is_day?.[hIdx]);
    const cond = getWeatherCondition(code, hIsDay);

    hourly.push({
      time: i === 0 ? 'Now' : hourFormatted,
      timestamp: hourDate.getTime(),
      temperature: hourlyRaw.temperature_2m?.[hIdx] ?? 20,
      apparentTemperature: hourlyRaw.apparent_temperature?.[hIdx] ?? 20,
      weatherCode: code,
      conditionText: cond.label,
      precipitationProbability: hourlyRaw.precipitation_probability?.[hIdx] ?? 0,
      precipitation: hourlyRaw.precipitation?.[hIdx] ?? 0,
      humidity: hourlyRaw.relative_humidity_2m?.[hIdx] ?? 50,
      windSpeed: hourlyRaw.wind_speed_10m?.[hIdx] ?? 0,
      windDirection: hourlyRaw.wind_direction_10m?.[hIdx] ?? 0,
      uvIndex: hourlyRaw.uv_index?.[hIdx] ?? 0,
      isDay: hIsDay,
    });
  }

  // Next 7 days
  const daily: DailyForecastItem[] = [];
  const daysCount = Math.min(7, dailyRaw?.time?.length ?? 0);
  for (let i = 0; i < daysCount; i++) {
    const dateStr = dailyRaw.time[i];
    const dateObj = new Date(dateStr + 'T12:00:00');
    let dayName = dateObj.toLocaleDateString([], { weekday: 'short' });
    if (i === 0) dayName = 'Today';
    else if (i === 1) dayName = 'Tomorrow';

    const code = dailyRaw.weather_code?.[i] ?? 0;
    const cond = getWeatherCondition(code, true);

    daily.push({
      date: dateStr,
      dayName,
      weatherCode: code,
      conditionText: cond.label,
      tempMax: dailyRaw.temperature_2m_max?.[i] ?? 20,
      tempMin: dailyRaw.temperature_2m_min?.[i] ?? 15,
      precipitationProbability: dailyRaw.precipitation_probability_max?.[i] ?? 0,
      precipitationSum: dailyRaw.precipitation_sum?.[i] ?? 0,
      windSpeedMax: dailyRaw.wind_speed_10m_max?.[i] ?? 0,
      uvIndexMax: dailyRaw.uv_index_max?.[i] ?? 0,
      sunrise: dailyRaw.sunrise?.[i]?.split('T')[1] ?? '06:00',
      sunset: dailyRaw.sunset?.[i]?.split('T')[1] ?? '18:30',
    });
  }

  // Air quality
  let airQuality: AirQualityData | undefined;
  if (airDataRaw?.current) {
    const aqCurr = airDataRaw.current;
    const aqiUs = aqCurr.us_aqi ?? 30;
    const aqiEu = aqCurr.european_aqi ?? 25;
    const { label, color } = getAirQualityLevel(aqiUs);

    airQuality = {
      aqiUs,
      aqiEu,
      category: label,
      categoryColor: color,
      pm25: aqCurr.pm2_5 ?? 12,
      pm10: aqCurr.pm10 ?? 20,
      no2: aqCurr.nitrogen_dioxide ?? 15,
      o3: aqCurr.ozone ?? 40,
      so2: aqCurr.sulphur_dioxide ?? 5,
      co: aqCurr.carbon_monoxide ?? 250,
      pollen: {
        alder: aqCurr.alder_pollen,
        birch: aqCurr.birch_pollen,
        grass: aqCurr.grass_pollen,
        mugwort: aqCurr.mugwort_pollen,
        olive: aqCurr.olive_pollen,
        ragweed: aqCurr.ragweed_pollen,
      },
    };
  }

  // Severe weather alerts
  const alerts = detectSevereAlerts(current, location.name);

  const result: WeatherData = {
    location,
    current,
    hourly,
    daily,
    airQuality,
    alerts,
    fetchedAt: Date.now(),
  };

  // Save to cache
  weatherCache.set(cacheKey, { data: result, timestamp: Date.now() });

  return result;
}
