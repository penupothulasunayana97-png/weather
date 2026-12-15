import React from 'react';
import {
  Bookmark,
  Calendar,
  CloudSun,
  Home,
  Map,
  Moon,
  Search,
  Settings,
  Sun,
  Wind,
} from 'lucide-react';
import { TempUnit, ThemeMode } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

export type ActivePage = 'home' | 'forecast' | 'map' | 'air' | 'favorites' | 'search';

interface NavigationBarProps {
  activePage: ActivePage;
  onSelectPage: (page: ActivePage) => void;
  tempUnit: TempUnit;
  onToggleTempUnit: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  favoritesCount: number;
}

interface NavItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  activePage,
  onSelectPage,
  tempUnit,
  onToggleTempUnit,
  theme,
  onToggleTheme,
  onOpenSettings,
  favoritesCount,
}) => {
  const navItems: NavItem[] = [
    { id: 'home', label: 'Today', icon: Home },
    { id: 'forecast', label: '7-Day', icon: Calendar },
    { id: 'map', label: 'Radar Map', icon: Map },
    { id: 'air', label: 'Air & Pollen', icon: Wind },
    { id: 'favorites', label: 'Favorites', icon: Bookmark, badge: favoritesCount },
    { id: 'search', label: 'Search', icon: Search },
  ];

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo / App Brand */}
          <button
            onClick={() => onSelectPage('home')}
            className="flex items-center gap-2.5 cursor-pointer text-left group"
          >
            <div className="p-2 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform">
              <CloudSun className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white font-display">
                Weather
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                Live Global
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-800/70 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onSelectPage(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-sky-500 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick utility controls */}
          <div className="flex items-center gap-2">
            {/* Install PWA Button */}
            <PWAInstallButton />

            {/* Quick °C / °F toggle */}
            <button
              id="btn-quick-unit-toggle"
              onClick={onToggleTempUnit}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-500 transition-all font-display cursor-pointer"
              title="Toggle between Celsius and Fahrenheit"
            >
              {tempUnit === 'celsius' ? '°C' : '°F'}
            </button>

            {/* Quick Theme Toggle */}
            <button
              id="btn-quick-theme-toggle"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-all cursor-pointer"
              title="Toggle light/dark theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Settings button */}
            <button
              id="btn-open-settings"
              onClick={onOpenSettings}
              className="p-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-all cursor-pointer"
              title="Settings & unit preferences"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800 px-3 py-2 flex items-center justify-around shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectPage(item.id)}
              className={`relative flex flex-col items-center gap-1 p-1.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-sky-600 dark:text-sky-400 font-bold'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 px-1 rounded-full text-[9px] font-extrabold bg-sky-500 text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
