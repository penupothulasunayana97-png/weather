import React from 'react';
import {
  Sun,
  Moon,
  SunMedium,
  MoonStar,
  CloudSun,
  CloudMoon,
  Cloudy,
  CloudFog,
  CloudDrizzle,
  CloudHail,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudSunRain,
  CloudLightning,
} from 'lucide-react';
import { getWeatherCondition } from '../utils/weather';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ code, isDay = true, className = 'w-6 h-6', size }) => {
  const condition = getWeatherCondition(code, isDay);
  const iconProps = { className, size };

  switch (condition.icon) {
    case 'Sun':
      return <Sun {...iconProps} className={`${className} text-amber-500`} />;
    case 'Moon':
      return <Moon {...iconProps} className={`${className} text-indigo-300`} />;
    case 'SunMedium':
      return <SunMedium {...iconProps} className={`${className} text-amber-400`} />;
    case 'MoonStar':
      return <MoonStar {...iconProps} className={`${className} text-indigo-200`} />;
    case 'CloudSun':
      return <CloudSun {...iconProps} className={`${className} text-amber-400`} />;
    case 'CloudMoon':
      return <CloudMoon {...iconProps} className={`${className} text-indigo-300`} />;
    case 'Cloudy':
      return <Cloudy {...iconProps} className={`${className} text-slate-400`} />;
    case 'CloudFog':
      return <CloudFog {...iconProps} className={`${className} text-zinc-400`} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...iconProps} className={`${className} text-sky-400`} />;
    case 'CloudHail':
      return <CloudHail {...iconProps} className={`${className} text-cyan-400`} />;
    case 'CloudRain':
      return <CloudRain {...iconProps} className={`${className} text-blue-500`} />;
    case 'CloudRainWind':
      return <CloudRainWind {...iconProps} className={`${className} text-blue-600`} />;
    case 'CloudSnow':
      return <CloudSnow {...iconProps} className={`${className} text-sky-200`} />;
    case 'Snowflake':
      return <Snowflake {...iconProps} className={`${className} text-sky-300`} />;
    case 'CloudSunRain':
      return <CloudSunRain {...iconProps} className={`${className} text-sky-500`} />;
    case 'CloudLightning':
      return <CloudLightning {...iconProps} className={`${className} text-purple-400`} />;
    default:
      return isDay ? (
        <Sun {...iconProps} className={`${className} text-amber-500`} />
      ) : (
        <Moon {...iconProps} className={`${className} text-indigo-300`} />
      );
  }
};
