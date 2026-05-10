import React from 'react';
import CommandCenterShell from '@/components/CommandCenterShell';
import { Search, Globe, Server, Database, Brain, Activity, Target, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function SchematicPage() {
  return (
    <CommandCenterShell>
      <div className="flex flex-col h-full max-w-5xl mx-auto p-4 md:p-8 relative">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-black text-slate-100 tracking-wider uppercase mb-2">Pipeline Schematic</h1>
          <p className="text-slate-400">Structural flow diagram of the GIL Zero-Block Extraction architecture.</p>
        </div>

        <div className="relative flex flex-col gap-16 px-8">
          
          {/* Vertical Flow Line */}
          <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-slate-800 -translate-x-1/2 z-0 hidden md:block"></div>

          {/* Section 01: Discovery */}
          <div className="relative z-10 w-full md:w-3/4 mx-auto bg-[#0a0c10] border border-slate-800/80 rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden group hover:border-cyan-500/30 transition-all duration-500">
            <div className="absolute -top-8 -right-4 text-[120px] font-black text-slate-800/20 pointer-events-none select-none tracking-tighter">01</div>
            
            <div className="flex items-center gap-4 mb-6 relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,1)] relative z-20">
                <Search className="w-5 h-5 text-cyan-400" />
                <div className="absolute -inset-1 bg-cyan-400/20 rounded-full blur-sm"></div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-200 tracking-widest uppercase">Discovery</h2>
                <p className="text-sm text-slate-500 font-mono mt-1">Target Identification & Routing</p>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-lg mb-6 relative">
              The engine receives the target URL and dynamically evaluates the optimal regional routing matrix based on geofencing historicals.
            </p>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <Globe className="w-4 h-4 text-slate-400" /> <span>Region Resolution</span>
              <span className="text-slate-700">|</span>
              <Target className="w-4 h-4 text-slate-400" /> <span>Intent Analysis</span>
            </div>
          </div>

          {/* Section 02: Zero Block Pull */}
          <div className="relative z-10 w-full md:w-3/4 mx-auto bg-[#0a0c10] border border-slate-800/80 rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden group hover:border-indigo-500/30 transition-all duration-500">
            <div className="absolute -top-8 -right-4 text-[120px] font-black text-slate-800/20 pointer-events-none select-none tracking-tighter">02</div>
            
            <div className="flex items-center gap-4 mb-6 relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,1)] relative z-20">
                <Server className="w-5 h-5 text-indigo-400" />
                <div className="absolute -inset-1 bg-indigo-400/20 rounded-full blur-sm"></div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-200 tracking-widest uppercase">Zero Block Pull</h2>
                <p className="text-sm text-slate-500 font-mono mt-1">Residential Proxy Evasion</p>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-lg mb-6 relative">
              Payload execution leverages the Anakin Residential Network to bypass WAFs and bot-protection via headless browser rendering.
            </p>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-slate-400" /> <span>WAF Bypass</span>
              <span className="text-slate-700">|</span>
              <Database className="w-4 h-4 text-slate-400" /> <span>DOM Extraction</span>
            </div>
          </div>

          {/* Section 03: AI Synthesis */}
          <div className="relative z-10 w-full md:w-3/4 mx-auto bg-[#0a0c10] border border-slate-800/80 rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden group hover:border-fuchsia-500/30 transition-all duration-500">
            <div className="absolute -top-8 -right-4 text-[120px] font-black text-slate-800/20 pointer-events-none select-none tracking-tighter">03</div>
            
            <div className="flex items-center gap-4 mb-6 relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,1)] relative z-20">
                <Brain className="w-5 h-5 text-fuchsia-400" />
                <div className="absolute -inset-1 bg-fuchsia-400/20 rounded-full blur-sm"></div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-200 tracking-widest uppercase">AI Synthesis</h2>
                <p className="text-sm text-slate-500 font-mono mt-1">Semantic Parsing & Discrepancy Eval</p>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-8 relative">
              Raw HTML DOMs are semantically processed by LLMs to structure unstructured data, detecting regional price variations or geofenced content.
            </p>

            {/* 2x2 Grid of Status Cards */}
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 flex flex-col gap-2">
                <Activity className="w-5 h-5 text-fuchsia-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Anomaly Flag</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 flex flex-col gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Validation</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 flex flex-col gap-2">
                <Database className="w-5 h-5 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Structured Data</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 flex flex-col gap-2">
                <Globe className="w-5 h-5 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Delta Mapping</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </CommandCenterShell>
  );
}
