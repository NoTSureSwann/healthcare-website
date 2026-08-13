"use client";

import React, { useState } from 'react';
import { FileText, Download, Filter } from 'lucide-react';

export default function AdminReportsPage() {
  const [specialty, setSpecialty] = useState<string>('ALL');

  const handleDownloadCSV = () => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
    // Navigate to the API endpoint to trigger download
    window.open(`/api/export/csv?specialty=${specialty}&timezone=${encodeURIComponent(tz)}`, '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="flex items-center px-4 py-3">
          <h1 className="font-bold flex items-center text-lg">
            <FileText className="w-5 h-5 mr-2" />
            Laporan & Log Aktivitas (CSV)
          </h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="space-y-6">
              <div className="text-center flex flex-col items-center">
                <FileText className="w-16 h-16 text-blue-500 mb-2" />
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Export Activity Logs</h2>
                <p className="text-sm text-slate-500 mt-2">Unduh data interaksi Chatbot, riwayat diagnosis dokter, dan validasi pembayaran untuk keperluan audit dan R&D.</p>
              </div>

              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl space-y-2">
                <label className="text-xs font-bold text-slate-500 flex items-center mb-2">
                  <Filter className="w-4 h-4 mr-1" />
                  Filter Spesialisasi
                </label>
                <select 
                  value={specialty} 
                  onChange={e => setSpecialty(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none"
                >
                  <option value="ALL">Semua Aktivitas</option>
                  <option value="Kardiologi">Kardiologi</option>
                  <option value="Umum">Dokter Umum</option>
                  <option value="Penyakit Dalam">Penyakit Dalam</option>
                  <option value="Admin">Aktivitas Loket/Admin</option>
                </select>
              </div>

              <button 
                onClick={handleDownloadCSV}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors"
              >
                <Download className="w-5 h-5" />
                Download Laporan (CSV)
              </button>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-sm text-blue-800 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50">
            <strong>Catatan Audit:</strong> Data CSV berisi timestamp, detail prompt chatbot, hasil *reasoning* RAG, dan log pembayaran yang diekspor terenkripsi secara default.
          </div>

        </div>
      </main>
    </div>
  );
}
