"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IonIcon } from '@ionic/react';
import { fingerPrintOutline, lockClosedOutline } from 'ionicons/icons';

interface BiometricAuthProps {
  onAuthenticated: () => void;
  title?: string;
  description?: string;
}

export default function BiometricAuth({ 
  onAuthenticated, 
  title = "Verifikasi Keamanan", 
  description = "Gunakan FaceID atau TouchID untuk mengakses data rekam medis Anda." 
}: BiometricAuthProps) {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');

  const startScan = () => {
    setStatus('scanning');
    
    // Simulate biometric scan delay
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        onAuthenticated();
      }, 1000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-slate-900 w-[90%] max-w-sm rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl border border-slate-200 dark:border-slate-800"
      >
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6">
          <IonIcon icon={lockClosedOutline} className="text-3xl text-blue-600 dark:text-blue-400" />
        </div>
        
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">{description}</p>

        <div 
          onClick={status === 'idle' ? startScan : undefined}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-colors cursor-pointer
            ${status === 'idle' ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700' : ''}
            ${status === 'scanning' ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
            ${status === 'success' ? 'bg-emerald-100 dark:bg-emerald-900/20' : ''}
          `}
        >
          <IonIcon 
            icon={fingerPrintOutline} 
            className={`text-5xl transition-colors
              ${status === 'idle' ? 'text-slate-400' : ''}
              ${status === 'scanning' ? 'text-blue-500' : ''}
              ${status === 'success' ? 'text-emerald-500' : ''}
            `}
          />
          
          {/* Scanning Animation */}
          <AnimatePresence>
            {status === 'scanning' && (
              <motion.div 
                initial={{ top: '10%' }}
                animate={{ top: '90%' }}
                transition={{ repeat: Infinity, duration: 1.5, repeatType: 'reverse', ease: 'linear' }}
                className="absolute left-0 right-0 h-1 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"
              />
            )}
          </AnimatePresence>
        </div>

        <div className="h-6 mt-6">
          {status === 'idle' && <span className="text-sm text-slate-500 font-medium">Sentuh sensor untuk scan</span>}
          {status === 'scanning' && <span className="text-sm text-blue-500 font-medium animate-pulse">Memverifikasi biometrik...</span>}
          {status === 'success' && <span className="text-sm text-emerald-500 font-bold">Verifikasi Berhasil!</span>}
        </div>
      </motion.div>
    </div>
  );
}
