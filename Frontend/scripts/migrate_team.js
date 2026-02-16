
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const logFile = path.join(__dirname, 'migration_log.txt');
function log(msg) {
    const timestamp = new Date().toISOString();
    const logMsg = `[${timestamp}] ${msg}\n`;
    console.log(msg);
    fs.appendFileSync(logFile, logMsg);
}

const teamMembers = [
    // --- FOUNDER ---
    { name: 'Abdul Munaf', role: 'Founder & Director', category: 'director', region: 'mumbai', team_type: 'Mumbai', imageFile: 'abdul-munaf.jpg', bio: 'Founder of Gully Classes Foundation.', display_order: 1 },

    // --- ADVISORY BOARD ---
    { name: 'Abdul Kareem', role: 'Advisory Board Member', category: 'advisory', region: 'mumbai', team_type: 'Advisory', imageFile: 'abdul-kareem-advisory.png', bio: 'Advisor.', display_order: 10 },
    { name: 'Dr. Pradeep Kaur', role: 'Advisory Board Member', category: 'advisory', region: 'mumbai', team_type: 'Advisory', imageFile: 'dr-pradeep-kaur.jpg', bio: 'Advisor.', display_order: 11 },

    // --- MUMBAI CORE TEAM ---
    { name: 'Gurudatt Rao', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'gurudatt-rao.png', bio: 'Core team member.', display_order: 20 },
    { name: 'Majid Khan', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'majid-khan.png', bio: 'Core team member.', display_order: 21 },
    { name: 'Uzair Shaikh', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'uzair-shaikh.png', bio: 'Core team member.', display_order: 22 },
    { name: 'Vikas Chinchkar', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'vikas-chinchkar.png', bio: 'Core team member.', display_order: 23 },
    { name: 'Raza Nagori', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'raza-nagori.png', bio: 'Core team member.', display_order: 25 },
    { name: 'Soban Nagori', role: 'Core Team Member', category: 'core', region: 'mumbai', team_type: 'Mumbai', imageFile: 'soban-nagori-final.png', bio: 'Core team member.', display_order: 26 },

    // --- MUMBAI VOLUNTEERS ---
    { name: 'Sajid Khan', role: 'Volunteer', category: 'volunteer', region: 'mumbai', team_type: 'Mumbai', imageFile: 'sajid-khan.jpg', bio: 'Volunteer.', display_order: 30 },
    { name: 'Mira Sayyed', role: 'Volunteer', category: 'volunteer', region: 'mumbai', team_type: 'Mumbai', imageFile: 'volunteer-mira-aligned.jpg', bio: 'Volunteer.', display_order: 31 },
    { name: 'Ziya Sayyed', role: 'Volunteer', category: 'volunteer', region: 'mumbai', team_type: 'Mumbai', imageFile: 'ziya-sayyed.png', bio: 'Volunteer.', display_order: 33 },

    // --- RAJASTHAN TEAM ---
    { name: 'Conen Raza', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'conen-raza.jpg', bio: 'Rajasthan core team.', display_order: 40 },
    { name: 'Veerpat Sharma', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'veerpat-sharma.png', bio: 'Rajasthan core team.', display_order: 41 },
    { name: 'Kishor Jaiswar', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'kishor-jaiswar.png', bio: 'Rajasthan core team.', display_order: 42 },
    { name: 'Abu Talha Baliwala', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'abu-talha-baliwala.png', bio: 'Rajasthan core team.', display_order: 43 },
    { name: 'Abdul Hakim', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'abdul-hakim-final.png', bio: 'Rajasthan core team.', display_order: 44 },
    { name: 'Arfat Idrisi', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'arfat-idrisi.png', bio: 'Rajasthan core team.', display_order: 45 },
    { name: 'Junaid Idrisi', role: 'Core Team Member', category: 'core', region: 'rajasthan', team_type: 'Rajasthan', imageFile: 'junaid-idrisi.png', bio: 'Rajasthan core team.', display_order: 46 },
];

async function migrate() {
    log('Starting migration...');

    // 1. Create Bucket
    const { data: bucketData, error: bucketError } = await supabase.storage.createBucket('team-photos', {
        public: true,
        fileSizeLimit: 5242880,
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg']
    });

    if (bucketError) {
        if (bucketError.message.includes('already exists') || bucketError.statusCode === '409' || bucketError.status === 400) {
            log('Bucket "team-photos" likely already exists (ignoring 400 error).');
        } else {
            log(`Error creating bucket: ${JSON.stringify(bucketError)}`);
        }
    } else {
        log('Created bucket "team-photos".');
    }

    // 2. Loop and process
    for (const member of teamMembers) {
        log(`Processing ${member.name}...`);

        let photoUrl = '';
        const assetPath = path.join(__dirname, '../src/assets', member.imageFile);

        if (fs.existsSync(assetPath)) {
            const fileName = member.imageFile;
            const fileBuffer = fs.readFileSync(assetPath);

            // Upload with upsert
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('team-photos')
                .upload(fileName, fileBuffer, {
                    contentType: member.imageFile.endsWith('.png') ? 'image/png' : 'image/jpeg',
                    upsert: true
                });

            if (uploadError) {
                log(`Error uploading ${fileName}: ${JSON.stringify(uploadError)}`);
                if (uploadError.statusCode === '403') {
                    log('Permission denied (403). Proceeding with DB insert (image will be missing).');
                }
            } else {
                log(`Uploaded ${fileName}`);
                const { data: urlData } = supabase.storage
                    .from('team-photos')
                    .getPublicUrl(fileName);
                photoUrl = urlData.publicUrl;
                log(`Generated URL: ${photoUrl}`);
            }

            // 3. Upsert to DB
            const { data: existing, error: fetchError } = await supabase
                .from('team_members')
                .select('id')
                .eq('name', member.name)
                .maybeSingle();

            if (fetchError) {
                log(`Error fetching existing member ${member.name}: ${JSON.stringify(fetchError)}`);
            } else {
                const payload = {
                    name: member.name,
                    role: member.role,
                    category: member.category,
                    region: member.region,
                    team_type: member.team_type,
                    photo_url: photoUrl,
                    image_url: photoUrl,
                    bio: member.bio,
                    display_order: member.display_order
                };

                if (existing) {
                    log(`Updating existing record for ${member.name} (id: ${existing.id})...`);
                    const { error: updateError } = await supabase
                        .from('team_members')
                        .update(payload)
                        .eq('id', existing.id);
                    if (updateError) log(`Error updating DB: ${JSON.stringify(updateError)}`);
                    else log(`Successfully updated DB for ${member.name}`);
                } else {
                    log(`Inserting new record for ${member.name}...`);
                    const { error: insertError } = await supabase
                        .from('team_members')
                        .insert([payload]);
                    if (insertError) log(`Error inserting into DB: ${JSON.stringify(insertError)}`);
                    else log(`Successfully inserted into DB for ${member.name}`);
                }
            }
        } else {
            log(`File not found: ${assetPath}`);
        }
    }
    log('Migration completed.');
}

migrate();
