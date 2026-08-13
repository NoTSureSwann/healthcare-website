"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, LogIn } from 'lucide-react';

interface PatientAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export default function PatientAuthModal({ isOpen, onClose, onAuthenticated }: PatientAuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [idType, setIdType] = useState<'BPJS' | 'SATUSEHAT' | 'US_NPI'>('BPJS');
  const [idValue, setIdValue] = useState('');
  const [idError, setIdError] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState('');

  const validateID = (type: 'BPJS' | 'SATUSEHAT' | 'US_NPI', val: string) => {
    setIdError('');
    if (!val) return false;
    
    if (type === 'BPJS') {
      if (!/^\d{13}$/.test(val)) {
        setIdError('Nomor Kartu BPJS harus tepat 13 digit angka.');
        return false;
      }
    } else if (type === 'SATUSEHAT') {
      if (!/^P\d{11}$/.test(val)) {
        setIdError('SatuSehat ID harus diawali huruf P dan 11 digit angka (e.g. P00012345678).');
        return false;
      }
    } else if (type === 'US_NPI') {
      if (!/^\d{10}$/.test(val)) {
        setIdError('NPI harus tepat 10 digit angka.');
        return false;
      }
    }
    return true;
  };

  const handleVerify = () => {
    if (!validateID(idType, idValue)) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsVerified(true);
      if (idType === 'BPJS') {
        setVerificationStatus('BPJS Aktif • Faskes: Klinik Pratama Zavora • Kelas I');
        localStorage.setItem('verified_bpjs', JSON.stringify({
          number: idValue,
          status: 'AKTIF',
          faskes: 'Klinik Pratama Zavora',
          class: 'Kelas I'
        }));
      } else if (idType === 'SATUSEHAT') {
        setVerificationStatus('SatuSehat Terkoneksi • RME Terverifikasi');
        localStorage.setItem('verified_satusehat', idValue);
      } else {
        setVerificationStatus('NPI US Valid • Provider Terdaftar');
        localStorage.setItem('verified_us_npi', idValue);
      }
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idValue && !isVerified && !validateID(idType, idValue)) {
      return;
    }
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('patient_logged_in', 'true');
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
              <button onClick={onClose} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[80vh] hide-scrollbar">
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div className="flex flex-col">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Nama Lengkap</label>
                    <input type="text" required className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white text-sm rounded-xl py-3 px-4 border border-slate-200 dark:border-slate-700 outline-none" placeholder="Masukkan nama lengkap" />
                  </div>
                )}
                
                <div className="flex flex-col">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">NIK / No KTP</label>
                  <input type="number" required className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white text-sm rounded-xl py-3 px-4 border border-slate-200 dark:border-slate-700 outline-none" placeholder="Masukkan NIK" />
                </div>

                <div className="flex flex-col">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Nomor WhatsApp</label>
                  <input type="tel" required className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white text-sm rounded-xl py-3 px-4 border border-slate-200 dark:border-slate-700 outline-none" placeholder="Contoh: 08123456789" />
                </div>

                {/* Dropdown Tipe ID Kesehatan */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Integrasi ID Kesehatan (Opsional)</label>
                  <select 
                    value={idType} 
                    onChange={(e) => {
                      setIdType(e.target.value as any);
                      setIdValue('');
                      setIdError('');
                      setIsVerified(false);
                      setVerificationStatus('');
                    }}
                    className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white text-sm rounded-xl py-3 px-4 border border-slate-200 dark:border-slate-700 outline-none"
                  >
                    <option value="BPJS">BPJS Kesehatan (Indonesia)</option>
                    <option value="SATUSEHAT">SatuSehat ID (Indonesia)</option>
                    <option value="US_NPI">US NPI / Health ID (Global)</option>
                  </select>
                </div>

                {/* Input ID Kesehatan */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input 
                        type="text" 
                        placeholder={idType === 'BPJS' ? 'Contoh: 0001234567890' : idType === 'SATUSEHAT' ? 'Contoh: P00012345678' : 'Contoh: 1234567890'} 
                        value={idValue}
                        onChange={(e) => {
                          setIdValue(e.target.value);
                          validateID(idType, e.target.value);
                        }}
                        className={`w-full bg-slate-100 dark:bg-slate-800 dark:text-white text-sm rounded-xl py-3 px-4 border outline-none ${idError ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                      />
                    </div>
                    <button 
                      type="button" 
                      onClick={handleVerify}
                      disabled={!idValue || !!idError || isLoading}
                      className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold disabled:opacity-50 transition-colors"
                    >
                      Verifikasi
                    </button>
                  </div>
                  {idError && <p className="text-xs text-red-500">{idError}</p>}
                  {verificationStatus && (
                    <p className={`text-xs ${isVerified ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-500'}`}>
                      ✓ {verificationStatus}
                    </p>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading || (!!idValue && !isVerified)}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl mt-6 disabled:opacity-50 transition-colors"
                >
                  {mode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  {isLoading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar Sekarang'}
                </button>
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
