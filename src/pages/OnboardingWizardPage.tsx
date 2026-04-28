import { useState } from 'react';
import { Wand2, Building2, Users, Shield, CheckCircle2, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../integrations/supabase/client';
import { toast } from 'sonner';

const steps = [
  { id: 1, label: 'Organization', icon: Building2, description: 'Company details, type, and hierarchy' },
  { id: 2, label: 'Admin User', icon: Users, description: 'Create the first admin account' },
  { id: 3, label: '2-Factor Badging', icon: Shield, description: 'VMB enrollment & cardholder setup' },
  { id: 4, label: 'Complete', icon: CheckCircle2, description: 'Review and finish setup' },
];

const orgTypes = [
  { value: 'customer', label: 'Customer' },
  { value: 'integrator', label: 'Integrator' },
  { value: 'manufacturer', label: 'Manufacturer' },
  { value: 'developer', label: 'Developer' },
  { value: 'contractor', label: 'Contractor' },
];

const industryTypes = ['Healthcare', 'Education', 'Government', 'Corporate', 'Non-Profit', 'Manufacturing', 'Retail', 'Technology'];
const subTiers = [{ value: 'starter', label: 'Starter' }, { value: 'professional', label: 'Professional' }, { value: 'enterprise', label: 'Enterprise' }];

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-semibold text-muted-foreground tracking-wider uppercase mb-1.5">{children}</label>;
}

function Input({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
    />
  );
}

function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
    >
      {children}
    </select>
  );
}

