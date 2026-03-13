'use client';

import SidebarLayout from '@/components/sidebar-layout';
import StatusCard from '@/components/status-card';
import Link from 'next/link';
import { Activity, Bed, Syringe, AlertCircle, TrendingUp, MapPin } from 'lucide-react';

export default function Overview() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-7xl mx-auto">
        {/* Header section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Health Overview</h1>
          <p className="text-muted-foreground">
            Real-time monitoring of Solapur's public health metrics and disease surveillance
          </p>
        </div>

        {/* Status cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatusCard
            title="Active Cases"
            value="2,341"
            subtitle="Confirmed COVID-19 cases"
            icon={Activity}
            trend="up"
            color="primary"
          />
          <StatusCard
            title="Hospital Bed Occupancy"
            value="78%"
            subtitle="Out of 4,200 total beds"
            icon={Bed}
            percentage={78}
            color="accent"
          />
          <StatusCard
            title="Vaccination Rate"
            value="87.5%"
            subtitle="Population fully vaccinated"
            icon={Syringe}
            percentage={87.5}
            color="secondary"
          />
        </div>

        {/* Action cards section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <AlertCircle size={24} className="text-primary" />
              Outbreak Alerts
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="font-semibold text-red-900 text-sm">Dengue Fever Cluster</p>
                <p className="text-xs text-red-800">12 cases reported in East Ward</p>
              </div>
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="font-semibold text-yellow-900 text-sm">Seasonal Flu Activity</p>
                <p className="text-xs text-yellow-800">Moderate transmission ongoing</p>
              </div>
              <Link
                href="/outbreaks"
                className="inline-block mt-2 text-primary font-semibold text-sm hover:underline"
              >
                View all reports →
              </Link>
            </div>
          </div>

          {/* Hospital Search */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <MapPin size={24} className="text-accent" />
              Nearby Hospitals
            </h2>
            <input
              type="text"
              placeholder="Search hospitals..."
              className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground mb-4 placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
            />
            <Link
              href="/hospitals"
              className="block bg-primary text-primary-foreground py-2 px-4 rounded-lg font-semibold text-center hover:bg-primary/90 transition-colors"
            >
              Hospital Directory
            </Link>
          </div>
        </div>

        {/* Resource allocation preview */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp size={24} className="text-primary" />
            Resource Allocation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: 'Ventilators', value: '156', available: 'true' },
              { label: 'ICU Beds', value: '342', available: 'true' },
              { label: 'Oxygen Cylinders', value: '1,240', available: 'true' },
              { label: 'Testing Kits', value: '5,890', available: 'false' },
            ].map((resource) => (
              <div key={resource.label} className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">{resource.label}</p>
                <p className="text-2xl font-bold text-foreground">{resource.value}</p>
                <p className={`text-xs mt-2 font-semibold ${resource.available === 'true' ? 'text-green-600' : 'text-red-600'}`}>
                  {resource.available === 'true' ? '✓ Available' : '⚠ Critical'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 p-4 bg-secondary rounded-lg text-center">
          <p className="text-sm text-secondary-foreground">
            <Link href="/about" className="text-primary font-semibold hover:underline">
              Learn more about Arogya SMC
            </Link>
            {' '} or contact the Solapur Municipal Corporation Health Department
          </p>
        </div>
      </div>
    </SidebarLayout>
  );
}
