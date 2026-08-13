"use client";

import React, { useState } from 'react';
import { Activity, PlusCircle, LogOut, BriefcaseMedical } from 'lucide-react';
import Link from 'next/link';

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
      case 'CRITICAL': return 'bg-red-500 text-white';
      case 'HIGH': return 'bg-yellow-500 text-white';
      default: return 'bg-blue-500 text-white';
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
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="font-bold flex items-center text-lg">
            <Activity className="w-5 h-5 mr-2" />
            Dokter Spesialis - Antrean
          </h1>
          <Link href="/login" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <LogOut className="w-5 h-5 text-slate-300" />
          </Link>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-4xl mx-auto space-y-6 mt-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Patient List */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Tunggu</h2>
              {MOCK_PATIENTS.map(patient => (
                <div 
                  key={patient.id} 
                  className={`cursor-pointer rounded-2xl p-4 border transition-colors ${activePatient === patient.id ? 'border-blue-500 bg-white dark:bg-slate-800 shadow-md ring-2 ring-blue-500/20' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-sm'}`}
                  onClick={() => setActivePatient(patient.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-slate-800 dark:text-white text-lg">{patient.name} <span className="text-sm font-normal text-slate-500">({patient.age} thn)</span></div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded ${getBadgeColor(patient.triage)}`}>{patient.triage}</span>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 mt-2 bg-slate-100 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                    <strong className="block text-xs mb-1 text-slate-800 dark:text-slate-200">Gejala Awal (AI Triage):</strong>
                    {patient.symptoms}
                  </div>
                </div>
              ))}
            </div>

            {/* Diagnosis & Prescription Panel */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Panel Diagnostik</h2>
              {activePatient ? (
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white mb-2">Pilih Diagnosa</h3>
                      <select 
                        value={selectedDisease} 
                        onChange={e => setSelectedDisease(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl p-3 outline-none"
                      >
                        <option value="" disabled>Pilih Penyakit</option>
                        {DISEASE_DB.map(d => (
                          <option key={d.disease} value={d.disease}>{d.disease}</option>
                        ))}
                      </select>
                    </div>

                    {selectedDisease && (
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-xl space-y-2">
                        <h4 className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center">
                          <BriefcaseMedical className="w-5 h-5 mr-2" /> Paket Pengobatan & Jasa
                        </h4>
                        {DISEASE_DB.find(d => d.disease === selectedDisease) && (
                          <div className="text-sm space-y-2 text-slate-700 dark:text-slate-300 mt-4">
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

                    <button 
                      onClick={handleDiagnose}
                      disabled={!selectedDisease}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-3 px-4 rounded-xl mt-4 transition-colors"
                    >
                      <PlusCircle className="w-5 h-5" />
                      Terbitkan Resep & Tagihan
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-400 text-sm bg-slate-50 dark:bg-slate-800/50">
                  Pilih pasien dari antrean untuk memulai diagnosa.
                </div>
              )}
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
