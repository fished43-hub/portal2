import {
  Building2, Users, Contact, Shield, Printer, Camera,
  Activity, AlertTriangle, CheckCircle2, Clock,
} from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { ModuleCard } from '../components/ModuleCard';

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Command Center</h1>
        <p className="text-sm text-muted-foreground mt-1">Veonics® NEXUS — Real-time platform overview</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Building2} label="Active Organizations" value="—" accent="cyan" />
        <StatCard icon={Users} label="Total Users" value="—" accent="emerald" />
        <StatCard icon={Contact} label="Identity Records" value="—" accent="cyan" />
        <StatCard icon={Shield} label="PII Exposure Score" value="—" accent="amber" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 md:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            System Activity
          </h3>
          <div className="space-y-3">
            {[
              { action: 'Platform initialized', org: 'Veonics® NEXUS', time: 'Just now', type: 'org' },
              { action: 'Database schema applied', org: 'Supabase', time: 'Just now', type: 'org' },
              { action: 'TFB Identity Store connected', org: 'api.staging.tfb.tsl.io', time: 'Session start', type: 'org' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <div>
                    <p className="text-sm text-foreground">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.org}</p>
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground">{item.time}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Connect the TFB Identity Store from the <strong className="text-foreground">Organizations</strong> or <strong className="text-foreground">Identity Records</strong> modules to begin populating live data.
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-warning" />
            Security Posture
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Database Connected', status: 'ok', icon: CheckCircle2 },
              { label: 'RLS Policies Active', status: 'ok', icon: CheckCircle2 },
              { label: 'Auth Not Yet Enabled', status: 'warn', icon: AlertTriangle },
              { label: 'PII Metering™', status: 'planned', icon: Clock },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <item.icon className={`w-4 h-4 ${item.status === 'ok' ? 'text-success' : item.status === 'warn' ? 'text-warning' : 'text-muted-foreground'}`} />
                <div className="flex-1">
                  <p className="text-xs text-foreground">{item.label}</p>
                  <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                    <div className={`rounded-full h-1.5 ${item.status === 'ok' ? 'bg-success w-full' : item.status === 'warn' ? 'bg-warning w-0' : 'bg-muted-foreground/30 w-0'}`} />
                  </div>
                </div>
                <span className={`text-xs font-mono ${item.status === 'ok' ? 'text-success' : item.status === 'warn' ? 'text-warning' : 'text-muted-foreground'}`}>
                  {item.status === 'ok' ? 'OK' : item.status === 'warn' ? 'Pending' : 'Planned'}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Build Status</span>
              <span className="text-sm font-mono font-bold text-primary">Epic 1</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase mb-4">Core Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ModuleCard title="Subscription Management" description="Commercial and entitlement gateway — subscription classes, feature flags, and tier governance." icon={Shield} path="/subscription" status="active" stats={[{ label: 'Tiers', value: 5 }, { label: 'Flags', value: 16 }]} />
          <ModuleCard title="Organizations" description="Manage hierarchical organization structures across the platform — powered by TFB Identity Store." icon={Building2} path="/organizations" status="active" stats={[{ label: 'Active', value: '—' }, { label: 'Pending', value: '—' }]} />
          <ModuleCard title="Identity Records" description="Person-centric identity management via TFB Cardholders API with extended NEXUS attributes." icon={Contact} path="/identities" status="active" stats={[{ label: 'Records', value: '—' }, { label: 'Active', value: '—' }]} />
          <ModuleCard title="Users" description="Authenticated platform access — elevate Identity Records to system users with role assignments." icon={Users} path="/users" status="coming-soon" />
          <ModuleCard title="Photo Management" description="Live capture, upload, MyCELLfie™ remote capture, crop, and storage management." icon={Camera} path="/photos" status="coming-soon" />
          <ModuleCard title="Print Management" description="Cloud-managed print jobs, fleet management, role-based access." icon={Printer} path="/printing" status="coming-soon" />
        </div>
      </div>
    </div>
  );
}
