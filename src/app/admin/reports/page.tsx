"use client";

import React, { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonSelect, IonSelectOption } from '@ionic/react';
import { documentTextOutline, downloadOutline, filterOutline } from 'ionicons/icons';

export default function AdminReportsPage() {
  const [specialty, setSpecialty] = useState<string>('ALL');

  const handleDownloadCSV = () => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
    // Navigate to the API endpoint to trigger download
    window.open(`/api/export/csv?specialty=${specialty}&timezone=${encodeURIComponent(tz)}`, '_blank');
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={documentTextOutline} className="mr-2" />
            Laporan & Log Aktivitas (CSV)
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-6">
          
          <IonCard className="m-0 border border-slate-200 dark:border-slate-700">
            <IonCardContent className="space-y-6">
              <div className="text-center">
                <IonIcon icon={documentTextOutline} className="text-6xl text-blue-500 mb-2" />
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Export Activity Logs</h2>
                <p className="text-sm text-slate-500">Unduh data interaksi Chatbot, riwayat diagnosis dokter, dan validasi pembayaran untuk keperluan audit dan R&D.</p>
              </div>

              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl space-y-2">
                <label className="text-xs font-bold text-slate-500 flex items-center">
                  <IonIcon icon={filterOutline} className="mr-1" />
                  Filter Spesialisasi
                </label>
                <IonSelect 
                  value={specialty} 
                  onIonChange={e => setSpecialty(e.detail.value)}
                  className="bg-white dark:bg-slate-900 rounded-lg w-full"
                >
                  <IonSelectOption value="ALL">Semua Aktivitas</IonSelectOption>
                  <IonSelectOption value="Kardiologi">Kardiologi</IonSelectOption>
                  <IonSelectOption value="Umum">Dokter Umum</IonSelectOption>
                  <IonSelectOption value="Penyakit Dalam">Penyakit Dalam</IonSelectOption>
                  <IonSelectOption value="Admin">Aktivitas Loket/Admin</IonSelectOption>
                </IonSelect>
              </div>

              <IonButton expand="block" onClick={handleDownloadCSV}>
                <IonIcon icon={downloadOutline} slot="start" />
                Download Laporan (CSV)
              </IonButton>
            </IonCardContent>
          </IonCard>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-sm text-blue-800 dark:text-blue-300">
            <strong>Catatan Audit:</strong> Data CSV berisi timestamp, detail prompt chatbot, hasil *reasoning* RAG, dan log pembayaran yang diekspor terenkripsi secara default.
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
}
