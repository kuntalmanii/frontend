"use client";

import React, { useState } from 'react';
import CommandCenterShell from '@/components/CommandCenterShell';
import { ShieldAlert, ShieldCheck, Activity, Terminal, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DiagnosticsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [testRunCount, setTestRunCount] = useState(0);

  const runTest = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setTestRunCount(prev => prev + 1);
    }, 2500);
  };

  return (
    <CommandCenterShell>
      <div className="flex flex-col h-full max-w-7xl mx-auto p-4 md:p-8">
        
        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-black text-slate-100 tracking-wider uppercase mb-2">Evasion Diagnostics</h1>
            <p className="text-slate-400">Real-time analysis of the GIL Zero-Block Engine versus Standard Request vectors.</p>
          </div>
          <button 
            onClick={runTest}
            disabled={isLoading}
            className="flex items-center gap-3 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-900 font-bold uppercase tracking-widest text-sm rounded border border-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Activity className="w-5 h-5 animate-spin" />
            ) : (
              <PlayCircle className="w-5 h-5" />
            )}
            {isLoading ? 'Executing Routine...' : 'Run Global Arbitrage Test'}
          </button>
        </div>

        <div className="relative flex flex-col lg:flex-row flex-1 min-h-[700px] bg-slate-950/40 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          
          {/* Left Panel: Standard Requests */}
          <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 relative z-10 bg-red-950/10 backdrop-blur-md overflow-hidden">
            <div className={`absolute inset-0 bg-red-900/5 pointer-events-none transition-opacity ${isLoading ? 'opacity-0' : 'opacity-100'}`}></div>
            
            <div className="px-8 py-6 border-b border-red-900/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-red-500" />
                <h2 className="text-lg font-bold text-red-400 tracking-widest uppercase">Standard Requests</h2>
              </div>
              <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full border border-red-500/30">0% SUCCESS RATE</span>
            </div>

            <div className="flex-1 p-8 font-mono text-sm flex flex-col gap-4 text-red-400/80 overflow-y-auto relative">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-20 flex-col gap-4">
                  <Activity className="w-10 h-10 text-red-500 animate-spin" />
                  <span className="text-red-500 font-bold tracking-widest animate-pulse">INITIATING STANDARD REQUESTS...</span>
                </div>
              ) : (
                <>
                  <div><span className="text-slate-500">[10:42:01]</span> GET https://target-site.com/data</div>
                  <div><span className="text-slate-500">[10:42:02]</span> Resolving DNS... OK</div>
                  <div><span className="text-slate-500">[10:42:02]</span> Initializing TLS Handshake... OK</div>
                  <div className="mt-4 border-l-2 border-red-500/50 pl-4 py-2 bg-red-950/30 text-red-300">
                    <span className="text-red-500 font-bold">[ERR]</span> 403 Forbidden
                    <br/>
                    Server: cloudflare
                    <br/>
                    cf-ray: 80f3e...
                  </div>
                  <div><span className="text-slate-500">[10:42:04]</span> Attempting fallback headers...</div>
                  <div><span className="text-slate-500">[10:42:05]</span> GET https://target-site.com/data</div>
                  <div className="mt-4 border-l-2 border-red-500/50 pl-4 py-2 bg-red-950/30 text-red-300">
                    <span className="text-red-500 font-bold">[ERR]</span> 429 Too Many Requests
                  </div>
                  <div><span className="text-slate-500">[10:42:07]</span> Attempting headless browser execution...</div>
                  <div className="mt-4 border-l-2 border-red-500/50 pl-4 py-2 bg-red-950/30 text-red-300">
                    <span className="text-red-500 font-bold">[BLOCK]</span> CAPTCHA Triggered
                    <br/>
                    &lt;html&gt;Please verify you are human&lt;/html&gt;
                  </div>
                  <div><span className="text-red-600 font-bold">[FATAL] Pipeline Terminated. Extraction Failed.</span></div>
                </>
              )}
            </div>
          </div>

          {/* Right Panel: GIL Zero-Block Engine */}
          <div className="flex-1 flex flex-col relative z-10 bg-blue-50/5 backdrop-blur-md overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none transition-opacity ${isLoading ? 'opacity-0' : 'opacity-100'}`}></div>
            
            <div className="px-8 py-6 border-b border-blue-900/30 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
                <h2 className="text-lg font-bold text-white tracking-widest uppercase drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">GIL Zero-Block Engine</h2>
              </div>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-bold rounded-full border border-blue-400/50 shadow-[0_0_10px_rgba(96,165,250,0.3)]">100% SUCCESS RATE</span>
            </div>

            <div className="flex-1 p-8 font-mono text-sm flex flex-col gap-4 text-blue-200 overflow-y-auto relative">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-20 flex-col gap-4">
                  <Activity className="w-10 h-10 text-cyan-400 animate-spin" />
                  <span className="text-cyan-400 font-bold tracking-widest animate-pulse">DEPLOYING ZERO-BLOCK PIPELINE...</span>
                </div>
              ) : (
                <>
                  <div><span className="text-slate-500">[10:42:01]</span> POST /v1/url-scraper</div>
                  <div><span className="text-slate-500">[10:42:01]</span> Injecting Residential Proxy Identity (IP: 185.12.xxx.xxx)</div>
                  <div><span className="text-slate-500">[10:42:02]</span> Executing stealth payload...</div>
                  <div><span className="text-slate-500">[10:42:04]</span> Bypassing WAF (Cloudflare/Akamai)... <span className="text-green-400">OK</span></div>
                  <div><span className="text-slate-500">[10:42:06]</span> Rendering DOM... <span className="text-green-400">OK</span></div>
                  <div><span className="text-slate-500">[10:42:08]</span> AI Semantic Extraction...</div>
                  <div className="mt-2 border-l-2 border-blue-400/50 pl-4 py-4 bg-blue-950/20 text-white rounded-r">
                    <span className="text-blue-400 font-bold mb-2 block">// JSON Payload Successfully Extracted</span>
                    <pre className="text-xs overflow-x-auto text-blue-100">
{`{
  "status": "completed",
  "extracted_data": {
    "price": "$1,299.00",
    "geofencing_detected": true
  }
}`}
                    </pre>
                  </div>
                  
                  {/* Latency Profile Bar Chart */}
                  <div className="mt-6 border-t border-blue-900/50 pt-6">
                    <h3 className="text-xs text-blue-400 font-bold uppercase tracking-widest mb-4">Latency Profile (ms)</h3>
                    <div className="flex items-end gap-2 h-24">
                      {[
                        { label: 'DNS', val: 40 },
                        { label: 'TLS', val: 120 },
                        { label: 'WAF', val: 300 },
                        { label: 'DOM', val: 800 },
                        { label: 'AI', val: 450 }
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center flex-1 gap-2">
                          <motion.div 
                            key={testRunCount}
                            initial={{ height: 0 }}
                            animate={{ height: ((item.val / 1000) * 100) + "%" }}
                            transition={{ duration: 0.8, delay: i * 0.1, type: "spring", stiffness: 50 }}
                            className="w-full bg-blue-500/50 border border-blue-400/80 rounded-t-sm"
                          ></motion.div>
                          <span className="text-[10px] text-slate-500">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </CommandCenterShell>
  );
}
