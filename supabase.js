
const SUPABASE_URL =
    "https://tbnperozrzkohnbrbfhz.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_mdG9ZnXI4WQIZ-MLy4szUQ_Jy076zUI";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const BUCKET_NAME = "BloomMe";

async function connectSupabase() {

    const { data, error } = await db.auth.getSession();

    if (error) {
        throw error;
    }

    if (data.session) {
        return data.session.user;
    }

    const result = await db.auth.signInAnonymously();

    if (result.error) {
        throw result.error;
    }

    console.log("Supabase connected successfully");

    return result.data.user;
}
