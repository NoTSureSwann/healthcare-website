"use client";

import React, { useState, useEffect } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonToggle, IonBadge } from '@ionic/react';
import { qrCodeOutline, locationOutline, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface LocationData {
  latitude: number | null;
  longitude: number | null;
}

export default function AdminPaymentPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [location, setLocation] = useState<LocationData>({ latitude: null, longitude: null });
  const [isUsd, setIsUsd] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'PENDING' | 'VALIDATED' | 'FAILED'>('PENDING');

  // Mock Invoice Data based on scan
  const mockInvoice = {
    id: 'INV-20260813-001',
    patient: 'Siti Aminah',
    disease: 'ISPA',
    medication: 45000,
    consultation: 150000,
    usdRate: 15500, // 1 USD = 15,500 IDR
  };

  const calculateTotal = () => {
    const subtotalIDR = mockInvoice.medication + mockInvoice.consultation;
    if (isUsd) {
      const subtotalUSD = subtotalIDR / mockInvoice.usdRate;
      const taxUSD = subtotalUSD * 0.0825; // Simulated 8.25% US Sales Tax
      return {
        currency: 'USD',
        subtotal: subtotalUSD,
        tax: taxUSD,
        total: subtotalUSD + taxUSD,
        symbol: '$'
      };
    } else {
      const taxIDR = subtotalIDR * 0.11; // 11% PPN Indonesia
      return {
        currency: 'IDR',
        subtotal: subtotalIDR,
        tax: taxIDR,
        total: subtotalIDR + taxIDR,
        symbol: 'Rp'
      };
    }
  };

  const invoiceCalc = calculateTotal();

  const startScanner = () => {
    setIsScanning(true);
    setScanResult(null);
    setPaymentStatus('PENDING');
    
    // Slight delay to allow DOM to render the div
    setTimeout(() => {
      const scanner = new Html5QrcodeScanner("reader", { qrbox: { width: 250, height: 250 }, fps: 10 }, false);
      scanner.render((decodedText) => {
        setScanResult(decodedText);
        scanner.clear();
        setIsScanning(false);
        getLocation();
      }, (error) => {
        // scan error handling
      });
    }, 100);
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location", error);
        }
      );
    }
  };

  const handleValidate = () => {
    if (!location.latitude) {
      alert("Lokasi belum didapatkan. Pastikan izin lokasi diberikan.");
      return;
    }
    setPaymentStatus('VALIDATED');
    alert(`Pembayaran tervalidasi di koordinat: ${location.latitude}, ${location.longitude}`);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={qrCodeOutline} className="mr-2" />
            Admin Loket - Validasi Pembayaran
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-6">
          
          <IonCard className="m-0 border border-slate-200 dark:border-slate-700">
            <IonCardContent className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Scan QR Tagihan Pasien</h2>
              
              {!isScanning && !scanResult && (
                <div className="h-48 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50">
                  <IonIcon icon={qrCodeOutline} className="text-4xl text-slate-400 mb-2" />
                  <p className="text-slate-500 text-sm mb-4">Arahkan kamera ke QR Code Tagihan</p>
                  <IonButton onClick={startScanner}>Buka Kamera & Scan</IonButton>
                </div>
              )}

              {isScanning && (
                <div id="reader" className="w-full rounded-xl overflow-hidden"></div>
              )}

              {scanResult && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-blue-800 dark:text-blue-400">Hasil Scan</h3>
                    <IonBadge color="success">Berhasil</IonBadge>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">ID Tagihan</span>
                      <span className="font-mono font-bold">{mockInvoice.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Pasien</span>
                      <span className="font-bold">{mockInvoice.patient}</span>
                    </div>
                    
                    <hr className="my-2 border-slate-200 dark:border-slate-700" />
                    
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-800 dark:text-white">Mata Uang</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs">IDR</span>
                        <IonToggle checked={isUsd} onIonChange={e => setIsUsd(e.detail.checked)} />
                        <span className="text-xs">USD</span>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{invoiceCalc.symbol} {invoiceCalc.subtotal.toLocaleString(undefined, { minimumFractionDigits: isUsd ? 2 : 0, maximumFractionDigits: isUsd ? 2 : 0 })}</span>
                    </div>
                    <div className="flex justify-between text-rose-500">
                      <span>Pajak ({isUsd ? '8.25% US Tax' : '11% PPN'})</span>
                      <span>{invoiceCalc.symbol} {invoiceCalc.tax.toLocaleString(undefined, { minimumFractionDigits: isUsd ? 2 : 0, maximumFractionDigits: isUsd ? 2 : 0 })}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                      <span>Total Tagihan</span>
                      <span>{invoiceCalc.symbol} {invoiceCalc.total.toLocaleString(undefined, { minimumFractionDigits: isUsd ? 2 : 0, maximumFractionDigits: isUsd ? 2 : 0 })}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                      <IonIcon icon={locationOutline} className="text-lg text-emerald-500" />
                      <div>
                        <div className="font-bold">Geo-Location Verifier (Anti-Fraud)</div>
                        <div className="text-slate-500">
                          {location.latitude ? `${location.latitude.toFixed(6)}, ${location.longitude?.toFixed(6)}` : 'Mengambil lokasi...'}
                        </div>
                      </div>
                    </div>

                    {paymentStatus === 'PENDING' ? (
                      <IonButton expand="block" onClick={handleValidate} disabled={!location.latitude}>
                        <IonIcon icon={checkmarkCircleOutline} slot="start" />
                        Validasi & Terima Pembayaran
                      </IonButton>
                    ) : (
                      <div className="bg-emerald-500 text-white p-3 rounded-xl text-center font-bold flex items-center justify-center gap-2">
                        <IonIcon icon={checkmarkCircleOutline} className="text-xl" />
                        Pembayaran Divalidasi
                      </div>
                    )}
                    
                    <IonButton expand="block" fill="clear" color="medium" onClick={() => setScanResult(null)}>
                      Scan Ulang
                    </IonButton>
                  </div>
                </div>
              )}
            </IonCardContent>
          </IonCard>

        </div>
      </IonContent>
    </IonPage>
  );
}
