import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { isFirebaseConfigured } from './lib/firebase';
import { GraduationCap, ShieldCheck } from 'lucide-react';

function SetupBanner() {
  if (isFirebaseConfigured) return null;
  return (
    <div className="bg-gold-500 text-navy-950 text-xs sm:text-sm font-semibold text-center px-4 py-2">
      Firebase .env keys not configured yet — copy .env.example to .env and follow README.md to enable live Auth, Firestore & Storage.
    </div>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SetupBanner />
      <header className="navy-gradient text-white border-b-4 border-gold-500">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center text-navy-950">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-wide">RRS GLOBAL CLASSES</h1>
              <p className="text-xs text-gold-300">Class 10 • Class 9 • Govt Job Preparation</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gold-300 border border-gold-500/40 rounded-full px-3 py-1">
            <ShieldCheck className="w-4 h-4" />
            <span>PWA + Firebase Ready</span>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-extrabold text-navy-900 mb-3">Full-Stack React + Firebase Project Scaffold</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Open the interactive HTML preview for the complete working UI (Student + Admin Dashboards), and configure <code>.env</code> + <code>scripts/createFirstAdmin.js</code> to connect your live Firebase backend.
        </p>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/student" element={<ProtectedRoute><div className="p-8">Student Dashboard (Wire to services/dataService.ts)</div></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requireAdmin><div className="p-8">Admin Dashboard (Strict Custom Claim Protected)</div></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
