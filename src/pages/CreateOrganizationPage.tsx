import { useState } from 'react';
import { Building2, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { supabase } from '../integrations/supabase/client';
import { toast } from 'sonner';

const orgTypes = [
  { value: 'customer', label: 'Customer' },
  { value: 'integrator', label: 'Integrator' },
  { value: 'manufacturer', label: 'Manufacturer' },
  { value: 'developer', label: 'Developer' },
  { value: 'contractor', label: 'Contractor' },
  { value: 'supplier', label: 'Supplier' },
  { value: 'oem', label: 'OEM' },
  { value: 'oem_customer', label: 'OEM Customer' },
];

const industryTypes = ['Healthcare', 'Education', 'Government', 'Corporate', 'Non-Profit', 'Manufacturing', 'Retail', 'Technology'];
const subTiers = [{ value: 'starter', label: 'Starter' }, { value: 'professional', label: 'Professional' }, { value: 'enterprise', label: 'Enterprise' }];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-semibold text-muted-foreground tracking-wider uppercase mb-1.5">{children}</label>;
}

function Input({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input {...props} className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all" />
  );
}

function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all">
      {children}
    </select>
  );
}

export default function CreateOrganizationPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '', dbaName: '', orgCode: '', orgType: 'customer',
    industryType: '', contactEmail: '', contactPhone: '',
    website: '', subscriptionTier: 'starter', notes: '',
  });

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Organization name is required.'); return; }
    setSaving(true);
    try {
      const { data, error } = await supabase.from('organizations').insert({
        name: form.name.trim(),
        org_type: form.orgType,
        dba_name: form.dbaName || null,
        org_code: form.orgCode || null,
        industry_type: form.industryType || null,
        contact_email: form.contactEmail || null,
        contact_phone: form.contactPhone || null,
        website: form.website || null,
        subscription_tier: form.subscriptionTier as any,
      }).select('id').single();
      if (error) throw error;
      toast.success('Organization created!');
      navigate(`/organizations/${data.id}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to create organization.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/organizations')} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            New Organization
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Create a new organization in Veonics® NEXUS</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><FieldLabel>Organization Name *</FieldLabel><Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. ABC Healthcare System" /></div>
            <div><FieldLabel>DBA Name</FieldLabel><Input value={form.dbaName} onChange={e => set('dbaName', e.target.value)} placeholder="Doing business as..." /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div><FieldLabel>Org Code</FieldLabel><Input value={form.orgCode} onChange={e => set('orgCode', e.target.value)} placeholder="e.g. ABC-001" /></div>
            <div><FieldLabel>Organization Type</FieldLabel><Select value={form.orgType} onChange={e => set('orgType', e.target.value)}>{orgTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</Select></div>
            <div><FieldLabel>Industry</FieldLabel><Select value={form.industryType} onChange={e => set('industryType', e.target.value)}><option value="">Select...</option>{industryTypes.map(t => <option key={t} value={t}>{t}</option>)}</Select></div>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div><FieldLabel>Email</FieldLabel><Input type="email" value={form.contactEmail} onChange={e => set('contactEmail', e.target.value)} placeholder="admin@example.com" /></div>
            <div><FieldLabel>Phone</FieldLabel><Input value={form.contactPhone} onChange={e => set('contactPhone', e.target.value)} placeholder="(555) 123-4567" /></div>
            <div><FieldLabel>Website</FieldLabel><Input value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://..." /></div>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Subscription</h2>
          <div className="grid grid-cols-3 gap-3">
            {subTiers.map(tier => (
              <button
                key={tier.value}
                onClick={() => set('subscriptionTier', tier.value)}
                className={cn(
                  'p-3 rounded-xl border text-left transition-all',
                  form.subscriptionTier === tier.value
                    ? 'border-primary/50 ring-1 ring-primary/20 bg-primary/5'
                    : 'border-border hover:border-muted-foreground/30',
                )}
              >
                <p className="text-sm font-semibold text-foreground">{tier.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/organizations')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          Create Organization
        </button>
      </div>
    </div>
  );
}
