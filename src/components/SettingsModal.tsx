import React from 'react';
import { Check, Moon, RefreshCw, Sliders, Sun, Thermometer, Wind, X } from 'lucide-react';
import { PrecipitationUnit, PressureUnit, TempUnit, ThemeMode, UserSettings, WindUnit } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                Preferences & Units
              </h2>
              <p className="text-xs text-slate-400">Customize weather measurements and interface</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Theme Selection */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Interface Theme
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon },
              { id: 'system', label: 'System', icon: Sliders },
            ].map((theme) => {
              const Icon = theme.icon;
              const isSelected = settings.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => onUpdateSettings({ theme: theme.id as ThemeMode })}
                  className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{theme.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Temperature Unit */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Temperature Unit
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'celsius', label: 'Celsius (°C)' },
              { id: 'fahrenheit', label: 'Fahrenheit (°F)' },
            ].map((unit) => {
              const isSelected = settings.tempUnit === unit.id;
              return (
                <button
                  key={unit.id}
                  onClick={() => onUpdateSettings({ tempUnit: unit.id as TempUnit })}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{unit.label}</span>
                  {isSelected && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Wind Speed Unit */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Wind Speed Unit
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'kmh', label: 'km/h' },
              { id: 'mph', label: 'mph' },
              { id: 'ms', label: 'm/s' },
            ].map((unit) => {
              const isSelected = settings.windUnit === unit.id;
              return (
                <button
                  key={unit.id}
                  onClick={() => onUpdateSettings({ windUnit: unit.id as WindUnit })}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{unit.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Atmospheric Pressure */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Atmospheric Pressure
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'hPa', label: 'Hectopascals (hPa / mbar)' },
              { id: 'inHg', label: 'Inches of Mercury (inHg)' },
            ].map((unit) => {
              const isSelected = settings.pressureUnit === unit.id;
              return (
                <button
                  key={unit.id}
                  onClick={() => onUpdateSettings({ pressureUnit: unit.id as PressureUnit })}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{unit.label}</span>
                  {isSelected && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Precipitation Unit */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Precipitation Depth
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'mm', label: 'Millimeters (mm)' },
              { id: 'inch', label: 'Inches (in)' },
            ].map((unit) => {
              const isSelected = settings.precipUnit === unit.id;
              return (
                <button
                  key={unit.id}
                  onClick={() => onUpdateSettings({ precipUnit: unit.id as PrecipitationUnit })}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{unit.label}</span>
                  {isSelected && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Install Weather App Section */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            App Installation
          </label>
          <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/80 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                Install on Phone or Laptop
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Run natively as a Progressive Web App (PWA) with offline support.
              </p>
            </div>
            <PWAInstallButton />
          </div>
        </div>

        {/* Done Button */}
        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm shadow-md transition-all hover:opacity-95 cursor-pointer"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
