import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://fqgatjbsbwdpxbsdthlj.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxZ2F0amJzYndkcHhic2R0aGxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3NzY3NjEsImV4cCI6MjA3NDM1Mjc2MX0.BXttTDZ7Xy--0WOJMtj_cYM68RXU_eGcJqS31QvOPJ8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
