const env = {
    SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL as string || '',
    SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY as string || '',
};

export default env;
