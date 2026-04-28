import { useState } from 'react';
import { Building2, Search, Plus, ChevronRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useOrganizations } from '../hooks/useOrganizations';

const typeLabels: Record<string, string> = {
  customer: 'Customer', contractor: 'Contractor', integrator: 'Integrator',
  manufacturer: 'Manufacturer', developer: 'Developer', supplier: 'Supplier',
  oem: 'OEM', oem_customer: 'OEM Customer',
};

const tierStyles: Record<string, string> = {
  enterprise:   'text-primary border-primary/30 bg-primary/10',
  professional: 'text-warning border-warning/30 bg-warning/10',
  starter:      'text-muted-foreground border-border bg-muted',
};

const statusStyles: Record<string, string> = {
  active:    'text-success border-success/30 bg-success/10',
  suspended: 'text-warning border-warning/30 bg-warning/10',
  archived:  'text-muted-foreground border-border bg-muted',
};

export default function OrganizationsPage() {
  const navigate = useNavigate();
  const { data: orgs = [], isLoading } = useOrganizations();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const usedTypes = [...new Set(orgs.map(o => o.org_type).filter(Boolean))];

  const filtered = orgs.filter(org => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || org.name.toLowerCase().includes(q) || (org.org_code || '').toLowerCase().includes(q);
    const matchType = !typeFilter || org.org_type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            Organizations
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Manage hierarchical organization structures across the platform</p>
        </div>
        <button
          onClick={() => navigate('/organizations/create')}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Organization
        </button>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search organizations..."
            className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mr-1">Type:</span>
          <button
            onClick={() => setTypeFilter('')}
            className={cn('px-2.5 py-1 text-[10px] font-medium rounded-full border transition-colors', !typeFilter ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground hover:bg-secondary')}
          >
            All
          </button>
          {usedTypes.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(typeFilter === t ? '' : t)}
              className={cn('px-2.5 py-1 text-[10px] font-medium rounded-full border transition-colors', typeFilter === t ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground hover:bg-secondary')}
            >
              {typeLabels[t] || t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No organizations found</p>
            <button onClick={() => navigate('/organizations/create')} className="mt-3 text-xs text-primary hover:text-primary/80 transition-colors">
              Create the first organization
            </button>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['Organization', 'Type', 'Industry', 'Tier', 'Status', ''].map(h => (
                  <th key={h} className="text-left text-[10px] font-semibold text-muted-foreground tracking-wider uppercase px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(org => (
                <tr
                  key={org.id}
                  onClick={() => navigate(`/organizations/${org.id}`)}
                  className="border-b border-border/50 hover:bg-secondary/50 transition-colors cursor-pointer group"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{org.name}</span>
                        {org.org_code && <p className="text-[10px] font-mono text-muted-foreground">{org.org_code}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-medium bg-primary/10 text-primary border border-primary/20 rounded-full px-2 py-0.5">
                      {typeLabels[org.org_type] || org.org_type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{org.industry_type || '—'}</td>
                  <td className="px-4 py-3">
                    {org.subscription_tier ? (
                      <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border', tierStyles[org.subscription_tier] || tierStyles.starter)}>
                        {org.subscription_tier}
                      </span>
                    ) : <span className="text-xs text-muted-foreground">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border', org.is_active ? statusStyles.active : statusStyles.archived)}>
                      {org.is_active ? 'Active' : 'Archived'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
