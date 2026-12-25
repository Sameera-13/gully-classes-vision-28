import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Supabase credentials not found in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const DOMAIN = 'https://www.gcfindia.in';

// Static routes required by the user
const staticRoutes = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/about', priority: '0.8', changefreq: 'monthly' },
  { url: '/our-work', priority: '0.8', changefreq: 'monthly' },
  { url: '/partners', priority: '0.8', changefreq: 'monthly' },
  { url: '/media-coverage', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog', priority: '0.8', changefreq: 'weekly' },
  { url: '/gallery', priority: '0.8', changefreq: 'monthly' },
  { url: '/get-involved', priority: '0.8', changefreq: 'monthly' },
  { url: '/safai-yatra', priority: '0.9', changefreq: 'weekly' },
  { url: '/zakat', priority: '0.9', changefreq: 'weekly' },
  { url: '/sadqah', priority: '0.9', changefreq: 'weekly' }
];

async function generateSitemap() {
  console.log('Generating sitemap...');
  
  try {
    // Fetch published blog posts
    let posts = [];
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('slug, updated_at')
        .eq('status', 'published');

      if (error) {
        console.warn('Notice: Could not fetch blog posts from Supabase (continuing with static routes):', error.message);
      } else {
        posts = data || [];
      }
    } catch (err) {
      console.warn('Notice: Error connecting to Supabase for blog posts:', err.message);
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Add static routes
    for (const route of staticRoutes) {
      xml += `  <url>\n`;
      xml += `    <loc>${DOMAIN}${route.url}</loc>\n`;
      xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
      xml += `    <priority>${route.priority}</priority>\n`;
      xml += `  </url>\n`;
    }

    // Add dynamic blog posts
    if (posts && posts.length > 0) {
      for (const post of posts) {
        xml += `  <url>\n`;
        xml += `    <loc>${DOMAIN}/blog/${post.slug}</loc>\n`;
        // Format date to YYYY-MM-DD
        const date = post.updated_at ? new Date(post.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
        xml += `    <lastmod>${date}</lastmod>\n`;
        xml += `    <changefreq>monthly</changefreq>\n`;
        xml += `    <priority>0.7</priority>\n`;
        xml += `  </url>\n`;
      }
    }

    xml += `</urlset>`;

    // Write to public/sitemap.xml
    const publicDir = path.resolve(__dirname, '../public');
    const sitemapPath = path.join(publicDir, 'sitemap.xml');
    
    fs.writeFileSync(sitemapPath, xml, 'utf8');
    console.log(`Sitemap successfully generated at ${sitemapPath}`);

  } catch (err) {
    console.error('Failed to generate sitemap:', err);
    process.exit(1);
  }
}

generateSitemap();
