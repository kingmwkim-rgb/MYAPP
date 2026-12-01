import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rehfeduxhfqrtjdwoezb.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_R4bw57HcY6ybspiIoX_M3g_3gXS1Cgh';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface Listing {
  id: string;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string | null;
  image_url: string;
  created_at: string;
}

export interface NewListingInput {
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string | null;
  image_url: string;
}
