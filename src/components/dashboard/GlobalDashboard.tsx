import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const mockData = [
  { name: 'Loyal', value: 4000, color: '#10b981' },
  { name: 'Promiscuous', value: 3000, color: '#f59e0b' },
  { name: 'Marginal', value: 2000, color: '#ef4444' },
];

export const GlobalDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Metrics Cards */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 col-span-1 md:col-span-2 grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium text-slate-500 mb-1">Opportunity (Commodities)</h3>
          <p className="text-3xl font-bold text-slate-800">€452,000</p>
          <span className="text-sm text-green-600 font-medium">+12% vs last month</span>
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-500 mb-1">Revenue at Risk (Technical)</h3>
          <p className="text-3xl font-bold text-slate-800">€128,500</p>
          <span className="text-sm text-red-500 font-medium">Critical attention needed</span>
        </div>
      </div>

      {/* Health Check Chart */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-sm font-medium text-slate-500 mb-2">Client Health Breakdown</h3>
        <div className="h-24 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="value" barSize={12} radius={[0, 4, 4, 0]}>
                {mockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
