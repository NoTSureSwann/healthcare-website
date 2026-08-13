"use client";

import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonIcon, IonBackButton, IonButtons, IonSearchbar, IonButton, IonSkeletonText } from '@ionic/react';
import { locationOutline, compassOutline } from 'ionicons/icons';
import { useState } from 'react';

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
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" aria-label="Kembali ke Beranda" />
          </IonButtons>
          <IonTitle>Cari Fasilitas Kesehatan</IonTitle>
        </IonToolbar>
        <IonToolbar color="primary">
          <div className="flex px-2 pb-2 gap-2 items-center">
            <IonSearchbar 
              value={search} 
              onIonInput={(e) => setSearch(e.detail.value!)}
              placeholder="Ketik lokasi atau nama klinik..."
              className="flex-1 p-0 m-0"
            ></IonSearchbar>
            <IonButton fill="outline" color="light" onClick={handleGetLocation} className="m-0" disabled={isLocating} aria-label="Gunakan lokasi saya saat ini">
              <IonIcon icon={compassOutline} slot="icon-only" aria-hidden="true" />
            </IonButton>
          </div>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="bg-slate-50 dark:bg-slate-900">
        <div className="p-0">
          {/* Map placeholder */}
          <div className="h-64 bg-slate-200 dark:bg-slate-800 flex items-center justify-center relative overflow-hidden">
            <div className="text-slate-500 flex flex-col items-center">
              <IonIcon icon={locationOutline} className="text-4xl mb-2" />
              <span>Map View (Google Maps / Leaflet)</span>
            </div>
          </div>

          <div className="p-4 max-w-lg mx-auto space-y-4">
            <h2 className="font-bold text-lg text-slate-800 dark:text-slate-100">Faskes Terdekat</h2>
            
            {isLocating ? (
              // Skeleton UI
              Array.from({ length: 3 }).map((_, idx) => (
                <IonCard key={`skel-${idx}`} className="m-0 shadow-sm border border-slate-100 dark:border-slate-800">
                  <IonCardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="w-2/3">
                        <IonSkeletonText animated style={{ width: '80%', height: '20px', marginBottom: '8px' }} />
                        <IonSkeletonText animated style={{ width: '40%', height: '16px' }} />
                      </div>
                      <IonSkeletonText animated style={{ width: '50px', height: '24px', borderRadius: '4px' }} />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <IonSkeletonText animated style={{ width: '50%', height: '36px', borderRadius: '8px' }} />
                      <IonSkeletonText animated style={{ width: '50%', height: '36px', borderRadius: '8px' }} />
                    </div>
                  </IonCardContent>
                </IonCard>
              ))
            ) : (
              facilities.map((fac, idx) => (
                <IonCard key={idx} className="m-0 shadow-sm border border-slate-100 dark:border-slate-800">
                  <IonCardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">{fac.name}</h3>
                        <p className="text-sm text-slate-500 mt-1">{fac.type}</p>
                      </div>
                      <div className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-semibold">
                        {fac.dist}
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 py-2 rounded-lg font-medium text-sm border border-blue-100 dark:border-blue-800">
                        Petunjuk Arah
                      </button>
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium text-sm">
                        Buat Janji
                      </button>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))
            )}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}
