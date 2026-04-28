import { useState } from 'react';
import {
  Crown, Zap, Sparkles, Lock, ToggleLeft, ToggleRight,
  Check, X as XIcon, Shield, Camera, CreditCard, Contact, Settings,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface FeatureFlag {
  key: string;
  label: string;
  description: string;
  enabled: boolean;
  requiredTier: 'starter' | 'professional' | 'enterprise';
  category: string;
}

const tierOrder = { starter: 0, professional: 1, enterprise: 2 };

const tierConfig = {
  starter:      { label: 'Starter',      color: 'text-muted-foreground', bg: 'bg-muted',       icon: Zap,      description: 'Essential identity management and badging' },
  professional: { label: 'Professional', color: 'text-warning',           bg: 'bg-warning/10',  icon: Sparkles, description: 'Advanced processing, approvals, and printing' },
  enterprise:   { label: 'Enterprise',   color: 'text-primary',           bg: 'bg-primary/10',  icon: Crown,    description: 'Full platform with AI, SSO, and integrations' },
};

const initialFlags: FeatureFlag[] = [
  // Identity
  { key: 'identity.customFields',     label: 'Custom Fields',          description: 'Define custom data fields per organization',                      enabled: true,  requiredTier: 'starter',      category: 'Identity' },
  { key: 'identity.bulkImport',       label: 'Bulk Import / Export',   description: 'CSV/XLSX import and export for identity records',                  enabled: true,  requiredTier: 'starter',      category: 'Identity' },
  { key: 'identity.preferredName',    label: 'Preferred Name',         description: 'Store and display preferred name alongside legal name',            enabled: true,  requiredTier: 'starter',      category: 'Identity' },
  { key: 'identity.aiMatching',       label: 'AI Photo Matching',      description: 'Facial recognition for identity-photo linking',                    enabled: false, requiredTier: 'enterprise',   category: 'Identity' },
  // Photos
  { key: 'photos.enabled',            label: 'Photo Management',       description: 'Core photo capture, upload, and management',                      enabled: true,  requiredTier: 'starter',      category: 'Photos' },
  { key: 'photos.advancedProcessing', label: 'Advanced Processing',    description: 'Background removal, quality scoring, auto-rotate',                 enabled: false, requiredTier: 'professional', category: 'Photos' },
  { key: 'photos.cellfie',            label: 'MyCELLfie™ Capture',    description: 'Remote mobile photo capture via secure link',                      enabled: false, requiredTier: 'enterprise',   category: 'Photos' },
  { key: 'photos.approvals',          label: 'Photo Approvals',        description: 'Multi-step approval workflow for submitted photos',                 enabled: false, requiredTier: 'professional', category: 'Photos' },
  // Cards & Printing
  { key: 'cards.enabled',             label: 'Card Management',        description: 'Issue, track, and manage credential cards',                        enabled: true,  requiredTier: 'starter',      category: 'Cards & Printing' },
  { key: 'cards.multiTech',           label: 'Multi-Technology',       description: 'Support for Prox, MIFARE, iCLASS, DESFire',                        enabled: false, requiredTier: 'professional', category: 'Cards & Printing' },
  { key: 'printing.cloudPrint',       label: 'Cloud Printing',         description: 'Remote print job management and fleet control',                    enabled: false, requiredTier: 'professional', category: 'Cards & Printing' },
  // Platform
  { key: 'platform.vmb',              label: 'VerifyMyBADGE™',         description: 'Two-Factor Badging ecosystem with mobile app and token management', enabled: false, requiredTier: 'enterprise',   category: 'Platform' },
  { key: 'platform.2fb',              label: '2-Factor Badging (2FB)', description: "I'M Here™ digital certificates via VMB app or SMS fallback",      enabled: false, requiredTier: 'enterprise',   category: 'Platform' },
  { key: 'platform.virtualId',        label: 'Virtual ID',             description: 'Tokenized web-based badge with liveness checks',                   enabled: false, requiredTier: 'professional', category: 'Platform' },
  { key: 'platform.apiAccess',        label: 'API Access',             description: 'REST & webhook integrations with external systems',                 enabled: false, requiredTier: 'professional', category: 'Platform' },
  { key: 'platform.sso',              label: 'SSO / SAML',             description: 'Single sign-on with enterprise identity providers',                 enabled: false, requiredTier: 'enterprise',   category: 'Platform' },
];

export default function SubscriptionPage() {
  const [currentTier, setCurrentTier] = useState<'starter' | 'professional' | 'enterprise'>('professional');
  const [flags, setFlags] = useState(initialFlags);
  const [activeCategory, setActiveCategory] = useState('Identity');

  const categories = [...new Set(flags.map(f => f.category))];

  const toggleFlag = (key: string) => {
    setFlags(prev => prev.map(f => {
      if (f.key !== key) return f;
      if (tierOrder[f.requiredTier] > tierOrder[currentTier]) return f;
      return { ...f, enabled: !f.enabled };
    }));
  };

  const filteredFlags = flags.filter(f => f.category === activeCategory);

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Crown className="w-6 h-6 text-primary" />
          Subscription & Feature Gates
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage feature availability based on your organization's subscription class
        </p>
      </div>

      {/* Subscription Classes */}
      <div className="grid grid-cols-3 gap-4">
        {(Object.keys(tierConfig) as Array<keyof typeof tierConfig>).map((tier) => {
          const cfg = tierConfig[tier];
          const isActive = currentTier === tier;
          return (
            <button
              key={tier}
              onClick={() => setCurrentTier(tier)}
              className={cn(
                'relative bg-card border rounded-xl p-5 text-left transition-all',
                isActive ? 'border-primary/50 ring-1 ring-primary/20 glow-primary' : 'border-border hover:border-muted-foreground/30',
              )}
            >
              {isActive && (
                <span className="absolute top-3 right-3 text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30">
                  CURRENT
                </span>
              )}
              <cfg.icon className={cn('w-6 h-6 mb-2', cfg.color)} />
              <h3 className="text-sm font-bold text-foreground">{cfg.label}</h3>
              <p className="text-[10px] text-muted-foreground mt-1">{cfg.description}</p>
              <div className="mt-3 text-[10px] text-muted-foreground">
                {flags.filter(f => tierOrder[f.requiredTier] <= tierOrder[tier]).length} / {flags.length} features
              </div>
            </button>
          );
        })}
      </div>

      {/* Category tabs */}
      <div className="border-b border-border">
        <div className="flex gap-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px',
                activeCategory === cat
                  ? 'text-primary border-primary'
                  : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feature flags */}
      <div className="space-y-2">
        {filteredFlags.map((flag) => {
          const locked = tierOrder[flag.requiredTier] > tierOrder[currentTier];
          const tierCfg = tierConfig[flag.requiredTier];
          return (
            <div
              key={flag.key}
              className={cn('bg-card border border-border rounded-xl p-4 flex items-center gap-4 transition-all', locked && 'opacity-60')}
            >
              <button onClick={() => toggleFlag(flag.key)} disabled={locked} className="shrink-0">
                {flag.enabled && !locked
                  ? <ToggleRight className="w-8 h-8 text-primary" />
                  : <ToggleLeft className={cn('w-8 h-8', locked ? 'text-muted-foreground/30' : 'text-muted-foreground')} />
                }
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-medium text-foreground">{flag.label}</h4>
                  {locked && <Lock className="w-3 h-3 text-muted-foreground" />}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{flag.description}</p>
              </div>
              <span className={cn('text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border shrink-0', tierCfg.bg, tierCfg.color, 'border-current/20')}>
                {tierCfg.label}
              </span>
              <div className="shrink-0 w-16 text-right">
                {locked
                  ? <span className="text-[10px] text-muted-foreground">Upgrade</span>
                  : flag.enabled
                  ? <span className="text-[10px] font-semibold text-success flex items-center gap-1 justify-end"><Check className="w-3 h-3" /> Active</span>
                  : <span className="text-[10px] text-muted-foreground flex items-center gap-1 justify-end"><XIcon className="w-3 h-3" /> Off</span>
                }
              </div>
            </div>
          );
        })}
      </div>

      {/* Photo Retention */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-3">Photo Retention Policy</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: 'Delete after approval', value: 'delete_after_approval', desc: 'Source originals removed immediately' },
            { label: 'Archive 90 days', value: '90_days', desc: 'Keep originals for 90 days' },
            { label: 'Archive 6 months', value: '6_months', desc: 'Keep originals for 6 months' },
            { label: 'Archive 1 year', value: '1_year', desc: 'Keep originals for 1 year' },
          ].map((opt) => (
            <button
              key={opt.value}
              className={cn(
                'bg-secondary border rounded-lg p-3 text-left transition-all',
                opt.value === 'delete_after_approval' ? 'border-primary/30 ring-1 ring-primary/10' : 'border-border hover:border-muted-foreground/30',
              )}
            >
              <p className="text-xs font-medium text-foreground">{opt.label}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
