import { Shield, LayoutDashboard, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

const Header = ({currentCrewUser}) => {
    const navigate = useNavigate();
// Handler: Session Termination Matrix
  const handleLogout = async () => {
    await fetch('http://localhost:5000/api/auth/logout', { method: 'POST' });
    navigate('/');
  };

  return (
    <header className="max-w-7xl mx-auto mb-8 bg-slate-950/40 border border-nexus-border/40 backdrop-blur-xl rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-nexus-blue/10 border border-nexus-blue/20 rounded-lg text-nexus-blue shadow-[0_0_15px_rgba(2,132,199,0.2)]">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest text-slate-200">CHRONOSYNC // NEXUS</h1>
            <p className="text-[10px] text-slate-500">OPERATOR: {currentCrewUser?.username?.toUpperCase()}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 border border-nexus-border/50 rounded-lg text-xs">
            <Shield className="w-3.5 h-3.5 text-nexus-green animate-pulse" />
            <span className="text-slate-400">CLEARANCE:</span>
            <span className="text-nexus-blue font-bold">{currentCrewUser?.clearance}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs border border-red-900/30 bg-red-950/10 hover:bg-red-900/20 text-red-400 px-3 py-1.5 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">DISCONNECT</span>
          </button>
        </div>
      </header>
  )
}

export default Header