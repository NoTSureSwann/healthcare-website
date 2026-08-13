"use client";

import React, { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonInput, IonItem, IonLabel, IonToast } from '@ionic/react';
import { personCircleOutline, saveOutline, trashOutline, arrowBackOutline } from 'ionicons/icons';
import { useRouter } from 'next/navigation';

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
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm("PERINGATAN: Apakah Anda yakin ingin menghapus akun secara permanen? Data rekam medis tidak dapat dikembalikan.");
    if (confirmDelete) {
      alert("Akun telah dihapus.");
      router.push('/');
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonButton slot="start" fill="clear" color="light" routerLink="/patient/dashboard">
            <IonIcon icon={arrowBackOutline} slot="icon-only" />
          </IonButton>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={personCircleOutline} className="mr-2" />
            Profil Pasien
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-6">
          
          <IonCard className="m-0 border border-slate-200 dark:border-slate-700">
            <IonCardContent>
              <form onSubmit={handleSave} className="space-y-4">
                
                <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">Informasi Dasar (Tidak Bisa Diubah)</h2>
                
                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 opacity-75">
                  <IonInput 
                    label="Nama Lengkap" 
                    labelPlacement="floating" 
                    value={profile.name} 
                    disabled
                  />
                </IonItem>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 opacity-75">
                  <IonInput 
                    label="Email Terdaftar" 
                    labelPlacement="floating" 
                    value={profile.email} 
                    disabled
                  />
                </IonItem>

                <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mt-6 mb-4">Data Medis & Kontak (Dapat Diubah)</h2>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput 
                    label="Nomor WhatsApp" 
                    labelPlacement="floating" 
                    value={profile.phone} 
                    onIonChange={e => setProfile({...profile, phone: e.detail.value!})}
                  />
                </IonItem>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput 
                    label="Alamat Domisili" 
                    labelPlacement="floating" 
                    value={profile.address} 
                    onIonChange={e => setProfile({...profile, address: e.detail.value!})}
                  />
                </IonItem>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput 
                    label="Golongan Darah" 
                    labelPlacement="floating" 
                    value={profile.bloodType} 
                    onIonChange={e => setProfile({...profile, bloodType: e.detail.value!})}
                  />
                </IonItem>

                <IonItem lines="none" className="rounded-xl border border-slate-200 dark:border-slate-700">
                  <IonInput 
                    label="Alergi" 
                    labelPlacement="floating" 
                    value={profile.allergies} 
                    onIonChange={e => setProfile({...profile, allergies: e.detail.value!})}
                  />
                </IonItem>

                <IonButton type="submit" expand="block" className="mt-6">
                  <IonIcon icon={saveOutline} slot="start" />
                  Simpan Perubahan
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>

          <IonCard className="m-0 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-900/10">
            <IonCardContent>
              <h3 className="font-bold text-rose-600 dark:text-rose-400 mb-2">Zona Berbahaya</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Hapus akun Zavora Anda beserta semua rekam medis terkait.</p>
              <IonButton expand="block" color="danger" fill="outline" onClick={handleDelete}>
                <IonIcon icon={trashOutline} slot="start" />
                Hapus Akun Permanen
              </IonButton>
            </IonCardContent>
          </IonCard>

        </div>
      </IonContent>

      <IonToast
        isOpen={showToast}
        onDidDismiss={() => setShowToast(false)}
        message="Profil berhasil diperbarui."
        duration={2000}
        color="success"
      />
    </IonPage>
  );
}
