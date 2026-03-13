import SidebarLayout from '@/components/sidebar-layout';
import OutbreakTracker from '@/components/outbreak-tracker';
import { getOutbreakData, refreshOutbreakData } from './actions';
import { AlertCircle, Clock } from 'lucide-react';

export default async function OutbreaksPage() {
  console.log('[v0] Server rendering outbreak page - fetching data...');
  const outbreakData = await getOutbreakData();
  console.log('[v0] Server received', outbreakData.length, 'outbreak records');

  const highRiskCount = outbreakData.filter((o) => o.riskLevel === 'High').length;
  const totalCases = outbreakData.reduce((sum, o) => sum + o.cases, 0);

  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Outbreak Tracker</h1>
          <p className="text-muted-foreground">
            Real-time monitoring of health outbreaks across Solapur neighborhoods
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-semibold">Total Cases</p>
                <p className="text-3xl font-bold text-foreground mt-2">{totalCases}</p>
              </div>
              <AlertCircle className="text-primary" size={24} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-semibold">High Risk Areas</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{highRiskCount}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-red-600">⚠</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-semibold">Monitored Areas</p>
                <p className="text-3xl font-bold text-foreground mt-2">{outbreakData.length}</p>
              </div>
              <Clock className="text-accent" size={24} />
            </div>
          </div>
        </div>

        {/* Server-Side Rendering Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-sm text-blue-800">
            <strong>✓ Server-Side Rendered:</strong> This data was fetched on the server during page render
            and sent to your browser as HTML. The table below contains real outbreak data that was
            processed server-side before reaching the client.
          </p>
        </div>

        {/* Outbreak Tracker Component */}
        <OutbreakTracker outbreaks={outbreakData} onRefresh={refreshOutbreakData} />

        {/* Educational Notes */}
        <div className="mt-8 p-6 bg-secondary rounded-xl border border-border">
          <h3 className="text-lg font-bold text-foreground mb-3">How This Page Works (Practical 6)</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              ✓ <strong>Server Component:</strong> This entire page is a Server Component (async function).
            </li>
            <li>
              ✓ <strong>Data Fetching:</strong> The{' '}
              <code className="bg-card px-2 py-1 rounded font-mono text-xs">getOutbreakData()</code> function
              runs on the server and simulates a 1-second database fetch.
            </li>
            <li>
              ✓ <strong>SSR Rendering:</strong> Data is fetched and rendered into HTML on the server BEFORE
              being sent to your browser.
            </li>
            <li>
              ✓ <strong>Refresh Action:</strong> The "Refresh Data" button triggers a server action that
              revalidates the page cache without a full page reload.
            </li>
            <li>
              ✓ <strong>Client Interactivity:</strong> The OutbreakTracker component is a Client Component
              for interactive features.
            </li>
          </ul>
        </div>
      </div>
    </SidebarLayout>
  );
}
