
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
// We need the SERVICE ROLE KEY to bypass RLS for uploads/updates
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error('Error: Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.');
    console.error('Please provide SUPABASE_SERVICE_ROLE_KEY when running the script.');
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const ASSETS_DIR = path.join(__dirname, '..', 'src', 'assets');

// Mapping: Database Name -> Filename
// Note: Names must match exactly what is in the 'team_members' table.
// If names in DB differ, we might need to fetch them first to fuzzy match, but let's try exact matches.
const IMAGE_MAPPING = {
    'Abdul Hakim': 'abdul-hakim-final-v2.png',
    'Abdul Munaf': 'abdul-munaf-new-full.png', // Founder
    'Abdul Kareem': 'abdul-kareem-advisory.png',
    'Abu Talha Baliwala': 'abu-talha-baliwala.png',
    'Arfat Idrisi': 'arfat-idrisi.png',
    'Conen Raza': 'conen-raza-final.png',
    'Dr. Pradeep Kaur': 'dr-pradeep-kaur.jpg',
    'Gayatri Shinde': 'gayatri-shinde-final.png',
    'Gurudatt Rao': 'gurudatt-rao.png',
    'Jubair Nagori': 'jubair-nagori.png',
    'Junaid Idrisi': 'junaid-idrisi.png',
    'Kishor Jaiswar': 'kishor-jaiswar.png',
    'Majid Khan': 'majid-khan-final.png',
    'Mira Sayyed': 'mira-sayyed-director.png',
    'Nilam Gawli': 'nilam-gawli.png',
    'Raza Nagori': 'raza-nagori.png',
    'Sajid Khan': 'sajid-khan.jpg',
    'Soban Nagori': 'soban-nagori-final-v2.png',
    'Uzair Shaikh': 'uzair-shaikh.png',
    'Veerpat Sharma': 'veerpat-sharma.png',
    'Vikas Chinchkar': 'vikas-chinchkar.png',
    'Ziya Sayyed': 'ziya-sayyed.png',
    // Add variations if names in DB are slightly different (e.g., "Mr. Abdul Hakim")
};

async function uploadImage(name, filename) {
    const filePath = path.join(ASSETS_DIR, filename);
    if (!fs.existsSync(filePath)) {
        console.warn(`[WARN] File not found for ${name}: ${filename}`);
        return null;
    }

    try {
        const fileContent = fs.readFileSync(filePath);
        const storagePath = `${filename}`; // Keep filename simple

        // 1. Upload to Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('team-photos')
            .upload(storagePath, fileContent, {
                contentType: 'image/png', // Auto-detection would be better but simple for now
                upsert: true
            });

        if (uploadError) {
            console.error(`[ERROR] Failed to upload ${filename}:`, uploadError.message);
            return null;
        }

        // 2. Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('team-photos')
            .getPublicUrl(storagePath);

        console.log(`[SUCCESS] Uploaded ${filename} -> ${publicUrl}`);
        return publicUrl;

    } catch (err) {
        console.error(`[ERROR] Exception uploading ${filename}:`, err);
        return null;
    }
}

async function updateMember(name, imageUrl) {
    if (!imageUrl) return;

    // We use ilike for case-insensitive matching on name
    const { data, error } = await supabase
        .from('team_members')
        .update({ image_url: imageUrl })
        .ilike('name', `%${name}%`)
        .select();

    if (error) {
        console.error(`[ERROR] Failed to update DB for ${name}:`, error.message);
    } else if (data.length === 0) {
        console.warn(`[WARN] No team member found in DB matching name: ${name}`);
    } else {
        console.log(`[SUCCESS] Updated DB for ${name} (Matched: ${data[0].name})`);
    }
}

async function main() {
    console.log('Starting Team Image Upload...');

    for (const [name, filename] of Object.entries(IMAGE_MAPPING)) {
        console.log(`Processing ${name}...`);
        const publicUrl = await uploadImage(name, filename);
        if (publicUrl) {
            await updateMember(name, publicUrl);
        }
    }

    console.log('Done!');
}

main();
