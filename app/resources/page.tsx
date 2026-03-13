import SidebarLayout from '@/components/sidebar-layout';
import Link from 'next/link';
import { Package, TrendingUp, AlertCircle } from 'lucide-react';

const resources = [
  {
    name: 'Ventilators',
    total: 156,
    available: 45,
    status: 'Available',
    critical: false,
  },
  {
    name: 'ICU Beds',
    total: 342,
    available: 89,
    status: 'Available',
    critical: false,
  },
  {
    name: 'Oxygen Cylinders',
    total: 1240,
    available: 340,
    status: 'Available',
    critical: false,
  },
  {
    name: 'Testing Kits',
    total: 5890,
    available: 890,
    status: 'Low Stock',
    critical: true,
  },
  {
    name: 'N95 Masks',
    total: 12400,
    available: 3400,
    status: 'Available',
    critical: false,
  },
  {
    name: 'Ventilator Supplies',
    total: 450,
    available: 78,
    status: 'Critical',
    critical: true,
  },
];

export default function ResourcesPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Resource Allocation</h1>
          <p className="text-muted-foreground">
            Monitor medical supplies and equipment distribution across healthcare facilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {resources.map((resource, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">{resource.name}</h2>
                {resource.critical && (
                  <div className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
                    <AlertCircle size={14} />
                    Critical
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Total Units</span>
                    <span className="font-semibold text-foreground">{resource.total}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Available</span>
                    <span className="font-semibold text-foreground">{resource.available}</span>
                  </div>
                </div>

                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      resource.critical ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${(resource.available / resource.total) * 100}%` }}
                  />
                </div>

                <p
                  className={`text-sm font-semibold ${
                    resource.critical ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  {resource.status}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-4">Full Feature Coming Soon</h2>
          <p className="text-muted-foreground mb-4">
            Advanced resource allocation tools, facility-wise distribution, and predictive supply management will be available in the next update.
          </p>
          <Link href="/" className="text-primary font-semibold hover:underline">
            ← Back to Overview
          </Link>
        </div>
      </div>
    </SidebarLayout>
  );
}
