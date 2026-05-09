import React, { useState } from 'react';
import { Alert } from '../../services/mockData';
import { AlertDetailPanel } from './AlertDetailPanel';

interface SmartSignalInboxProps {
  alerts: Alert[];
}

export const SmartSignalInbox: React.FC<SmartSignalInboxProps> = ({ alerts }) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredAlerts = alerts.filter(a => filter === 'all' || a.type === filter);

  return (
    <div className="flex flex-col md:flex-row gap-6 relative">
      {/* Inbox List */}
      <div className={`bg-white rounded-xl shadow-sm border border-slate-200 flex-1 overflow-hidden transition-all duration-300 ${selectedAlert ? 'md:w-1/2' : 'w-full'}`}>
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Smart Signals Inbox</h2>
          <select 
            className="text-sm border-slate-200 rounded-md bg-white shadow-sm px-3 py-1.5 focus:ring-2 focus:ring-blue-500 outline-none"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Alerts</option>
            <option value="commodity_opportunity">Commodity Opportunities</option>
            <option value="technical_churn_risk">Technical Churn Risk</option>
          </select>
        </div>
        
        <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
          {filteredAlerts.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No alerts found.</div>
          ) : (
            filteredAlerts.map(alert => (
              <div 
                key={alert.id} 
                onClick={() => setSelectedAlert(alert)}
                className={`p-4 hover:bg-slate-50 cursor-pointer transition-colors ${selectedAlert?.id === alert.id ? 'bg-blue-50/50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-slate-900">{alert.clientName}</h4>
                    <p className="text-xs text-slate-500">{alert.productFamily}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                    alert.type === 'commodity_opportunity' 
                      ? 'bg-green-50 text-green-700 border-green-200' 
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {alert.type === 'commodity_opportunity' ? 'Opportunity' : 'Churn Risk'}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 mb-3 line-clamp-2">{alert.message}</p>
                
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <div className="flex gap-4">
                    <span className="font-medium text-slate-700">€{alert.economicImpact.toLocaleString()}</span>
                    <span>{alert.conversionProbability}% Conv.</span>
                  </div>
                  <span className={`font-medium ${alert.urgency === 'high' ? 'text-red-500' : alert.urgency === 'medium' ? 'text-orange-500' : 'text-slate-500'}`}>
                    {alert.urgency.toUpperCase()} URGENCY
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Slide-out Detail Panel */}
      {selectedAlert && (
        <div className="w-full md:w-1/2 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 animate-in slide-in-from-right-4">
          <AlertDetailPanel alert={selectedAlert} onClose={() => setSelectedAlert(null)} />
        </div>
      )}
    </div>
  );
};
