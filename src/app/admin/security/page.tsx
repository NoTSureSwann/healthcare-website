"use client";

import React, { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonBadge, IonModal } from '@ionic/react';
import { shieldHalfOutline, alertCircleOutline, bugOutline, lockClosedOutline, documentTextOutline, searchOutline, shieldCheckmarkOutline } from 'ionicons/icons';

// Mock Data for demonstration
const MOCK_INCIDENTS = [
  { id: 'INC-001', title: 'Suspicious Login Attempt', severity: 'CRITICAL', status: 'OPEN', ip: '192.168.1.45', time: '10 mins ago' },
  { id: 'INC-002', title: 'Multiple Failed Payment Validations', severity: 'HIGH', status: 'CONTAINED', ip: '10.0.0.12', time: '1 hour ago' },
];

export default function SOCDashboardPage() {
  const [activeIncident, setActiveIncident] = useState<any>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [incidents, setIncidents] = useState(MOCK_INCIDENTS);

  const getSeverityColor = (sev: string) => sev === 'CRITICAL' ? 'danger' : sev === 'HIGH' ? 'warning' : 'medium';

  const handleAction = (incidentId: string, action: 'CONTAINED' | 'ISOLATED' | 'CLOSED') => {
    setIncidents(incidents.map(inc => inc.id === incidentId ? { ...inc, status: action } : inc));
    if (activeIncident?.id === incidentId) {
      setActiveIncident({ ...activeIncident, status: action });
    }
    alert(`Incident ${incidentId} has been marked as ${action}. Vulnerability isolated.`);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-slate-900 text-white" style={{ '--background': '#0f172a', '--color': '#fff' }}>
          <IonTitle className="font-bold flex items-center">
            <IonIcon icon={shieldHalfOutline} className="mr-2 text-rose-500" />
            Security Operations Center (L3)
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="bg-slate-950 text-slate-300">
        <div className="p-4 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Incident List */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="font-bold text-white flex items-center">
              <IonIcon icon={alertCircleOutline} className="mr-2" /> Active Incidents
            </h2>
            
            {incidents.map(inc => (
              <IonCard 
                key={inc.id} 
                className={`m-0 cursor-pointer border ${activeIncident?.id === inc.id ? 'border-rose-500 bg-slate-900' : 'border-slate-800 bg-slate-900/50'}`}
                onClick={() => setActiveIncident(inc)}
              >
                <IonCardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <IonBadge color={getSeverityColor(inc.severity)}>{inc.severity}</IonBadge>
                    <span className="text-xs text-slate-500">{inc.time}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm">{inc.title}</h3>
                  <div className="flex justify-between items-center mt-3 text-xs">
                    <span className="font-mono text-slate-400">{inc.ip}</span>
                    <span className={`font-bold ${inc.status === 'OPEN' ? 'text-rose-500' : 'text-emerald-500'}`}>{inc.status}</span>
                  </div>
                </IonCardContent>
              </IonCard>
            ))}
          </div>

          {/* Forensic & Action Panel */}
          <div className="md:col-span-2">
            {activeIncident ? (
              <div className="space-y-4">
                <IonCard className="m-0 border border-slate-800 bg-slate-900">
                  <IonCardContent>
                    <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">{activeIncident.title}</h2>
                        <p className="text-slate-400 text-sm">Incident ID: {activeIncident.id}</p>
                      </div>
                      <IonBadge color={getSeverityColor(activeIncident.severity)} className="text-sm px-3 py-1">{activeIncident.severity}</IonBadge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-xs text-slate-500 block mb-1">Source IP</span>
                        <span className="font-mono text-sm text-red-400">{activeIncident.ip}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-xs text-slate-500 block mb-1">Current Status</span>
                        <span className="font-bold text-sm text-white">{activeIncident.status}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-bold text-white mb-2 flex items-center">
                        <IonIcon icon={bugOutline} className="mr-2" /> Containment & Isolation
                      </h3>
                      <div className="flex gap-2">
                        <IonButton 
                          color="warning" 
                          size="small"
                          disabled={activeIncident.status !== 'OPEN'}
                          onClick={() => handleAction(activeIncident.id, 'CONTAINED')}
                        >
                          <IonIcon icon={lockClosedOutline} slot="start" /> Contain Threat
                        </IonButton>
                        <IonButton 
                          color="danger" 
                          size="small"
                          disabled={activeIncident.status === 'CLOSED'}
                          onClick={() => handleAction(activeIncident.id, 'ISOLATED')}
                        >
                          Block IP / Isolate
                        </IonButton>
                        <IonButton 
                          color="success" 
                          size="small"
                          disabled={activeIncident.status === 'CLOSED'}
                          onClick={() => handleAction(activeIncident.id, 'CLOSED')}
                        >
                          <IonIcon icon={shieldCheckmarkOutline} slot="start" /> Mark Resolved
                        </IonButton>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-slate-800 pt-6">
                      <h3 className="font-bold text-white mb-2 flex items-center">
                        <IonIcon icon={searchOutline} className="mr-2" /> Forensic Analysis
                      </h3>
                      <p className="text-sm text-slate-400 mb-4">
                        Analisis root cause dan identifikasi vulnerability sedang dalam penyelidikan. Tim IT Ops telah diberitahu untuk mengumpulkan log server.
                      </p>
                      <IonButton expand="block" color="primary" fill="outline" onClick={() => setShowReportModal(true)}>
                        <IonIcon icon={documentTextOutline} slot="start" />
                        Buat Laporan Post Incident (PIA)
                      </IonButton>
                    </div>
                  </IonCardContent>
                </IonCard>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-2xl text-slate-500">
                <IonIcon icon={shieldHalfOutline} className="text-6xl mb-4 opacity-50" />
                <p>Pilih insiden untuk melihat log forensik</p>
              </div>
            )}
          </div>
        </div>
      </IonContent>

      <IonModal isOpen={showReportModal} onDidDismiss={() => setShowReportModal(false)} className="bg-slate-900">
        <IonHeader className="ion-no-border">
          <IonToolbar className="bg-slate-900 text-white">
            <IonTitle>Post Incident Activity Report</IonTitle>
            <IonButton slot="end" fill="clear" color="light" onClick={() => setShowReportModal(false)}>Close</IonButton>
          </IonToolbar>
        </IonHeader>
        <IonContent className="bg-slate-950 p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-xl font-bold text-white">Incident: {activeIncident?.title}</h2>
            
            <div className="space-y-2">
              <label className="text-slate-400 text-sm">Root Cause</label>
              <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white h-24" placeholder="Jelaskan akar masalah..." />
            </div>
            
            <div className="space-y-2">
              <label className="text-slate-400 text-sm">Vulnerability Identified</label>
              <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white h-24" placeholder="Celah keamanan yang dieksploitasi..." />
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-sm">Lesson Learned & Remediation</label>
              <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white h-24" placeholder="Tindakan pencegahan ke depan..." />
            </div>

            <IonButton expand="block" color="success" onClick={() => { alert('Laporan PIA berhasil disimpan!'); setShowReportModal(false); }}>
              Simpan Laporan & Tutup Vulnerability
            </IonButton>
          </div>
        </IonContent>
      </IonModal>
    </IonPage>
  );
}
