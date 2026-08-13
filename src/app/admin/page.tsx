"use client";

import React, { useEffect, useState } from 'react';
import { getOptimizedPatientData } from './actions';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon
} from '@ionic/react';
import { 
  peopleOutline, 
  analyticsOutline, 
  pulseOutline, 
  shieldCheckmarkOutline 
} from 'ionicons/icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Senin', pasien: 40, aiTriage: 24, flu: 10 },
  { name: 'Selasa', pasien: 30, aiTriage: 13, flu: 8 },
  { name: 'Rabu', pasien: 45, aiTriage: 38, flu: 15 },
  { name: 'Kamis', pasien: 50, aiTriage: 43, flu: 22 },
  { name: 'Jumat', pasien: 65, aiTriage: 55, flu: 30 },
  { name: 'Sabtu', pasien: 80, aiTriage: 75, flu: 45 },
  { name: 'Minggu', pasien: 20, aiTriage: 18, flu: 5 },
];

export default function AdminDashboard() {
  const [dbStats, setDbStats] = useState({ totalPatients: 0, totalBookings: 0, totalLogs: 0 });

  useEffect(() => {
    async function loadStats() {
      try {
        const stats = await getOptimizedPatientData();
        setDbStats(stats);
      } catch (err) {
        console.error("Failed to load optimized data", err);
      }
    }
    loadStats();
  }, []);

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <IonTitle className="font-bold text-slate-800 dark:text-white">Command Center (B2B)</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="bg-slate-50 dark:bg-slate-900">
        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Hospital Insights</h1>
              <p className="text-slate-500 dark:text-slate-400">Ringkasan operasional harian fasilitas kesehatan Anda.</p>
            </div>
            <div className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-semibold flex items-center gap-2 border border-emerald-200 dark:border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Sistem AI Aktif
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Total Pasien Terdaftar', value: dbStats.totalPatients.toString(), icon: peopleOutline, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/20' },
              { title: 'Total Booking / Konsultasi', value: dbStats.totalBookings.toString(), icon: analyticsOutline, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/20' },
              { title: 'Health Logs (Optimized)', value: dbStats.totalLogs.toString(), icon: shieldCheckmarkOutline, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/20' },
              { title: 'Peringatan Wabah (R&D)', value: 'Flu (High)', icon: pulseOutline, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/20' },
            ].map((stat, i) => (
              <IonCard key={i} className="m-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                <IonCardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <IonCardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</IonCardTitle>
                    <div className={`p-2 rounded-xl ${stat.bg}`}>
                      <IonIcon icon={stat.icon} className={`text-xl ${stat.color}`} />
                    </div>
                  </div>
                </IonCardHeader>
                <IonCardContent>
                  <div className="text-3xl font-bold text-slate-800 dark:text-white">{stat.value}</div>
                </IonCardContent>
              </IonCard>
            ))}
          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <IonCard className="m-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl lg:col-span-2">
              <IonCardHeader>
                <IonCardTitle className="text-lg font-bold text-slate-800 dark:text-white">Trafik Pasien vs Penanganan AI (Mingguan)</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorPasien" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#1e293b' }}
                      />
                      <Area type="monotone" dataKey="pasien" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPasien)" name="Total Pasien" />
                      <Area type="monotone" dataKey="aiTriage" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorAi)" name="Ditangani AI" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </IonCardContent>
            </IonCard>

            <IonCard className="m-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl">
              <IonCardHeader>
                <IonCardTitle className="text-lg font-bold text-slate-800 dark:text-white">Predictive Analytics: R&D</IonCardTitle>
                <p className="text-sm text-slate-500 mt-1">Tren Prediksi Penyakit (Gejala Terbanyak)</p>
              </IonCardHeader>
              <IonCardContent>
                <div className="h-[200px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                      <Tooltip />
                      <Line type="monotone" dataKey="flu" stroke="#f43f5e" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} name="Kasus Flu" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 p-4 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-900/50">
                  <h4 className="text-sm font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                    <IonIcon icon={pulseOutline} />
                    Peringatan AI
                  </h4>
                  <p className="text-xs text-rose-600 dark:text-rose-300 mt-1 leading-relaxed">
                    Sistem mendeteksi lonjakan keluhan "demam" dan "batuk" sebesar +45% di akhir pekan. Disarankan menambah stok obat flu di farmasi.
                  </p>
                </div>
              </IonCardContent>
            </IonCard>
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
}
