import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Shield, Building2, Contact, CreditCard, Users, Crown, Wand2,
  BarChart3, Palette, Camera, Printer, Smartphone,
  Settings, UserCog, Radio, Activity, FileText,
  ChevronRight, ChevronLeft, ChevronDown, Search, Plus,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  children?: NavItem[];
}

const quickLinks: NavItem[] = [
  { label: 'Dashboard', icon: BarChart3, path: '/' },
  { label: 'Onboarding Wizard', icon: Wand2, path: '/onboarding' },
];

const coreLinks: NavItem[] = [
  { label: 'Organizations', icon: Building2, path: '/organizations' },
  { label: 'Identity Records', icon: Contact, path: '/identities' },
  { label: 'Users', icon: Users, path: '/users' },
];

const resourceLinks: NavItem[] = [
  {
    label: 'VerifyMyBADGE™', icon: Shield, path: '/verify-mybadge',
    children: [
      { label: 'CHU Management', icon: UserCog, path: '/chu-management' },
      { label: 'Subscriber Systems', icon: Radio, path: '/subscriber-systems' },
    ],
  },
  {
    label: 'MyBADGING™', icon: CreditCard, path: '/mybadging',
    children: [
      { label: 'Template Designer', icon: Palette, path: '/templates' },
      { label: 'Photo Management', icon: Camera, path: '/photos' },
      { label: 'Print Management', icon: Printer, path: '/printing' },
      { label: 'Virtual ID', icon: Smartphone, path: '/virtual-id' },
    ],
  },
  { label: 'MyTRACK™', icon: Activity, path: '/mytrack' },
];

const toolLinks: NavItem[] = [
  {
    label: 'Reporting', icon: BarChart3, path: '/reporting',
    children: [
      { label: 'Token Activity', icon: Shield, path: '/token-activity' },
      { label: 'Transaction Log', icon: FileText, path: '/transaction-log' },
    ],
  },
  { label: 'Integrations', icon: Settings, path: '/integrations' },
  { label: 'Subscription', icon: Crown, path: '/subscription' },
  { label: 'Security & Audit', icon: Shield, path: '/security' },
];

function NavButton({ item, collapsed, depth = 0 }: {
  item: NavItem;
  collapsed: boolean;
  depth?: number;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = location.pathname === item.path;
  const childActive = hasChildren && item.children!.some(c =>
    location.pathname === c.path || location.pathname.startsWith(c.path + '/')
  );
  const [expanded, setExpanded] = useState(childActive ?? false);

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setExpanded(p => !p);
          navigate(item.path);
        }}
        className={cn(
          'w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-all duration-150',
          depth > 0 && 'pl-7',
          isActive || childActive
            ? 'bg-accent text-accent-foreground border-glow'
            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        )}
      >
        <item.icon className={cn(
          'shrink-0',
          depth > 0 ? 'w-3.5 h-3.5' : 'w-4 h-4',
          (isActive || childActive) ? 'text-primary' : '',
        )} />
        {!collapsed && (
          <>
            <span className="truncate flex-1 text-left">{item.label}</span>
            {hasChildren && (
              <ChevronDown className={cn(
                'w-3 h-3 text-muted-foreground transition-transform duration-200',
                !expanded && '-rotate-90',
              )} />
            )}
          </>
        )}
      </button>
      {hasChildren && !collapsed && expanded && item.children!.map(child => (
        <NavButton key={child.path} item={child} collapsed={collapsed} depth={depth + 1} />
      ))}
    </div>
  );
}

interface SectionProps {
  label: string;
  items: NavItem[];
  collapsed: boolean;
  extra?: React.ReactNode;
}

function Section({ label, items, collapsed, extra }: SectionProps) {
  return (
    <div>
      {!collapsed && (
        <div className="flex items-center justify-between px-2 mb-1">
          <p className="text-[10px] font-semibold tracking-widest text-muted-foreground/50">{label}</p>
          {extra}
        </div>
      )}
      <div className="space-y-0.5">
        {items.map(item => (
          <NavButton key={item.path} item={item} collapsed={collapsed} />
        ))}
      </div>
    </div>
  );
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={cn(
        'h-screen flex flex-col border-r border-sidebar-border transition-all duration-300 relative z-10',
        collapsed ? 'w-16' : 'w-64',
      )}
      style={{ background: 'var(--gradient-sidebar)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-14 border-b border-sidebar-border shrink-0">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
          <Shield className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <span className="text-sm font-bold text-foreground tracking-wide">VEONICS</span>
            <span className="text-xs block text-primary font-mono -mt-0.5">NEXUS PORTAL</span>
          </div>
        )}
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 py-2 border-b border-sidebar-border">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-sidebar-accent border border-sidebar-border rounded-md pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-4">
        <Section label="QUICK ACCESS" items={quickLinks} collapsed={collapsed} />

        {/* Org root node */}
        <div>
          {!collapsed && (
            <div className="flex items-center justify-between px-2 mb-1">
              <p className="text-[10px] font-semibold tracking-widest text-muted-foreground/50">ORGANIZATIONS</p>
              <button
                onClick={() => navigate('/organizations/create')}
                className="w-4 h-4 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
          <div className="space-y-0.5">
            <button
              onClick={() => navigate('/organizations')}
              className={cn(
                'w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm font-semibold transition-all duration-150',
                location.pathname.startsWith('/organizations')
                  ? 'bg-accent text-accent-foreground border-glow'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              )}
            >
              <Shield className={cn('w-4 h-4 shrink-0', location.pathname.startsWith('/organizations') ? 'text-primary' : 'text-muted-foreground')} />
              {!collapsed && <span className="truncate">eXpress badging</span>}
            </button>
          </div>
        </div>

        <Section label="NEXUS CORE" items={coreLinks} collapsed={collapsed} />
        <Section label="RESOURCES" items={resourceLinks} collapsed={collapsed} />
        <Section label="TOOLS" items={toolLinks} collapsed={collapsed} />
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-accent transition-colors z-20"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-3 shrink-0">
        <div className={cn('flex items-center gap-2', collapsed && 'justify-center')}>
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-primary">V</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground truncate">Admin User</p>
              <p className="text-[10px] text-muted-foreground truncate">Super Admin</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
