"use client";

import React, { useState, useEffect } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonBadge } from '@ionic/react';
import { qrCodeOutline, timeOutline, personOutline, logOutOutline, medkitOutline } from 'ionicons/icons';
import { Html5QrcodeScanner } from 'html5-qrcode';
import Link from 'next/link';

export default function PatientDashboardPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'UNPAID' | 'PROCESSING' | 'PAID'>('UNPAID');
  
  // Real-time queue mockup
  const [queueNumber, setQueueNumber] = useState(24);
  const [currentServing, setCurrentServing] = useState(21);
  const [estimatedWaitTime, setEstimatedWaitTime] = useState(45); // in minutes

  useEffect(() => {
    // Simulate real-time queue progression
    const interval = setInterval(() => {
      setCurrentServing(prev => {
        if (prev < queueNumber - 1) {
          setEstimatedWaitTime(Math.max(5, (queueNumber - prev - 1) * 15));
          return prev + 1;
        }
        return prev;
      });
    }, 15000); // Progress queue every 15 seconds for demo

    return () => clearInterval(interval);
  }, [queueNumber]);

  const startScanner = () => {
    setIsScanning(true);
    setScanResult(null);
    setPaymentStatus('UNPAID');
    
    setTimeout(() => {
      const scanner = new Html5QrcodeScanner("reader", { qrbox: { width: 250, height: 250 }, fps: 10 }, false);
      scanner.render((decodedText) => {
        setScanResult(decodedText);
        scanner.clear();
        setIsScanning(false);
        setPaymentStatus('PROCESSING');
        
        // Mock payment processing delay
        setTimeout(() => {
          setPaymentStatus('PAID');
        }, 2000);
      }, (error) => {
        // scan error handling
      });
    }, 100);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={medkitOutline} className="mr-2" />
            Dashboard Pasien
          </IonTitle>
          <IonButton slot="end" fill="clear" color="light" routerLink="/patient/profile">
            <IonIcon icon={personOutline} slot="icon-only" />
          </IonButton>
          <IonButton slot="end" fill="clear" color="light" routerLink="/">
            <IonIcon icon={logOutOutline} slot="icon-only" />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-6">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
            <h2 className="text-xl font-bold mb-1">Halo, Budi Santoso! 👋</h2>
            <p className="text-sm opacity-90">No. Rekam Medis: RM-2026-0813-X</p>
          </div>

          {/* Real-time Queue Monitor */}
          <IonCard className="m-0 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
            <IonCardContent>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center">
                  <IonIcon icon={timeOutline} className="mr-2 text-blue-500" />
                  Antrean Real-Time (Poli Umum)
                </h2>
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block mb-1">Nomor Anda</span>
                  <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">A-{queueNumber}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block mb-1">Sedang Dilayani</span>
                  <span className="text-3xl font-bold text-slate-800 dark:text-white">A-{currentServing}</span>
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-center bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-sm text-blue-800 dark:text-blue-300">
                <span>Estimasi Waktu Tunggu:</span>
                <span className="font-bold">{estimatedWaitTime} Menit</span>
              </div>
            </IonCardContent>
          </IonCard>

          {/* QR Payment Gateway */}
          <IonCard className="m-0 border border-slate-200 dark:border-slate-700">
            <IonCardContent className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Pembayaran & Tagihan</h2>
              <p className="text-sm text-slate-500">Scan QR Code tagihan dari loket (QRIS) atau Virtual Account untuk melakukan pembayaran.</p>
              
              {!isScanning && !scanResult && (
                <div className="h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50">
                  <IonIcon icon={qrCodeOutline} className="text-3xl text-slate-400 mb-2" />
                  <IonButton size="small" onClick={startScanner}>Buka Kamera Scanner</IonButton>
                </div>
              )}

              {isScanning && (
                <div id="reader" className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"></div>
              )}

              {scanResult && (
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 dark:text-white">Detail Tagihan</h3>
                    {paymentStatus === 'PAID' ? (
                      <IonBadge color="success">LUNAS</IonBadge>
                    ) : paymentStatus === 'PROCESSING' ? (
                      <IonBadge color="warning">MEMPROSES...</IonBadge>
                    ) : (
                      <IonBadge color="danger">BELUM DIBAYAR</IonBadge>
                    )}
                  </div>
                  
                  <div className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>No. Referensi:</span>
                      <span className="font-mono">{scanResult.substring(0, 15)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Klinik Zavora (Poli Umum)</span>
                      <span>Rp 195.000</span>
                    </div>
                  </div>

                  {paymentStatus === 'PAID' ? (
                     <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 p-3 rounded-lg text-sm text-center font-bold">
                       Pembayaran Berhasil Dikonfirmasi!
                     </div>
                  ) : (
                    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 p-3 rounded-lg text-sm text-center animate-pulse">
                      Menunggu konfirmasi bank / e-wallet...
                    </div>
                  )}
                  
                  <IonButton expand="block" fill="clear" onClick={() => setScanResult(null)}>Tutup Tagihan</IonButton>
                </div>
              )}
            </IonCardContent>
          </IonCard>

        </div>
      </IonContent>
    </IonPage>
  );
}
