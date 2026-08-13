"use client";

import { Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function BookingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
        <div className="flex items-center px-4 py-3 gap-3">
          <Link href="/" className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="font-bold text-lg">Reservasi Dokter</h1>
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 px-1 mb-4">Pilih Jadwal</h2>
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Klinik Umum</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">Dr. Budi Santoso</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">Senin - Jumat</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">08:00 - 12:00</span>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl mt-4 transition-colors">
                Pilih Jadwal Ini
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Klinik Gigi</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">Drg. Rina Wati</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">Selasa & Kamis</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200">14:00 - 18:00</span>
              </div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl mt-4 transition-colors">
                Pilih Jadwal Ini
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
