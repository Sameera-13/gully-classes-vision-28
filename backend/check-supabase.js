import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables correctly for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("--------------------------------------------------");
console.log("Supabase Connection Check");
console.log("--------------------------------------------------");

if (!supabaseUrl || !supabaseKey) {
    console.error("❌ ERROR: Missing Supabase URL or Key in .env file.");
    console.error("   Please ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.");
    process.exit(1);
}

console.log(`URL: ${supabaseUrl}`);
// Show only first few chars of key for security
console.log(`Key: ${supabaseKey.substring(0, 10)}...`);

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkConnection() {
    try {
        console.log("\nAttempting to connect...");

        // Use a simple query that should always work if connected, even if table empty
        // We'll try to list buckets if possible, or just a simple query.
        // Let's try to query a known table 'team_members' with loop 0.
        const { count, error } = await supabase
            .from('team_members')
            .select('*', { count: 'exact', head: true });

        if (error) {
            console.error("❌ Connection failed or Table Access Error:");
            console.error(error);
        } else {
            console.log("✅ SUCCESS: Connected to Supabase!");
            console.log(`   Table 'team_members' is accessible. Row count: ${count}`);
        }
    } catch (err) {
        console.error("❌ EXCEPTION: Connection failed unexpectedly.");
        console.error(err);
    }
}

checkConnection();
