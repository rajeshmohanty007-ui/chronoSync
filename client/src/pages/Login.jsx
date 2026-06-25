import React, { useState } from 'react';
import { LogIn, ShieldAlert, Terminal, Lock, User, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Endpoint specified by Hackathon constraints
      // Destination: http://localhost:5000/api/auth/login
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        credentials: 'include', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Access Denied. Invalid terminal credentials.');
        }
        throw new Error('Authentication failed. Server uplink anomaly.');
      }

      const userData = await response.json();
      
      // Update the global React state (user) to trigger the layout transition
      onLoginSuccess?.(userData); 
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between p-6 sm:p-12 overflow-hidden selection:bg-nexus-blue selection:text-background">
      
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
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-nexus-blue font-mono transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>RETURN TO MAIN</span>
        </button>
        <span className="text-xs text-slate-500 font-mono">GATEWAY_PORTAL_v4.0</span>
      </header>

      {/* Main Login Terminal Box */}
      <main className="relative z-10 max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-slate-950/80 border border-nexus-border backdrop-blur-md rounded-lg p-6 sm:p-8 shadow-2xl shadow-black/50">
          
          {/* Box Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-3 bg-nexus-blue/10 border border-nexus-blue/30 rounded-lg text-nexus-blue mb-4">
              <LogIn className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl font-bold uppercase tracking-widest text-slate-100">
              Authenticate Identity
            </h2>
            <p className="text-xs text-slate-500 font-mono mt-1">
              Initialize session clearance parameters
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="flex items-start gap-2 bg-red-950/30 border border-red-500/30 rounded p-3 mb-6 text-xs text-red-400 font-mono">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 font-mono text-sm">
            
            {/* Username Input */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">
                Crew Identity Token (Username)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input 
                  type="text"
                  required
                  disabled={loading}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., commander"
                  className="w-full bg-slate-900 border border-nexus-border focus:border-nexus-blue rounded pl-10 pr-4 py-2.5 text-slate-200 outline-none transition-colors placeholder:text-slate-700"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">
                Security Passkey
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input 
                  type="password"
                  required
                  disabled={loading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-900 border border-nexus-border focus:border-nexus-blue rounded pl-10 pr-4 py-2.5 text-slate-200 outline-none transition-colors placeholder:text-slate-700"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-nexus-blue hover:bg-sky-500 text-background font-bold py-3 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-lg shadow-nexus-blue/10"
            >
              <Terminal className="w-4 h-4" />
              {loading ? 'VERIFYING SECURITY KEYS...' : 'SECURE LOG IN'}
            </button>
          </form>

          {/* Alternate Navigation Link */}
          <div className="text-center font-mono text-xs text-slate-500 mt-6 pt-6 border-t border-slate-900">
            <span>New crew assignment? </span>
            <button 
              onClick={() => navigate('/register')}
              className="text-nexus-blue hover:underline bg-transparent border-none p-0 cursor-pointer"
            >
              Request Cipher
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-[10px] sm:text-xs text-slate-600 font-mono tracking-widest border-t border-slate-900 pt-4">
        SECURE NODE // SESSION DEGRADATION DETECTED // HTTP-ONLY ACTIVE
      </footer>
    </div>
  );
}