export default function OnboardingWizardPage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [createdOrgId, setCreatedOrgId] = useState<string | null>(null);

  const [org, setOrg] = useState({ name: '', orgType: 'customer', industryType: '', contactEmail: '', contactPhone: '', website: '', subscriptionTier: 'starter', orgCode: '', dbaName: '' });
  const [admin, setAdmin] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });

  const progress = Math.round((activeStep / steps.length) * 100);
  const setO = (k: string, v: string) => setOrg(p => ({ ...p, [k]: v }));
  const setA = (k: string, v: string) => setAdmin(p => ({ ...p, [k]: v }));

  const handleCreateOrg = async () => {
    if (!org.name.trim()) { toast.error('Organization name is required.'); return; }
    setSaving(true);
    try {
      const { data, error } = await supabase.from('organizations').insert({
        name: org.name.trim(),
        org_type: org.orgType,
        industry_type: org.industryType || null,
        contact_email: org.contactEmail || null,
        contact_phone: org.contactPhone || null,
        website: org.website || null,
        subscription_tier: org.subscriptionTier as any,
        dba_name: org.dbaName || null,
        org_code: org.orgCode || null,
      }).select('id').single();
      if (error) throw error;
      setCreatedOrgId(data.id);
      toast.success('Organization created!');
      setActiveStep(2);
    } catch (err: any) {
      toast.error(err.message || 'Failed to create organization.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-primary" />
            Onboarding Wizard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Guide new organizations through structured setup</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Completion</p>
            <p className="text-lg font-bold font-mono text-primary">{progress}%</p>
          </div>
          <div className="w-32 bg-muted rounded-full h-2">
            <div className="bg-primary rounded-full h-2 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Step navigator */}
        <div className="lg:col-span-3">
          <div className="bg-card border border-border rounded-xl p-4 space-y-1">
            {steps.map((step) => {
              const isActive = step.id === activeStep;
              const isComplete = step.id < activeStep;
              return (
                <button
                  key={step.id}
                  onClick={() => { if (isComplete) setActiveStep(step.id); }}
                  disabled={!isComplete && !isActive}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all',
                    isActive && 'bg-accent border border-primary/20',
                    !isActive && isComplete && 'hover:bg-secondary cursor-pointer',
                    !isActive && !isComplete && 'opacity-50 cursor-not-allowed',
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                    isComplete && 'bg-success/20 text-success',
                    isActive && 'bg-primary/20 text-primary',
                    !isComplete && !isActive && 'bg-secondary text-muted-foreground',
                  )}>
                    {isComplete ? <CheckCircle2 className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className={cn('text-sm font-medium truncate', isActive ? 'text-foreground' : 'text-muted-foreground')}>{step.label}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{step.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step content */}
        <div className="lg:col-span-9 space-y-4">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                {(() => { const S = steps[activeStep - 1]; return <S.icon className="w-5 h-5 text-primary" />; })()}
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Step {activeStep}: {steps[activeStep - 1].label}</h2>
                <p className="text-sm text-muted-foreground">{steps[activeStep - 1].description}</p>
              </div>
            </div>

            {activeStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label>Organization Name *</Label><Input value={org.name} onChange={e => setO('name', e.target.value)} placeholder="e.g. ABC Healthcare System" /></div>
                  <div><Label>DBA Name</Label><Input value={org.dbaName} onChange={e => setO('dbaName', e.target.value)} placeholder="Doing business as..." /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div><Label>Org Code</Label><Input value={org.orgCode} onChange={e => setO('orgCode', e.target.value)} placeholder="e.g. ABC-001" /></div>
                  <div><Label>Type</Label><Select value={org.orgType} onChange={e => setO('orgType', e.target.value)}>{orgTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</Select></div>
                  <div><Label>Industry</Label><Select value={org.industryType} onChange={e => setO('industryType', e.target.value)}><option value="">Select...</option>{industryTypes.map(t => <option key={t} value={t}>{t}</option>)}</Select></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div><Label>Contact Email</Label><Input type="email" value={org.contactEmail} onChange={e => setO('contactEmail', e.target.value)} placeholder="admin@example.com" /></div>
                  <div><Label>Phone</Label><Input value={org.contactPhone} onChange={e => setO('contactPhone', e.target.value)} placeholder="(555) 123-4567" /></div>
                  <div><Label>Website</Label><Input value={org.website} onChange={e => setO('website', e.target.value)} placeholder="https://..." /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label>Subscription Tier</Label><Select value={org.subscriptionTier} onChange={e => setO('subscriptionTier', e.target.value)}>{subTiers.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</Select></div>
                </div>
                <div className="flex justify-end pt-2">
                  <button onClick={handleCreateOrg} disabled={saving} className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    Create Organization & Continue
                  </button>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="space-y-4">
                <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-xs text-success flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Organization created! You can now create the first admin user.
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label>Full Name *</Label><Input value={admin.fullName} onChange={e => setA('fullName', e.target.value)} placeholder="Jane Smith" /></div>
                  <div><Label>Email *</Label><Input type="email" value={admin.email} onChange={e => setA('email', e.target.value)} placeholder="jane@example.com" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label>Password *</Label><Input type="password" value={admin.password} onChange={e => setA('password', e.target.value)} placeholder="Min. 6 characters" /></div>
                  <div><Label>Confirm Password *</Label><Input type="password" value={admin.confirmPassword} onChange={e => setA('confirmPassword', e.target.value)} placeholder="Re-enter password" /></div>
                </div>
                <div className="flex justify-between pt-2">
                  <button onClick={() => setActiveStep(3)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Skip for Now</button>
                  <button onClick={() => setActiveStep(3)} className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="space-y-4">
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 text-xs text-primary flex items-center gap-2">
                  <Shield className="w-4 h-4 shrink-0" />
                  VerifyMyBADGE™ 2-Factor Badging setup is available in the Enterprise tier. You can configure this later from CHU Management.
                </div>
                <div className="flex justify-between pt-2">
                  <button onClick={() => setActiveStep(2)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>
                  <button onClick={() => setActiveStep(4)} className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    Skip & Finish <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Setup Complete!</h3>
                <p className="text-sm text-muted-foreground max-w-md">Your organization has been created. You can now manage it from the Organizations module.</p>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => navigate('/organizations')} className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">View All Organizations</button>
                  {createdOrgId && (
                    <button onClick={() => navigate(`/organizations/${createdOrgId}`)} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                      Open Organization <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
