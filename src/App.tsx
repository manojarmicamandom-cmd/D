/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AppBuilder from './pages/AppBuilder';
import Settings from './pages/Settings';
import Distribution from './pages/Distribution';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30">
        {user && <Sidebar />}
        <div className={user ? "pl-64" : ""}>
          {user && <Navbar />}
          <main className={user ? "container mx-auto p-8" : ""}>
            <Routes>
              <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
              <Route path="/builder" element={user ? <AppBuilder /> : <Navigate to="/" />} />
              <Route path="/builder/:projectId" element={user ? <AppBuilder /> : <Navigate to="/" />} />
              <Route path="/settings" element={user ? <Settings /> : <Navigate to="/" />} />
              <Route path="/distribution" element={user ? <Distribution /> : <Navigate to="/" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}



