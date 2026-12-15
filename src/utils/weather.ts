import { ActivityRecommendation, AirQualityData, ClothingRecommendation, WeatherAlert, WeatherData } from '../types';

// WMO Weather interpretation codes (WW)
export interface WeatherConditionInfo {
  label: string;
  category: 'clear' | 'cloudy' | 'rain' | 'snow' | 'storm' | 'fog';
  icon: string;
  bgGradientDay: string;
  bgGradientNight: string;
}

export function getWeatherCondition(code: number, isDay: boolean = true): WeatherConditionInfo {
  switch (code) {
    case 0:
      return {
        label: isDay ? 'Sunny' : 'Clear Sky',
        category: 'clear',
        icon: isDay ? 'Sun' : 'Moon',
        bgGradientDay: 'from-sky-400 via-blue-500 to-indigo-600',
        bgGradientNight: 'from-slate-900 via-indigo-950 to-slate-900',
      };
    case 1:
      return {
        label: isDay ? 'Mainly Sunny' : 'Mostly Clear',
        category: 'clear',
        icon: isDay ? 'SunMedium' : 'MoonStar',
        bgGradientDay: 'from-sky-400 via-blue-500 to-blue-600',
        bgGradientNight: 'from-slate-900 via-blue-950 to-slate-900',
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        category: 'cloudy',
        icon: isDay ? 'CloudSun' : 'CloudMoon',
        bgGradientDay: 'from-blue-400 via-slate-400 to-indigo-500',
        bgGradientNight: 'from-slate-900 via-slate-800 to-zinc-900',
      };
    case 3:
      return {
        label: 'Overcast',
        category: 'cloudy',
        icon: 'Cloudy',
        bgGradientDay: 'from-slate-500 via-gray-600 to-zinc-700',
        bgGradientNight: 'from-zinc-900 via-neutral-900 to-slate-950',
      };
    case 45:
    case 48:
      return {
        label: code === 48 ? 'Depositing Rime Fog' : 'Foggy',
        category: 'fog',
        icon: 'CloudFog',
        bgGradientDay: 'from-slate-400 via-zinc-400 to-stone-500',
        bgGradientNight: 'from-zinc-900 via-slate-900 to-neutral-950',
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Drizzle',
        category: 'rain',
        icon: 'CloudDrizzle',
        bgGradientDay: 'from-slate-500 via-sky-600 to-blue-700',
        bgGradientNight: 'from-slate-900 via-sky-950 to-neutral-950',
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        category: 'rain',
        icon: 'CloudHail',
        bgGradientDay: 'from-cyan-600 via-slate-600 to-blue-800',
        bgGradientNight: 'from-slate-950 via-cyan-950 to-gray-950',
      };
    case 61:
      return {
        label: 'Slight Rain',
        category: 'rain',
        icon: 'CloudRain',
        bgGradientDay: 'from-blue-500 via-slate-600 to-indigo-700',
        bgGradientNight: 'from-slate-900 via-blue-950 to-slate-950',
      };
    case 63:
      return {
        label: 'Moderate Rain',
        category: 'rain',
        icon: 'CloudRain',
        bgGradientDay: 'from-blue-600 via-slate-700 to-indigo-800',
        bgGradientNight: 'from-slate-950 via-blue-950 to-zinc-950',
      };
    case 65:
      return {
        label: 'Heavy Rain',
        category: 'rain',
        icon: 'CloudRainWind',
        bgGradientDay: 'from-slate-700 via-blue-800 to-indigo-900',
        bgGradientNight: 'from-slate-950 via-indigo-950 to-black',
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        category: 'rain',
        icon: 'CloudHail',
        bgGradientDay: 'from-cyan-700 via-slate-700 to-blue-900',
        bgGradientNight: 'from-slate-950 via-cyan-950 to-zinc-950',
      };
    case 71:
      return {
        label: 'Slight Snowfall',
        category: 'snow',
        icon: 'CloudSnow',
        bgGradientDay: 'from-blue-300 via-indigo-400 to-slate-500',
        bgGradientNight: 'from-slate-900 via-blue-950 to-indigo-950',
      };
    case 73:
      return {
        label: 'Moderate Snowfall',
        category: 'snow',
        icon: 'Snowflake',
        bgGradientDay: 'from-slate-300 via-blue-400 to-indigo-600',
        bgGradientNight: 'from-slate-900 via-slate-950 to-black',
      };
    case 75:
      return {
        label: 'Heavy Snowfall',
        category: 'snow',
        icon: 'Snowflake',
        bgGradientDay: 'from-slate-400 via-blue-500 to-slate-700',
        bgGradientNight: 'from-zinc-900 via-indigo-950 to-slate-950',
      };
    case 77:
      return {
        label: 'Snow Grains',
        category: 'snow',
        icon: 'CloudSnow',
        bgGradientDay: 'from-slate-400 via-blue-400 to-indigo-600',
        bgGradientNight: 'from-slate-900 via-blue-950 to-black',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: code === 82 ? 'Violent Showers' : 'Rain Showers',
        category: 'rain',
        icon: 'CloudSunRain',
        bgGradientDay: 'from-sky-500 via-blue-600 to-slate-700',
        bgGradientNight: 'from-slate-900 via-blue-950 to-zinc-950',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        category: 'snow',
        icon: 'CloudSnow',
        bgGradientDay: 'from-blue-400 via-indigo-500 to-slate-600',
        bgGradientNight: 'from-slate-900 via-indigo-950 to-black',
      };
    case 95:
      return {
        label: 'Thunderstorm',
        category: 'storm',
        icon: 'CloudLightning',
        bgGradientDay: 'from-slate-700 via-purple-900 to-zinc-900',
        bgGradientNight: 'from-slate-950 via-purple-950 to-black',
      };
    case 96:
    case 99:
      return {
        label: 'Thunderstorm with Hail',
        category: 'storm',
        icon: 'CloudLightning',
        bgGradientDay: 'from-slate-800 via-indigo-950 to-zinc-950',
        bgGradientNight: 'from-black via-purple-950 to-black',
      };
    default:
      return {
        label: 'Clear',
        category: 'clear',
        icon: isDay ? 'Sun' : 'Moon',
        bgGradientDay: 'from-sky-400 via-blue-500 to-indigo-600',
        bgGradientNight: 'from-slate-900 via-indigo-950 to-slate-900',
      };
  }
}

