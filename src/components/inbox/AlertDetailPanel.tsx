import React, { useState } from 'react';
import { Alert } from '../../services/mockData';
import { submitFeedback } from '../../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface AlertDetailPanelProps {
  alert: Alert;
  onClose: () => void;
}

export const AlertDetailPanel: React.FC<AlertDetailPanelProps> = ({ alert, onClose }) => {
  const [actionTaken, setActionTaken] = useState('');
  const [result, setResult] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Mock data for XAI Charts
  const commodityData = [
    { name: 'Expected', value: 100 },
    { name: 'Actual', value: 45 }
  ];

  const technicalData = [
    { month: 'Jan', volume: 400 },
    { month: 'Feb', volume: 300 },
    { month: 'Mar', volume: 450 },
    { month: 'Apr', volume: 380 },
    { month: 'May', volume: 80 }, // Sudden drop
  ];

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitFeedback(alert.id, actionTaken, result, notes);
      setSubmitted(true);
      setTimeout(() => { onClose(); }, 1500);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[600px] overflow-y-auto">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 bg-slate-800 text-white flex justify-between items-start sticky top-0 z-10">
        <div>
          <h2 className="text-xl font-bold mb-1">{alert.clientName}</h2>
          <p className="text-slate-300 text-sm">Target: {alert.productFamily}</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-700 rounded-full transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-6">
        {/* XAI Visual Explainability Section */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Why was this generated?
          </h3>
          <p className="text-sm text-slate-600 mb-4">{alert.message}</p>
          
          <div className="h-40 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              {alert.type === 'commodity_opportunity' ? (
                <BarChart data={commodityData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              ) : (
                <LineChart data={technicalData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <XAxis dataKey="month" tick={{fontSize: 12}} />
                  <YAxis tick={{fontSize: 12}} />
                  <Tooltip />
                  <ReferenceLine x="May" stroke="red" strokeDasharray="3 3" label={{ position: 'top', value: 'Anomaly', fill: 'red', fontSize: 12 }} />
                  <Line type="monotone" dataKey="volume" stroke="#ef4444" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Recommendation */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
          <h4 className="text-sm font-bold text-blue-900 mb-1">Recommended Action</h4>
          <p className="text-sm text-blue-800">
            {alert.type === 'commodity_opportunity' 
              ? 'Contact immediately to capture the gap. Offer standard replenishment terms.' 
              : 'Call to assess satisfaction. Check if competitors offered better pricing.'}
          </p>
        </div>

        {/* Feedback Loop Form */}
        <div className="mt-auto border-t border-slate-100 pt-5">
          <h3 className="text-sm font-bold text-slate-800 mb-3">Log Action Outcome</h3>
          {submitted ? (
             <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-center gap-2 text-sm">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Feedback submitted successfully. Training model...
             </div>
          ) : (
            <form onSubmit={handleSubmitFeedback} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select 
                  required
                  value={actionTaken}
                  onChange={e => setActionTaken(e.target.value)}
                  className="w-full text-sm border-slate-200 rounded-md shadow-sm p-2 bg-white"
                >
                  <option value="" disabled>Select Action...</option>
                  <option value="called">Called Client</option>
                  <option value="emailed">Emailed Client</option>
                  <option value="marketing">Sent to Marketing</option>
                  <option value="ignored">Ignored</option>
                </select>

                <select 
                  required
                  value={result}
                  onChange={e => setResult(e.target.value)}
                  className="w-full text-sm border-slate-200 rounded-md shadow-sm p-2 bg-white"
                >
                  <option value="" disabled>Select Result...</option>
                  <option value="sale_closed">Sale Closed</option>
                  <option value="lost_competitor">Lost to Competitor</option>
                  <option value="false_positive">False Positive</option>
                </select>
              </div>
              
              <textarea 
                placeholder="Additional notes for the ML model..." 
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full text-sm border-slate-200 rounded-md shadow-sm p-2 min-h-[60px]"
              />

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-md font-medium text-sm transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit & Close Alert'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
