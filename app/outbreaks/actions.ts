'use server';

import { revalidatePath } from 'next/cache';

export interface OutbreakData {
  id: string;
  areaName: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  lastUpdated: string;
  cases: number;
  trend: 'up' | 'down' | 'stable';
}

async function fetchOutbreakData(): Promise<OutbreakData[]> {

  await new Promise((resolve) => setTimeout(resolve, 1000));

  const outbreaks: OutbreakData[] = [
    {
      id: '1',
      areaName: 'Jule Solapur',
      riskLevel: 'High',
      lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000).toLocaleString(),
      cases: 47,
      trend: 'up',
    },
    {
      id: '2',
      areaName: 'Ashok Chowk',
      riskLevel: 'Medium',
      lastUpdated: new Date(Date.now() - 4 * 60 * 60 * 1000).toLocaleString(),
      cases: 23,
      trend: 'stable',
    },
    {
      id: '3',
      areaName: 'Gurudwara Chowk',
      riskLevel: 'High',
      lastUpdated: new Date(Date.now() - 1 * 60 * 60 * 1000).toLocaleString(),
      cases: 35,
      trend: 'up',
    },
    {
      id: '4',
      areaName: 'Ramkrishna Nagar',
      riskLevel: 'Low',
      lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000).toLocaleString(),
      cases: 8,
      trend: 'down',
    },
    {
      id: '5',
      areaName: 'Ganesh Chowk',
      riskLevel: 'Medium',
      lastUpdated: new Date(Date.now() - 3 * 60 * 60 * 1000).toLocaleString(),
      cases: 16,
      trend: 'stable',
    },
    {
      id: '6',
      areaName: 'Shivaji Nagar',
      riskLevel: 'Low',
      lastUpdated: new Date(Date.now() - 5 * 60 * 60 * 1000).toLocaleString(),
      cases: 5,
      trend: 'down',
    },
  ];

  return outbreaks;
}


export async function refreshOutbreakData() {
  revalidatePath('/outbreaks');
  console.log('[v0] Server revalidation triggered for /outbreaks');
}

export async function getOutbreakData(): Promise<OutbreakData[]> {
  return fetchOutbreakData();
}
