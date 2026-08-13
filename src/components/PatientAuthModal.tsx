"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IonIcon, IonInput, IonItem, IonButton } from '@ionic/react';
import { closeOutline, personAddOutline, logInOutline } from 'ionicons/icons';

interface PatientAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export default function PatientAuthModal({ isOpen, onClose, onAuthenticated }: PatientAuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      onAuthenticated();
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-lg text-slate-800 dark:text-white">
                {mode === 'login' ? 'Masuk Pasien' : 'Daftar Pasien Baru'}
              </h2>
              <button onClick={onClose} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 hover:text-slate-800 dark:hover:text-white">
                <IonIcon icon={closeOutline} className="text-xl block" />
              </button>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                    <IonInput label="Nama Lengkap" labelPlacement="floating" type="text" required />
                  </IonItem>
                )}
                
                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput label="NIK / No KTP" labelPlacement="floating" type="number" required />
                </IonItem>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput label="Nomor WhatsApp" labelPlacement="floating" type="tel" required />
                </IonItem>

                <IonButton type="submit" expand="block" className="mt-6" disabled={isLoading}>
                  <IonIcon icon={mode === 'login' ? logInOutline : personAddOutline} slot="start" />
                  {isLoading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar Sekarang'}
                </IonButton>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-500">
                  {mode === 'login' ? 'Belum punya akun rekam medis?' : 'Sudah terdaftar di klinik?'}
                </p>
                <button 
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-1"
                >
                  {mode === 'login' ? 'Daftar Pasien Baru' : 'Masuk Sekarang'}
                </button>
              </div>

              <div className="text-center mt-6">
                <p className="text-xs text-slate-500 mb-2">Dengan mendaftar, Anda menyetujui kebijakan privasi & standar keamanan medis:</p>
                <div className="flex flex-wrap justify-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                  <a href="/documents#hipaa" target="_blank" rel="noopener noreferrer">HIPAA</a>
                  <span>&bull;</span>
                  <a href="/documents#fhir" target="_blank" rel="noopener noreferrer">FHIR</a>
                  <span>&bull;</span>
                  <a href="/documents#permenkes" target="_blank" rel="noopener noreferrer">PERMENKES 2026</a>
                  <span>&bull;</span>
                  <a href="/documents#uu-ite" target="_blank" rel="noopener noreferrer">UU ITE & PDP</a>
                  <span>&bull;</span>
                  <a href="/documents#nsa-sca" target="_blank" rel="noopener noreferrer">NSA & SCA</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
