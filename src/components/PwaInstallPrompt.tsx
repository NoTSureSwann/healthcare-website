"use client";

import { useEffect, useState } from 'react';
import { X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Detect iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt only if they haven't dismissed it recently
      if (!localStorage.getItem('zavora_pwa_dismissed')) {
        setShowPrompt(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setShowPrompt(false);
    } else if (isIosDevice && !localStorage.getItem('zavora_pwa_dismissed')) {
      // iOS doesn't support beforeinstallprompt, we show custom guidance
      setShowPrompt(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('zavora_pwa_dismissed', 'true');
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-4 left-4 right-4 z-[9999] bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-4 max-w-lg mx-auto"
        >
          <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
            <Download size={24} />
          </div>
          
          <div className="flex-1 text-sm">
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Install Zavora Life</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
              {isIOS 
                ? "Ketuk tombol 'Share' lalu 'Add to Home Screen' untuk menginstal aplikasi." 
                : "Dapatkan pengalaman lebih cepat dengan menginstal aplikasi."}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isIOS && (
              <button 
                onClick={handleInstallClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Install
              </button>
            )}
            <button 
              onClick={handleDismiss}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
