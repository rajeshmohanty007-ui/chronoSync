import { Terminal, ShieldAlert, KeyRound, Radio } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();
  return (
    <div className="relative min-h-screen bg-[#0a0b0d] text-[#e2e8f0] flex flex-col justify-between p-6 sm:p-12 overflow-hidden selection:bg-nexus-blue selection:text-[#0a0b0d]">
      
      {/* Tactical Grid Background Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center border-b border-nexus-border/60 pb-4">
        <div className="flex items-center gap-2 font-bold tracking-widest text-[#0284c7]">
          <Terminal className="w-5 h-5 animate-pulse" />
          <span>CHRONO // SYNC</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-nexus-green border border-[#16a34a]/30 bg-[#16a34a]/10 px-2.5 py-1 rounded font-mono">
          <Radio className="w-3 h-3 animate-ping" />
          <span>NEXUS: ONLINE</span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto my-auto py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 rounded-full mb-6">
          <ShieldAlert className="w-3.5 h-3.5 text-[#0284c7]" />
          <span>QUANTUM TIMESTAMP PROTOCOL ACTIVE</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight">
          The Temporal Nexus <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284c7] via-sky-400 to-[#16a34a]">
            Awaits Synchronization
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-10 max-w-2xl font-mono">
          Secure, time-bound task coordination for distributed crew members. Monitor real-time telemetry expiration matrices and prevent local terminal desync.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto font-mono">
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center justify-center gap-2 bg-nexus-blue hover:bg-sky-500 text-[#0a0b0d] font-bold px-8 py-3.5 rounded transition-all duration-200 transform active:scale-95 shadow-lg shadow-sky-500/10"
          >
            <Terminal className="w-4 h-4" />
            Access Terminal
          </button>
          
          <button 
            onClick={() => navigate('/register')}
            className="flex items-center justify-center gap-2 bg-transparent hover:bg-slate-900 border border-slate-700 hover:border-slate-500 text-[#e2e8f0] px-8 py-3.5 rounded transition-all duration-200 transform active:scale-95"
          >
            <KeyRound className="w-4 h-4 text-slate-400" />
            Register Cipher
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-[10px] sm:text-xs text-slate-600 font-mono tracking-widest border-t border-slate-900 pt-4">
        SECURE NODE // AUTH REQUIRED // LEVEL 1-3 ACCESS ONLY[cite: 1]
      </footer>
    </div>
  );
}