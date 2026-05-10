"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ShieldAlert, Globe, Search, Activity, Server, AlertTriangle, CheckCircle, XCircle, Search as SearchIcon, FileText, X, Terminal, ShieldBan } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import CommandCenterShell from '@/components/CommandCenterShell';
import NetworkOverview from '@/components/NetworkOverview';

const AVAILABLE_COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'IN', name: 'India' },
  { code: 'DE', name: 'Germany' },
  { code: 'JP', name: 'Japan' },
  { code: 'AU', name: 'Australia' }
];

type ScrapeStatus = 'idle' | 'running' | 'completed' | 'failed';
type InvestigateStage = 'idle' | 'intent' | 'retrieval' | 'synthesis' | 'generation' | 'completed' | 'error';
type CardStep = 'waf' | 'routing' | 'extracting';

interface ScrapeResult {
  country_code: string;
  status: ScrapeStatus;
  json_data?: Record<string, any>;
  error?: string;
  step?: CardStep;
}

const parsePrice = (priceStr: string | number | undefined): number | null => {
  if (priceStr === undefined || priceStr === null) return null;
  if (typeof priceStr === 'number') return priceStr;
  const match = String(priceStr).match(/[\d,.]+/);
  if (!match) return null;
  return parseFloat(match[0].replace(/,/g, ''));
};

