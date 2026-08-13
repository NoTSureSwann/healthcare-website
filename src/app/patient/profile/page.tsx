"use client";

import React, { useState } from 'react';
import { UserCircle, Save, Trash2, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PatientProfilePage() {
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);
  
  // Mock Profile State
  const [profile, setProfile] = useState({
    name: 'Budi Santoso', // Disabled
    email: 'budi.dummy@zavora.local', // Disabled
    phone: '081234567890',
    address: 'Jl. Kesehatan No. 123, Jakarta',
    bloodType: 'O',
    allergies: 'Debu, Penisilin'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API update
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm("PERINGATAN: Apakah Anda yakin ingin menghapus akun secara permanen? Data rekam medis tidak dapat dikembalikan.");
    if (confirmDelete) {
      alert("Akun telah dihapus.");
      router.push('/');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="flex items-center px-4 py-3 gap-3">
          <Link href="/patient/dashboard" className="p-1 hover:bg-slate-800 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-slate-300" />
          </Link>
          <h1 className="font-bold flex items-center text-lg">
            <UserCircle className="w-5 h-5 mr-2" />
            Profil Pasien
          </h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="p-6">
              <form onSubmit={handleSave} className="space-y-4">
                
                <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">Informasi Dasar (Tidak Bisa Diubah)</h2>
                
                <div className="space-y-1 opacity-75">
                  <label className="text-xs font-semibold text-slate-500">Nama Lengkap</label>
                  <input 
                    type="text"
                    value={profile.name} 
                    disabled
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 rounded-lg p-3 outline-none cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1 opacity-75">
                  <label className="text-xs font-semibold text-slate-500">Email Terdaftar</label>
                  <input 
                    type="email"
                    value={profile.email} 
                    disabled
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 rounded-lg p-3 outline-none cursor-not-allowed"
                  />
                </div>

                <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mt-6 mb-4">Data Medis & Kontak (Dapat Diubah)</h2>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Nomor WhatsApp</label>
                  <input 
                    type="tel"
                    value={profile.phone} 
                    onChange={e => setProfile({...profile, phone: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Alamat Domisili</label>
                  <input 
                    type="text"
                    value={profile.address} 
                    onChange={e => setProfile({...profile, address: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Golongan Darah</label>
                  <input 
                    type="text"
                    value={profile.bloodType} 
                    onChange={e => setProfile({...profile, bloodType: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Alergi</label>
                  <input 
                    type="text"
                    value={profile.allergies} 
                    onChange={e => setProfile({...profile, allergies: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl mt-6 transition-colors"
                >
                  <Save className="w-5 h-5" />
                  Simpan Perubahan
                </button>
              </form>
            </div>
          </div>

          <div className="border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-900/10 rounded-2xl p-6">
            <h3 className="font-bold text-rose-600 dark:text-rose-400 mb-2">Zona Berbahaya</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Hapus akun Zavora Anda beserta semua rekam medis terkait.</p>
            <button 
              onClick={handleDelete}
              className="w-full flex items-center justify-center gap-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold py-3 px-4 rounded-xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              Hapus Akun Permanen
            </button>
          </div>

        </div>
      </main>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-lg font-medium animate-in fade-in slide-in-from-bottom-4">
          Profil berhasil diperbarui.
        </div>
      )}
    </div>
  );
}
