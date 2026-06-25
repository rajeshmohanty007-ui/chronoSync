import React from 'react';
import { Navigate, Outlet } from 'react-router';

export default function ProtectedRoute({ user, loading }) {
  // Prevent immediate redirection while fetching the initial session handshake from the server
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center font-mono text-xs text-slate-500 animate-pulse">
        VERIFYING TERMINAL SECURE HANDSHAKE...
      </div>
    );
  }

  // Enforce session security isolation 
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the children routes (the Dashboard)
  return <Outlet />;
}