"use client";

import React, { useState, useEffect } from 'react';
import { Terminal, Map as MapIcon, Globe, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function NetworkOverview() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Simulate streaming logs
    const possibleLogs = [
      { text: "[STATUS: UNBLOCKED] Node DE-Frankfurt authenticated", color: "text-cyan-400" },
      { text: "[WARN] High latency on IN-Mumbai route", color: "text-yellow-400" },
      { text: "[ERR: 403] Connection dropped on JP-Tokyo", color: "text-red-400" },
      { text: "[STATUS: UNBLOCKED] Scraping payload successful for Amazon", color: "text-cyan-400" },
      { text: "[STATUS: UNBLOCKED] Bypass WAF complete on target", color: "text-cyan-400" },
      { text: "[ERR: 403] Forbidden on standard proxy", color: "text-red-400" },
      { text: "[STATUS: UNBLOCKED] Switching to residential pool...", color: "text-cyan-400" },
    ];

    const interval = setInterval(() => {
      const randomLog = possibleLogs[Math.floor(Math.random() * possibleLogs.length)];
      const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
      setLogs(prev => [...prev.slice(-14), `[${timestamp}] ${randomLog.text}`]);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full mb-10">
      
      {/* 4 Data Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Total Discrepancies</h3>
          <div className="text-4xl font-black" style={{ color: '#ff9a8b' }}>4,289</div>
        </div>
        
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Active Teleports</h3>
          <div className="text-4xl font-black" style={{ color: '#ff9a8b' }}>207</div>
        </div>
        
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Data Integrity (%)</h3>
          <div className="text-4xl font-black" style={{ color: '#ff9a8b' }}>99.8%</div>
        </div>
        
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">24h Scrape Vol</h3>
          <div className="text-4xl font-black" style={{ color: '#ff9a8b' }}>12,500+</div>
        </div>
      </div>

      {/* Map and Feed Row */}
      <div className="flex flex-col lg:flex-row gap-6 h-[400px]">
        
        {/* Global Proxy Network Map */}
        <div className="flex-[2] bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl shadow-lg flex flex-col overflow-hidden relative">
          <div className="px-6 py-4 border-b border-slate-800/60 bg-slate-950/50 flex items-center gap-3">
            <Globe className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold tracking-widest uppercase text-slate-200">Global Proxy Network</h3>
          </div>
          <div className="flex-1 bg-[#1a1c23] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'radial-gradient(circle at center, #00f5ff 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            {/* 300x300 Pulsing Center-Point Animation */}
            <div className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/30 bg-cyan-900/10 shadow-[0_0_50px_rgba(0,245,255,0.2)] flex items-center justify-center animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            <div className="absolute w-[150px] h-[150px] rounded-full border border-cyan-400/50 bg-cyan-900/20 shadow-[0_0_30px_rgba(0,245,255,0.4)] flex items-center justify-center animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]"></div>
            <div className="absolute w-[50px] h-[50px] rounded-full bg-cyan-400 shadow-[0_0_20px_#00f5ff] animate-pulse z-10"></div>
            
            <MapIcon className="w-32 h-32 text-slate-700/50 absolute z-0" />
          </div>
        </div>

        {/* Live Audit Feed */}
        <div className="flex-1 bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl shadow-lg flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800/60 bg-slate-950/50 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold tracking-widest uppercase text-slate-200">Live Audit Feed</h3>
          </div>
          <div className="flex-1 bg-[#0a0c10] p-4 overflow-hidden font-mono text-xs flex flex-col justify-end">
            <div className="flex flex-col space-y-2">
              {logs.map((log, idx) => {
                const colorClass = log.includes('[STATUS: UNBLOCKED]') ? 'text-cyan-400' : log.includes('[ERR: 403]') ? 'text-red-400' : 'text-yellow-400';
                return (
                  <div key={idx} className={`${colorClass} opacity-${100 - (logs.length - idx) * 5}`}>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
