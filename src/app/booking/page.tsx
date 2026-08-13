"use client";

import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon, IonBackButton, IonButtons } from '@ionic/react';
import { calendarOutline, timeOutline, personOutline } from 'ionicons/icons';

export default function BookingPage() {
  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" />
          </IonButtons>
          <IonTitle>Reservasi Dokter</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-lg mx-auto space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 px-1 mb-4">Pilih Jadwal</h2>
          
          <IonCard className="m-0 shadow-sm">
            <IonCardHeader>
              <IonCardTitle className="text-lg">Klinik Umum</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <IonIcon icon={personOutline} className="text-xl text-blue-500" />
                  <span className="text-slate-700 dark:text-slate-200">Dr. Budi Santoso</span>
                </div>
                <div className="flex items-center gap-3">
                  <IonIcon icon={calendarOutline} className="text-xl text-blue-500" />
                  <span className="text-slate-700 dark:text-slate-200">Senin - Jumat</span>
                </div>
                <div className="flex items-center gap-3">
                  <IonIcon icon={timeOutline} className="text-xl text-blue-500" />
                  <span className="text-slate-700 dark:text-slate-200">08:00 - 12:00</span>
                </div>
                <IonButton expand="block" className="mt-4">Pilih Jadwal Ini</IonButton>
              </div>
            </IonCardContent>
          </IonCard>

          <IonCard className="m-0 shadow-sm">
            <IonCardHeader>
              <IonCardTitle className="text-lg">Klinik Gigi</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <IonIcon icon={personOutline} className="text-xl text-emerald-500" />
                  <span className="text-slate-700 dark:text-slate-200">Drg. Rina Wati</span>
                </div>
                <div className="flex items-center gap-3">
                  <IonIcon icon={calendarOutline} className="text-xl text-emerald-500" />
                  <span className="text-slate-700 dark:text-slate-200">Selasa & Kamis</span>
                </div>
                <div className="flex items-center gap-3">
                  <IonIcon icon={timeOutline} className="text-xl text-emerald-500" />
                  <span className="text-slate-700 dark:text-slate-200">14:00 - 18:00</span>
                </div>
                <IonButton expand="block" color="success" className="mt-4">Pilih Jadwal Ini</IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
}
