import { useQuery } from '@tanstack/react-query';
import { supabase } from '../integrations/supabase/client';

export interface OrgRow {
  id: string;
  name: string;
  dba_name: string | null;
  org_code: string | null;
  org_type: string;
  industry_type: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  website: string | null;
  is_active: boolean;
  subscription_tier: string | null;
  parent_organization_id: string | null;
  onboarding_status: string | null;
  onboarding_progress: number | null;
  created_at: string;
  updated_at: string;
}

export function useOrganizations() {
  return useQuery<OrgRow[]>({
    queryKey: ['organizations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('organizations')
        .select('*')
        .order('name', { ascending: true });
      if (error) throw error;
      return data as OrgRow[];
    },
  });
}

export function useOrganization(id?: string) {
  return useQuery<OrgRow | null>({
    queryKey: ['organization', id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('organizations')
        .select('*')
        .eq('id', id!)
        .maybeSingle();
      if (error) throw error;
      return data as OrgRow | null;
    },
  });
}
