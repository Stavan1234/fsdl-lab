import { LucideIcon } from 'lucide-react';

interface StatusCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'stable';
  percentage?: number;
  color: 'primary' | 'accent' | 'secondary';
}

export default function StatusCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  percentage,
  color,
}: StatusCardProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    secondary: 'bg-muted text-secondary-foreground',
  };

  const trendColors = {
    up: 'text-red-600',
    down: 'text-green-600',
    stable: 'text-slate-600',
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
        {trend && (
          <span className={`text-sm font-semibold ${trendColors[trend]}`}>
            {trend === 'up' && '↑'} {trend === 'down' && '↓'} {trend === 'stable' && '→'}
          </span>
        )}
      </div>

      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      <p className="text-3xl font-bold text-foreground mb-2">{value}</p>

      {subtitle && <p className="text-sm text-muted-foreground mb-3">{subtitle}</p>}

      {percentage !== undefined && (
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
