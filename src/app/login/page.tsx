"use client";

import React, { useState } from 'react';
import { LogIn, Lock, UserCircle } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [role, setRole] = useState<'DOKTER' | 'ADMIN'>('ADMIN');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      router.push('/admin'); // Redirect to B2B command center after login
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#090d16] text-white">
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          
          <div className="flex flex-col items-center mb-8">
            <div className="bg-white/10 p-3 rounded-2xl mb-4">
              <Image src="/logo.png" alt="Zavora Logo" width={64} height={64} priority className="rounded-xl" />
            </div>
            <h1 className="text-2xl font-bold">Zavora Medical Portal</h1>
            <p className="text-slate-400 text-sm mt-1 text-center">Login khusus untuk Tenaga Medis dan Admin Loket.</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl p-6">
            
            {/* Role Selector */}
            <div className="flex bg-slate-900 p-1 rounded-lg mb-6">
              <button 
                onClick={() => setRole('ADMIN')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${role === 'ADMIN' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Admin Loket
              </button>
              <button 
                onClick={() => setRole('DOKTER')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${role === 'DOKTER' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Dokter
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 ml-1">ID Karyawan / NIK</label>
                <div className="relative">
                  <UserCircle className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder={`Contoh: ${role === 'ADMIN' ? 'ADM-1234' : 'DR-5678'}`} 
                    required 
                    className="w-full bg-[#1e293b] border border-slate-600 text-white rounded-xl pl-10 pr-4 py-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 ml-1">Password / PIN</label>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="password" 
                    placeholder="Masukkan password" 
                    required 
                    className="w-full bg-[#1e293b] border border-slate-600 text-white rounded-xl pl-10 pr-4 py-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading} 
                className={`w-full flex items-center justify-center gap-2 font-bold py-3 px-4 rounded-xl mt-6 transition-colors disabled:opacity-50 ${role === 'ADMIN' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
              >
                <LogIn className="w-5 h-5" />
                {isLoading ? 'Memverifikasi...' : 'Masuk ke Portal'}
              </button>
            </form>

          </div>
          
          <p className="text-center text-xs text-slate-500 mt-6">
            Portal ini diamankan dengan enkripsi *end-to-end* sesuai standar rekam medis elektronik SATUSEHAT.
          </p>

        </div>
      </main>
    </div>
  );
}
