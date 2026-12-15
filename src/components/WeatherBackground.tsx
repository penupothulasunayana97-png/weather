import React from 'react';
import { getWeatherCondition } from '../utils/weather';

interface WeatherBackgroundProps {
  weatherCode: number;
  isDay: boolean;
  isDarkMode: boolean;
}

export const WeatherBackground: React.FC<WeatherBackgroundProps> = ({ weatherCode, isDay, isDarkMode }) => {
  const condition = getWeatherCondition(weatherCode, isDay);
  const category = condition.category;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-1000 ease-in-out">
      {/* Dynamic base gradient */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isDarkMode
            ? isDay
              ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-zinc-950'
              : 'bg-gradient-to-b from-black via-slate-950 to-zinc-950'
            : isDay
            ? category === 'clear'
              ? 'bg-gradient-to-b from-sky-400/25 via-blue-200/20 to-amber-100/30'
              : category === 'cloudy'
              ? 'bg-gradient-to-b from-slate-300/35 via-blue-100/25 to-slate-200/35'
              : category === 'rain'
              ? 'bg-gradient-to-b from-slate-400/40 via-sky-200/30 to-blue-300/35'
              : category === 'snow'
              ? 'bg-gradient-to-b from-slate-200/45 via-blue-100/30 to-indigo-100/40'
              : category === 'storm'
              ? 'bg-gradient-to-b from-slate-700/50 via-indigo-900/30 to-slate-800/40'
              : 'bg-gradient-to-b from-slate-300/35 via-stone-200/25 to-zinc-200/30'
            : 'bg-gradient-to-b from-slate-900 via-indigo-950/80 to-slate-950'
        }`}
      />

      {/* Atmospheric lighting glows */}
      {isDay && category === 'clear' && (
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl animate-pulse-subtle" />
      )}

      {!isDay && (
        <div className="absolute top-12 right-16 w-32 h-32 rounded-full bg-indigo-200/10 blur-2xl animate-float-slow" />
      )}

      {/* Clouds effect for cloudy, overcast, or rain */}
      {(category === 'cloudy' || category === 'rain' || category === 'storm') && (
        <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
          <div className="absolute top-4 -left-20 w-[600px] h-48 bg-white/20 dark:bg-white/5 rounded-full blur-2xl animate-drift" />
          <div className="absolute top-32 left-1/3 w-[700px] h-56 bg-slate-300/25 dark:bg-slate-400/5 rounded-full blur-3xl animate-drift" style={{ animationDelay: '-12s' }} />
        </div>
      )}

      {/* Rain effect */}
      {category === 'rain' && (
        <div className="absolute inset-0 overflow-hidden opacity-60">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={`rain-${i}`}
              className="absolute w-0.5 bg-gradient-to-b from-transparent via-sky-300 to-blue-400 rounded-full"
              style={{
                left: `${(i * 3.6 + Math.sin(i) * 2).toFixed(1)}%`,
                top: `-${Math.random() * 20}%`,
                height: `${25 + (i % 5) * 8}px`,
                animation: `rainFall ${0.6 + (i % 4) * 0.15}s linear infinite`,
                animationDelay: `${(i * 0.11) % 1.5}s`,
                opacity: 0.4 + (i % 3) * 0.2,
              }}
            />
          ))}
        </div>
      )}

      {/* Snow effect */}
      {category === 'snow' && (
        <div className="absolute inset-0 overflow-hidden opacity-75">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={`snow-${i}`}
              className="absolute bg-white rounded-full shadow-sm shadow-sky-200"
              style={{
                left: `${(i * 3.1 + Math.cos(i) * 3).toFixed(1)}%`,
                top: `-${Math.random() * 20}%`,
                width: `${3 + (i % 4) * 2}px`,
                height: `${3 + (i % 4) * 2}px`,
                animation: `snowFall ${3.5 + (i % 5) * 0.8}s ease-in-out infinite`,
                animationDelay: `${(i * 0.2) % 3}s`,
                opacity: 0.5 + (i % 3) * 0.25,
              }}
            />
          ))}
        </div>
      )}

      {/* Thunderstorm lightning flash */}
      {category === 'storm' && (
        <>
          <div className="absolute inset-0 bg-blue-100/30 dark:bg-indigo-300/20 mix-blend-overlay animate-lightning" />
          <div className="absolute inset-0 overflow-hidden opacity-70">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={`storm-rain-${i}`}
                className="absolute w-0.5 bg-gradient-to-b from-transparent via-indigo-300 to-sky-400"
                style={{
                  left: `${(i * 3.2).toFixed(1)}%`,
                  top: `-${Math.random() * 20}%`,
                  height: `${35 + (i % 4) * 10}px`,
                  animation: `rainFall ${0.45 + (i % 3) * 0.1}s linear infinite`,
                  animationDelay: `${(i * 0.08) % 1}s`,
                  opacity: 0.5 + (i % 3) * 0.2,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Fog haze */}
      {category === 'fog' && (
        <div className="absolute inset-0 bg-gradient-to-t from-slate-200/40 via-zinc-200/25 to-transparent dark:from-slate-900/60 dark:via-zinc-900/30 pointer-events-none backdrop-blur-[1px]" />
      )}
    </div>
  );
};
