import { useState, useEffect } from 'react';
import { Clock, Trash2 } from 'lucide-react';

function TaskCard({ task, currentUserClearance, onDelete }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  // Clearance hierarchy check logic
  const CLEARANCE_WEIGHTS = { 'LEVEL 1': 1, 'LEVEL 2': 2, 'LEVEL 3': 3 };
  const userHasPermission = CLEARANCE_WEIGHTS[currentUserClearance] >= CLEARANCE_WEIGHTS[task.clearanceRequired];

  useEffect(() => {
    const calculateCountdown = () => {
      const difference = task.expirationTimestamp - Date.now();
      
      if (difference <= 0) {
        setTimeLeft('00:00 // EXPIRED');
        setIsExpired(true);
        return;
      }

      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      const paddedMin = String(minutes).padStart(2, '0');
      const paddedSec = String(seconds).padStart(2, '0');
      
      setTimeLeft(`${paddedMin}:${paddedSec}`);
    };

    calculateCountdown();
    const liveTimer = setInterval(calculateCountdown, 1000);
    return () => clearInterval(liveTimer);
  }, [task.expirationTimestamp]);

  return (
    <div className={`p-5 bg-slate-950/60 border rounded-xl flex flex-col justify-between h-48 transition-all duration-300 backdrop-blur-md shadow-lg ${
      isExpired ? 'border-red-950/40 opacity-40' : 'border-nexus-border/40 hover:border-nexus-blue/30'
    }`}>
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <span className="text-[10px] bg-slate-900 border border-nexus-border/60 px-2 py-0.5 rounded text-slate-400 font-mono">
            {task.id}
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
            task.clearanceRequired === 'LEVEL 3' ? 'bg-red-950/30 text-red-400 border border-red-500/20' :
            task.clearanceRequired === 'LEVEL 2' ? 'bg-amber-950/30 text-amber-400 border border-amber-500/20' :
            'bg-slate-900 text-slate-400 border border-nexus-border/40'
          }`}>
            {task.clearanceRequired}
          </span>
        </div>
        <p className="text-xs text-slate-300 line-clamp-3 font-sans font-medium">{task.description}</p>
      </div>

      <div className="flex justify-between items-center border-t border-nexus-border/30 pt-3 mt-2">
        <div className="flex items-center gap-1.5">
          <Clock className={`w-3.5 h-3.5 ${isExpired ? 'text-red-500' : 'text-nexus-green animate-pulse'}`} />
          <span className={`text-xs font-black tracking-wider ${isExpired ? 'text-red-400' : 'text-foreground'}`}>
            {timeLeft}
          </span>
        </div>

        {/* Evaluation Rule: Hide/Disable delete control matrix conditionally based on validation clearance */}
        {userHasPermission && (
          <button 
            disabled={isExpired}
            onClick={() => onDelete(task.id)}
            className="p-2 text-slate-500 hover:text-red-400 border border-transparent hover:border-red-900/30 hover:bg-red-950/10 rounded-lg transition-all duration-200 disabled:opacity-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
export default TaskCard;
