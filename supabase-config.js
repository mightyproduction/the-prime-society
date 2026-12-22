
window.SUPABASE_URL = "https://shcmvscstwatkbrssmpy.supabase.co";

window.SUPABASE_PUBLISHABLE_KEY =
"PASTE_YOUR_PUBLISHABLE_KEY_HERE";

window.supabaseClient = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_PUBLISHABLE_KEY
);
