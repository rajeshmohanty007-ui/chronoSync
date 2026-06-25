import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import TaskCard from '../components/TaskCard';
import NewTaskForm from '../components/NewTaskForm';
import Header from '../components/Header';
import { Clock, PlusCircle, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Terminal Matrices States
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentCrewUser, setCurrentCrewUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Core API Sweep Hook: Syncing the database task items [cite: 49]
  const fetchActiveTelemetry = async () => {
    try {
      setError(null);
      // Architectural Constraint: credentials required for port-to-port tracking handshakes [cite: 14, 61]
      const response = await fetch('http://localhost:5000/api/nexus/tasks', {
        method: 'GET',
        credentials: 'include', 
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        if (response.status === 401) {
          setCurrentCrewUser(null);
          navigate('/login');
          return;
        }
        throw new Error('Telemetry handshake array matrix rejected.');
      }
      
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Self-Contained Initializer Cycle: Handles hard page-reloads gracefully
  useEffect(() => {
    const verifyAndLoadSession = async () => {
      try {
        setError(null);
        
        // 1. Ping the secure internal node endpoint to verify active cookie state 
        const sessionResponse = await fetch('http://localhost:5000/api/auth/me', {
          method: 'GET',
          credentials: 'include', 
          headers: { 'Content-Type': 'application/json' }
        });

        // Security Guard Isolation: If the cookie is expired or absent, bounce instantly [cite: 41, 74]
        if (!sessionResponse.ok) {
          console.warn('[NEXUS] Stateful cookie validation failed. Evicting operator.');
          navigate('/login');
          return;
        }

        // 2. Extract valid active session profile properties { username, clearance } [cite: 47]
        const activeUser = await sessionResponse.json();
        setCurrentCrewUser(activeUser);

        // 3. Immediately pull task manifestations down to local matrix [cite: 49]
        const tasksResponse = await fetch('http://localhost:5000/api/nexus/tasks', {
          method: 'GET',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!tasksResponse.ok) throw new Error('Telemetry matrix array sync rejected.');
        
        const tasksData = await tasksResponse.json();
        setTasks(tasksData);

      } catch (err) {
        setError(err.message);
      } finally {
        setCheckingSession(false);
      }
    };

    verifyAndLoadSession();

    // Standard 30-second background data sync loop [cite: 68]
    const syncInterval = setInterval(fetchActiveTelemetry, 30000);
    return () => clearInterval(syncInterval);
  }, []);

  // Action Handler: Purging a target task entry from the grid matrix [cite: 57]
  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/nexus/tasks/${id}`, {
        method: 'DELETE',
        credentials: 'include', // Mandated by Clearance Guard mutation validation rules [cite: 40, 56]
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        if (response.status === 403) throw new Error('Forbidden. Insufficient authorization keys[cite: 43].');
        throw new Error('Action aborted. Core terminal execution failure.');
      }
      
      fetchActiveTelemetry(); // Refresh local list state on success
    } catch (err) {
      setError(err.message);
    }
  };

  // Guard Clause: Block dashboard painting until server checks cookie validation 
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#07080a] flex items-center justify-center font-mono text-xs text-nexus-blue animate-pulse">
        🌌 QUERYING LOCAL ENCRYPTION TERMINAL COOKIE...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07080a] bg-radial-[at_top_rgba(2,132,199,0.12)_default,transparent_80%] text-foreground p-4 sm:p-8 font-mono selection:bg-nexus-blue selection:text-background">
      
      {/* Decoupled Branding Header Component */}
      <Header currentCrewUser={currentCrewUser} />

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-6">
        
        {/* Left Console Column: Task Creation Engine Component  */}
        <section className="bg-slate-950/40 border border-nexus-border/40 backdrop-blur-xl rounded-xl p-6 shadow-xl lg:sticky lg:top-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-nexus-blue" />
            Allocate New Operation Matrix
          </h2>
          <NewTaskForm fetchActiveTelemetry={fetchActiveTelemetry} setError={setError} />
        </section>

        {/* Right Console Columns: Live Synchronized Active Grid */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Clock className="w-4 h-4 text-nexus-green" />
              Active Time-Bound Sequences ({tasks.length})
            </h2>
            <button 
              onClick={fetchActiveTelemetry}
              className="p-1.5 border border-nexus-border/40 bg-slate-900/40 text-slate-400 hover:text-nexus-blue rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* System Warning Banners */}
          {error && (
            <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl text-xs text-red-400 font-mono">
              🛑 SYSTEM ALERT: {error}
            </div>
          )}

          {/* Core Data Layout Matrix */}
          {loading ? (
            <div className="text-center py-12 text-xs text-slate-500 animate-pulse">
              SYNCHRONIZING TERMINAL ARRAY DATA...
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-nexus-border/40 rounded-xl text-xs text-slate-600">
              NO SECURE TASKS RUNNING ON THIS TEMPORAL VECTOR.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  currentUserClearance={currentCrewUser?.clearance}
                  onDelete={handleDeleteTask} 
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}