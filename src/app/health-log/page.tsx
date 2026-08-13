"use client";

import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonBackButton, IonButtons, IonItem, IonLabel, IonInput, IonTextarea, IonButton } from '@ionic/react';
import { useState } from 'react';
import BiometricAuth from '@/components/BiometricAuth';

export default function HealthLogPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!symptoms.trim()) {
      alert('Gejala tidak boleh kosong');
      return;
    }

    setIsSaving(true);
    try {
      if ('serviceWorker' in navigator && 'SyncManager' in window && !navigator.onLine) {
        // Import dynamically to avoid SSR issues
        const { saveHealthLogForSync } = await import('@/lib/idb');
        await saveHealthLogForSync([symptoms], "Logged while offline");
        
        const registration = await navigator.serviceWorker.ready;
        await (registration as any).sync.register('sync-health-logs');
        
        alert('Tersimpan secara lokal. Akan disinkronisasikan saat koneksi internet kembali.');
      } else {
        // Simulate normal API call
        await new Promise(res => setTimeout(res, 1000));
        alert('Health Log berhasil disimpan!');
      }
      setSymptoms('');
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <IonPage>
      {!isAuthenticated && (
        <BiometricAuth onAuthenticated={() => setIsAuthenticated(true)} />
      )}
      
      <IonHeader className="ion-no-border">
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" />
          </IonButtons>
          <IonTitle>Catat Health Log</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 p-4 rounded-xl text-sm border border-blue-100 dark:border-blue-800">
            Catat gejala Anda secara rutin. AI Zavora akan membantu merangkumnya untuk dokter Anda saat konsultasi berikutnya.
          </div>

          <IonCard className="m-0 shadow-sm">
            <IonCardContent className="p-0">
              <IonItem lines="full">
                <IonLabel position="stacked" className="font-semibold text-slate-700">Tekanan Darah (opsional)</IonLabel>
                <IonInput placeholder="Contoh: 120/80"></IonInput>
              </IonItem>
              
              <IonItem lines="full">
                <IonLabel position="stacked" className="font-semibold text-slate-700">Suhu Tubuh (opsional)</IonLabel>
                <IonInput type="number" placeholder="Contoh: 36.5"></IonInput>
              </IonItem>

              <IonItem lines="none" className="mb-2">
                <IonLabel position="stacked" className="font-semibold text-slate-700">Gejala Hari Ini</IonLabel>
                <IonTextarea 
                  placeholder="Ceritakan keluhan Anda. (misal: pusing, mual sejak pagi)"
                  autoGrow
                  rows={4}
                  value={symptoms}
                  onIonChange={(e) => setSymptoms(e.detail.value!)}
                  className="bg-slate-50 dark:bg-slate-800 mt-2 p-2 rounded border border-slate-200 dark:border-slate-700"
                ></IonTextarea>
              </IonItem>
            </IonCardContent>
          </IonCard>

          <IonButton expand="block" className="mt-6 font-semibold" onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Menyimpan...' : 'Simpan Health Log'}
          </IonButton>

          {/* Connect to AI Button */}
          <button 
            onClick={() => document.dispatchEvent(new CustomEvent('open-chatbot'))}
            className="w-full mt-4 py-3 border-2 border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 font-semibold rounded-xl flex justify-center items-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
          >
            Tanyakan Gejala ke Perawat AI
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
}
