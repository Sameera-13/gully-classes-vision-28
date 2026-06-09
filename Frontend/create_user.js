import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://hxjtfwdxxhlwixbgygit.supabase.co', 'sb_publishable_bByrbb1kk4awxWiTD_ieJw_VozsN1Jz');

async function createUser() {
    console.log("Creating user...");
    const { data, error } = await supabase.auth.signUp({
        email: 'sameera.chauhan.13@gmail.com',
        password: '12345678'
    });
    console.log("Data:", data);
    console.log("Error:", error);
}

createUser();
