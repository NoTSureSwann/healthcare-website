"use client";

import React, { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonSelect, IonSelectOption, IonBadge } from '@ionic/react';
import { pulseOutline, addCircleOutline, logOutOutline, medkitOutline } from 'ionicons/icons';

// Mock Data
const MOCK_PATIENTS = [
  { id: '1', name: 'Budi Santoso', age: 45, symptoms: 'Nyeri dada kiri menjalar ke punggung, keringat dingin', triage: 'CRITICAL', status: 'WAITING' },
  { id: '2', name: 'Siti Aminah', age: 32, symptoms: 'Demam 39C, batuk kering 3 hari', triage: 'MEDIUM', status: 'WAITING' },
];

const DISEASE_DB = [
  { disease: 'Angina Pectoris', medication: 'Nitroglycerin sublingual', medPriceIDR: 150000, consultFeeIDR: 200000 },
  { disease: 'ISPA', medication: 'Paracetamol & Vitamin C', medPriceIDR: 45000, consultFeeIDR: 150000 },
  { disease: 'Gastroenteritis', medication: 'Oralit & Loperamide', medPriceIDR: 60000, consultFeeIDR: 150000 },
];

export default function DoctorMonitoringPage() {
  const [selectedDisease, setSelectedDisease] = useState<string>('');
  const [activePatient, setActivePatient] = useState<string | null>(null);
  
  const getBadgeColor = (triage: string) => {
    switch (triage) {
      case 'CRITICAL': return 'danger';
      case 'HIGH': return 'warning';
      default: return 'primary';
    }
  };

  const handleDiagnose = () => {
    if (!selectedDisease || !activePatient) return;
    const diseaseData = DISEASE_DB.find(d => d.disease === selectedDisease);
    if (!diseaseData) return;

    alert(`Diagnosis diset: ${diseaseData.disease}\nObat: ${diseaseData.medication}\nTotal Tagihan: Rp${(diseaseData.medPriceIDR + diseaseData.consultFeeIDR).toLocaleString()}`);
    setActivePatient(null);
    setSelectedDisease('');
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={pulseOutline} className="mr-2" />
            Dokter Spesialis - Antrean Pasien
          </IonTitle>
          <IonButton slot="end" fill="clear" color="light" routerLink="/login">
            <IonIcon icon={logOutOutline} slot="icon-only" />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 max-w-4xl mx-auto space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Patient List */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Tunggu</h2>
              {MOCK_PATIENTS.map(patient => (
                <IonCard 
                  key={patient.id} 
                  className={`m-0 cursor-pointer border ${activePatient === patient.id ? 'border-blue-500 shadow-md ring-2 ring-blue-500/20' : 'border-slate-200 dark:border-slate-700'}`}
                  onClick={() => setActivePatient(patient.id)}
                >
                  <IonCardContent>
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-bold text-slate-800 dark:text-white text-lg">{patient.name} <span className="text-sm font-normal text-slate-500">({patient.age} thn)</span></div>
                      <IonBadge color={getBadgeColor(patient.triage)}>{patient.triage}</IonBadge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
                      <strong className="block text-xs mb-1">Gejala Awal (AI Triage):</strong>
                      {patient.symptoms}
                    </p>
                  </IonCardContent>
                </IonCard>
              ))}
            </div>

            {/* Diagnosis & Prescription Panel */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Panel Diagnostik</h2>
              {activePatient ? (
                <IonCard className="m-0 border border-slate-200 dark:border-slate-700">
                  <IonCardContent className="space-y-6">
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white mb-2">Pilih Diagnosa</h3>
                      <IonSelect 
                        value={selectedDisease} 
                        placeholder="Pilih Penyakit" 
                        onIonChange={e => setSelectedDisease(e.detail.value)}
                        className="bg-slate-100 dark:bg-slate-800 rounded-lg"
                      >
                        {DISEASE_DB.map(d => (
                          <IonSelectOption key={d.disease} value={d.disease}>{d.disease}</IonSelectOption>
                        ))}
                      </IonSelect>
                    </div>

                    {selectedDisease && (
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-xl space-y-2">
                        <h4 className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center">
                          <IonIcon icon={medkitOutline} className="mr-2" /> Paket Pengobatan & Jasa
                        </h4>
                        {DISEASE_DB.find(d => d.disease === selectedDisease) && (
                          <div className="text-sm space-y-1 text-slate-700 dark:text-slate-300">
                            <div className="flex justify-between">
                              <span>Obat: {DISEASE_DB.find(d => d.disease === selectedDisease)?.medication}</span>
                              <span className="font-bold">Rp {DISEASE_DB.find(d => d.disease === selectedDisease)?.medPriceIDR.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Jasa Konsultasi Spesialis</span>
                              <span className="font-bold">Rp {DISEASE_DB.find(d => d.disease === selectedDisease)?.consultFeeIDR.toLocaleString()}</span>
                            </div>
                            <hr className="my-2 border-emerald-200 dark:border-emerald-800" />
                            <div className="flex justify-between font-bold text-lg text-emerald-600 dark:text-emerald-400">
                              <span>Total Estimasi</span>
                              <span>
                                Rp {(
                                  (DISEASE_DB.find(d => d.disease === selectedDisease)?.medPriceIDR || 0) + 
                                  (DISEASE_DB.find(d => d.disease === selectedDisease)?.consultFeeIDR || 0)
                                ).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <IonButton 
                      expand="block" 
                      onClick={handleDiagnose}
                      disabled={!selectedDisease}
                      className="mt-4"
                    >
                      <IonIcon icon={addCircleOutline} slot="start" />
                      Terbitkan Resep & Tagihan
                    </IonButton>
                  </IonCardContent>
                </IonCard>
              ) : (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl text-slate-400 text-sm">
                  Pilih pasien dari antrean untuk memulai diagnosa.
                </div>
              )}
            </div>
          </div>
          
        </div>
      </IonContent>
    </IonPage>
  );
}