export function formatTemp(celsius: number, unit: 'celsius' | 'fahrenheit'): string {
  if (unit === 'fahrenheit') {
    const f = Math.round((celsius * 9) / 5 + 32);
    return `${f}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function formatTempVal(celsius: number, unit: 'celsius' | 'fahrenheit'): number {
  if (unit === 'fahrenheit') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function formatWind(kmh: number, unit: 'kmh' | 'mph' | 'ms'): string {
  if (unit === 'mph') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  if (unit === 'ms') {
    return `${(kmh / 3.6).toFixed(1)} m/s`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function formatPressure(hPa: number, unit: 'hPa' | 'inHg'): string {
  if (unit === 'inHg') {
    return `${(hPa * 0.02953).toFixed(2)} inHg`;
  }
  return `${Math.round(hPa)} hPa`;
}

export function formatPrecip(mm: number, unit: 'mm' | 'inch'): string {
  if (unit === 'inch') {
    return `${(mm * 0.03937).toFixed(2)} in`;
  }
  return `${mm.toFixed(1)} mm`;
}

export function getWindDirection(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degrees % 360) / 22.5) % 16;
  return directions[index];
}

export function getUVDescription(uv: number): { text: string; level: string; color: string } {
  if (uv < 3) return { text: 'Low', level: 'Minimal sun protection required.', color: 'text-emerald-500' };
  if (uv < 6) return { text: 'Moderate', level: 'Wear sunglasses & SPF 30+.', color: 'text-amber-500' };
  if (uv < 8) return { text: 'High', level: 'Cover up, stay in shade during midday.', color: 'text-orange-500' };
  if (uv < 11) return { text: 'Very High', level: 'Extra precautions needed. Sunscreen & hat.', color: 'text-rose-500' };
  return { text: 'Extreme', level: 'Avoid direct midday sun! Seek shade.', color: 'text-purple-500' };
}

export function getAirQualityLevel(aqiUs: number): { label: AirQualityData['category']; color: string; desc: string } {
  if (aqiUs <= 50) return { label: 'Good', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', desc: 'Air quality is satisfactory and poses little or no risk.' };
  if (aqiUs <= 100) return { label: 'Moderate', color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20', desc: 'Acceptable quality; sensitive people should reduce prolonged outdoor exertion.' };
  if (aqiUs <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'text-amber-600 bg-amber-500/10 border-amber-500/20', desc: 'Members of sensitive groups may experience health effects.' };
  if (aqiUs <= 200) return { label: 'Unhealthy', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20', desc: 'Everyone may begin to experience health effects; limit outdoor time.' };
  if (aqiUs <= 300) return { label: 'Very Unhealthy', color: 'text-purple-500 bg-purple-500/10 border-purple-500/20', desc: 'Health alert: the risk of health effects is increased for everyone.' };
  return { label: 'Hazardous', color: 'text-red-700 bg-red-700/10 border-red-700/20', desc: 'Health warning of emergency conditions: avoid all outdoor activity.' };
}

export function getClothingRecommendations(current: WeatherData['current']): ClothingRecommendation {
  const { temperature, precipitationProbability, windSpeed, uvIndex, weatherCode } = current;
  const layers: string[] = [];
  const accessories: string[] = [];
  let footwear = 'Comfortable sneakers or everyday walking shoes';
  let summary = '';
  const umbrellaNeeded = precipitationProbability > 40 || weatherCode >= 51;
  const sunscreenNeeded = uvIndex >= 3;
  let warningNote: string | undefined;

  if (temperature < 0) {
    summary = 'Freezing Arctic Weather: Layer up with heavy thermal insulation.';
    layers.push('Thermal thermal base layer', 'Insulating fleece or wool knit sweater', 'Heavy down winter parka / windproof coat');
    accessories.push('Insulated beanie hat', 'Thermal fleece gloves / mittens', 'Thick wool scarf');
    footwear = 'Insulated waterproof winter boots with high traction';
  } else if (temperature < 10) {
    summary = 'Chilly weather: Multiple warm layers recommended.';
    layers.push('Long-sleeve base layer', 'Warm wool sweater or hoodie', 'Medium-weight jacket or trench coat');
    accessories.push('Lightweight knit beanie or headband', 'Comfortable touch-screen gloves');
    footwear = 'Warm ankle boots or leather sneakers';
  } else if (temperature < 18) {
    summary = 'Mild & fresh: A light jacket or overshirt is ideal.';
    layers.push('Cotton t-shirt or shirt', 'Light cardigan, denim jacket or windbreaker');
    if (windSpeed > 25) accessories.push('Light neck scarf for wind protection');
  } else if (temperature < 26) {
    summary = 'Pleasantly warm: Comfortable breathable clothes.';
    layers.push('Breathable t-shirt, polo or linen shirt', 'Chinos, jeans or light trousers');
    if (sunscreenNeeded) accessories.push('UV400 sunglasses', 'Lightweight cap');
    footwear = 'Canvas shoes, light sneakers or loafers';
  } else {
    summary = 'Hot summer weather: Ultra-light, moisture-wicking fabrics.';
    layers.push('Loose linen shirt or sleeveless top', 'Breathable shorts or linen pants');
    accessories.push('Polarized sunglasses', 'Wide-brim sun hat', 'High SPF water-resistant sunscreen');
    footwear = 'Open sandals, espadrilles or ultra-breathable mesh shoes';
  }

  if (windSpeed > 40) {
    warningNote = 'High wind speeds! Avoid loose umbrellas and wear a wind-resistant hooded shell.';
  }

  if (umbrellaNeeded) {
    accessories.push('Compact windproof umbrella', 'Water-repellent rain hood');
    footwear = 'Waterproof shoes or rubber-soled rain boots';
  }

  return {
    summary,
    layers,
    accessories,
    footwear,
    umbrellaNeeded,
    sunscreenNeeded,
    warningNote,
  };
}

export function getActivityRecommendations(current: WeatherData['current']): ActivityRecommendation[] {
  const { temperature, precipitationProbability, windSpeed, uvIndex, weatherCode, isDay } = current;
  const isRaining = precipitationProbability > 45 || weatherCode >= 51;
  const isStormy = weatherCode >= 95;

  return [
    {
      id: 'running',
      title: 'Jogging & Running',
      category: 'sports',
      score: isStormy || temperature > 34 || temperature < -5 ? 'poor' : isRaining ? 'fair' : temperature >= 10 && temperature <= 22 ? 'ideal' : 'good',
      reason: isStormy ? 'Thunderstorms pose lightning and traction hazards.' : isRaining ? 'Wet pathways and precipitation.' : temperature > 30 ? 'High heat; hydrate frequently and run in shade.' : 'Great ambient temperature and comfortable air.',
      iconName: 'Footprints',
    },
    {
      id: 'cycling',
      title: 'Cycling & Commuting',
      category: 'sports',
      score: isStormy || windSpeed > 45 ? 'poor' : isRaining ? 'fair' : windSpeed < 20 && !isRaining ? 'ideal' : 'good',
      reason: windSpeed > 35 ? 'Strong gusty winds may compromise bike handling.' : isRaining ? 'Slick road surfaces; maintain cautious braking.' : 'Smooth roads with manageable breezes.',
      iconName: 'Bike',
    },
    {
      id: 'outdoor-dining',
      title: 'Outdoor Dining & Patio',
      category: 'leisure',
      score: isRaining || isStormy || temperature < 12 || temperature > 36 ? 'poor' : temperature >= 18 && temperature <= 27 && windSpeed < 25 ? 'ideal' : 'fair',
      reason: isRaining ? 'Rain makes open-air dining impractical.' : temperature < 14 ? 'Chilly breeze; heaters or indoor seating advised.' : 'Balmy temperature, gentle breeze and pleasant atmosphere.',
      iconName: 'Utensils',
    },
    {
      id: 'stargazing',
      title: 'Night Stargazing',
      category: 'leisure',
      score: isDay ? 'poor' : weatherCode <= 1 ? 'ideal' : weatherCode <= 2 ? 'good' : 'poor',
      reason: isDay ? 'Daytime sunlight obscures astronomical view.' : weatherCode <= 1 ? 'Clear, crisp night sky with optimal optical visibility.' : 'Cloud ceiling limits telescope or naked-eye observation.',
      iconName: 'Sparkles',
    },
    {
      id: 'photography',
      title: 'Outdoor Photography',
      category: 'travel',
      score: isStormy ? 'poor' : weatherCode === 2 || weatherCode === 1 ? 'ideal' : 'good',
      reason: weatherCode === 2 ? 'Dramatic cloud formations create beautiful lighting depth.' : 'Good natural lighting for landscape and street captures.',
      iconName: 'Camera',
    },
    {
      id: 'indoor-cultural',
      title: 'Museums & Cafes',
      category: 'leisure',
      score: isRaining || isStormy || temperature > 33 || temperature < 5 ? 'ideal' : 'good',
      reason: isRaining ? 'Cozy ambiance indoors away from stormy conditions.' : 'Comfortable climate-controlled indoor cultural spot.',
      iconName: 'Coffee',
    },
  ];
}

export function detectSevereAlerts(current: WeatherData['current'], locationName: string): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];

  if (current.weatherCode >= 95) {
    alerts.push({
      id: 'alert-storm',
      severity: 'severe',
      headline: 'Severe Thunderstorm Warning',
      description: `Active thunderstorm conditions reported near ${locationName}. Potential for sudden lightning, localized flash flooding, and hail.`,
      instruction: 'Stay indoors, keep away from ungrounded electronics, and avoid open fields or tall trees.',
    });
  }

  if (current.windSpeed >= 55 || current.windGusts >= 70) {
    alerts.push({
      id: 'alert-wind',
      severity: 'warning',
      headline: 'High Wind Advisory',
      description: `Sustained winds of ${Math.round(current.windSpeed)} km/h with gusts exceeding ${Math.round(current.windGusts)} km/h.`,
      instruction: 'Secure lightweight outdoor patio items and watch for tree branches or flying debris.',
    });
  }

  if (current.temperature >= 35) {
    alerts.push({
      id: 'alert-heat',
      severity: 'warning',
      headline: 'Excessive Heat Advisory',
      description: `Extreme ambient temperatures reaching ${Math.round(current.temperature)}°C. High risk of heat exhaustion and dehydration.`,
      instruction: 'Drink abundant water, avoid strenuous midday exertion, and stay in air-conditioned environments.',
    });
  } else if (current.temperature <= -10) {
    alerts.push({
      id: 'alert-freeze',
      severity: 'warning',
      headline: 'Extreme Cold & Freeze Warning',
      description: `Sub-zero temperatures of ${Math.round(current.temperature)}°C. Risk of rapid frostbite and black ice on roadways.`,
      instruction: 'Wear multiple thermal layers, protect exposed skin, and exercise extreme caution when driving.',
    });
  }

  if (current.uvIndex >= 9) {
    alerts.push({
      id: 'alert-uv',
      severity: 'info',
      headline: 'Very High UV Radiation Alert',
      description: `UV Index is at an intense level (${current.uvIndex}). Unprotected skin can sunburn in under 15 minutes.`,
      instruction: 'Apply broad-spectrum sunscreen (SPF 50+), wear a UV-protective hat, and seek shade between 11 AM and 4 PM.',
    });
  }

  return alerts;
}
