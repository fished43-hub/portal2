import { useState } from 'react';
import { Building2, ArrowLeft, CreditCard as Edit2, Users, Contact, Shield, MapPin, Globe, Mail, Phone, Calendar } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useOrganization } from '../hooks/useOrganizations';

const tabs = ['Overview', 'Identity Records', 'Cards', 'Contacts', 'Audit'];

const tierStyles: Record<string, string> = {
  enterprise:   'text-primary border-primary/30 bg-primary/10',
  professional: 'text-warning border-warning/30 bg-warning/10',
  starter:      'text-muted-foreground border-border bg-muted',
};

export default function OrganizationDetailPage() {
  const navigate = useNavigate();
  const { orgId } = useParams<{ orgId: string }>();
  const { data: org, isLoading } = useOrganization(orgId);
  const [activeTab, setActiveTab] = useState('Overview');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!org) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Building2 className="w-8 h-8 text-muted-foreground/30 mb-3" />
        <p className="text-sm text-muted-foreground">Organization not found</p>
        <button onClick={() => navigate('/organizations')} className="mt-3 text-xs text-primary hover:text-primary/80 transition-colors">Back to Organizations</button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button onClick={() => navigate('/organizations')} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors mt-1">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{org.name}</h1>
              {org.org_code && <p className="text-xs font-mono text-muted-foreground">{org.org_code}</p>}
            </div>
            {org.subscription_tier && (
              <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border', tierStyles[org.subscription_tier] || tierStyles.starter)}>
                {org.subscription_tier}
              </span>
            )}
            <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border', org.is_active ? 'text-success border-success/30 bg-success/10' : 'text-muted-foreground border-border bg-muted')}>
              {org.is_active ? 'Active' : 'Archived'}
            </span>
          </div>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border rounded-lg px-3 py-1.5 hover:bg-secondary transition-colors">
          <Edit2 className="w-3 h-3" /> Edit
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-0">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px',
                activeTab === tab ? 'text-primary border-primary' : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border',
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Overview tab */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Details card */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Organization Details</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Organization Type', value: org.org_type },
                { label: 'Industry', value: org.industry_type || '—' },
                { label: 'DBA Name', value: org.dba_name || '—' },
                { label: 'Onboarding Status', value: org.onboarding_status || '—' },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm text-foreground mt-0.5 capitalize">{item.value?.replace(/_/g, ' ')}</p>
                </div>
              ))}
            </div>

            {/* Onboarding progress */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Onboarding Completion</span>
                <span className="text-xs font-mono text-foreground">{org.onboarding_progress ?? 0}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div className="bg-primary rounded-full h-1.5 transition-all" style={{ width: `${org.onboarding_progress ?? 0}%` }} />
              </div>
            </div>
          </div>

          {/* Contact card */}
          <div className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            {[
              { icon: Mail, label: org.contact_email, href: org.contact_email ? `mailto:${org.contact_email}` : null },
              { icon: Phone, label: org.contact_phone, href: null },
              { icon: Globe, label: org.website, href: org.website },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <item.icon className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                {item.href
                  ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:text-primary/80 truncate">{item.label || '—'}</a>
                  : <span className="text-xs text-muted-foreground truncate">{item.label || '—'}</span>
                }
              </div>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Created {org.created_at ? new Date(org.created_at).toLocaleDateString() : '—'}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Identity Records' && (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <Contact className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Identity records for this organization</p>
          <button onClick={() => navigate('/identities')} className="mt-3 text-xs text-primary hover:text-primary/80 transition-colors">View all Identity Records</button>
        </div>
      )}

      {activeTab !== 'Overview' && activeTab !== 'Identity Records' && (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <p className="text-sm text-muted-foreground">This tab is coming in a future build.</p>
        </div>
      )}
    </div>
  );
}
