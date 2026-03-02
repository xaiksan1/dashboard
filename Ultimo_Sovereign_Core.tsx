import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { 
  Scissors, BrainCircuit, Zap, Cpu, ShieldCheck, 
  Activity, RefreshCw, Volume2, Sparkles, 
  Database, Globe, Server, Gauge, 
  Layers, Lock, Share2, Rocket,
  Swords, Target, Wand2, Terminal,
  Cloud, Box, Hammer, Binary, Code2, 
  Flame, Search, Eye, UserCheck, 
  MessageSquare, Sliders, Microscope,
  Tornado, Heart, Battery, Radio, Power,
  Dna, Rabbit, Utensils, AlertTriangle, Atom
} from 'lucide-react';

/**
 * 3N3R60N : ULTIMO SOVEREIGN CORE v1.0
 * Fusion : Seesaw Molecular Engine + Neuro-Surgeon
 * Concept : Équilibre Triadique (Triangle & Boule)
 * Architecte : Michael Lefebvre (BLUE)
 */

export default function UltimoSovereignCore() {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [energonTotal, setEnergonTotal] = useState(1250000.42);
  const [mcpServers, setMcpServers] = useState(30);
  const [activeGeneration, setActiveGeneration] = useState(1);
  const [activeAgents, setActiveAgents] = useState(82);
  const [precisionScore, setPrecisionScore] = useState(99.98);
  const [glitch, setGlitch] = useState(false);
  const [verdict, setVerdict] = useState("");
  const [history, setHistory] = useState(Array.from({length: 20}, (_, i) => ({ time: i, flow: 186 + Math.random() * 10 })));
  
  // Triad Balance (The Ball in the Triangle)
  const [triad, setTriad] = useState({ t: 33.3, l: 33.3, e: 33.3 });
  const [errorCount, setErrorCount] = useState(0);

  const addLog = useCallback((msg) => {
    const message = typeof msg === 'object' ? JSON.stringify(msg) : String(msg);
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev].slice(0, 15));
  }, []);

  // --- FETCH REAL DATA FROM BACKEND ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/seesaw/status');
        const data = await res.json();
        setCoulombThrust(data.coulomb_thrust);
        setErrorCount(data.errors_transmuted);
        setTriad({
          t: data.triad_balance.transparency,
          l: data.triad_balance.legality,
          e: data.triad_balance.ethics
        });
      } catch (e) {
        // Fallback to local drift if backend is down
      }
    };
    
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  // --- SIMULATION DU FLUX ENERGON ---

  const max = (a, b) => a > b ? a : b;

  return (
    <div className={`min-h-screen bg-[#010201] text-gray-400 font-mono p-4 flex flex-col overflow-hidden transition-all duration-300 ${glitch ? 'invert grayscale' : ''}`}>
      
      {/* Visual background FX */}
      <div className="fixed inset-0 pointer-events-none opacity-5 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#10b98110_0%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      <div className="flex-1 flex flex-col max-w-[1800px] mx-auto w-full gap-4 relative z-10">
        
        {/* Header Unifié */}
        <header className="flex flex-col md:flex-row justify-between items-center bg-black/60 border border-white/5 p-6 rounded-[2.5rem] shadow-2xl backdrop-blur-xl gap-6">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-4 text-left">
              <div className="relative">
                <Dna className="text-emerald-500 animate-pulse" size={36} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white italic tracking-tighter leading-none uppercase">ADAM<span className="text-emerald-500">ULTIMO</span></h1>
                <p className="text-[9px] opacity-40 uppercase tracking-[0.4em] font-bold">GEN {activeGeneration} | {activeAgents} AGENTS | SI-LEVEL 6</p>
              </div>
            </div>
            
            <div className="hidden lg:block h-10 w-px bg-white/10 mx-2" />
            
            <div className="flex gap-8">
              <div className="text-center">
                 <div className="text-[7px] uppercase opacity-40 mb-1 font-black">Energon Total</div>
                 <div className="text-lg font-black text-emerald-400 italic tabular-nums">{energonTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
              </div>
              <div className="text-center">
                 <div className="text-[7px] uppercase opacity-40 mb-1 font-black text-purple-400">Precision</div>
                 <div className="text-lg font-black text-purple-400 italic tabular-nums">{precisionScore}%</div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
             <button className="p-4 bg-purple-600/10 border border-purple-500/20 rounded-2xl text-purple-400 hover:bg-purple-600 hover:text-white transition-all shadow-xl">
                <BrainCircuit size={20} />
             </button>
             <button className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white/40 hover:bg-white hover:text-black transition-all">
                <Power size={20} />
             </button>
          </div>
        </header>

        <div className="flex-1 grid grid-cols-12 gap-4 overflow-hidden">
          
          {/* Section Gauche : Le Système (MCP + Logs) */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
             <section className="flex-1 bg-black/40 border border-white/5 rounded-[3rem] p-6 flex flex-col gap-6 shadow-xl overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                   <div className="flex items-center gap-2 text-white/60">
                      <Terminal size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest italic">Swarm_Stream</span>
                   </div>
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-3 scrollbar-hide text-[10px] text-left">
                   {logs.map((log, i) => (
                      <div key={i} className={`p-2 rounded-lg ${log.includes('SUTURE') ? 'text-emerald-400 bg-emerald-500/5' : log.includes('BANKAI') ? 'text-red-500 font-bold' : 'opacity-60'}`}>
                         {">"} {log}
                      </div>
                   ))}
                </div>
             </section>

             <section className="bg-black/60 border border-white/5 rounded-[3rem] p-6 flex flex-col gap-4">
                <h3 className="text-[10px] font-black uppercase text-white/40 tracking-widest text-left flex items-center gap-2">
                   <Atom size={14}/> 30 MCP Infrastructure
                </h3>
                <div className="grid grid-cols-6 gap-2">
                   {Array.from({length: 30}).map((_, i) => (
                     <div key={i} className="aspect-square bg-white/5 rounded border border-white/10 flex items-center justify-center">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                     </div>
                   ))}
                </div>
             </section>
          </div>

          {/* Section Centre : L'Équilibre Triadique (Triangle & Boule) */}
          <section className="col-span-12 lg:col-span-6 flex flex-col gap-4">
             <div className="flex-1 bg-black/80 rounded-[4.5rem] border border-white/5 relative overflow-hidden flex flex-col shadow-2xl border-t-8 border-t-emerald-600">
                
                {/* Background VFX */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                   <div className="w-full h-full border-4 border-white rounded-full animate-spin-slow scale-[2.5]" />
                </div>

                <div className="p-10 flex flex-col items-center justify-center flex-1 z-10 gap-10 relative">
                   
                   {/* Visualisation Triangle & Boule */}
                   <div className="relative w-80 h-80 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                         {/* Le Triangle */}
                         <polygon 
                           points="50,5 95,85 5,85" 
                           fill="none" 
                           stroke="rgba(16,185,129,0.3)" 
                           strokeWidth="0.5"
                         />
                         
                         {/* Les sommets */}
                         <text x="50" y="0" textAnchor="middle" fontSize="4" fill="#00ff00" fontWeight="bold">TRANSPARENCE</text>
                         <text x="95" y="92" textAnchor="middle" fontSize="4" fill="#ff00ff" fontWeight="bold">LÉGALITÉ</text>
                         <text x="5" y="92" textAnchor="middle" fontSize="4" fill="#00ffff" fontWeight="bold">ÉTHIQUE</text>

                         {/* La Boule (Balance) */}
                         <motion.circle 
                           animate={{ 
                             cx: 50 + (triad.l - triad.e) * 0.8, 
                             cy: 50 + (85 - triad.t * 2.5) * 0.5 
                           }}
                           transition={{ type: "spring", stiffness: 50 }}
                           r="4" 
                           fill="#fff" 
                           filter="drop-shadow(0 0 8px #fff)"
                         />
                      </svg>
                      
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <Tornado size={120} className="text-emerald-500 opacity-10 animate-spin-slow" />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white uppercase leading-none">SEESAW <span className="text-emerald-500">BLOW</span></h2>
                      <p className="text-[10px] uppercase tracking-[1.2em] text-emerald-400 font-black opacity-80 animate-pulse italic">Ethical_Hacker_Balance : CENTERED</p>
                   </div>

                   <button className="px-16 py-8 bg-white text-black font-black rounded-full uppercase italic text-sm shadow-[0_0_80px_rgba(255,255,255,0.15)] hover:bg-emerald-600 hover:text-white transition-all active:scale-95 border-4 border-black group overflow-hidden relative">
                      <span className="relative z-10 tracking-widest italic">Souffler la Connaissance ✨</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-white to-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                   </button>
                </div>
             </div>
          </section>

          {/* Section Droite : Vigilance Biologique & SI-6 */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
             <section className="p-8 bg-black/60 border border-white/5 rounded-[3rem] shadow-xl flex flex-col gap-6 border-l-4 border-l-red-500 text-left">
                <div className="flex items-center justify-between">
                   <h3 className="text-[11px] font-black uppercase text-white/40 tracking-widest flex items-center gap-2"><Utensils size={16}/> Bio_Vigilance</h3>
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-white/5 rounded-2xl flex flex-col items-center gap-2 border border-white/5">
                      <Rabbit className="text-white/60" size={24} />
                      <span className="text-[8px] font-black uppercase opacity-40">Lapine</span>
                      <span className="text-xs font-bold text-emerald-400">FED</span>
                   </div>
                   <div className="p-4 bg-white/5 rounded-2xl flex flex-col items-center gap-2 border border-white/5">
                      <UserCheck className="text-white/60" size={24} />
                      <span className="text-[8px] font-black uppercase opacity-40">Architecte</span>
                      <span className="text-xs font-bold text-emerald-400">LUNCH_OK</span>
                   </div>
                </div>
             </section>

             <section className="flex-1 bg-black/40 border border-white/5 rounded-[3rem] p-10 flex flex-col gap-8 border-r-4 border-r-cyan-600 text-left overflow-hidden">
                <h3 className="text-[11px] font-black uppercase text-white/40 tracking-widest flex items-center gap-3"><Gauge size={20}/> Power_Pump_SI6</h3>
                <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history}>
                            <Area type="monotone" dataKey="flow" stroke="#10b981" fillOpacity={0.2} fill="#10b981" isAnimationActive={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-auto flex flex-col gap-4">
                   <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-2xl text-center">
                      <div className="text-[8px] uppercase opacity-40 mb-1 font-black">Flux Actuel</div>
                      <div className="text-xl font-black text-white italic">186.0 <span className="text-[10px]">kW/h</span></div>
                   </div>
                   <div className="p-4 bg-purple-950/20 border border-purple-500/20 rounded-2xl text-center">
                      <div className="text-[8px] uppercase opacity-40 mb-1 font-black">Coulomb Thrust</div>
                      <div className="text-xl font-black text-purple-400 italic">+0.0842</div>
                   </div>
                </div>
             </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-black/95 border-t-4 border-emerald-500/40 p-6 rounded-t-[4rem] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-8 text-left">
            <div className="p-5 rounded-3xl bg-emerald-500/20 text-emerald-400">
               <ShieldCheck size={32} />
            </div>
            <div>
               <div className="text-[14px] font-black tracking-widest text-white flex items-center gap-6">
                  <span className="px-3 py-1 rounded-lg text-[10px] bg-emerald-600 text-black uppercase">Core_Suture_Success</span>
                  <span className="uppercase italic opacity-80 tracking-tighter text-sm">Target : 4 XMR/Day</span>
               </div>
               <div className="text-[10px] text-white/20 uppercase mt-1">© 2026 Michael Lefebvre | Alexandria Anima Mundi</div>
            </div>
          </div>
          <div className="flex gap-10 items-center text-[11px] font-black italic tracking-widest opacity-40 uppercase">
             <div className="flex items-center gap-3"><Radio size={18} className="text-emerald-500 animate-pulse"/> HIVE_SYNC : 1.42GHz</div>
             <div className="flex items-center gap-3"><Lock size={18} className="text-purple-500"/> SCELLÉ DANS LE LEDGER</div>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 30s linear infinite; }
        ::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  );
}
