export interface Organization {
  name: string;
}

export interface User {
  id: number;
  email: string;
  is_email_verified: boolean;
  email_verification_required: boolean | string;
  new_email: string;
  is_new_email_confirmed: boolean;
  referral_code: string;
  referred_by_code: string;
  avatar: string | null;
  name: string;
  preferred_language: string;
  display_name: string;
  organization: number;
  organization_name: string;
}

export interface Cardholder {
  id: number;
  first_name: string;
  middle_initial: string;
  last_name: string;
  date_of_birth: string;
  email: string;
  mobile: string | null;
  department: string;
  position: string;
  picture: string | null;
  user: number;
  custom_fields: unknown[];
}

export interface Card {
  id: number;
  cardholder: Cardholder | number;
  card_number: string;
  issuing_date: string;
  expiry_date: string;
  card_type: string;
  is_active: boolean;
  resource_groups: number[];
  deactivation_reason: string | null;
  is_verified: boolean;
}

export interface Location {
  id: number;
  name: string;
  organization: number;
  resource_groups: number[];
}

export interface ResourceGroup {
  id: number;
  name: string;
  location: number;
}

export interface Resource {
  id: number;
  name: string;
  resource_group: number;
}

export interface Certificate {
  id: number;
  is_valid: boolean;
  card: number;
  resource_groups: number[];
}

export interface CardAuthorizationAttempt {
  id: number;
  card: number;
  certificate: number;
  resource_group: number;
  succeeded: boolean;
  validated_rules: Record<string, unknown>;
  resource: number;
  failure_reason: string;
}

export interface APILog {
  id: number;
  body: unknown;
  path: string;
  method: string;
  response_code: number;
  created: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