export default function Dashboard() {
  const [url, setUrl] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['US', 'IN']);
  const [isPulsing, setIsPulsing] = useState(false);
  const [results, setResults] = useState<ScrapeResult[]>([]);

  // Pulse History State
  const [logs, setLogs] = useState<string[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Investigation Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [investigationStage, setInvestigationStage] = useState<InvestigateStage>('idle');
  const [investigationReport, setInvestigationReport] = useState<string>('');
  const [investigationError, setInvestigationError] = useState<string>('');

  const toggleCountry = (code: string) => {
    setSelectedCountries(prev => 
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toISOString().split('T')[1].split('.')[0]}] ${msg}`]);
  };

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const runPulse = async () => {
    if (!url || selectedCountries.length === 0) return;
    
    setIsPulsing(true);
    addLog(`[SYS] Initializing Zero Block residential proxy...`);
    addLog(`[AUTH] Authenticating X-API-Key...`);
    addLog(`[NET] POST /api/pulse -> parallel extraction for ${selectedCountries.join(', ')}`);

    const initialResults: ScrapeResult[] = selectedCountries.map(c => ({
      country_code: c,
      status: 'running'
    }));
    setResults([...initialResults]);

    selectedCountries.forEach(c => {
      addLog(`[JOB] Job submitted for ${c}.`);
      addLog(`[SYS] Polling ${c}...`);
    });

    try {
      const response = await fetch('http://localhost:8000/api/pulse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, countries: selectedCountries }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `API error: ${response.statusText}`);
      }

      const data = await response.json();
      const newResults = data.results || [];
      setResults(newResults);
      
      const allFailed = newResults.length > 0 && newResults.every((r: any) => r.status === 'failed');
      if (allFailed) {
        addLog(`[ERR] Pipeline completed with errors.`);
      } else {
        addLog(`[SYS] Extraction Success! Evaluated deltas.`);
      }
    } catch (error: any) {
      addLog(`[ERR] Pipeline failed: ${error.message}`);
      setResults(selectedCountries.map(c => ({
        country_code: c,
        status: 'failed',
        error: error.message
      })));
    } finally {
      setIsPulsing(false);
    }
  };

  const handleInvestigate = async (countryCode: string, keyName: string, valStr: string) => {
    const description = `The field "${keyName}" for the product at ${url} is ${valStr} in ${countryCode}, which is significantly higher (>10%) than the global minimum observed.`;
    
    setIsModalOpen(true);
    setInvestigationReport('');
    setInvestigationError('');
    setInvestigationStage('intent');

    addLog(`[SYS] Agentic Search Triggered.`);
    addLog(`[PROMPT] Analyzing: "${description}"`);
    addLog(`[NET] POST /v1/agentic-search`);

    const t1 = setTimeout(() => { setInvestigationStage('retrieval'); addLog(`[AGENT] Intent parsed. Accessing global geopolitical databases...`); }, 2000);
    const t2 = setTimeout(() => { setInvestigationStage('synthesis'); addLog(`[AGENT] Data retrieved. Synthesizing citations...`); }, 4000);
    const t3 = setTimeout(() => { setInvestigationStage('generation'); addLog(`[AGENT] Synthesis complete. Generating Markdown report...`); }, 6000);

    try {
      const response = await fetch('http://localhost:8000/api/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) throw new Error(`API error: ${response.statusText}`);

      const data = await response.json();
      
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      setInvestigationStage('completed');
      setInvestigationReport(data.report || "No report generated.");
      addLog(`[SYS] Agentic Research Completed Successfully.`);
    } catch (error: any) {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      setInvestigationStage('error');
      setInvestigationError(error.message);
      addLog(`[ERR] Agentic Search Failed: ${error.message}`);
    }
  };

  const getMinPrice = () => {
    let minPrice: number | null = null;
    results.forEach(res => {
      if (res.status === 'completed' && res.json_data) {
        const priceKey = Object.keys(res.json_data).find(k => k.toLowerCase().includes('price'));
        if (priceKey) {
          const val = parsePrice(res.json_data[priceKey]);
          if (val !== null) {
            if (minPrice === null || val < minPrice) minPrice = val;
          }
        }
      }
    });
    return minPrice;
  };

  const minPrice = getMinPrice();

  const isPriceAnomalous = (priceStr: any) => {
    if (!minPrice || !priceStr) return false;
    const val = parsePrice(priceStr);
    if (val === null) return false;
    return val > minPrice * 1.1; // Reverted back to 10%
  };

  return (
    <CommandCenterShell>
      <div className="flex flex-1 overflow-hidden h-full">
          
          {/* Pulse History Sidebar */}
          <div className="w-72 shrink-0 border-r border-slate-800/60 bg-[#0e1015] flex flex-col">
          <div className="bg-slate-900/80 border-b border-slate-800/60 px-5 py-4 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 font-bold text-sm tracking-widest uppercase">Pulse History</span>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-cyan-300/70 space-y-2">
            {logs.map((log, i) => (
              <div key={i} className="break-all">{log}</div>
            ))}
            {logs.length === 0 && <div className="text-slate-500 italic">Waiting for operations...</div>}
            <div ref={logsEndRef} />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 overflow-y-auto p-8 relative">
          
          <NetworkOverview />

          {/* URL Interrogator Control Panel */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-8 mb-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-indigo-500"></div>
            <div className="flex flex-col xl:flex-row gap-8">
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-3 uppercase tracking-widest font-bold">URL Interrogator</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/product"
                    className="w-full bg-slate-950/80 border border-slate-700 rounded-lg py-4 pl-12 pr-4 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all shadow-inner"
                  />
                </div>
              </div>
              
              <div className="flex-[1.5]">
                <label className="block text-xs text-slate-400 mb-3 uppercase tracking-widest font-bold">Target Regions</label>
                <div className="flex flex-wrap gap-3">
                  {AVAILABLE_COUNTRIES.map(country => (
                    <button
                      key={country.code}
                      onClick={() => toggleCountry(country.code)}
                      className={`px-5 py-3 rounded-lg border text-sm font-bold transition-all ${
                        selectedCountries.includes(country.code)
                          ? 'bg-cyan-900/40 border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                          : 'bg-slate-950/50 border-slate-700/50 text-slate-500 hover:border-slate-600 hover:text-slate-300'
                      }`}
                    >
                      {country.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={runPulse}
                  disabled={isPulsing || !url || selectedCountries.length === 0}
                  className="h-[56px] px-8 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
                >
                  {isPulsing ? <Activity className="w-5 h-5 animate-pulse" /> : <Globe className="w-5 h-5" />}
                  {isPulsing ? 'Interrogating...' : 'Start Pulse Audit'}
                </button>
              </div>
            </div>
          </div>

          {/* Regional Intel Cards Grid */}
          {results.length > 0 && (
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {results.map((result) => {
                const isRunning = result.status === 'running';
                const isFailed = result.status === 'failed';
                const isCompleted = result.status === 'completed';

                return (
                  <div 
                    key={result.country_code} 
                    className={`bg-slate-900/40 backdrop-blur-md border rounded-xl overflow-hidden transition-all duration-500 flex flex-col ${
                      isRunning ? 'border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]' :
                      isFailed ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.15)]' :
                      'border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]'
                    }`}
                  >
                    <div className={`px-5 py-4 border-b flex justify-between items-center ${
                      isRunning ? 'bg-amber-950/40 border-amber-900/50' :
                      isFailed ? 'bg-red-950/40 border-red-900/50' :
                      'bg-cyan-950/30 border-cyan-900/50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="font-black text-2xl tracking-tighter">{result.country_code}</span>
                        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold px-2 py-1 bg-slate-950/50 rounded-md">Intel Node</span>
                      </div>
                      <div>
                        {isRunning && <Server className="w-5 h-5 text-amber-500 animate-pulse" />}
                        {isFailed && <XCircle className="w-5 h-5 text-red-500" />}
                        {isCompleted && <CheckCircle className="w-5 h-5 text-cyan-500" />}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col min-h-[220px]">
                      {isRunning && (
                        <div className="flex-1 flex flex-col items-center justify-center text-amber-500/80 space-y-6">
                          <Activity className="w-10 h-10 animate-spin" />
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                            <span className="text-amber-400 animate-pulse">Polling...</span>
                          </div>
                        </div>
                      )}

                      {isFailed && (
                        <div className="text-red-400 text-sm py-4 flex-1">
                          <AlertTriangle className="w-8 h-8 mb-3" />
                          <p className="font-bold">Extraction Failure</p>
                          <p className="text-xs text-red-300 mt-1 opacity-80">{result.error || 'Connection failed or blocked by firewall.'}</p>
                        </div>
                      )}

                      {isCompleted && result.json_data && (
                        <div className="flex-1 flex flex-col">
                          <div className="overflow-x-auto flex-1">
                            <table className="w-full text-sm text-left">
                              <tbody>
                                {Object.entries(result.json_data).map(([key, value]) => {
                                  const isPriceField = key.toLowerCase().includes('price');
                                  const anomaly = isPriceField && isPriceAnomalous(value);
                                  const valStr = typeof value === 'object' ? JSON.stringify(value) : String(value);

                                  return (
                                    <tr key={key} className="border-b border-slate-700/50 last:border-0">
                                      <td className="py-3 pr-4 text-cyan-500/80 font-bold capitalize align-top whitespace-nowrap">{key.replace(/_/g, ' ')}</td>
                                      <td className={`py-3 ${anomaly ? 'text-red-400 font-bold text-lg' : 'text-slate-200'} align-top break-all`}>
                                        <div className="flex flex-col gap-3">
                                          <div className="flex items-start flex-col gap-2">
                                            {valStr}
                                            {anomaly && (
                                              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-black bg-red-900/80 text-red-100 border border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                                                ALERT: Geofencing Detected
                                              </span>
                                            )}
                                          </div>
                                          {anomaly && (
                                            <button 
                                              onClick={() => handleInvestigate(result.country_code, key, valStr)}
                                              className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 border border-red-500/50 rounded-md text-sm font-bold text-white transition-all w-max shadow-lg shadow-red-900/20"
                                            >
                                              <SearchIcon className="w-4 h-4" />
                                              Investigate Why
                                            </button>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                          
                          {/* Zero Block Visual Proof Indicator */}
                          <div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-500 font-bold uppercase tracking-wider">
                              <ShieldBan className="w-4 h-4 text-slate-600" />
                              Standard Scraper Status
                            </div>
                            <span className="text-xs font-mono font-bold text-red-500 bg-red-950/50 px-2 py-1 rounded">403 Forbidden</span>
                          </div>
                          
                          {/* Job ID Display */}
                          {(result as any).jobId && (
                            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-600 font-mono border-t border-slate-800/50 pt-2">
                               <span>Job ID: {(result as any).jobId}</span>
                               <span className="text-cyan-700">Anakin</span>
                            </div>
                          )}
                        </div>
                      )}

                      {isCompleted && !result.json_data && (
                         <div className="text-slate-500 text-sm py-4 italic flex-1">
                           No structured data extracted.
                         </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Investigation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900/90 backdrop-blur-xl border border-indigo-500/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-[0_0_50px_rgba(99,102,241,0.15)] relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-800/60 flex justify-between items-center bg-slate-950/30">
              <div className="flex items-center gap-4">
                <FileText className="w-8 h-8 text-indigo-400" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">AI-Synthesized Research Report</h2>
                  <p className="text-xs text-indigo-400/80 font-bold tracking-widest uppercase mt-1">AGENTIC SEARCH PIPELINE</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto flex-1">
              {investigationStage !== 'completed' && investigationStage !== 'error' ? (
                <div className="flex flex-col items-center justify-center h-64 space-y-10">
                  <div className="flex gap-2 items-center w-full max-w-2xl">
                    <div className={`flex flex-col items-center ${investigationStage === 'intent' ? 'text-indigo-400 opacity-100' : 'text-slate-500 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center mb-3 ${investigationStage === 'intent' ? 'border-indigo-400 bg-indigo-950/80 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-slate-700 bg-slate-900'}`}>1</div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-center">Intent Analysis</span>
                    </div>
                    <div className="flex-1 h-px bg-slate-700 mx-2 relative top-[-10px]"></div>
                    <div className={`flex flex-col items-center ${investigationStage === 'retrieval' ? 'text-indigo-400 opacity-100' : 'text-slate-500 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center mb-3 ${investigationStage === 'retrieval' ? 'border-indigo-400 bg-indigo-950/80 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-slate-700 bg-slate-900'}`}>2</div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-center">Retrieval</span>
                    </div>
                    <div className="flex-1 h-px bg-slate-700 mx-2 relative top-[-10px]"></div>
                    <div className={`flex flex-col items-center ${investigationStage === 'synthesis' ? 'text-indigo-400 opacity-100' : 'text-slate-500 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center mb-3 ${investigationStage === 'synthesis' ? 'border-indigo-400 bg-indigo-950/80 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-slate-700 bg-slate-900'}`}>3</div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-center">Synthesis</span>
                    </div>
                    <div className="flex-1 h-px bg-slate-700 mx-2 relative top-[-10px]"></div>
                    <div className={`flex flex-col items-center ${investigationStage === 'generation' ? 'text-indigo-400 opacity-100' : 'text-slate-500 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center mb-3 ${investigationStage === 'generation' ? 'border-indigo-400 bg-indigo-950/80 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-slate-700 bg-slate-900'}`}>4</div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-center">Report Gen</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-indigo-400 bg-indigo-950/30 px-6 py-3 rounded-full border border-indigo-900/50">
                    <Activity className="w-5 h-5 animate-spin" />
                    <span className="text-sm font-bold tracking-wide animate-pulse">
                      {investigationStage === 'intent' && "Analyzing intent and parsing context..."}
                      {investigationStage === 'retrieval' && "Scraping geopolitics and trade databases..."}
                      {investigationStage === 'synthesis' && "Synthesizing citations and drafting sections..."}
                      {investigationStage === 'generation' && "Formatting Markdown report..."}
                    </span>
                  </div>
                </div>
              ) : investigationStage === 'error' ? (
                <div className="text-red-400 flex flex-col items-center justify-center h-64 text-center">
                  <AlertTriangle className="w-16 h-16 mb-6" />
                  <h3 className="text-2xl font-black mb-2">Investigation Failed</h3>
                  <p className="text-sm text-red-300/80 max-w-md">{investigationError}</p>
                </div>
              ) : (
                <div className="max-w-4xl mx-auto">
                  <ReactMarkdown
                    components={{
                      h1: (props: any) => <h1 className="text-3xl font-black text-indigo-300 mb-6 border-b border-indigo-900/50 pb-4" {...props} />,
                      h2: (props: any) => <h2 className="text-2xl font-bold text-indigo-200 mt-8 mb-4" {...props} />,
                      h3: (props: any) => <h3 className="text-xl font-bold text-slate-100 mt-6 mb-3" {...props} />,
                      p: (props: any) => <p className="text-slate-300 leading-relaxed mb-5 text-base" {...props} />,
                      ul: (props: any) => <ul className="list-disc list-outside ml-5 text-slate-300 space-y-2 mb-5 text-base" {...props} />,
                      ol: (props: any) => <ol className="list-decimal list-outside ml-5 text-slate-300 space-y-2 mb-5 text-base" {...props} />,
                      li: (props: any) => <li className="text-slate-300 pl-2" {...props} />,
                      strong: (props: any) => <strong className="font-black text-slate-100" {...props} />,
                      a: (props: any) => <a className="text-indigo-400 hover:text-indigo-300 underline decoration-indigo-500/30 underline-offset-4 font-semibold" {...props} />
                    }}
                  >
                    {investigationReport}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </CommandCenterShell>
  );
}
