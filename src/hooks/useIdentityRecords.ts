import { useQuery } from '@tanstack/react-query';
import { supabase } from '../integrations/supabase/client';

export interface IdentityRow {
  id: string;
  first_name: string;
  last_name: string;
  preferred_name: string | null;
  title: string | null;
  department: string | null;
  employee_id: string | null;
  email: string | null;
  mobile: string | null;
  organization_id: string;
  organization_name?: string;
  status: string;
  vmb_enrollment_status: string | null;
  is_cardholder_user: boolean | null;
  is_account_user: boolean | null;
  photo_url: string | null;
  created_at: string;
  updated_at: string;
}

export function useIdentityRecords(organizationId?: string) {
  return useQuery<IdentityRow[]>({
    queryKey: ['identity_records', organizationId],
    queryFn: async () => {
      let query = supabase
        .from('identity_records')
        .select('*, organizations!identity_records_organization_id_fkey(name)')
        .order('last_name', { ascending: true });

      if (organizationId) {
        query = query.eq('organization_id', organizationId);
      }

      const { data, error } = await query;
      if (error) throw error;

      return (data || []).map((r: any) => ({
        ...r,
        organization_name: r.organizations?.name || null,
      })) as IdentityRow[];
    },
  });
}

export function useIdentityRecord(id?: string) {
  return useQuery<IdentityRow | null>({
    queryKey: ['identity_record', id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('identity_records')
        .select('*, organizations!identity_records_organization_id_fkey(name)')
        .eq('id', id!)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return {
        ...data,
        organization_name: (data as any).organizations?.name || null,
      } as IdentityRow;
    },
  });
}
