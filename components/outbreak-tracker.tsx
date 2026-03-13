'use client';

import { RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface OutbreakData {
  id: string;
  areaName: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  lastUpdated: string;
  cases: number;
  trend: 'up' | 'down' | 'stable';
}

interface OutbreakTrackerProps {
  outbreaks: OutbreakData[];
  onRefresh: () => Promise<void>;
  isLoading?: boolean;
}

export default function OutbreakTracker({
  outbreaks,
  onRefresh,
  isLoading = false,
}: OutbreakTrackerProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTrendIndicator = (trend: string) => {
    switch (trend) {
      case 'up':
        return '📈 Increasing';
      case 'down':
        return '📉 Decreasing';
      case 'stable':
        return '→ Stable';
      default:
        return '→ Unknown';
    }
  };

  return (
    <div>
      {/* Refresh Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-foreground">Outbreak Tracker</h2>
        <button
          onClick={handleRefresh}
          disabled={refreshing || isLoading}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Refresh outbreak data"
        >
          <RefreshCw
            size={18}
            className={refreshing ? 'animate-spin' : ''}
            aria-hidden="true"
          />
          Refresh Data
        </button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800 font-semibold">Loading outbreak data from server...</p>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto bg-card border border-border rounded-xl shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary">
              <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Area Name</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Risk Level</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Cases</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Trend</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {outbreaks.length > 0 ? (
              outbreaks.map((outbreak) => (
                <tr
                  key={outbreak.id}
                  className="border-b border-border hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-foreground">{outbreak.areaName}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskLevelColor(outbreak.riskLevel)}`}
                    >
                      {outbreak.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-foreground font-medium">{outbreak.cases}</td>
                  <td className="px-6 py-4 text-muted-foreground">{getTrendIndicator(outbreak.trend)}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{outbreak.lastUpdated}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  No outbreak data available at this time. All systems normal.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-secondary rounded-lg">
        <p className="text-sm font-semibold text-foreground mb-3">Risk Level Legend:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-red-500 rounded"></span>
            <span className="text-sm text-muted-foreground">High: Immediate action required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-yellow-500 rounded"></span>
            <span className="text-sm text-muted-foreground">Medium: Monitor closely</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-green-500 rounded"></span>
            <span className="text-sm text-muted-foreground">Low: Routine monitoring</span>
          </div>
        </div>
      </div>
    </div>
  );
}
