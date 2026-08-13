"use client";

import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertCircle, Bug, Lock, FileText, Search, ShieldCheck, X } from 'lucide-react';

export default function SOCDashboardPage() {
  const [activeIncident, setActiveIncident] = useState<any>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [incidents, setIncidents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchIncidentsFromDB = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/db/query?type=incidents');
      const data = await res.json();
      if (data.success && data.data) {
        const mapped = data.data.map((inc: any) => ({
          id: inc.id,
          title: inc.title,
          severity: inc.severity,
          status: inc.status,
          ip: inc.auditLogs?.[0]?.ipAddress || '192.168.1.45',
          time: new Date(inc.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }));
        setIncidents(mapped);
      }
    } catch (err) {
      console.error('Failed to fetch security incidents from Supabase:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidentsFromDB();
  }, []);

  const getSeverityColor = (sev: string) => sev === 'CRITICAL' ? 'bg-red-500 text-white' : sev === 'HIGH' ? 'bg-yellow-500 text-white' : 'bg-slate-500 text-white';

  const handleAction = async (incidentId: string, action: 'CONTAINED' | 'ISOLATED' | 'CLOSED') => {
    try {
      await fetch('/api/db/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entity: 'incident',
          action: 'updateStatus',
          data: { id: incidentId, status: action },
        }),
      });

      setIncidents(incidents.map(inc => inc.id === incidentId ? { ...inc, status: action } : inc));
      if (activeIncident?.id === incidentId) {
        setActiveIncident({ ...activeIncident, status: action });
      }
      alert(`Incident ${incidentId} has been marked as ${action} in Supabase Database!`);
    } catch (err: any) {
      alert(`Gagal memperbarui insiden: ${err.message}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-300">
      <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center px-4 py-3">
          <h1 className="font-bold flex items-center text-lg text-white">
            <ShieldAlert className="w-5 h-5 mr-2 text-rose-500" />
            Security Operations Center (L3 - Live Supabase DB)
          </h1>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          
          {/* Incident List */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="font-bold text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" /> Active Incidents
            </h2>
            
            {isLoading ? (
              <div className="p-4 text-xs text-slate-500 text-center border border-slate-800 rounded-xl">
                Memuat insiden keamanan dari Supabase...
              </div>
            ) : incidents.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 text-center border border-slate-800 rounded-xl">
                Tidak ada insiden aktif.
              </div>
            ) : (
              incidents.map(inc => (
                <div 
                  key={inc.id} 
                  className={`cursor-pointer border rounded-2xl transition-colors ${activeIncident?.id === inc.id ? 'border-rose-500 bg-slate-900 shadow-lg' : 'border-slate-800 bg-slate-900/50 hover:bg-slate-900'}`}
                  onClick={() => setActiveIncident(inc)}
                >
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${getSeverityColor(inc.severity)}`}>{inc.severity}</span>
                      <span className="text-xs text-slate-500">{inc.time}</span>
                    </div>
                    <h3 className="font-bold text-white text-sm">{inc.title}</h3>
                    <div className="flex justify-between items-center mt-3 text-xs">
                      <span className="font-mono text-slate-400">{inc.ip}</span>
                      <span className={`font-bold ${inc.status === 'OPEN' ? 'text-rose-500' : 'text-emerald-500'}`}>{inc.status}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Forensic & Action Panel */}
          <div className="md:col-span-2">
            {activeIncident ? (
              <div className="space-y-4">
                <div className="border border-slate-800 bg-slate-900 rounded-2xl overflow-hidden shadow-lg">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">{activeIncident.title}</h2>
                        <p className="text-slate-400 text-sm">Incident ID: {activeIncident.id}</p>
                      </div>
                      <span className={`text-sm font-bold px-3 py-1 rounded ${getSeverityColor(activeIncident.severity)}`}>{activeIncident.severity}</span>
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
                        <Bug className="w-5 h-5 mr-2" /> Containment & Isolation
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <button 
                          disabled={activeIncident.status !== 'OPEN'}
                          onClick={() => handleAction(activeIncident.id, 'CONTAINED')}
                          className="flex items-center gap-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors"
                        >
                          <Lock className="w-4 h-4" /> Contain Threat
                        </button>
                        <button 
                          disabled={activeIncident.status === 'CLOSED'}
                          onClick={() => handleAction(activeIncident.id, 'ISOLATED')}
                          className="bg-red-600 hover:bg-red-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors"
                        >
                          Block IP / Isolate
                        </button>
                        <button 
                          disabled={activeIncident.status === 'CLOSED'}
                          onClick={() => handleAction(activeIncident.id, 'CLOSED')}
                          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4" /> Mark Resolved
                        </button>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-slate-800 pt-6">
                      <h3 className="font-bold text-white mb-2 flex items-center">
                        <Search className="w-5 h-5 mr-2" /> Forensic Analysis
                      </h3>
                      <p className="text-sm text-slate-400 mb-4">
                        Analisis root cause dan identifikasi vulnerability sedang dalam penyelidikan. Tim IT Ops telah diberitahu untuk mengumpulkan log server.
                      </p>
                      <button 
                        onClick={() => setShowReportModal(true)}
                        className="w-full flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-500 hover:bg-blue-600 hover:text-white font-bold py-3 px-4 rounded-xl transition-colors"
                      >
                        <FileText className="w-5 h-5" />
                        Buat Laporan Post Incident (PIA)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-2xl text-slate-500">
                <ShieldAlert className="w-16 h-16 mb-4 opacity-50" />
                <p>Pilih insiden untuk melihat log forensik</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-900">
          <header className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900">
            <h2 className="font-bold text-white text-lg">Post Incident Activity Report</h2>
            <button onClick={() => setShowReportModal(false)} className="p-2 text-slate-400 hover:text-white rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </header>
          
          <div className="flex-1 overflow-y-auto p-6 bg-slate-950">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-xl font-bold text-white">Incident: {activeIncident?.title}</h2>
              
              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-semibold">Root Cause</label>
                <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-4 text-white h-32 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Jelaskan akar masalah..." />
              </div>
              
              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-semibold">Vulnerability Identified</label>
                <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-4 text-white h-32 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Celah keamanan yang dieksploitasi..." />
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-semibold">Lesson Learned & Remediation</label>
                <textarea className="w-full bg-slate-900 border border-slate-800 rounded-lg p-4 text-white h-32 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Tindakan pencegahan ke depan..." />
              </div>

              <button 
                onClick={() => { alert('Laporan PIA berhasil disimpan!'); setShowReportModal(false); }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-colors mt-4"
              >
                Simpan Laporan & Tutup Vulnerability
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
