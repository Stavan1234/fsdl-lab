import SidebarLayout from '@/components/sidebar-layout';
import Link from 'next/link';
import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react';

export default function DashboardPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Public Health Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive analysis of Solapur's public health metrics and trends
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Activity, label: 'Active Cases', value: '2,341', change: '+12%' },
            { icon: Users, label: 'Recovered', value: '18,720', change: '+8%' },
            { icon: TrendingUp, label: 'Recovery Rate', value: '89.2%', change: '+2%' },
            { icon: BarChart3, label: 'Daily Cases', value: '45', change: '-5%' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                <Icon className="text-primary mb-2" size={24} />
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-bold text-foreground">{item.value}</p>
                <p className="text-xs text-green-600 font-semibold mt-1">{item.change}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-4">Coming Soon</h2>
          <p className="text-muted-foreground mb-4">
            Advanced analytics and visualizations will be available in the next update. 
            This section will include detailed charts, trend analysis, and predictive modeling for public health data.
          </p>
          <Link href="/" className="text-primary font-semibold hover:underline">
            ← Back to Overview
          </Link>
        </div>
      </div>
    </SidebarLayout>
  );
}
