import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ntnawpadpqcbsvftddcd.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50bmF3cGFkcHFjYnN2ZnRkZGNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyNDA4MzMsImV4cCI6MjA3MDgxNjgzM30.wp-G6-OMfFdD7X4dlLCctTli2sB0DenJw6bzhTcQRBo';

// Create and export the Supabase client.
// It's safe to expose the anon key in a browser environment.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
