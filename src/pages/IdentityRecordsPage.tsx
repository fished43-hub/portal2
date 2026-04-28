import { useState } from 'react';
import { Contact, Search, Building2, ChevronRight, Loader2, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useIdentityRecords } from '../hooks/useIdentityRecords';

const statusStyles: Record<string, { color: string; bg: string }> = {
  active:    { color: 'text-success',          bg: 'bg-success/10' },
  inactive:  { color: 'text-muted-foreground', bg: 'bg-muted' },
  suspended: { color: 'text-destructive',      bg: 'bg-destructive/10' },
  archived:  { color: 'text-muted-foreground', bg: 'bg-muted' },
};

export default function IdentityRecordsPage() {
  const navigate = useNavigate();
  const { data: records = [], isLoading } = useIdentityRecords();
  const [searchQuery, setSearchQuery] = useState('');
  const [orgFilter, setOrgFilter] = useState('All');

  const orgs = ['All', ...Array.from(new Set(records.map(r => r.organization_name || '').filter(Boolean))).sort()];

  const filtered = records.filter(r => {
    const q = searchQuery.toLowerCase();
    const matchOrg = orgFilter === 'All' || r.organization_name === orgFilter;
    const matchSearch = !q ||
      r.first_name.toLowerCase().includes(q) ||
      r.last_name.toLowerCase().includes(q) ||
      (r.employee_id || '').toLowerCase().includes(q) ||
      (r.email || '').toLowerCase().includes(q);
    return matchOrg && matchSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Contact className="w-6 h-6 text-primary" />
            Identity Records
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Person-centric identity management — {isLoading ? '…' : records.length} records
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, employee ID, email..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
        {orgs.length > 1 && orgs.map(org => (
          <button
            key={org}
            onClick={() => setOrgFilter(org)}
            className={cn(
              'px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap',
              orgFilter === org ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground hover:bg-secondary',
            )}
          >
            {org}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading records…
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <Contact className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No identity records found</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['Name', 'Organization', 'Title / Dept', 'Employee ID', 'Status', 'VMB', ''].map(h => (
                  <th key={h} className="text-left text-[10px] font-semibold text-muted-foreground tracking-wider uppercase px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(rec => {
                const sCfg = statusStyles[rec.status] || statusStyles.active;
                return (
                  <tr
                    key={rec.id}
                    onClick={() => navigate(`/identities/${rec.id}`)}
                    className="border-b border-border/50 hover:bg-secondary/50 transition-colors cursor-pointer group"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                          <Contact className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {rec.first_name} {rec.last_name}
                          </span>
                          <p className="text-[10px] text-muted-foreground">{rec.email || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{rec.organization_name || '—'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-foreground">{rec.title || '—'}</p>
                      {rec.department && <p className="text-[10px] text-muted-foreground">{rec.department}</p>}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-foreground">{rec.employee_id || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border border-current/20', sCfg.color, sCfg.bg)}>
                        {rec.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Shield className={cn('w-4 h-4', rec.vmb_enrollment_status === 'enrolled' ? 'text-success' : rec.vmb_enrollment_status === 'invited' ? 'text-warning' : 'text-muted-foreground/30')} />
                    </td>
                    <td className="px-4 py-3">
                      <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
