import { Alert, mockAlerts } from './mockData';

// Toggle this to false when connecting to the real backend
const USE_MOCK_DATA = true;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const fetchAlerts = async (date?: string): Promise<Alert[]> => {
  if (USE_MOCK_DATA) {
    // Simulate network delay
    return new Promise((resolve) => setTimeout(() => resolve(mockAlerts), 800));
  }

  const response = await fetch(`${API_BASE_URL}/alerts${date ? `?date=${date}` : ''}`);
  if (!response.ok) throw new Error('Failed to fetch alerts');
  return response.json();
};

export const submitFeedback = async (alertId: string, action: string, result: string, notes: string) => {
  if (USE_MOCK_DATA) {
    console.log(`[Mock] Feedback for ${alertId}: ${action} -> ${result}`);
    return new Promise((resolve) => setTimeout(() => resolve({ success: true }), 500));
  }

  const response = await fetch(`${API_BASE_URL}/alerts/${alertId}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, result, notes }),
  });
  if (!response.ok) throw new Error('Failed to submit feedback');
  return response.json();
};
