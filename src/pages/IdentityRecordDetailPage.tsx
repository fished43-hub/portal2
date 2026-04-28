import { useState } from 'react';
import { Contact, ArrowLeft, Building2, Mail, Phone, Shield, Calendar, Hash } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useIdentityRecord } from '../hooks/useIdentityRecords';

const tabs = ['Overview', 'Cards', 'VMB / CHU', 'Photos', 'Audit'];

export default function IdentityRecordDetailPage() {
  const navigate = useNavigate();
  const { identityId } = useParams<{ identityId: string }>();
  const { data: record, isLoading } = useIdentityRecord(identityId);
  const [activeTab, setActiveTab] = useState('Overview');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!record) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Contact className="w-8 h-8 text-muted-foreground/30 mb-3" />
        <p className="text-sm text-muted-foreground">Identity record not found</p>
        <button onClick={() => navigate('/identities')} className="mt-3 text-xs text-primary hover:text-primary/80 transition-colors">Back to Identity Records</button>
      </div>
    );
  }

  const vmbColor = record.vmb_enrollment_status === 'enrolled' ? 'text-success' : record.vmb_enrollment_status === 'invited' ? 'text-warning' : 'text-muted-foreground';

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button onClick={() => navigate('/identities')} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors mt-1">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Contact className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{record.first_name} {record.last_name}</h1>
              {record.preferred_name && <p className="text-xs text-muted-foreground">Preferred: {record.preferred_name}</p>}
            </div>
            <span className={cn('text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border border-current/20',
              record.status === 'active' ? 'text-success bg-success/10' :
              record.status === 'suspended' ? 'text-destructive bg-destructive/10' :
              'text-muted-foreground bg-muted'
            )}>
              {record.status}
            </span>
            <Shield className={cn('w-4 h-4', vmbColor)} title={`VMB: ${record.vmb_enrollment_status || 'not enrolled'}`} />
          </div>
        </div>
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

      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Identity Details</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Title', value: record.title },
                { label: 'Department', value: record.department },
                { label: 'Employee ID', value: record.employee_id, mono: true },
                { label: 'Organization', value: record.organization_name },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  <p className={cn('text-sm text-foreground mt-0.5', item.mono && 'font-mono')}>{item.value || '—'}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{record.email || '—'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{record.mobile || '—'}</span>
            </div>
            <div className="pt-3 border-t border-border space-y-2">
              <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">VerifyMyBADGE™</h4>
              <div className="flex items-center gap-2">
                <Shield className={cn('w-4 h-4', vmbColor)} />
                <span className={cn('text-xs font-medium capitalize', vmbColor)}>
                  {record.vmb_enrollment_status?.replace(/_/g, ' ') || 'Not Enrolled'}
                </span>
              </div>
            </div>
            <div className="pt-3 border-t border-border">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Created {record.created_at ? new Date(record.created_at).toLocaleDateString() : '—'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab !== 'Overview' && (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <p className="text-sm text-muted-foreground">This tab is coming in a future build.</p>
        </div>
      )}
    </div>
  );
}
