"use client";

import { useState } from 'react';
import BiometricAuth from '@/components/BiometricAuth';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function HealthLogPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [bloodPress, setBloodPress] = useState('');
  const [temperature, setTemperature] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!symptoms.trim()) {
      alert('Gejala tidak boleh kosong');
      return;
    }

    setIsSaving(true);
    try {
      if ('serviceWorker' in navigator && 'SyncManager' in window && !navigator.onLine) {
        const { saveHealthLogForSync } = await import('@/lib/idb');
        await saveHealthLogForSync([symptoms], "Logged while offline");
        
        const registration = await navigator.serviceWorker.ready;
        await (registration as any).sync.register('sync-health-logs');
        
        alert('Tersimpan secara lokal (offline). Akan disinkronisasikan saat koneksi internet kembali.');
      } else {
        // Send real API request to Supabase via /api/db/query
        const response = await fetch('/api/db/query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            entity: 'healthLog',
            action: 'create',
            data: {
              symptoms,
              bloodPress,
              temperature,
            },
          }),
        });

        const resData = await response.json();
        if (resData.success) {
          alert('Health Log berhasil disimpan ke Supabase Database!');
        } else {
          alert(`Gagal menyimpan ke database: ${resData.error}`);
        }
      }
      setSymptoms('');
      setBloodPress('');
      setTemperature('');
    } catch (err: any) {
      console.error(err);
      alert(`Gagal menyimpan: ${err.message || 'Error Server'}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      {!isAuthenticated && (
        <BiometricAuth onAuthenticated={() => setIsAuthenticated(true)} />
      )}
      
      <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
        <div className="flex items-center px-4 py-3 gap-3">
          <Link href="/" className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="font-bold text-lg">Catat Health Log</h1>
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 p-4 rounded-xl text-sm border border-blue-100 dark:border-blue-800">
            Catat gejala Anda secara rutin. AI Zavora akan membantu merangkumnya untuk dokter Anda saat konsultasi berikutnya.
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Tekanan Darah (opsional)</label>
              <input 
                type="text" 
                placeholder="Contoh: 120/80" 
                value={bloodPress}
                onChange={(e) => setBloodPress(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            
            <div className="p-4 border-b border-slate-100 dark:border-slate-700">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Suhu Tubuh (opsional)</label>
              <input 
                type="number" 
                placeholder="Contoh: 36.5" 
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="p-4">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Gejala Hari Ini</label>
              <textarea 
                placeholder="Ceritakan keluhan Anda. (misal: pusing, mual sejak pagi)"
                rows={4}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors resize-none"
              ></textarea>
            </div>
          </div>

          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-4 rounded-xl mt-6 transition-colors" 
            onClick={handleSave} 
            disabled={isSaving}
          >
            {isSaving ? 'Menyimpan...' : 'Simpan Health Log ke Database'}
          </button>

          {/* Connect to AI Button */}
          <button 
            onClick={() => document.dispatchEvent(new CustomEvent('open-chatbot'))}
            className="w-full mt-4 py-3 border-2 border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 font-semibold rounded-xl flex justify-center items-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
          >
            Tanyakan Gejala ke Perawat AI
          </button>
        </div>
      </main>
    </div>
  );
}
