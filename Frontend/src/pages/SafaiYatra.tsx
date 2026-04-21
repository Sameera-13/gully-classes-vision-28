import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import safaiYatraPreview from "@/assets/preview image.jpeg";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/safai-yatra/HeroSection";
import AboutSection from "@/components/safai-yatra/AboutSection";
import ImpactStats from "@/components/safai-yatra/ImpactStats";
import SafaiJourneyTimeline from "@/components/safai-yatra/SafaiJourneyTimeline";
import SafaiJourneyMap from "@/components/safai-yatra/SafaiJourneyMap";
import CommunityPartnership from "@/components/safai-yatra/CommunityPartnership";
import ImpactAwards from "@/components/safai-yatra/ImpactAwards";
import PartnersGrid from "@/components/safai-yatra/PartnersGrid";
import CommunityPartner from "@/components/safai-yatra/CommunityPartner";
import SchoolPartner from "@/components/safai-yatra/SchoolPartner";
import InfluencersGrid from "@/components/safai-yatra/InfluencersGrid";
import InitiativeSection from "@/components/safai-yatra/InitiativeSection";
import LiveTracker from "@/components/safai-yatra/LiveTracker";
import JourneyGallery from "@/components/safai-yatra/JourneyGallery";
import GetInvolved from "@/components/safai-yatra/GetInvolved";
import CampaignFooter from "@/components/safai-yatra/CampaignFooter";
import StickyProgress from "@/components/safai-yatra/StickyProgress";
import LatestAction from "@/components/safai-yatra/LatestAction";
import { FloatingWhatsAppButton } from "@/components/safai-yatra/FloatingWhatsAppButton";
import { FloatingInstagramButton } from "@/components/safai-yatra/FloatingInstagramButton";

const SafaiYatra = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Helmet>
                <title>Safai Yatra - Environmental Movement | Gully Classes Foundation</title>
                <meta
                    name="description"
                    content="Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups in Mumbai."
                />
                <meta name="keywords" content="Safai Yatra 2026, Mumbai Cleanup, Beach Cleanup Mumbai, Environmental Movement, NGO Cleanup Drive" />
                <link rel="canonical" href="https://www.gcfindia.in/safai-yatra" />
                <meta property="og:title" content="Safai Yatra - Environmental Movement | Gully Classes Foundation" />
                <meta property="og:description" content="Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups in Mumbai." />
                <meta property="og:site_name" content="Gully Classes Foundation" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.gcfindia.in/safai-yatra" />
                <meta property="og:image" content={`https://www.gcfindia.in${safaiYatraPreview}`} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@gullyclasses" />
                <meta name="twitter:title" content="Safai Yatra - Environmental Movement | Gully Classes Foundation" />
                <meta name="twitter:description" content="Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups in Mumbai." />
                <meta name="twitter:image" content={`https://www.gcfindia.in${safaiYatraPreview}`} />
                <script type="application/ld+json">
                    {`
                        {
                            "@context": "https://schema.org",
                            "@type": "Event",
                            "name": "Safai Yatra 2026",
                            "startDate": "2026-05-01T08:00",
                            "endDate": "2026-05-22T14:00",
                            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                            "eventStatus": "https://schema.org/EventScheduled",
                            "location": {
                                "@type": "Place",
                                "name": "Mumbai, Navi Mumbai, and Thane",
                                "address": {
                                    "@type": "PostalAddress",
                                    "addressLocality": "Mumbai",
                                    "addressRegion": "Maharashtra",
                                    "addressCountry": "IN"
                                }
                            },
                            "description": "Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups.",
                            "organizer": {
                                "@type": "Organization",
                                "name": "Gully Classes Foundation",
                                "url": "https://www.gcfindia.in"
                            }
                        }
                    `}
                </script>
            
            </Helmet>

            <Header />

            <main className="flex-1 overflow-hidden relative">
                <h1 className="sr-only">Safai Yatra - Environmental Movement</h1>
                <HeroSection />

                <StickyProgress />
                <AboutSection />
                <ImpactStats />
                <SafaiJourneyTimeline />
                <CommunityPartnership />
                <SafaiJourneyMap />
                <ImpactAwards />
                <InfluencersGrid />
                <InitiativeSection />
                <PartnersGrid />
                <CommunityPartner />
                <SchoolPartner />
                <LiveTracker />
                <JourneyGallery />
                <GetInvolved />
                <CampaignFooter />
                <FloatingWhatsAppButton />
                <FloatingInstagramButton />
            </main>

            <Footer />
        </div>
    );
};

export default SafaiYatra;
