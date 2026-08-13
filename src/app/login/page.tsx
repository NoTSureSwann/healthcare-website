"use client";

import React, { useState } from 'react';
import { IonPage, IonContent, IonCard, IonCardContent, IonInput, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/react';
import { logInOutline, lockClosedOutline, personCircleOutline } from 'ionicons/icons';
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
    <IonPage>
      <IonContent className="bg-slate-900">
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-[#090d16] text-white">
          <div className="w-full max-w-md">
            
            <div className="flex flex-col items-center mb-8">
              <div className="bg-white/10 p-3 rounded-2xl mb-4">
                <Image src="/logo.png" alt="Zavora Logo" width={64} height={64} priority className="rounded-xl" />
              </div>
              <h1 className="text-2xl font-bold">Zavora Medical Portal</h1>
              <p className="text-slate-400 text-sm mt-1 text-center">Login khusus untuk Tenaga Medis dan Admin Loket.</p>
            </div>

            <IonCard className="m-0 bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl">
              <IonCardContent className="p-6">
                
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
                    <IonItem lines="none" className="rounded-xl border border-slate-600" style={{ '--background': '#1e293b' }}>
                      <IonIcon icon={personCircleOutline} slot="start" className="text-slate-400" />
                      <IonInput type="text" placeholder={`Contoh: ${role === 'ADMIN' ? 'ADM-1234' : 'DR-5678'}`} required />
                    </IonItem>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400 ml-1">Password / PIN</label>
                    <IonItem lines="none" className="rounded-xl border border-slate-600" style={{ '--background': '#1e293b' }}>
                      <IonIcon icon={lockClosedOutline} slot="start" className="text-slate-400" />
                      <IonInput type="password" placeholder="Masukkan password" required />
                    </IonItem>
                  </div>

                  <IonButton type="submit" expand="block" className="mt-6" disabled={isLoading} color={role === 'ADMIN' ? 'primary' : 'success'}>
                    <IonIcon icon={logInOutline} slot="start" />
                    {isLoading ? 'Memverifikasi...' : 'Masuk ke Portal'}
                  </IonButton>
                </form>

              </IonCardContent>
            </IonCard>
            
            <p className="text-center text-xs text-slate-500 mt-6">
              Portal ini diamankan dengan enkripsi *end-to-end* sesuai standar rekam medis elektronik SATUSEHAT.
            </p>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}
