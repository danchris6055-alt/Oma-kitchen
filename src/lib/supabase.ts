import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://jwhgpxxeidtnuywytfhq.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3aGdweHhlaWR0bnV5d3l0ZmhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MjAzMjAsImV4cCI6MjExMzA5NjMyMH0.LeS8gLCEmd_7xSRQaY2MIxbP1fKIsgesU4vy1FxJDgI';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-project.supabase.co' &&
  supabaseAnonKey !== 'your-anon-key'
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
