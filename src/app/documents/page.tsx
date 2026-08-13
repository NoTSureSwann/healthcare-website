"use client";

import React from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon } from '@ionic/react';
import { documentTextOutline, arrowBackOutline, shieldCheckmarkOutline } from 'ionicons/icons';

export default function DocumentsPage() {
  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonButton slot="start" fill="clear" color="light" routerLink="/">
            <IonIcon icon={arrowBackOutline} slot="icon-only" />
          </IonButton>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={documentTextOutline} className="mr-2" />
            Dokumen Legal & Kepatuhan
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-50 dark:bg-slate-900">
        <div className="p-6 max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <IonIcon icon={shieldCheckmarkOutline} className="text-6xl text-emerald-500" />
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Standar Keamanan Zavora Life</h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Zavora Life mematuhi standar hukum internasional dan nasional untuk memastikan rekam medis dan data pribadi Anda aman.
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800 text-center">
            <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-2">
              Peta Struktur Proyek & Dokumen (Dual-Bahasa) / Project & Document Directory Map (Dual-Language)
            </p>
            <a href="/documents/DIRECTORY_MAP.md" target="_blank" className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
              <IonIcon icon={documentTextOutline} className="mr-1" /> Buka Peta Struktur Proyek / Open Directory Map
            </a>
          </div>

          <div className="space-y-8 text-slate-800 dark:text-slate-200">
            
            <section id="hipaa" className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">1. HIPAA (Health Insurance Portability and Accountability Act)</h2>
              <p className="text-sm leading-relaxed mb-2">Zavora Life mematuhi aturan privasi dan keamanan HIPAA (berlaku untuk entitas yang tunduk pada hukum AS) dengan menerapkan perlindungan administratif, fisik, dan teknis yang ketat untuk Informasi Kesehatan Terlindungi Elektronik (ePHI).</p>
              <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 mb-4">
                <li>Enkripsi data at-rest dan in-transit.</li>
                <li>Kontrol akses berbasis peran (RBAC).</li>
                <li>Pencatatan log audit menyeluruh (SOC L3).</li>
              </ul>
              <a href="/documents/HIPAA_Regulation.pdf" download className="inline-flex items-center text-xs font-bold text-blue-500 dark:text-blue-400 hover:underline">
                <IonIcon icon={documentTextOutline} className="mr-1" /> Unduh Dokumen HIPAA (PDF)
              </a>
            </section>

            <section id="fhir" className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">2. FHIR (Fast Healthcare Interoperability Resources)</h2>
              <p className="text-sm leading-relaxed">Integrasi data kesehatan pada Zavora Life dibangun di atas standar HL7 FHIR (Release 4). Hal ini memungkinkan pertukaran informasi rekam medis elektronik (EMR) yang aman dan terstandar antara dokter, klinik, dan pasien tanpa mengorbankan integritas data.</p>
            </section>

            <section id="permenkes" className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">3. PERMENKES 2026 (Rekam Medis Elektronik)</h2>
              <p className="text-sm leading-relaxed mb-4">Zavora Life telah menyesuaikan diri dengan pedoman Kementerian Kesehatan Republik Indonesia terkait penyelenggaraan Rekam Medis Elektronik di fasilitas pelayanan kesehatan (merujuk pada draft standar PERMENKES 2026 dan PMK No. 24 Tahun 2022).</p>
              <a href="/documents/PERMENKES_2026_Hospital.pdf" download className="inline-flex items-center text-xs font-bold text-blue-500 dark:text-blue-400 hover:underline">
                <IonIcon icon={documentTextOutline} className="mr-1" /> Unduh Dokumen PERMENKES 2026 (PDF)
              </a>
            </section>

            <section id="uu-ite" className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">4. UU ITE & UU PDP (Perlindungan Data Pribadi)</h2>
              <p className="text-sm leading-relaxed mb-2">Sesuai dengan Undang-Undang Informasi dan Transaksi Elektronik (UU ITE) dan UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (PDP) di Indonesia:</p>
              <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 mb-4">
                <li>Data pasien adalah hak milik pasien (Hak untuk Dilupakan/Right to be Forgotten).</li>
                <li>Penyimpanan data kesehatan pada server yang memenuhi persyaratan lokalisasi data.</li>
                <li>Larangan jual-beli data (Zero Data Broker Policy).</li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/documents/UU_ITE_2016.pdf" download className="inline-flex items-center text-xs font-bold text-blue-500 dark:text-blue-400 hover:underline">
                  <IonIcon icon={documentTextOutline} className="mr-1" /> Unduh UU ITE (PDF)
                </a>
                <a href="/documents/UU_PDP_2022.pdf" download className="inline-flex items-center text-xs font-bold text-blue-500 dark:text-blue-400 hover:underline">
                  <IonIcon icon={documentTextOutline} className="mr-1" /> Unduh UU PDP (PDF)
                </a>
              </div>
            </section>

            <section id="nsa-sca" className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">5. NSA & SCA Standards</h2>
              <p className="text-sm leading-relaxed">Framework keamanan Zavora Life mengadopsi panduan mitigasi dari National Security Agency (NSA) terkait pengamanan infrastruktur cloud dan otentikasi. Sistem pembayaran Zavora juga tunduk pada standar Strong Customer Authentication (SCA) guna mencegah *fraud* pada instrumen pembayaran elektronik.</p>
            </section>

          </div>
          
          <div className="text-center text-sm text-slate-500 pb-12">
            Terakhir Diperbarui: 13 Agustus 2026 <br />
            &copy; 2026 Zavora Life. All rights reserved.
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
}
