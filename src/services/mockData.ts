export interface Client {
  id: string;
  name: string;
  type: 'loyal' | 'promiscuous' | 'marginal';
  potentialRevenue: number;
}

export interface Alert {
  id: string;
  clientId: string;
  clientName: string;
  type: 'commodity_opportunity' | 'technical_churn_risk';
  productFamily: string;
  economicImpact: number;
  conversionProbability: number;
  urgency: 'high' | 'medium' | 'low';
  message: string;
  date: string;
}

export const mockAlerts: Alert[] = [
  {
    id: '1',
    clientId: 'c1',
    clientName: 'Clinica Dental Barcelona',
    type: 'commodity_opportunity',
    productFamily: 'Anesthesia',
    economicImpact: 1200,
    conversionProbability: 85,
    urgency: 'high',
    message: 'Expected consumption gap detected. Stock likely depleted.',
    date: new Date().toISOString()
  },
  {
    id: '2',
    clientId: 'c2',
    clientName: 'OdontoPlus Madrid',
    type: 'technical_churn_risk',
    productFamily: 'Implants',
    economicImpact: 4500,
    conversionProbability: 40,
    urgency: 'medium',
    message: 'Sudden drop in purchasing frequency. Competitor activity suspected.',
    date: new Date().toISOString()
  }
];
