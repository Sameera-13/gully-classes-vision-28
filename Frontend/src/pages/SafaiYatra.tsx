import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/safai-yatra/HeroSection";
import AboutSection from "@/components/safai-yatra/AboutSection";
import ImpactStats from "@/components/safai-yatra/ImpactStats";
import SafaiJourneyTimeline from "@/components/safai-yatra/SafaiJourneyTimeline";
import SafaiJourneyMap from "@/components/safai-yatra/SafaiJourneyMap";
import CommunityPartnership from "@/components/safai-yatra/CommunityPartnership";
import ImpactAwards from "@/components/safai-yatra/ImpactAwards";
import PartnersGrid from "@/components/safai-yatra/PartnersGrid";
import InfluencersGrid from "@/components/safai-yatra/InfluencersGrid";
import LiveTracker from "@/components/safai-yatra/LiveTracker";
import JourneyGallery from "@/components/safai-yatra/JourneyGallery";
import GetInvolved from "@/components/safai-yatra/GetInvolved";
import CampaignFooter from "@/components/safai-yatra/CampaignFooter";
import StickyProgress from "@/components/safai-yatra/StickyProgress";

const SafaiYatra = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Helmet>
                <title>Safai Yatra | Gully Classes Foundation</title>
                <meta
                    name="description"
                    content="Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups."
                />
            </Helmet>

            <Header />

            <main className="flex-1 overflow-hidden relative">
                <HeroSection />
                <StickyProgress />
                <AboutSection />
                <ImpactStats />
                <SafaiJourneyTimeline />
                <CommunityPartnership />
                <SafaiJourneyMap />
                <ImpactAwards />
                <InfluencersGrid />
                <PartnersGrid />
                <LiveTracker />
                <JourneyGallery />
                <GetInvolved />
                <CampaignFooter />
            </main>

            <Footer />
        </div>
    );
};

export default SafaiYatra;
