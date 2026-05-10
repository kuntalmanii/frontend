"use client";

import React, { useState } from 'react';
import CommandCenterShell from '@/components/CommandCenterShell';
import { AlertTriangle, CheckCircle2, Download, ShieldCheck, ArrowRight, TrendingUp, Globe, FileText, Search, Brain, BookOpen } from 'lucide-react';

const TIMELINE_STEPS = [
  {
    label: 'Intent Analysis',
    detail: 'Parsed discrepancy context: US vs BR electronics pricing',
    icon: Search,
    result: 'Identified 3 regulatory vectors',
  },
  {
    label: 'Source Retrieval',
    detail: 'Queried 47 government databases and trade publications',
    icon: Globe,
    result: 'Found 14 relevant articles',
  },
  {
    label: 'Data Extraction',
    detail: 'Applied NLP pipeline to structured legal documents',
    icon: Brain,
    result: 'Extracted ICMS rate changes (2024–2025)',
  },
  {
    label: 'Synthesis & Report',
    detail: 'Cross-referenced tariff schedules with retail pricing data',
    icon: BookOpen,
    result: 'Generated compliance report',
  },
];

export default function ReportPage() {
  const [resolved, setResolved] = useState(false);

  return (
    <CommandCenterShell>
      <div className="flex flex-col h-full max-w-7xl mx-auto p-4 md:p-8 overflow-y-auto">

        {/* Header: Breach Detected + Price Comparison */}
        <div className="bg-[#0e1015] border border-red-500/30 rounded-2xl p-8 mb-8 shadow-[0_0_30px_rgba(239,68,68,0.1)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-red-400 tracking-wider uppercase">Breach Detected</h1>
                <p className="text-slate-500 text-sm font-mono mt-1">Case #GIL-2025-04892 · Brazil Electronics Import Tax</p>
              </div>
            </div>
            {resolved && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-bold">
                <CheckCircle2 className="w-4 h-4" /> Resolved
              </div>
            )}
          </div>

          {/* Price Comparison Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Baseline */}
            <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-6 text-center">
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold block mb-3">Baseline (US)</span>
              <span className="text-3xl font-black text-slate-100">$499.00</span>
              <span className="block text-xs text-slate-500 mt-2 font-mono">Amazon.com · MSRP</span>
            </div>

            {/* Variance Indicator */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-slate-600" />
                <TrendingUp className="w-5 h-5 text-red-400" />
              </div>
              <div className="text-5xl font-black text-red-400 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">+150%</div>
              <span className="text-xs text-red-400/70 font-mono uppercase tracking-widest">Price Variance</span>
            </div>

            {/* Target */}
            <div className="bg-slate-900/60 border border-red-500/30 rounded-xl p-6 text-center shadow-[0_0_20px_rgba(239,68,68,0.1)]">
              <span className="text-xs text-red-400/70 uppercase tracking-widest font-bold block mb-3">Target (BR)</span>
              <span className="text-3xl font-black text-red-400">R$ 6,299.00</span>
              <span className="block text-xs text-slate-500 mt-2 font-mono">Amazon.com.br · São Paulo</span>
            </div>
          </div>
        </div>

        {/* Main Content: Timeline + Report */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1 mb-8">

          {/* Left: Agentic Search Loop Timeline */}
          <div className="w-full lg:w-2/5 bg-[#0e1015] border border-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-8 flex items-center gap-2">
              <Search className="w-4 h-4" /> Agentic Search Loop
            </h2>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[18px] top-4 bottom-4 w-0.5 bg-slate-800"></div>

              <div className="flex flex-col gap-10">
                {TIMELINE_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={i} className="flex gap-5 items-start relative">
                      <div className="relative z-10 w-9 h-9 rounded-full bg-cyan-500/20 border-2 border-cyan-500 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,245,255,0.3)]">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="text-sm font-bold text-slate-200 tracking-wide">{step.label}</h3>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{step.detail}</p>
                        <div className="mt-3 px-3 py-1.5 bg-cyan-950/30 border border-cyan-500/20 rounded text-xs text-cyan-400 font-mono inline-block">
                          ✓ {step.result}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Synthesis Report */}
          <div className="flex-1 bg-[#0e1015] border border-slate-800 rounded-2xl p-8 shadow-lg flex flex-col">
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Synthesis Report
            </h2>

            <div className="flex-1 text-slate-300 text-sm leading-relaxed space-y-5 overflow-y-auto pr-2">
              <p>
                The +150% price discrepancy between the US and Brazilian markets for consumer electronics is attributable to Brazil&apos;s
                multi-layered import taxation framework, recently modified under the <span className="text-cyan-400 font-bold">Remessa Conforme</span> program.
              </p>

              <h3 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-2">Tax Breakdown (Brazil)</h3>
              <ul className="space-y-3 list-none">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 font-bold mt-0.5">●</span>
                  <div><span className="text-slate-100 font-bold">Import Duty (II):</span> 20% on declared value (raised from 0% for purchases under $50 as of Aug 2024)</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-400 font-bold mt-0.5">●</span>
                  <div><span className="text-slate-100 font-bold">ICMS (State Tax):</span> 17% applied on top of landed cost (varies by state; São Paulo standard)</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 font-bold mt-0.5">●</span>
                  <div><span className="text-slate-100 font-bold">IPI (Industrial Product Tax):</span> 15% for electronics classified under NCM 8471</div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold mt-0.5">●</span>
                  <div><span className="text-slate-100 font-bold">PIS/COFINS:</span> 9.25% federal social contribution levied at customs clearance</div>
                </li>
              </ul>

              <h3 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-2 mt-4">Remessa Conforme Program</h3>
              <p>
                Enacted via <span className="text-cyan-400">Portaria MF nº 1.086/2023</span>, the program requires international e-commerce platforms
                to pre-declare shipments and collect import duties at checkout. While designed to reduce customs fraud, it has
                effectively increased the landed cost of electronics by <span className="text-red-400 font-bold">~61.25%</span> when all cascading taxes are applied.
              </p>

              <h3 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-2 mt-4">Regulatory Context</h3>
              <p>
                The Brazilian government views consumer electronics imports as a key revenue vector. The ICMS rate increase
                for interstate e-commerce (Difal - Diferencial de Alíquota) further compounds the retail price gap.
                Additionally, local manufacturers lobby for protective tariffs under the <span className="text-cyan-400">PPB (Processo Produtivo Básico)</span> framework,
                which incentivizes domestic assembly by offering IPI reductions for locally-produced goods — creating an artificial
                price ceiling that imported products cannot compete with.
              </p>

              <div className="mt-4 bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 text-xs text-slate-500 font-mono">
                <span className="text-cyan-400 font-bold">Sources:</span> Receita Federal do Brasil (2024), MDIC Trade Portal,
                IBGE Consumer Price Index (IPCA), Portaria MF nº 1.086/2023, Amazon.com.br public listing data.
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 border-t border-slate-800 pt-6">
          <button className="flex items-center gap-3 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold uppercase tracking-widest text-sm rounded border border-slate-700 transition-all">
            <Download className="w-5 h-5" /> Export Logs
          </button>
          <button
            onClick={() => setResolved(true)}
            disabled={resolved}
            className="flex items-center gap-3 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-900 font-bold uppercase tracking-widest text-sm rounded border border-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShieldCheck className="w-5 h-5" /> {resolved ? 'Discrepancy Resolved' : 'Resolve Discrepancy'}
          </button>
        </div>
      </div>
    </CommandCenterShell>
  );
}
