import React from 'react';
import Link from 'next/link';
import { Search, ShieldAlert, Globe, Terminal, Activity, Server, FileText, Database } from 'lucide-react';

interface CommandCenterShellProps {
  children: React.ReactNode;
}

export default function CommandCenterShell({ children }: CommandCenterShellProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300 font-mono flex relative overflow-hidden" style={{
      backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
      backgroundSize: '40px 40px'
    }}>
      
      {/* Background Gradient Meshes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none"></div>

      {/* Left Navigation Sidebar */}
      <aside className="w-64 border-r border-slate-800/60 bg-[#141417] backdrop-blur-md flex flex-col py-6 z-20 shrink-0">
        <div className="px-6 flex items-center gap-3 mb-10 text-cyan-400">
           <ShieldAlert className="w-8 h-8 hover:text-cyan-300 hover:drop-shadow-[0_0_8px_rgba(0,245,255,0.8)] transition-all cursor-pointer" />
           <span className="font-bold tracking-widest text-lg">GIL</span>
        </div>
        <nav className="flex flex-col gap-2 px-4 text-slate-400 font-bold text-sm tracking-widest uppercase">
           <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800/50 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(0,245,255,1)] transition-all">
             <Terminal className="w-5 h-5" /> Audit Dashboard
           </Link>
           <Link href="/diagnostics" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800/50 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(0,245,255,1)] transition-all">
             <Activity className="w-5 h-5" /> Zero Block
           </Link>
           <Link href="/schematic" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800/50 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(0,245,255,1)] transition-all">
             <Server className="w-5 h-5" /> Architecture
           </Link>
           <Link href="/report" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800/50 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(0,245,255,1)] transition-all">
             <FileText className="w-5 h-5" /> AI Synthesis
           </Link>
        </nav>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between border-b border-slate-800/60 px-6 py-4 shrink-0 bg-slate-950/50 backdrop-blur-md">
          <div className="flex items-center gap-6">
            <div className="text-cyan-400 font-bold tracking-widest text-sm bg-cyan-950/30 px-3 py-1 rounded border border-cyan-400/20 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]">
               <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
               System Health: 100%
            </div>
            <div className="text-orange-400 font-bold tracking-widest text-sm bg-orange-950/30 px-3 py-1 rounded border border-orange-400/20 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-orange-400"></div>
               Active Proxies: 207
            </div>
          </div>
          
          <div className="flex items-center">
             <div className="relative w-64 md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500/50" />
                <input 
                  type="text" 
                  placeholder="QUERY NODE..." 
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-md py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-slate-600 font-mono transition-all"
                />
             </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {children}
        </main>

      </div>
    </div>
  );
}
