import type { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  milestone?: string;
}

export function PlaceholderPage({ title, description, icon: Icon, milestone = 'MVM 1' }: PlaceholderPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 glow-primary">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">{title}</h1>
      <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{description}</p>
      <div className="mt-6">
        <span className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full border text-warning border-warning/30 bg-warning/10">
          COMING IN {milestone}
        </span>
      </div>
    </div>
  );
}
