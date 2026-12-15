import React, { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PWAInstallModal } from './PWAInstallModal';

interface PWAInstallButtonProps {
  compact?: boolean;
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  className = '',
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [showModal, setShowModal] = useState(false);

  // If already running standalone, show a small badge or hide
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    // If the browser natively triggered beforeinstallprompt, try direct prompt first
    if (isInstallable) {
      const outcome = await install();
      if (!outcome) {
        // If user dismissed or couldn't install directly, open the guide
        setShowModal(true);
      }
    } else {
      // For iOS Safari or browsers where prompt event hasn't fired, open guided instructions
      setShowModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        id="pwa-install-app-btn"
        onClick={handleClick}
        title="Install Weather App on your phone or laptop"
        className={`group relative overflow-hidden font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
          compact
            ? 'p-2 rounded-xl text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/80 hover:bg-sky-100 dark:hover:bg-sky-900/80 text-xs'
            : 'px-3.5 py-1.5 rounded-xl text-xs bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-md shadow-sky-500/20'
        } ${className}`}
      >
        <Download className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
        <span className={compact ? 'hidden sm:inline font-semibold' : 'font-bold'}>
          Install App
        </span>
        {!compact && (
          <span className="hidden lg:inline text-[9px] bg-white/20 px-1.5 py-0.2 rounded-full uppercase tracking-wider font-extrabold ml-0.5">
            Free
          </span>
        )}
      </button>

      <PWAInstallModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};
