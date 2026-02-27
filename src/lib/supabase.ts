import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Check if Supabase is properly configured with real credentials
export const isSupabaseConfigured =
    supabaseUrl.startsWith('https://') && supabaseAnonKey.length > 20;

// Create client only if configured — otherwise provide a safe no-op client
let _supabase: SupabaseClient | null = null;

if (isSupabaseConfigured) {
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// Export a proxy that silently returns empty data when Supabase isn't configured
export const supabase = _supabase ?? createSafeClient();

function createSafeClient(): SupabaseClient {
    // Return a mock-like object that won't crash the app
    const emptyResponse = { data: null, error: null, count: null };
    const chainable: any = {
        select: () => chainable,
        insert: () => Promise.resolve(emptyResponse),
        update: () => chainable,
        delete: () => chainable,
        eq: () => chainable,
        order: () => chainable,
        limit: () => chainable,
        single: () => Promise.resolve(emptyResponse),
        then: (resolve: any) => resolve(emptyResponse),
    };

    const storage = {
        from: () => ({
            upload: () => Promise.resolve({ data: null, error: { message: 'Supabase não configurado' } }),
            getPublicUrl: () => ({ data: { publicUrl: '' } }),
            remove: () => Promise.resolve({ data: null, error: null }),
        }),
    };

    return {
        from: () => chainable,
        storage,
        auth: {
            signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Supabase não configurado' } }),
            signOut: () => Promise.resolve({ error: null }),
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        },
    } as unknown as SupabaseClient;
}
