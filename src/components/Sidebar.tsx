"use client";

import React from "react";
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Bot, 
  ShieldCheck, 
  Activity, 
  Sparkles,
  HeartPulse
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Dashboard Ringkasan", icon: LayoutDashboard },
    { id: "patients", label: "Data Pasien & EMR", icon: Users, badge: "30+ Tables" },
    { id: "encounters", label: "Clinical Encounters", icon: Stethoscope },
    { id: "chatbot", label: "ZavoBot AI (Mistral Agent)", icon: Bot, highlight: true },
    { id: "audit", label: "Audit Log & Security", icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-800/60 p-4 flex flex-col justify-between h-screen sticky top-0 z-40">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 px-3 py-4 mb-6 border-b border-slate-800/80">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 via-emerald-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-teal-500/25 pulse-glow">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
              Zavora<span className="text-teal-400 font-light">Life</span>
            </h1>
            <p className="text-[10px] text-teal-300/70 font-medium tracking-wider uppercase">
              Healthcare AI Monorepo
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Menu Utama
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-teal-500/20 to-indigo-500/10 text-teal-300 border border-teal-500/30 shadow-md shadow-teal-950/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`h-4 w-4 ${isActive ? "text-teal-400" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] bg-slate-800 text-slate-400 font-semibold px-2 py-0.5 rounded-full border border-slate-700">
                    {item.badge}
                  </span>
                )}
                {item.highlight && (
                  <span className="flex items-center text-[10px] bg-gradient-to-r from-teal-500 to-indigo-500 text-white font-semibold px-2 py-0.5 rounded-full shadow-sm">
                    <Sparkles className="h-2.5 w-2.5 mr-0.5 animate-spin" /> Mistral
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* System Status Footer */}
      <div className="bg-slate-900/80 rounded-xl p-3.5 border border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-teal-400 animate-pulse" /> Status Engine
          </span>
          <span className="text-emerald-400 font-semibold text-[11px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
            ONLINE
          </span>
        </div>
        <div className="text-[11px] text-slate-400 space-y-1">
          <div className="flex justify-between">
            <span>RAG Grounding:</span>
            <span className="text-teal-300 font-medium">Neo4j Active</span>
          </div>
          <div className="flex justify-between">
            <span>Interoperabilitas:</span>
            <span className="text-indigo-300 font-medium">SATUSEHAT</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
