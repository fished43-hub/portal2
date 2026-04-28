import { cn } from '../lib/utils';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  status: 'active' | 'coming-soon' | 'beta';
  stats?: { label: string; value: string | number }[];
}

export function ModuleCard({ title, description, icon: Icon, path, status, stats }: ModuleCardProps) {
  return (
    <Link
      to={path}
      className={cn(
        'block bg-card border border-border rounded-xl p-5 transition-all duration-200 group',
        status === 'active' && 'hover:border-primary/30 hover:glow-primary cursor-pointer',
        status !== 'active' && 'opacity-60 cursor-default pointer-events-none',
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <span className={cn(
          'text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border',
          status === 'active' && 'text-success border-success/30 bg-success/10',
          status === 'beta' && 'text-warning border-warning/30 bg-warning/10',
          status === 'coming-soon' && 'text-muted-foreground border-border bg-muted',
        )}>
          {status === 'coming-soon' ? 'SOON' : status.toUpperCase()}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      {stats && (
        <div className="flex gap-4 border-t border-border pt-3">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-sm font-bold font-mono text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      )}
      {status === 'active' && (
        <div className="flex items-center gap-1 text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          Open module <ArrowRight className="w-3 h-3" />
        </div>
      )}
    </Link>
  );
}
