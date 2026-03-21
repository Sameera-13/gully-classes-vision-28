import { Layout } from "@/components/layout/Layout";
import { ZakatHero } from "@/components/zakat/ZakatHero";
import { ZakatTracker } from "@/components/zakat/ZakatTracker";
import { ZakatAboutFund } from "@/components/zakat/ZakatAboutFund";
import { ZakatStats } from "@/components/zakat/ZakatStats";
import { ZakatImpact } from "@/components/zakat/ZakatImpact";

import { ZakatJourney } from "@/components/zakat/ZakatJourney";
import { TransparencySection } from "@/components/zakat/TransparencySection";
import { ZakatTrust } from "@/components/zakat/ZakatTrust";
import { ZakatFAQ } from "@/components/zakat/ZakatFAQ";
import { ZakatSupport } from "@/components/zakat/ZakatSupport";
import { ZakatFooterCTA } from "@/components/zakat/ZakatFooterCTA";
import { FloatingDonateButton } from "@/components/zakat/FloatingDonateButton";
import { ZakatSEOContent } from "@/components/zakat/ZakatSEOContent";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

const Zakat = () => {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "NGO",
        "name": "Gully Classes Foundation",
        "alternateName": "GCF India",
        "url": "https://www.gcfindia.in/zakat",
        "logo": "https://www.gcfindia.in/logo.png",
        "description": "Trusted Zakat NGO in Mumbai providing education and community support in Andheri, Bandra, Kurla, and Dharavi.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Mumbai",
            "addressRegion": "Maharashtra",
            "addressCountry": "IN"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-9323263322",
            "contactType": "customer service",
            "email": "support@gcfindia.in"
        }
    };

    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Where can I pay Zakat in Mumbai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can pay Zakat at Gully Classes Foundation, a trusted NGO in Mumbai serving areas like Andheri, Bandra, Kurla, and Dharavi. We ensure 100% transparency and impact."
                }
            },
            {
                "@type": "Question",
                "name": "How is my Zakat used by Gully Classes Foundation?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Your Zakat is used primarily for the education of underprivileged children, digital literacy programs, and community support in the slum areas of Mumbai."
                }
            },
            {
                "@type": "Question",
                "name": "Can I pay Zakat online in Mumbai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can easily pay Zakat online through our secure payment gateway on the Gully Classes Foundation website. We provide instant receipts and 80G tax benefits."
                }
            }
        ]
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900"
        >
            <Helmet>
                <title>Where to Pay Zakat in Mumbai | Ramadan 2026 | Gully Classes Foundation</title>
                <meta name="description" content="Pay Zakat in Mumbai for Ramadan 2026. Trusted Zakat NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Zakat al-Mal online securely." />
                <meta name="keywords" content="Ramadan 2026 Mumbai, Zakat Donation Mumbai, Fitra Mumbai, Iftar Donation Mumbai, Feed the Fasting Mumbai, Ramadan Charity Mumbai, Best NGO for Zakat in Mumbai, Gully Classes Foundation" />
                <link rel="canonical" href="https://www.gcfindia.in/zakat" />
                <meta property="og:title" content="Where to Pay Zakat in Mumbai | Ramadan 2026 | Gully Classes Foundation" />
                <meta property="og:description" content="Pay Zakat in Mumbai for Ramadan 2026. Trusted Zakat NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Zakat al-Mal online securely." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.gcfindia.in/zakat" />
                <meta property="og:image" content="https://www.gcfindia.in/og-image.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Where to Pay Zakat in Mumbai | Ramadan 2026 | Gully Classes Foundation" />
                <meta name="twitter:description" content="Pay Zakat in Mumbai for Ramadan 2026. Trusted Zakat NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Zakat al-Mal online securely." />
                <meta name="twitter:image" content="https://www.gcfindia.in/og-image.png" />
                <script type="application/ld+json">
                    {JSON.stringify(jsonLd)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(faqJsonLd)}
                </script>
            
                <meta property="og:site_name" content="Gully Classes Foundation" />
            </Helmet>

            <Layout>
                <section id="visible-content">
                    <ZakatHero />
                    <ZakatStats />
                    <ZakatTracker />
                    <ZakatAboutFund />
                    <ZakatImpact />

                    <ZakatJourney />
                    <TransparencySection />
                    <ZakatTrust />
                    <ZakatFAQ />
                    <ZakatSupport />
                    <ZakatFooterCTA />
                </section>
                <ZakatSEOContent />
                <FloatingDonateButton />
            </Layout>
        </motion.div>
    );
};

export default Zakat;
