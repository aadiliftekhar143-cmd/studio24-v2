import { supabaseAdmin } from './supabase';

export interface Inquiry {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service: string;
  city: string | null;
  project_details: string | null;
  property_config?: string | null;
  status: 'New' | 'In Progress' | 'Resolved';
  created_at: string;
  admin_notes?: string | null;
}

export const SERVICE_SECTIONS = [
  'All Sections',
  'Full Turnkey Residential',
  'Commercial Office Space Consultation',
  'Complete Home Renovation',
  'Design & 3D Consultation Only',
  'Full Turnkey Commercial',
  'Full Turnkey Hospitality',
  'Others',
  // Retired from the public form; kept so past inquiries stay in their own section
  'Modular Kitchen & Wardrobes',
  'Commercial Office Atelier',
] as const;

/** The one section an inquiry belongs to. Custom ("Others: ...") and unknown services go to Others. */
export function getServiceSection(service?: string | null): string {
  const value = service?.toLowerCase() || '';
  if (value.startsWith('others')) return 'Others';
  return (
    SERVICE_SECTIONS.find((s) => s !== 'All Sections' && value.includes(s.toLowerCase())) || 'Others'
  );
}

export const INQUIRY_STATUSES = [
  'All',
  'New',
  'In Progress',
  'Resolved',
] as const;

export async function getInquiries(params?: {
  section?: string;
  status?: string;
  search?: string;
  limit?: number;
}) {
  try {
    let query = supabaseAdmin
      .from('queries')
      .select('*')
      .order('created_at', { ascending: false });

    if (params?.section && params.section !== 'All Sections') {
      query = query.ilike('service', `%${params.section}%`);
    }

    if (params?.status && params.status !== 'All') {
      query = query.eq('status', params.status);
    }

    if (params?.search) {
      const s = params.search.trim();
      query = query.or(`full_name.ilike.%${s}%,phone.ilike.%${s}%,city.ilike.%${s}%,property_config.ilike.%${s}%,project_details.ilike.%${s}%`);
    }

    if (params?.limit) {
      query = query.limit(params.limit);
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data || []) as Inquiry[];
  } catch (err) {
    console.error('Error fetching inquiries from Supabase:', err);
    return [];
  }
}

export async function updateInquiryStatus(id: string, status: string) {
  const { data, error } = await supabaseAdmin
    .from('queries')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteInquiry(id: string) {
  const { error } = await supabaseAdmin
    .from('queries')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

export async function createInquiry(payload: {
  fullName: string;
  phone: string;
  email?: string;
  serviceType: string;
  propertyConfig?: string;
  locationBudget?: string;
  notes?: string;
}) {
  const { data, error } = await supabaseAdmin
    .from('queries')
    .insert([
      {
        full_name: payload.fullName,
        phone: payload.phone,
        email: payload.email || null,
        service: payload.serviceType,
        city: payload.locationBudget || null,
        property_config: payload.propertyConfig || null,
        project_details: payload.notes || null,
        status: 'New',
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}
