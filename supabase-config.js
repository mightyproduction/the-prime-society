
window.SUPABASE_URL = "PASTE_YOUR_PROJECT_URL_HERE";

window.SUPABASE_PUBLISHABLE_KEY =
"PASTE_YOUR_PUBLISHABLE_KEY_HERE";

window.supabaseClient = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_PUBLISHABLE_KEY
);
