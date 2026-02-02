const SUPABASE_URL = 'https://fszobatgmftszetzykrt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_-W7GHIxQW1bnP-4w0cc43w_2W_9f3OY';

// Inicializar el cliente globalmente
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
