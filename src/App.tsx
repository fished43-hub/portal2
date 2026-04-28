import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppLayout } from './components/AppLayout';
import DashboardPage from './pages/DashboardPage';
import OrganizationsPage from './pages/OrganizationsPage';
import CreateOrganizationPage from './pages/CreateOrganizationPage';
import OrganizationDetailPage from './pages/OrganizationDetailPage';
import IdentityRecordsPage from './pages/IdentityRecordsPage';
import IdentityRecordDetailPage from './pages/IdentityRecordDetailPage';
import SubscriptionPage from './pages/SubscriptionPage';
import SecurityAuditPage from './pages/SecurityAuditPage';
import OnboardingWizardPage from './pages/OnboardingWizardPage';
import { PlaceholderPage } from './components/PlaceholderPage';
import {
  Users, Camera, CreditCard, Printer, Smartphone, BarChart3,
  Settings, UserCog, Radio, Activity, Cpu, Shield, Palette,
} from 'lucide-react';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors position="top-right" />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />

            {/* NEXUS Core */}
            <Route path="/organizations" element={<OrganizationsPage />} />
            <Route path="/organizations/create" element={<CreateOrganizationPage />} />
            <Route path="/organizations/:orgId" element={<OrganizationDetailPage />} />
            <Route path="/identities" element={<IdentityRecordsPage />} />
            <Route path="/identities/:identityId" element={<IdentityRecordDetailPage />} />
            <Route path="/users" element={<PlaceholderPage title="Users" description="Manage platform users, roles, and authentication. Elevate selected Identity Records to authenticated system access." icon={Users} />} />

            {/* Subscription & Security */}
            <Route path="/subscription" element={<SubscriptionPage />} />
            <Route path="/security" element={<SecurityAuditPage />} />
            <Route path="/onboarding" element={<OnboardingWizardPage />} />

            {/* VerifyMyBADGE™ */}
            <Route path="/verify-mybadge" element={<PlaceholderPage title="VerifyMyBADGE™" description="Two-factor badging ecosystem with mobile app, token management, and subscriber integration." icon={Shield} />} />
            <Route path="/chu-management" element={<PlaceholderPage title="CHU Management" description="Manage Card Holder Users enrolled in the VerifyMyBADGE™ 2-factor badging workflow." icon={UserCog} />} />
            <Route path="/subscriber-systems" element={<PlaceholderPage title="Subscriber Systems" description="Configure and manage systems subscribing to VerifyMyBADGE™ events and token validation." icon={Radio} />} />

            {/* MyBADGING™ */}
            <Route path="/mybadging" element={<PlaceholderPage title="MyBADGING™" description="End-to-end credential lifecycle — identity workspace, photos, cards, templates, print, and virtual ID." icon={CreditCard} />} />
            <Route path="/templates" element={<PlaceholderPage title="Template Designer" description="Design and manage badge templates with layout editor, branding, and encoding rules." icon={Palette} />} />
            <Route path="/photos" element={<PlaceholderPage title="Photo Management" description="Live capture, upload, MyCELLfie™ remote capture, crop, and storage management." icon={Camera} />} />
            <Route path="/printing" element={<PlaceholderPage title="Print Management" description="Cloud-managed print jobs, fleet printer management, and role-based access." icon={Printer} />} />
            <Route path="/virtual-id" element={<PlaceholderPage title="Virtual ID" description="Tokenized web-based badge with front/back views and liveness indicators." icon={Smartphone} />} />

            {/* MyTRACK™ */}
            <Route path="/mytrack" element={<PlaceholderPage title="MyTRACK™" description="Identity-linked presence, event, and transaction monitoring across your organization." icon={Activity} />} />

            {/* Tools */}
            <Route path="/reporting" element={<PlaceholderPage title="Reporting & Compliance" description="Print, issuance, user activity, and compliance-ready audit views." icon={BarChart3} />} />
            <Route path="/token-activity" element={<PlaceholderPage title="Token Activity" description="Review VerifyMyBADGE™ token issuance, usage, and expiry across all subscriber systems." icon={Shield} />} />
            <Route path="/transaction-log" element={<PlaceholderPage title="Transaction Log" description="Detailed log of all credential transactions across the platform." icon={BarChart3} />} />
            <Route path="/integrations" element={<PlaceholderPage title="Integrations" description="MySUBSCRIPTION connector registry — field mapping, sync rules, and event logs." icon={Settings} />} />
            <Route path="/technology" element={<PlaceholderPage title="Technology Library" description="Define and govern card technologies — Barcode, Prox, MIFARE, and more." icon={Cpu} />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
