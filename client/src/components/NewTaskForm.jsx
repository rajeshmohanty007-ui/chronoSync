import React from 'react'
import { useState } from 'react';
import { Zap } from 'lucide-react';

const NewTaskForm = ({fetchActiveTelemetry, setError}) => {
      const [description, setDescription] = useState('');
  const [clearanceRequired, setClearanceRequired] = useState('LEVEL 1');

    const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!description) return;

    try {
      const response = await fetch('http://localhost:5000/api/nexus/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ description, clearanceRequired }),
      });

      if (!response.ok) throw new Error('Task authorization rejection parameters triggered.');
      
      setDescription('');
      fetchActiveTelemetry(); // Hot-reload matrix arrays
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-500 uppercase tracking-wide mb-2">Operation Blueprint</label>
              <textarea 
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter core task telemetry details..."
                className="w-full bg-slate-900/60 border border-nexus-border/60 focus:border-nexus-blue/80 rounded-lg p-3 text-slate-200 outline-none transition-colors resize-none placeholder:text-slate-700"
              />
            </div>

            <div>
              <label className="block text-slate-500 uppercase tracking-wide mb-2">Required Clearance Encryption</label>
              <select 
                value={clearanceRequired}
                onChange={(e) => setClearanceRequired(e.target.value)}
                className="w-full bg-slate-900/60 border border-nexus-border/60 focus:border-nexus-blue/80 rounded-lg p-3 text-slate-200 outline-none transition-colors cursor-pointer"
              >
                <option value="LEVEL 1">LEVEL 1 - SUB ROUTINE ACCESS</option>
                <option value="LEVEL 2">LEVEL 2 - CORE ENG MANAGEMENT</option>
                <option value="LEVEL 3">LEVEL 3 - COMMAND EXECUTIVE ONLY</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-nexus-blue to-sky-600 hover:from-sky-500 hover:to-sky-400 text-background font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-nexus-blue/10 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-current" />
              BROADCAST SEQUENCE
            </button>
          </form>
  )
}

export default NewTaskForm
