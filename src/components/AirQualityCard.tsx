import React from 'react';
import { Activity, Flower2, ShieldAlert, Wind } from 'lucide-react';
import { AirQualityData } from '../types';
import { getAirQualityLevel } from '../utils/weather';

interface AirQualityCardProps {
  airQuality?: AirQualityData;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ airQuality }) => {
  if (!airQuality) return null;

  const aqiInfo = getAirQualityLevel(airQuality.aqiUs);

  const getPollenRisk = (val?: number) => {
    if (val === undefined || val === null) return { text: 'Low', color: 'text-slate-400' };
    if (val < 10) return { text: 'Low', color: 'text-emerald-500' };
    if (val < 50) return { text: 'Moderate', color: 'text-amber-500' };
    return { text: 'High', color: 'text-rose-500' };
  };

  return (
    <div
      id="air-quality-card"
      className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-emerald-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
            Air Quality & Pollen
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Atmospheric Health
        </span>
      </div>

      {/* Main AQI index gauge */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
            US Air Quality Index
          </span>
          <div className="text-5xl font-black text-slate-900 dark:text-white font-display">
            {airQuality.aqiUs}
          </div>

          <div className="mt-2">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${aqiInfo.color}`}
            >
              {aqiInfo.label}
            </span>
          </div>

          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {aqiInfo.desc}
          </p>
        </div>

        {/* Major pollutants */}
        <div className="md:col-span-7 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">PM2.5</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.pm25.toFixed(1)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">PM10</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.pm10.toFixed(1)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">Ozone (O₃)</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.o3.toFixed(0)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">NO₂</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.no2.toFixed(1)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">SO₂</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.so2.toFixed(1)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">CO</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">
                {airQuality.co.toFixed(0)} <span className="text-[9px] font-normal text-slate-400">µg/m³</span>
              </span>
            </div>
          </div>

          {/* Pollen Trackers */}
          <div className="pt-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              <Flower2 className="w-3.5 h-3.5 text-amber-500" />
              <span>Pollen Exposure Levels</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center text-xs">
              {[
                { name: 'Grass', val: airQuality.pollen?.grass },
                { name: 'Birch', val: airQuality.pollen?.birch },
                { name: 'Alder', val: airQuality.pollen?.alder },
                { name: 'Olive', val: airQuality.pollen?.olive },
                { name: 'Mugwort', val: airQuality.pollen?.mugwort },
                { name: 'Ragweed', val: airQuality.pollen?.ragweed },
              ].map((p, i) => {
                const risk = getPollenRisk(p.val);
                return (
                  <div
                    key={i}
                    className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800"
                  >
                    <span className="text-[10px] text-slate-400 block truncate">{p.name}</span>
                    <span className={`text-[11px] font-bold ${risk.color}`}>
                      {risk.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
