
import React, { useState } from 'react';
import { ShieldAlert, CreditCard, Globe, Settings, Smartphone, ExternalLink, Download, RefreshCw, Layers, Copy, Check, Eye, EyeOff, Search, Lock, ShieldCheck } from 'lucide-react';

const ToolVault: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'frp' | 'dv' | 'visa'>('frp');
  const [showFullCard, setShowFullCard] = useState(true); // Default to true as per user request to show info
  const [copied, setCopied] = useState(false);
  
  const [cardData] = useState({
    number: "4532 8812 0094 5573",
    expiry: "08/29",
    cvv: "394",
    name: "AKIN S. SOKPAH",
    balance: "100.00",
    type: "AKINTECH PREMIUM"
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black tracking-tighter uppercase mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Engineering Utility Nexus</h2>
        <p className="text-gray-500 max-w-xl mx-auto uppercase text-[10px] tracking-[0.3em] font-black">Professional Tools for Global Citizens & Tech Architects</p>
      </div>

      <div className="flex bg-[#0a0d14] p-1.5 rounded-[2rem] mb-12 border border-white/5 max-w-2xl mx-auto shadow-2xl overflow-x-auto no-scrollbar">
        <button onClick={() => setActiveTab('frp')} className={`flex-1 py-4 px-6 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === 'frp' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>FRP Tools</button>
        <button onClick={() => setActiveTab('dv')} className={`flex-1 py-4 px-6 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === 'dv' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>DV-2026 Portal</button>
        <button onClick={() => setActiveTab('visa')} className={`flex-1 py-4 px-6 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === 'visa' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Visa Generator</button>
      </div>

      {activeTab === 'frp' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Hidden Settings", icon: Settings, desc: "Open sub-menu for dev-options and OEM unlocking.", url: "settings" },
            { name: "Google Portal", icon: Globe, desc: "Direct browser access to bypass account lock syncing.", url: "google" },
            { name: "Phoenix Browser", icon: Smartphone, desc: "Advanced download manager for bypass APKs.", url: "phoenix" },
            { name: "Gmail Login", icon: Lock, desc: "Alternative account verification portal.", url: "gmail" },
            { name: "File Manager", icon: Layers, desc: "Access root folders for manual configuration.", url: "files" },
            { name: "OTA Refresher", icon: RefreshCw, desc: "Force system updates to trigger patch vulnerabilities.", url: "update" }
          ].map((tool, i) => (
            <div key={i} className="glass-panel p-8 rounded-[2.5rem] border-white/5 hover:border-cyan-500/50 transition-all group">
               <div className="w-14 h-14 bg-cyan-600/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform shadow-xl">
                  <tool.icon className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-black mb-2 text-white">{tool.name}</h3>
               <p className="text-gray-500 text-xs mb-8 leading-relaxed font-medium">{tool.desc}</p>
               <button className="w-full bg-white/5 border border-white/10 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 hover:bg-cyan-600 hover:text-white transition-all">Launch Tool</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'dv' && (
        <div className="glass-panel p-16 rounded-[3rem] text-center max-w-3xl mx-auto border-cyan-500/20 shadow-[0_0_100px_rgba(8,145,178,0.1)]">
           <div className="w-24 h-24 bg-cyan-600/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-cyan-500/30">
              <Globe className="w-12 h-12 text-cyan-400 animate-spin-slow" />
           </div>
           <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase text-white">DV Entry 2026</h2>
           <p className="text-gray-400 mb-12 text-lg leading-relaxed max-w-xl mx-auto">Access the official Electronic Diversity Visa Entry portal. AkinTech provides a high-speed tunnel for applicants in Liberia and worldwide.</p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a href="https://dvprogram.state.gov/" target="_blank" className="inline-flex items-center gap-3 bg-cyan-600 text-white px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-2xl">
               Apply Now <ExternalLink className="w-5 h-5" />
             </a>
             <button className="px-12 py-5 bg-white/5 border border-white/10 rounded-2xl font-black text-lg text-white hover:bg-white/10 transition-all">Check Status</button>
           </div>
           <div className="mt-12 p-6 bg-cyan-900/10 border border-cyan-500/20 rounded-2xl inline-block">
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em] mb-2 flex items-center justify-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> Secure Gateway Active
              </p>
              <p className="text-xs text-gray-500 font-medium">Your IP and application data are routed through AkinTech's global nexus.</p>
           </div>
        </div>
      )}

      {activeTab === 'visa' && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="glass-panel rounded-[2.5rem] p-10 border-white/10 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] aspect-[1.6/1] bg-gradient-to-br from-[#12141a] to-black">
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -mr-32 -mt-32"></div>
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   <div className="flex flex-col">
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">AkinTech Virtual</span>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                         <span className="text-xs font-bold text-white uppercase">PREMIUM STATUS</span>
                      </div>
                   </div>
                   <CreditCard className="w-12 h-12 text-cyan-500/40" />
                </div>

                <div className="my-6">
                   <p className="text-3xl font-mono text-white tracking-[0.25em] mb-4">
                      {showFullCard ? cardData.number : "•••• •••• •••• 5573"}
                   </p>
                   <div className="flex gap-12">
                      <div>
                         <p className="text-[8px] uppercase tracking-[0.2em] text-gray-500 mb-1">Expiry</p>
                         <p className="text-sm font-black text-white">{cardData.expiry}</p>
                      </div>
                      <div>
                         <p className="text-[8px] uppercase tracking-[0.2em] text-gray-500 mb-1">CVV</p>
                         <p className="text-sm font-black text-white">{showFullCard ? cardData.cvv : "•••"}</p>
                      </div>
                   </div>
                </div>

                <div className="flex justify-between items-end border-t border-white/5 pt-6">
                   <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-gray-500 mb-1">Card Holder</p>
                      <p className="text-base font-black text-white uppercase tracking-tight">{cardData.name}</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[8px] uppercase tracking-[0.2em] text-cyan-400 mb-1">Virtual Balance</p>
                      <p className="text-3xl font-black text-white tracking-tight">${cardData.balance}</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="space-y-6">
             <div className="p-8 bg-cyan-600/5 border border-cyan-500/20 rounded-3xl">
                <h3 className="text-xl font-black mb-4 flex items-center gap-2 text-white">
                   <ShieldCheck className="w-6 h-6 text-cyan-400" />
                   Premium Allocation
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">
                   This virtual card is generated for trial bypasses and engineering sandbox testing. It features a pre-loaded <span className="text-cyan-400 font-bold">$100.00 USD</span> balance for all AkinTech Nexus members.
                </p>
                <div className="grid grid-cols-2 gap-4">
                   <button onClick={() => setShowFullCard(!showFullCard)} className="flex items-center justify-center gap-2 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest text-white border border-white/5">
                      {showFullCard ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {showFullCard ? 'Hide Details' : 'View Full'}
                   </button>
                   <button onClick={() => handleCopy(cardData.number)} className="flex items-center justify-center gap-2 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest text-white border border-white/5">
                      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy Card'}
                   </button>
                </div>
             </div>
             
             <div className="flex gap-4 p-6 bg-amber-500/10 border border-amber-500/20 rounded-3xl">
                <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400 h-fit"><ShieldAlert className="w-5 h-5" /></div>
                <div className="text-xs text-amber-500/80 leading-relaxed font-bold">
                   <p className="uppercase tracking-widest mb-1 text-[10px]">Developer Notice</p>
                   This is a virtualized banking asset. Use only within the Nexus firewall for educational bypass testing.
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolVault;
