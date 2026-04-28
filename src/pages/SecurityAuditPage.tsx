import {
  Shield, AlertTriangle, CheckCircle2, Eye, Clock,
  TrendingDown, Activity, Lock, Fingerprint,
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function SecurityAuditPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Shield className="w-6 h-6 text-warning" />
          Security & Audit
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Continuous self-auditing, PII Metering™, and compliance reporting</p>
      </div>

      {/* PII Score hero */}
      <div className="bg-card border border-warning/20 rounded-xl p-6" style={{ boxShadow: '0 0 20px hsl(38 92% 50% / 0.1)' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-center">
              <Fingerprint className="w-6 h-6 text-warning" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">PII Metering™ — Platform Score</h2>
              <p className="text-xs text-muted-foreground">Aggregate PII exposure across all organizations</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold font-mono text-muted-foreground">—</p>
            <p className="text-xs text-muted-foreground">No data yet</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-4">
          {[
            { label: 'Low Risk Fields', color: 'bg-success' },
            { label: 'Medium Risk Fields', color: 'bg-warning' },
            { label: 'High Risk Fields', color: 'bg-destructive' },
            { label: 'Biometric (Photos)', color: 'bg-primary' },
          ].map((item) => (
            <div key={item.label} className="bg-secondary/50 rounded-lg p-3">
              <p className="text-[10px] text-muted-foreground tracking-wider uppercase">{item.label}</p>
              <p className="text-lg font-bold font-mono text-muted-foreground mt-1">—</p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                <div className={cn('rounded-full h-1.5 w-0', item.color)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Self-Audit Findings */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Self-Audit Findings
          </h3>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle2 className="w-8 h-8 text-success mb-2" />
            <p className="text-sm text-foreground font-medium">No findings yet</p>
            <p className="text-xs text-muted-foreground mt-1">Audit findings will appear here once organizations and identity records are populated.</p>
          </div>
        </div>

        {/* Compliance Posture */}
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" />
            Compliance Posture
          </h3>
          {[
            { framework: 'SOC II', score: 0 },
            { framework: 'NIST CSF', score: 0 },
            { framework: 'HIPAA', score: 0 },
            { framework: 'GDPR', score: 0 },
          ].map((item) => (
            <div key={item.framework}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-foreground">{item.framework}</span>
                <span className="text-xs font-mono font-bold text-muted-foreground">—</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div className="bg-muted rounded-full h-1.5 w-0" />
              </div>
            </div>
          ))}
          <div className="pt-4 border-t border-border space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">Platform Health</h4>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Database</span>
              <span className="text-sm font-mono font-bold text-success">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">RLS Status</span>
              <span className="text-xs font-mono text-success">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Build Phase</span>
              <span className="text-xs font-mono text-primary">Epic 1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          Recent Security Events
        </h3>
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <Activity className="w-6 h-6 text-muted-foreground/30 mb-2" />
          <p className="text-sm text-muted-foreground">No security events recorded yet</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Events will appear here as the platform is used</p>
        </div>
      </div>
    </div>
  );
}
