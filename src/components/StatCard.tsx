import { cn } from '../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  accent?: 'cyan' | 'amber' | 'emerald' | 'rose';
}

const accentStyles = {
  cyan:    'text-primary bg-primary/10 border-primary/20',
  amber:   'text-warning bg-warning/10 border-warning/20',
  emerald: 'text-success bg-success/10 border-success/20',
  rose:    'text-destructive bg-destructive/10 border-destructive/20',
};

export function StatCard({ label, value, change, changeType = 'neutral', icon: Icon, accent = 'cyan' }: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/20 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center border', accentStyles[accent])}>
          <Icon className="w-4 h-4" />
        </div>
        {change && (
          <span className={cn(
            'text-xs font-mono font-medium px-1.5 py-0.5 rounded',
            changeType === 'positive' && 'text-success bg-success/10',
            changeType === 'negative' && 'text-destructive bg-destructive/10',
            changeType === 'neutral' && 'text-muted-foreground bg-muted',
          )}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground font-mono">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}
