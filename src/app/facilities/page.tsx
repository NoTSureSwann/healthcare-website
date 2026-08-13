"use client";

import { MapPin, Compass, ChevronLeft, Search } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function FacilitiesPage() {
  const [search, setSearch] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const facilities = [
    { name: 'Puskesmas Kecamatan Setiabudi', dist: '1.2 km', type: 'Puskesmas' },
    { name: 'Klinik Pratama Sehat Sejahtera', dist: '2.5 km', type: 'Klinik Pratama' },
    { name: 'RSUD Mampang', dist: '4.0 km', type: 'Rumah Sakit' },
  ];

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolokasi tidak didukung oleh browser Anda.");
      return;
    }
    
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        // Fallback geocoding mock
        setSearch(`Lat: ${position.coords.latitude.toFixed(2)}, Lng: ${position.coords.longitude.toFixed(2)}`);
      },
      (error) => {
        setIsLocating(false);
        alert("Gagal mendapatkan lokasi. Pastikan izin lokasi diberikan.");
      }
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
        <div className="flex items-center px-4 py-3 gap-3">
          <Link href="/" className="p-1 hover:bg-white/20 rounded-full transition-colors" aria-label="Kembali ke Beranda">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="font-bold text-lg">Cari Fasilitas Kesehatan</h1>
        </div>
        <div className="flex px-4 pb-3 gap-2 items-center">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text"
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ketik lokasi atau nama klinik..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl pl-10 pr-4 py-2 outline-none border border-transparent focus:border-blue-400 transition-colors"
            />
          </div>
          <button 
            onClick={handleGetLocation} 
            disabled={isLocating}
            className="p-2.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-800/50 rounded-xl transition-colors"
            aria-label="Gunakan lokasi saya saat ini"
          >
            <Compass className={`w-5 h-5 ${isLocating ? 'animate-spin opacity-50' : ''}`} />
          </button>
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-0">
          {/* Map placeholder */}
          <div className="h-64 bg-slate-200 dark:bg-slate-800 flex items-center justify-center relative overflow-hidden">
            <div className="text-slate-500 flex flex-col items-center">
              <MapPin className="w-10 h-10 mb-2" />
              <span>Map View (Google Maps / Leaflet)</span>
            </div>
          </div>

          <div className="p-4 max-w-lg mx-auto space-y-4">
            <h2 className="font-bold text-lg text-slate-800 dark:text-slate-100">Faskes Terdekat</h2>
            
            {isLocating ? (
              // Skeleton UI
              Array.from({ length: 3 }).map((_, idx) => (
                <div key={`skel-${idx}`} className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 animate-pulse">
                  <div className="flex justify-between items-start">
                    <div className="w-2/3 space-y-2">
                      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                    </div>
                    <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex-1"></div>
                    <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex-1"></div>
                  </div>
                </div>
              ))
            ) : (
              facilities.map((fac, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 transition-shadow hover:shadow-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">{fac.name}</h3>
                      <p className="text-sm text-slate-500 mt-1">{fac.type}</p>
                    </div>
                    <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap">
                      {fac.dist}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 py-2 rounded-lg font-medium text-sm border border-blue-100 dark:border-blue-800 transition-colors">
                      Petunjuk Arah
                    </button>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium text-sm transition-colors">
                      Buat Janji
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
