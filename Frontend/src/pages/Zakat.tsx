import { Layout } from "@/components/layout/Layout";
import { ZakatHero } from "@/components/zakat/ZakatHero";
import { ZakatTracker } from "@/components/zakat/ZakatTracker";
import { ZakatStats } from "@/components/zakat/ZakatStats";
import { ZakatCauses } from "@/components/zakat/ZakatCauses";

import { ZakatJourney } from "@/components/zakat/ZakatJourney";
import { TransparencySection } from "@/components/zakat/TransparencySection";
import { ZakatTrust } from "@/components/zakat/ZakatTrust";
import { ZakatFAQ } from "@/components/zakat/ZakatFAQ";
import { ZakatSupport } from "@/components/zakat/ZakatSupport";
import { ZakatFooterCTA } from "@/components/zakat/ZakatFooterCTA";
import { FloatingDonateButton } from "@/components/zakat/FloatingDonateButton";
import { motion } from "framer-motion";

const Zakat = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900"
        >
            <Layout>
                <ZakatHero />
                <ZakatStats />
                <ZakatTracker />
                <ZakatCauses />

                <ZakatJourney />
                <TransparencySection />
                <ZakatTrust />
                <ZakatFAQ />
                <ZakatSupport />
                <ZakatFooterCTA />
                <FloatingDonateButton />
            </Layout>
        </motion.div>
    );
};

export default Zakat;
