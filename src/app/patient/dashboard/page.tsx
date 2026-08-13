"use client";

import React, { useState, useEffect } from 'react';
import { BriefcaseMedical, User, LogOut, Clock, QrCode } from 'lucide-react';
import Link from 'next/link';

export default function PatientDashboardPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'UNPAID' | 'PROCESSING' | 'PAID'>('UNPAID');
  
  // Real-time queue
  const [queueNumber, setQueueNumber] = useState(24);
  const [currentServing, setCurrentServing] = useState(21);
  const [estimatedWaitTime, setEstimatedWaitTime] = useState(45); // in minutes
  const [patientName, setPatientName] = useState('Budi Santoso');
  const [medicalRecordNumber, setMedicalRecordNumber] = useState('RM-2026-0813-X');
  const [isLoading, setIsLoading] = useState(true);

  const fetchQueueData = async () => {
    try {
      // Get patients list
      const res = await fetch('/api/db/query?type=patients');
      const data = await res.json();
      if (data.success && data.data) {
        // Use the first seeded patient Budi Santoso
        const patient = Array.isArray(data.data) ? data.data[0] : data.data;
        if (patient) {
          setPatientName(patient.name);
          setMedicalRecordNumber(`RM-${patient.nik ? patient.nik.substring(0, 8) : '2026-X'}`);
          
          // If the patient has bookings, calculate queue based on booking ID
          if (patient.bookings && patient.bookings.length > 0) {
            setQueueNumber(patient.bookings.length * 12); // Dynamic mock queue number from DB
          }
        }
      }

      // Fetch summary statistics to dynamic current queue serving number
      const summaryRes = await fetch('/api/db/query?type=summary');
      const summaryData = await summaryRes.json();
      if (summaryData.success && summaryData.summary) {
        const totalBookings = summaryData.summary.totalBookings || 1;
        setCurrentServing(Math.max(1, totalBookings * 4));
        setEstimatedWaitTime(Math.max(15, (queueNumber - currentServing) * 10));
      }
    } catch (err) {
      console.error('Failed to load queue data from Supabase:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueueData();
    
    // Simulate minor queue movements
    const interval = setInterval(() => {
      setCurrentServing(prev => {
        if (prev < queueNumber - 1) {
          setEstimatedWaitTime(Math.max(5, (queueNumber - prev - 1) * 10));
          return prev + 1;
        }
        return prev;
      });
    }, 20000);

    return () => clearInterval(interval);
  }, [queueNumber, currentServing]);

  const startScanner = async () => {
    setIsScanning(true);
    setScanResult(null);
    setPaymentStatus('UNPAID');
    
    try {
      const { Html5QrcodeScanner } = await import('html5-qrcode');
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
    } catch (err) {
      console.error("Failed to dynamically import html5-qrcode:", err);
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="font-bold flex items-center text-lg">
            <BriefcaseMedical className="w-5 h-5 mr-2" />
            Dashboard Pasien (Live Supabase)
          </h1>
          <div className="flex gap-2">
            <Link href="/patient/profile" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <User className="w-5 h-5 text-slate-300" />
            </Link>
            <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <LogOut className="w-5 h-5 text-slate-300" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
            {isLoading ? (
              <div className="h-12 w-2/3 bg-white/20 animate-pulse rounded-lg"></div>
            ) : (
              <>
                <h2 className="text-xl font-bold mb-1">Halo, {patientName}! 👋</h2>
                <p className="text-sm opacity-90">No. Rekam Medis: {medicalRecordNumber}</p>
              </>
            )}
          </div>

          {/* Real-time Queue Monitor */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-500" />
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
              
              <div className="mt-4 flex justify-between items-center bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-sm text-blue-800 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50">
                <span>Estimasi Waktu Tunggu:</span>
                <span className="font-bold">{estimatedWaitTime} Menit</span>
              </div>
            </div>
          </div>

          {/* QR Payment Gateway */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Pembayaran & Tagihan</h2>
              <p className="text-sm text-slate-500">Scan QR Code tagihan dari loket (QRIS) atau Virtual Account untuk melakukan pembayaran.</p>
              
              {!isScanning && !scanResult && (
                <div className="h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                  <QrCode className="w-8 h-8 text-slate-400 mb-2" />
                  <button 
                    onClick={startScanner}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
                  >
                    Buka Kamera Scanner
                  </button>
                </div>
              )}

              {isScanning && (
                <div id="reader" className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"></div>
              )}

              {scanResult && (
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 dark:text-white">Detail Tagihan</h3>
                    {paymentStatus === 'PAID' ? (
                      <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded">LUNAS</span>
                    ) : paymentStatus === 'PROCESSING' ? (
                      <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">MEMPROSES...</span>
                    ) : (
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">BELUM DIBAYAR</span>
                    )}
                  </div>
                  
                  <div className="text-sm space-y-2 text-slate-600 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>No. Referensi:</span>
                      <span className="font-mono font-medium text-slate-800 dark:text-slate-200">{scanResult.substring(0, 15)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Klinik Zavora (Poli Umum)</span>
                      <span className="font-medium text-slate-800 dark:text-slate-200">Rp 195.000</span>
                    </div>
                  </div>

                  {paymentStatus === 'PAID' ? (
                     <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 p-3 rounded-lg text-sm text-center font-bold border border-emerald-200 dark:border-emerald-800/50">
                       Pembayaran Berhasil Dikonfirmasi!
                     </div>
                  ) : (
                    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 p-3 rounded-lg text-sm text-center animate-pulse border border-amber-200 dark:border-amber-800/50">
                      Menunggu konfirmasi bank / e-wallet...
                    </div>
                  )}
                  
                  <button 
                    className="w-full text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium py-2 transition-colors mt-2"
                    onClick={() => setScanResult(null)}
                  >
                    Tutup Tagihan
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
