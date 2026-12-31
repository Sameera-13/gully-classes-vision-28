import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, '../dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

const metaConfigs = [
    {
        route: '/',
        title: 'Gully Classes Foundation | Education & Community Empowerment in Mumbai',
        description: "Providing free quality education to underprivileged children in urban slums, empowering them with knowledge and skills for a better future in Mumbai.",
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/'
    },
    {
        route: '/safai-yatra',
        title: 'Safai Yatra - Environmental Movement | Gully Classes Foundation',
        description: 'Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups in Mumbai.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/safai-yatra'
    },
    {
        route: '/safai-yatra/register',
        title: 'Register for Safai Yatra | Gully Classes Foundation',
        description: 'Register as a volunteer for the Safai Yatra environmental movement. Join the journey for a cleaner Mumbai, Navi Mumbai, and Thane.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/safai-yatra/register'
    },
    {
        route: '/zakat',
        title: 'Where to Pay Zakat in Mumbai | Safaiyatra 2026 | Gully Classes Foundation',
        description: 'Pay Zakat in Mumbai for Safaiyatra 2026. Trusted Zakat NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Zakat al-Mal online securely.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/zakat'
    },
    {
        route: '/sadqah',
        title: 'Where to Pay Sadaqah in Mumbai | Gully Classes Foundation',
        description: 'Pay Sadaqah in Mumbai for Safaiyatra 2026. Trusted Sadaqah NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Fidyah online securely.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/sadqah'
    },
    {
        route: '/about',
        title: 'About Us | Gully Classes Foundation',
        description: "Learn about Gully Classes Foundation's mission to empower underprivileged children through quality education, women empowerment, and environmental action in Mumbai.",
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/about'
    },
    {
        route: '/blog',
        title: 'Our Blog | Gully Classes Foundation',
        description: 'Read insights, stories, and updates from the ground at Gully Classes Foundation. Learn about our initiatives in education, community development, and more.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/blog'
    },
    {
        route: '/team',
        title: 'Our Team | Founder & Directors | Gully Classes Foundation',
        description: 'Meet the dedicated team, founders, and directors behind Gully Classes Foundation mission to empower underprivileged children in Mumbai.',
        image: 'https://www.gcfindia.in/authentic-share-v1.jpg',
        url: 'https://www.gcfindia.in/team'
    },
    {
        route: '/faq',
        title: 'Frequently Asked Questions (FAQ) | Gully Classes Foundation',
        description: 'Find answers to common questions about Gully Classes Foundation, our educational programmes, volunteering, internships, and community initiatives.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/faq'
    },
    {
        route: '/fundraiser',
        title: 'Fundraiser & Donor Transparency | Gully Classes Foundation',
        description: 'Together, we can make a difference. Explore Gully Classes Foundation verified fundraiser progress, donor wall, active campaigns, and transparency reports.',
        image: 'https://www.gcfindia.in/authentic-share-v2.jpg',
        url: 'https://www.gcfindia.in/fundraiser'
    }
];

function generateMetaPages() {
    if (!fs.existsSync(INDEX_HTML)) {
        console.warn('dist/index.html not found. Make sure to run this script after the build.');
        return;
    }

    const originalHtml = fs.readFileSync(INDEX_HTML, 'utf8');

    for (const config of metaConfigs) {
        let newHtml = originalHtml;

        // Replace Title securely
        newHtml = newHtml.replace(/<title>.*?<\/title>/gi, `<title>${config.title}</title>`);
        
        // Property regex to replace meta tags globally without relying on specific formatting or order
        const replaceMetaStr = (patternType, name, newContent) => {
            const attrType = patternType === 'property' ? 'property' : 'name';
            const regex = new RegExp(`<meta[^>]*?${attrType}=['"]${name}['"][^>]*?>`, 'gmi');
            if (newHtml.match(regex)) {
                newHtml = newHtml.replace(regex, `<meta ${attrType}="${name}" content="${newContent}" />`);
            } else {
                newHtml = newHtml.replace('</head>', `  <meta ${attrType}="${name}" content="${newContent}" />\n</head>`);
            }
        };

        replaceMetaStr('property', 'og:title', config.title);
        replaceMetaStr('name', 'twitter:title', config.title);

        replaceMetaStr('name', 'description', config.description);
        replaceMetaStr('property', 'og:description', config.description);
        replaceMetaStr('name', 'twitter:description', config.description);

        replaceMetaStr('property', 'og:image', config.image);
        replaceMetaStr('name', 'twitter:image', config.image);

        replaceMetaStr('property', 'og:url', config.url);
        replaceMetaStr('property', 'og:type', 'website');
        replaceMetaStr('property', 'og:site_name', 'Gully Classes Foundation');
        replaceMetaStr('name', 'twitter:card', 'summary_large_image');
        
        const canRegex = /<link[^>]*?rel=['"]canonical['"][^>]*?>/gmi;
        if (newHtml.match(canRegex)) {
            newHtml = newHtml.replace(canRegex, `<link rel="canonical" href="${config.url}" />`);
        } else {
            newHtml = newHtml.replace('</head>', `  <link rel="canonical" href="${config.url}" />\n</head>`);
        }

        // Create directory if it doesn't exist
        const isRoot = config.route === '/';
        const targetDir = isRoot ? DIST_DIR : path.join(DIST_DIR, config.route.substring(1));
        
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const targetFile = path.join(targetDir, 'index.html');
        fs.writeFileSync(targetFile, newHtml, 'utf8');
        console.log(`Successfully generated SEO-optimized directory index for ${config.route} at ${targetFile}`);

        // For Vercel Clean URLs / trailing slash fallback
        if (!isRoot) {
            const routeParts = config.route.substring(1).split('/');
            if (routeParts.length === 1) {
                const fallbackFile = path.join(DIST_DIR, `${routeParts[0]}.html`);
                fs.writeFileSync(fallbackFile, newHtml, 'utf8');
                console.log(`Successfully generated SEO-optimized HTML file for ${config.route} at ${fallbackFile}`);
            } else {
                const fallbackDir = path.join(DIST_DIR, routeParts.slice(0, -1).join('/'));
                if (!fs.existsSync(fallbackDir)) {
                    fs.mkdirSync(fallbackDir, { recursive: true });
                }
                const fallbackFile = path.join(fallbackDir, `${routeParts[routeParts.length - 1]}.html`);
                fs.writeFileSync(fallbackFile, newHtml, 'utf8');
                console.log(`Successfully generated SEO-optimized HTML file for ${config.route} at ${fallbackFile}`);
            }
        }
    }
}

generateMetaPages();
