import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/safai-yatra/HeroSection";
import AboutSection from "@/components/safai-yatra/AboutSection";
import ImpactStats from "@/components/safai-yatra/ImpactStats";
import LocationsMap from "@/components/safai-yatra/LocationsMap";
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
                    content="Join the Safai Yatra, a nationwide 22-day continuous beach cleanup campaign across 22 locations aiming for cleaner coastlines."
                />
            </Helmet>

            <Header />

            <main className="flex-1 overflow-hidden relative pt-20"> {/* pt-20 to account for fixed navbar */}
                <StickyProgress />
                <HeroSection />
                <AboutSection />
                <ImpactStats />
                <LocationsMap />
                <PartnersGrid />
                <InfluencersGrid />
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
