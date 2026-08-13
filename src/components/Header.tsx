"use client";

import React, { useEffect, useState } from "react";
import { 
  Bell, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  UserCheck 
} from "lucide-react";
import { fetchHealth, HealthStatus } from "@/lib/api";

export default function Header() {
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    fetchHealth().then(setHealth);
  }, []);

  return (
    <header className="h-16 glass-panel border-b border-slate-800/60 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Search & Breadcrumb */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <span className="px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-800/50 font-medium">
            Go 1.25 Microservices
          </span>
          <span>/</span>
          <span className="text-slate-200 font-medium">Next.js 15 App Router</span>
        </div>
      </div>

      {/* Diagnostics & User Info */}
      <div className="flex items-center space-x-4">
        {/* System Health Badges */}
        <div className="hidden lg:flex items-center space-x-3 text-xs bg-slate-900/70 px-3 py-1.5 rounded-lg border border-slate-800">
          <div className="flex items-center space-x-1.5">
            <Database className="h-3.5 w-3.5 text-teal-400" />
            <span className="text-slate-300 font-medium">MySQL 8.0</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center space-x-1.5">
            <Cpu className="h-3.5 w-3.5 text-indigo-400" />
            <span className="text-slate-300 font-medium">Redis 7</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center space-x-1.5">
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-slate-300 font-medium">Neo4j Graph</span>
          </div>
        </div>

        {/* Notification Bell */}
        <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-teal-400 rounded-full animate-ping" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-teal-500 rounded-full" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center space-x-3 pl-3 border-l border-slate-800">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
            DR
          </div>
          <div className="hidden sm:block text-left text-xs">
            <div className="font-semibold text-slate-200 flex items-center gap-1">
              Dr. Zavora Admin <UserCheck className="h-3 w-3 text-teal-400" />
            </div>
            <div className="text-[10px] text-slate-400">Spesialis Medis AI</div>
          </div>
        </div>
      </div>
    </header>
  );
}
