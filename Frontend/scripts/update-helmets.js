import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pagesDir = path.resolve(__dirname, '../src/pages');

// Map of routes to their proper URLs
const routeUrls = {
    'Index.tsx': 'https://www.gcfindia.in/',
    'SafaiYatra.tsx': 'https://www.gcfindia.in/safai-yatra',
    'SafaiYatraRegister.tsx': 'https://www.gcfindia.in/safai-yatra/register',
    'Zakat.tsx': 'https://www.gcfindia.in/zakat',
    'About.tsx': 'https://www.gcfindia.in/about',
    'Blog.tsx': 'https://www.gcfindia.in/blog'
};

const images = {
    'SafaiYatra.tsx': 'https://www.gcfindia.in/safai-yatra-preview.png',
    'SafaiYatraRegister.tsx': 'https://www.gcfindia.in/og-image.png',
    'default': 'https://www.gcfindia.in/og-image.png'
};

const defaultTitle = 'Gully Classes Foundation';

function enforceHelmets() {
    ['Index.tsx', 'SafaiYatra.tsx', 'SafaiYatraRegister.tsx', 'Zakat.tsx', 'About.tsx', 'Blog.tsx'].forEach(file => {
        const filePath = path.join(pagesDir, file);
        if(!fs.existsSync(filePath)) return;
        
        let content = fs.readFileSync(filePath, 'utf8');

        // Fix all URLs before parsing
        content = content.replace(/content="\/og-image\.png"/g, 'content="https://www.gcfindia.in/og-image.png"');
        content = content.replace(/content="\/safai-yatra-preview\.png"/g, 'content="https://www.gcfindia.in/safai-yatra-preview.png"');
        
        const helmetMatch = content.match(/<Helmet>([\s\S]*?)<\/Helmet>/i);
        if(helmetMatch) {
            let inner = helmetMatch[1];
            const url = routeUrls[file];
            const image = images[file] || images['default'];
            
            // Function to ensure tag exists with the right value
            const ensureTag = (attr, name, contentStr) => {
                const regex = new RegExp(`<meta[^>]*?${attr}=['"]${name}['"][^>]*?>`, 'gmi');
                if(!inner.match(regex)) {
                    inner += `\n                <meta ${attr}="${name}" content="${contentStr}" />`;
                } else {
                    // Update existing to have right absolute URL
                    inner = inner.replace(regex, `<meta ${attr}="${name}" content="${contentStr}" />`);
                }
            };
            
            // Also Description logic
            const descRegex = /<meta[^>]*?name="description"[^>]*?content="([^"]*)"[^>]*?>/i;
            const dMatch = inner.match(descRegex);
            const desc = dMatch ? dMatch[1] : '';

            // Add twitter:title if missing
            const ogTitleRegex = /<title>([^<]+)<\/title>/i;
            const tMatch = inner.match(ogTitleRegex);
            const title = tMatch ? tMatch[1] : defaultTitle;
            
            ensureTag('property', 'og:url', url);
            ensureTag('property', 'og:type', 'website');
            ensureTag('property', 'og:site_name', 'Gully Classes Foundation');
            ensureTag('name', 'twitter:card', 'summary_large_image');
            ensureTag('property', 'og:image', image);
            ensureTag('name', 'twitter:image', image);
            ensureTag('property', 'og:title', title);
            ensureTag('name', 'twitter:title', title);
            
            if(desc) {
                ensureTag('property', 'og:description', desc);
                ensureTag('name', 'twitter:description', desc);
            }
            
            // Ensure canonical link exists
            if (!inner.match(/<link[^>]*?rel="canonical"[^>]*?>/i)) {
                inner += `\n                <link rel="canonical" href="${url}" />`;
            } else {
                inner = inner.replace(/<link[^>]*?rel="canonical"[^>]*?>/i, `<link rel="canonical" href="${url}" />`);
            }

            // Put it all back together
            content = content.replace(/<Helmet>([\s\S]*?)<\/Helmet>/i, `<Helmet>${inner}\n            </Helmet>`);
            
            fs.writeFileSync(filePath, content);
            console.log(`Updated Helmet in ${file}`);
        }
    });

    // Also update index.html to reflect standard tags
    const indexPath = path.resolve(__dirname, '../index.html');
    if(fs.existsSync(indexPath)) {
        let rootHtml = fs.readFileSync(indexPath, 'utf8');
        rootHtml = rootHtml.replace(/content="\/og-image\.png"/g, 'content="https://www.gcfindia.in/og-image.png"');
        fs.writeFileSync(indexPath, rootHtml);
        console.log("Updated root index.html");
    }
}

enforceHelmets();
