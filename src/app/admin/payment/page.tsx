"use client";

import React, { useState, useEffect } from 'react';
import { QrCode, MapPin, CheckCircle, XCircle } from 'lucide-react';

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

  const startScanner = async () => {
    setIsScanning(true);
    setScanResult(null);
    setPaymentStatus('PENDING');
    
    try {
      const { Html5QrcodeScanner } = await import('html5-qrcode');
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
    } catch (err) {
      console.error("Failed to dynamically import html5-qrcode:", err);
      setIsScanning(false);
    }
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
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="flex items-center px-4 py-3">
          <h1 className="font-bold flex items-center text-lg">
            <QrCode className="w-5 h-5 mr-2" />
            Admin Loket - Validasi Pembayaran
          </h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Scan QR Tagihan Pasien</h2>
              
              {!isScanning && !scanResult && (
                <div className="h-48 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50">
                  <QrCode className="w-10 h-10 text-slate-400 mb-2" />
                  <p className="text-slate-500 text-sm mb-4">Arahkan kamera ke QR Code Tagihan</p>
                  <button 
                    onClick={startScanner}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl transition-colors"
                  >
                    Buka Kamera & Scan
                  </button>
                </div>
              )}

              {isScanning && (
                <div id="reader" className="w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800"></div>
              )}

              {scanResult && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-blue-800 dark:text-blue-400">Hasil Scan</h3>
                    <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded">Berhasil</span>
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
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">IDR</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer" 
                            checked={isUsd}
                            onChange={(e) => setIsUsd(e.target.checked)}
                          />
                          <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                        </label>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">USD</span>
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
                    <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <div className="font-bold text-xs text-slate-800 dark:text-white">Geo-Location Verifier (Anti-Fraud)</div>
                        <div className="text-[10px] text-slate-500">
                          {location.latitude ? `${location.latitude.toFixed(6)}, ${location.longitude?.toFixed(6)}` : 'Mengambil lokasi...'}
                        </div>
                      </div>
                    </div>

                    {paymentStatus === 'PENDING' ? (
                      <button 
                        onClick={handleValidate} 
                        disabled={!location.latitude}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors disabled:opacity-50"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Validasi & Terima Pembayaran
                      </button>
                    ) : (
                      <div className="bg-emerald-500 text-white p-3 rounded-xl text-center font-bold flex items-center justify-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Pembayaran Divalidasi
                      </div>
                    )}
                    
                    <button 
                      onClick={() => setScanResult(null)}
                      className="w-full text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium py-2 transition-colors"
                    >
                      Scan Ulang
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
