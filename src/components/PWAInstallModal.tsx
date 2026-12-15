import React, { useState } from 'react';
import {
  ArrowDownToLine,
  Check,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Laptop,
  MoreVertical,
  PlusSquare,
  QrCode,
  Share,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<'mobile' | 'laptop'>('mobile');
  const [installSuccess, setInstallSuccess] = useState(false);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) {
        setInstallSuccess(true);
        setTimeout(() => {
          onClose();
        }, 1800);
      }
    }
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="relative p-6 pb-4 bg-gradient-to-br from-sky-500/10 via-blue-500/5 to-transparent border-b border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 p-0.5 shadow-lg shadow-sky-500/30 flex items-center justify-center shrink-0">
              <img
                src="/pwa-192x192.png"
                alt="Weather App"
                className="w-full h-full object-cover rounded-[14px]"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Install Weather App
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
                  PWA
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Run natively on your Phone, Tablet, or Laptop with zero App Store download!
              </p>
            </div>
          </div>

          {/* Quick Platform Tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setActiveTab('mobile')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'mobile'
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Phone & Tablet
            </button>
            <button
              onClick={() => setActiveTab('laptop')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'laptop'
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              Laptop & PC
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Status Alert if Already Installed */}
          {isInstalled && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                  Already Running Installed
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300/80 mt-0.5">
                  You are viewing this app in standalone window mode with offline cache enabled!
                </p>
              </div>
            </div>
          )}

          {/* 1-Click Install Button if Browser Supports beforeinstallprompt */}
          {isInstallable && !isInstalled && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-500/10 via-blue-500/10 to-indigo-500/10 border border-sky-200/80 dark:border-sky-800/80 text-center space-y-3">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                <Sparkles className="w-4 h-4" /> Direct Instant Install Ready
              </div>
              <button
                onClick={handleInstallClick}
                disabled={installSuccess}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-sm shadow-lg shadow-sky-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
              >
                {installSuccess ? (
                  <>
                    <Check className="w-4 h-4" /> App Installed Successfully!
                  </>
                ) : (
                  <>
                    <ArrowDownToLine className="w-4 h-4" /> Install Weather App Now
                  </>
                )}
              </button>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Creates an app icon on your home screen or desktop with fullscreen experience.
              </p>
            </div>
          )}

          {/* TAB 1: Mobile (iPhone / iPad & Android) */}
          {activeTab === 'mobile' && (
            <div className="space-y-4">
              {/* iPhone / Safari Instructions */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  <span className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs">
                    🍎
                  </span>
                  iPhone & iPad (Safari Browser)
                </div>
                <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      1
                    </span>
                    <span>
                      Open this app in <strong>Safari</strong> on your iPhone or iPad.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      2
                    </span>
                    <span className="flex items-center gap-1.5 flex-wrap">
                      Tap the <strong>Share</strong> button <Share className="w-3.5 h-3.5 text-sky-500 inline" /> at the bottom toolbar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      3
                    </span>
                    <span className="flex items-center gap-1.5 flex-wrap">
                      Scroll down and tap <strong>Add to Home Screen</strong>{' '}
                      <PlusSquare className="w-3.5 h-3.5 text-sky-500 inline" />.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      4
                    </span>
                    <span>
                      Tap <strong>Add</strong> in the top-right corner. The Weather App icon is now on your home screen!
                    </span>
                  </li>
                </ol>
              </div>

              {/* Android Instructions */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 flex items-center justify-center text-xs">
                    🤖
                  </span>
                  Android (Chrome / Samsung Internet)
                </div>
                <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      1
                    </span>
                    <span className="flex items-center gap-1.5 flex-wrap">
                      Tap the <strong>Three dots (⋮)</strong>{' '}
                      <MoreVertical className="w-3.5 h-3.5 text-slate-400 inline" /> in the top right corner of Chrome.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      2
                    </span>
                    <span>
                      Select <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      3
                    </span>
                    <span>
                      Confirm <strong>Install</strong>. It appears in your phone app drawer just like a native app.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: Laptop & Desktop (Chrome, Edge, Brave, Safari) */}
          {activeTab === 'laptop' && (
            <div className="space-y-4">
              {/* Chrome / Edge on Laptop */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  <Laptop className="w-4 h-4 text-sky-500" />
                  Chrome & Edge on Windows / Mac / Linux
                </div>
                <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      1
                    </span>
                    <span>
                      Look at the right side of your browser <strong>Address bar (URL bar)</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      2
                    </span>
                    <span>
                      Click the <strong>Install Icon (computer monitor with down arrow)</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      3
                    </span>
                    <span>
                      Or click the 3 dots (⋮) → <strong>Save and share</strong> → <strong>Install Weather App</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      4
                    </span>
                    <span>
                      The app launches in a clean, distraction-free desktop window with its own icon in your Taskbar / Dock!
                    </span>
                  </li>
                </ol>
              </div>

              {/* Mac Safari on macOS Sonoma */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                  <span className="text-xs">🍏</span>
                  Safari on Mac (macOS Sonoma+)
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Click <strong>File</strong> in the top menu bar → select <strong>Add to Dock...</strong> → click <strong>Add</strong>. The app is now in your Mac Dock!
                </p>
              </div>
            </div>
          )}

          {/* Benefits summary list */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Why Install this Web App?
            </h5>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Instant launch icon</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Offline caching</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Zero storage footprint</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Auto updates forever</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" /> PWA Standard Compliant
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
          >
            Got it, Close
          </button>
        </div>
      </div>
    </div>
  );
};
