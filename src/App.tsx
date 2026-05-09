import React, { useEffect, useState } from 'react';
import { GlobalDashboard } from './components/dashboard/GlobalDashboard';
import { SmartSignalInbox } from './components/inbox/SmartSignalInbox';
import { fetchAlerts } from './services/api';
import { Alert } from './services/mockData';

function App() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await fetchAlerts();
        setAlerts(data);
      } catch (err) {
        console.error('Failed to load alerts', err);
      } finally {
        setLoading(false);
      }
    };
    loadAlerts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold">I</div>
          <h1 className="text-xl font-bold tracking-tight">Inibsa Smart Demand Signals</h1>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="text-slate-300">Spain Division</span>
          <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center">SR</div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="container mx-auto max-w-7xl px-4 py-8">
        
        {/* Global Dashboard */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">Morning Overview</h2>
          <GlobalDashboard />
        </section>

        {/* Inbox Section */}
        <section>
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <SmartSignalInbox alerts={alerts} />
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
