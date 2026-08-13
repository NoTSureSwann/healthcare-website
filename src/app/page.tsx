"use client";

import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonIcon } from '@ionic/react';
import { calendarOutline, medkitOutline, mapOutline, chatbubblesOutline, analyticsOutline } from 'ionicons/icons';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import PatientAuthModal from '@/components/PatientAuthModal';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [bpjsInfo, setBpjsInfo] = useState<any>(null);
  const [satusehatId, setSatusehatId] = useState<string | null>(null);
  const [usNpi, setUsNpi] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLogged = localStorage.getItem('patient_logged_in') === 'true';
      setIsLoggedIn(isLogged);
      
      const bpjs = localStorage.getItem('verified_bpjs');
      if (bpjs) setBpjsInfo(JSON.parse(bpjs));
      
      const ss = localStorage.getItem('verified_satusehat');
      if (ss) setSatusehatId(ss);
      
      const npi = localStorage.getItem('verified_us_npi');
      if (npi) setUsNpi(npi);
    }
  }, []);

  const handleAuthenticated = () => {
    setIsLoggedIn(true);
    const bpjs = localStorage.getItem('verified_bpjs');
    if (bpjs) setBpjsInfo(JSON.parse(bpjs));
    
    const ss = localStorage.getItem('verified_satusehat');
    if (ss) setSatusehatId(ss);
    
    const npi = localStorage.getItem('verified_us_npi');
    if (npi) setUsNpi(npi);
  };

  const handleLogout = () => {
    localStorage.removeItem('patient_logged_in');
    localStorage.removeItem('verified_bpjs');
    localStorage.removeItem('verified_satusehat');
    localStorage.removeItem('verified_us_npi');
    setIsLoggedIn(false);
    setBpjsInfo(null);
    setSatusehatId(null);
    setUsNpi(null);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="primary" className="p-2">
          <div className="flex items-center justify-between pl-4 pr-2 w-full">
            <div className="flex items-center gap-2">
              <Image 
                src="/logo.png" 
                alt="Zavora Logo" 
                width={32} 
                height={32} 
                className="rounded-lg bg-white/10 p-1"
                priority 
                fetchPriority="high" 
              />
              <IonTitle className="font-bold text-2xl tracking-tight p-0 m-0">Zavora Life</IonTitle>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white/10 rounded-full text-white flex items-center">
                <ThemeToggle />
              </div>
              <LanguageToggle />
            </div>
          </div>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 space-y-6 max-w-lg mx-auto">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl font-bold mb-2">Halo, {isLoggedIn ? 'Budi Santoso' : 'Pasien'}! 👋</h2>
              <p className="text-sm opacity-90">Bagaimana keadaan kesehatan Anda hari ini? Zavora siap membantu.</p>
              {!isLoggedIn ? (
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="mt-4 px-4 py-2 bg-white text-blue-600 text-xs font-bold rounded-full hover:bg-blue-50 transition-colors"
                >
                  Daftar / Masuk
                </button>
              ) : (
                <button 
                  onClick={handleLogout}
                  className="mt-4 px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-full hover:bg-red-750 transition-colors"
                >
                  Keluar / Reset Data
                </button>
              )}
            </div>
          </div>
          {/* BPJS KIS Digital Card */}
          {isLoggedIn && bpjsInfo && (
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden border border-emerald-500/20">
              {/* Card Hologram Pattern */}
              <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 translate-x-10 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-xs tracking-widest text-emerald-200">KARTU INDONESIA SEHAT</h3>
                  <p className="text-[10px] opacity-75">BPJS Kesehatan</p>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold border border-white/10 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {bpjsInfo.status}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] text-emerald-200">Nama Peserta</p>
                  <p className="font-bold text-base tracking-wide">Budi Santoso</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-emerald-200">Nomor Kartu</p>
                    <p className="font-bold tracking-wider text-sm">{bpjsInfo.number}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-200">NIK (KTP)</p>
                    <p className="font-bold tracking-wider text-sm">3273012345670001</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10 text-xs">
                  <div>
                    <p className="opacity-75">Faskes Tingkat I</p>
                    <p className="font-semibold text-emerald-100">{bpjsInfo.faskes}</p>
                  </div>
                  <div>
                    <p className="opacity-75">Kelas Rawat</p>
                    <p className="font-semibold text-emerald-100">{bpjsInfo.class}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SatuSehat & US NPI Status Card */}
          {isLoggedIn && (satusehatId || usNpi) && (
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white shadow-md space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Status Integrasi Sistem</h4>
              <div className="divide-y divide-slate-700">
                {satusehatId && (
                  <div className="flex justify-between items-center py-2 text-xs">
                    <span className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                      SATUSEHAT ID
                    </span>
                    <span className="font-mono bg-blue-900/30 text-blue-300 px-2.5 py-0.5 rounded-full font-semibold border border-blue-800">
                      {satusehatId}
                    </span>
                  </div>
                )}
                {usNpi && (
                  <div className="flex justify-between items-center py-2 text-xs">
                    <span className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                      US NPI / Health ID
                    </span>
                    <span className="font-mono bg-purple-900/30 text-purple-300 px-2.5 py-0.5 rounded-full font-semibold border border-purple-800">
                      {usNpi}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 px-1">Layanan Utama</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/booking" className="block">
              <IonCard className="m-0 shadow-sm hover:shadow-md transition-shadow">
                <IonCardContent className="flex flex-col items-center p-4 text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-3">
                    <IonIcon icon={calendarOutline} className="text-2xl" />
                  </div>
                  <span className="font-medium text-sm text-slate-700 dark:text-slate-200">Reservasi & Jadwal</span>
                </IonCardContent>
              </IonCard>
            </Link>

            <Link href="/facilities" className="block">
              <IonCard className="m-0 shadow-sm hover:shadow-md transition-shadow">
                <IonCardContent className="flex flex-col items-center p-4 text-center">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-3">
                    <IonIcon icon={mapOutline} className="text-2xl" />
                  </div>
                  <span className="font-medium text-sm text-slate-700 dark:text-slate-200">Cari Faskes</span>
                </IonCardContent>
              </IonCard>
            </Link>

            <Link href="/health-log" className="block">
              <IonCard className="m-0 shadow-sm hover:shadow-md transition-shadow">
                <IonCardContent className="flex flex-col items-center p-4 text-center">
                  <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-full flex items-center justify-center mb-3">
                    <IonIcon icon={medkitOutline} className="text-2xl" />
                  </div>
                  <span className="font-medium text-sm text-slate-700 dark:text-slate-200">Health Log & Gejala</span>
                </IonCardContent>
              </IonCard>
            </Link>

            <div className="block cursor-pointer" onClick={() => document.dispatchEvent(new CustomEvent('open-chatbot'))}>
              <IonCard className="m-0 shadow-sm hover:shadow-md transition-shadow border border-blue-200 dark:border-blue-800">
                <IonCardContent className="flex flex-col items-center p-4 text-center">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-3">
                    <IonIcon icon={chatbubblesOutline} className="text-2xl" />
                  </div>
                  <span className="font-medium text-sm text-slate-700 dark:text-slate-200">Tanya Perawat AI</span>
                </IonCardContent>
              </IonCard>
            </div>
          </div>

          {/* JKN & SATUSEHAT Integration Info */}
          <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 px-1 mt-6">Konektivitas Medis Nasional</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-3">
                  <span className="font-bold text-sm">JKN</span>
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">Mobile JKN & BPJS</h4>
                <p className="text-xs text-slate-500 mt-1">Cek keaktifan peserta, antrean faskes rujukan, dan kelas kamar perawatan BPJS secara langsung.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-3">
                  <span className="font-bold text-xs text-center">SATU<br/>SEHAT</span>
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">SATUSEHAT Kemenkes</h4>
                <p className="text-xs text-slate-500 mt-1">Integrasi data rekam medis elektronik (RME) berbasis FHIR. Sinkronisasi data kunjungan dan imunisasi.</p>
              </div>
            </div>
          </div>

          {/* Admin Dashboard Link for Investors */}
          <Link href="/admin" className="block mt-4">
            <IonCard className="m-0 shadow-sm border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/10">
              <IonCardContent className="flex items-center gap-4 p-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center shrink-0">
                  <IonIcon icon={analyticsOutline} className="text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base">B2B Command Center</h4>
                  <p className="text-xs text-slate-500">Live analytics & R&D insights untuk operasional klinik.</p>
                </div>
              </IonCardContent>
            </IonCard>
          </Link>

          {/* Recent Activity */}
          <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 px-1 mt-6">Aktivitas Terakhir</h3>
          <IonCard className="m-0 shadow-sm">
            <IonCardContent>
              <div className="flex items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="w-2 h-2 mt-2 rounded-full bg-emerald-500"></div>
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">Konsultasi Selesai</p>
                  <p className="text-sm text-slate-500">Dr. Andi - Poli Umum, Puskesmas Melati</p>
                  <p className="text-xs text-slate-400 mt-1">Kemarin, 14:30</p>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>

      <PatientAuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onAuthenticated={handleAuthenticated} 
      />
    </IonPage>
  );
}
