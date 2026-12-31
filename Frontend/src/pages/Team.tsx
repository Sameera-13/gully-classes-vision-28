import { Helmet } from "react-helmet-async";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
    Twitter,
    Linkedin,
    Instagram,
    Facebook,
    Heart
} from "lucide-react";
import { teamService, TeamMember, getImageUrl } from "@/services/teamService";
import vinodTilwani from "@/assets/vinod-tilwani-final-white.png";
import abdulRabRehmani from "@/assets/abdul-rab-rehmani.png";
import founder from "@/assets/founder-aligned-final.png";
// Placeholder for Majid Khan until the file is available
import majidKhan from "@/assets/majid-khan-cropped.png";
import neelamDirector from "@/assets/DSC_3264.jpg";
import gurudattRao from "@/assets/gurudatt-rao.png";
import razaNagori from "@/assets/raza-nagori.png";
import sobanNagori from "@/assets/soban-nagori-final-v3.png";
import sajidKhan from "@/assets/sajid-khan.jpg";
import miraSayyed from "@/assets/volunteer-mira-aligned.jpg";
import ziyaSayyed from "@/assets/ziya-sayyed.png";
import veerpatSharma from "@/assets/veerpat-sharma.png";
import kishorJaiswar from "@/assets/kishor-jaiswar.png";
import arfatIdrisi from "@/assets/arfat-idrisi.png";
import junaidIdrisi from "@/assets/junaid-idrisi.png";
import razaAnsari from "@/assets/raza-ansari.jpg";
import conenRaza from "@/assets/conen-raza-final.png";
import ashishPandey from "@/assets/ashish-pandey-professional.png";
import amanArbi from "@/assets/aman-arbi.png";
import armanNagori from "@/assets/arman-nagori.png";
import jubairNagori from "@/assets/jubair-nagori.png";
import saynaRehmani from "@/assets/sayna-Rehmani.jpg";
import nishaTayde from "@/assets/nisha-tayde.png";
import mehtabShaikh from "../assets/Mehtab-img.png";
import hussainShaikh from "../assets/Hussain-img.png";




// Donors are currently hardcoded
const donors = [
    {
        name: "Abdul Rab Rehmani",
        role: "Gold Donor",
        image: abdulRabRehmani,
        bio: "Helping us reach more children through generous contributions.",
        social: {},
    },
    {
        name: "CA Vinod Tilwani",
        role: "Silver Donor",
        image: vinodTilwani,
        bio: "Supporting our daily operations and student needs.",
        social: { linkedin: "https://www.linkedin.com/in/vinodtilwani/" },
    },
];

const TeamMemberCard = ({ member, index, variant = "default" }: { member: TeamMember, index: number, variant?: "default" | "compact" }) => {
    // Custom crop for Ashish Pandey to ensure professional shoulder-up look


    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border/50 flex flex-col h-full ${variant === "default" ? "" : "w-full"}`}
        >
            <div className="relative overflow-hidden aspect-[4/5] bg-muted">
                {(member.photo_url || member.image_url) ? (
                    <img
                        src={getImageUrl(member.photo_url || member.image_url)}
                        alt={member.name}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-500 object-top 
                            ${(member.name.includes('Ashish') || member.name.includes('Jubair') || member.name.includes('Sayna') || member.name.includes('Nisha') || member.name.includes('Mehtab') || member.name.includes('Hussain')) ? '' :

                                member.name.includes('Arman') ? 'scale-[1.05] group-hover:scale-100' :
                                    member.name.includes('Munaf') ? 'scale-[1.4] object-[center_25%] group-hover:scale-[1.5]' :
                                        member.name.includes('Soban') ? 'scale-[1.3] origin-[50%_15%] group-hover:scale-[1.4]' :
                                            'group-hover:scale-110'}`}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                        No Image
                    </div>
                )}

                {/* Social Overlay */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                    {member.social_linkedin && (
                        <a href={member.social_linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                    )}
                    {member.social_twitter && (
                        <a href={member.social_twitter} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    )}
                    {member.social_instagram && (
                        <a href={member.social_instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                            <Instagram className="w-5 h-5" />
                        </a>
                    )}
                    {member.social_facebook && (
                        <a href={member.social_facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                            <Facebook className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </div>

            <div className="p-5 text-center flex-grow flex flex-col justify-between">
                <h3 className="text-xl font-bold font-display text-foreground mb-1">
                    {member.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {member.bio}
                </p>
            </div>
        </motion.div>
    );
};

export default function Team() {
    const [activeTeam, setActiveTeam] = useState<"mumbai" | "rajasthan" | "young" | "advisory">("mumbai");
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const data = await teamService.getAllMembers();
                // Ensure we have an array
                setTeamMembers(data || []);
            } catch (error) {
                console.error("Failed to fetch team members", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMembers();
    }, []);

    // --- FILTERING LOGIC ---
    // Sort array just in case database sort didn't work (though it should)
    const sortedMembers = [...teamMembers].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

    // 1. MUMBAI TEAM
    const mumbaiTeam = sortedMembers.filter(m =>
        (m.team_type === 'Mumbai' || m.region === 'mumbai') &&
        !m.name.includes('Soban Nagori') &&
        !m.name.includes('Raza Nagori')
    );

    // Sub-groups within Mumbai
    let directors = mumbaiTeam.filter(m => m.category === 'director').map(d => {
        if (d.name === 'Abdul Munaf' || d.name.includes('Munaf')) {
            return { ...d, photo_url: undefined, image_url: founder };
        }
        return d;
    });

    // Manually add Abdul Munaf if not present in DB
    const munafExists = directors.find(d => d.name.toLowerCase().includes('munaf'));
    if (!munafExists) {
        directors.unshift({
            id: 'abdul-munaf-manual',
            name: 'Abdul Munaf',
            role: 'Founder & Director',
            category: 'director',
            region: 'mumbai',
            image_url: founder,
            bio: 'Every child carries dreams as big as the sky. Our job is simply to give them the tools to reach those dreams.',
            social_linkedin: '',
            social_twitter: '',
            social_instagram: '',
            social_facebook: '',
            display_order: 1
        } as TeamMember);
    }

    // Manually add Majid Khan if not present (or override if he is)
    const majidExists = directors.find(d => d.name.includes('Majid'));
    if (!majidExists) {
        directors.push({
            id: 'majid-khan-manual',
            name: 'Majid Khan',
            role: 'Director',
            category: 'director',
            region: 'mumbai',
            image_url: majidKhan,
            bio: 'Dedicated to driving our mission forward with strategic leadership.',
            social_linkedin: '',
            social_twitter: '',
            social_instagram: '',
            social_facebook: '',
            display_order: 2 // After Abdul Munaf
        } as TeamMember);
    } else {
        // If he exists in DB, ensure consistent image
        directors = directors.map(d => {
            if (d.name.includes('Majid')) {
                return { ...d, photo_url: undefined, image_url: majidKhan, role: 'Director' };
            }
            return d;
        });
    }

    // Manually add Nilam Gawli if not present (or override image/name/role if she is)
    const nilamExists = directors.find(d => {
        const lower = d.name.toLowerCase();
        return lower.includes('nilam') || lower.includes('neelam');
    });
    if (!nilamExists) {
        directors.push({
            id: 'nilam-gawli-manual',
            name: 'Nilam Gawli',
            role: 'Director',
            category: 'director',
            region: 'mumbai',
            image_url: neelamDirector,
            bio: 'Director at Gully Classes Foundation, dedicated to driving our mission forward with compassionate leadership.',
            social_linkedin: '',
            social_twitter: '',
            social_instagram: '',
            social_facebook: '',
            display_order: 2 // After Abdul Munaf, before Majid Khan
        } as TeamMember);
    } else {
        directors = directors.map(d => {
            const lower = d.name.toLowerCase();
            if (lower.includes('nilam') || lower.includes('neelam')) {
                return { ...d, name: 'Nilam Gawli', photo_url: undefined, image_url: neelamDirector, role: 'Director' };
            }
            return d;
        });
    }

    // Sort directors: Abdul Munaf -> Nilam Gawli -> Majid Khan
    const getDirectorRank = (name: string) => {
        const lower = name.toLowerCase();
        if (lower.includes('munaf')) return 1;
        if (lower.includes('nilam') || lower.includes('neelam')) return 2;
        if (lower.includes('majid')) return 3;
        return 4;
    };
    directors.sort((a, b) => getDirectorRank(a.name) - getDirectorRank(b.name));

    const mumbaiCore = mumbaiTeam.filter(m =>
        m.category === 'core' &&
        !m.name.includes('Majid') &&
        !m.name.includes('Gurudatt') &&
        !m.name.includes('Sajid') &&
        !m.name.includes('Mira') &&
        !m.name.includes('Ziya') &&
        !m.name.includes('Sayna') &&
        !m.name.includes('Nisha') &&
        !m.name.includes('Hussain')
    );

    // Manually add new Core Members (Sajid, Mira, Ziya)
    mumbaiCore.push(
        {
            id: 'sajid-khan-manual',
            name: 'Sajid Khan',
            role: 'Core Team Member',
            category: 'core',
            image_url: sajidKhan,
            bio: 'Dedicated core team member driving operations.',
            social_linkedin: '',
            display_order: 10
        } as TeamMember,
        {
            id: 'mira-sayyed-manual',
            name: 'Sayyed Mira',
            role: 'Core Team Member',
            category: 'core',
            image_url: miraSayyed,
            bio: 'Committed to social impact and community development.',
            social_linkedin: '',
            display_order: 11
        } as TeamMember,
        {
            id: 'sayna-rehmani-manual',
            name: 'Sayna Rehmani',
            role: 'Core Team Member',
            category: 'core',
            image_url: saynaRehmani,
            bio: 'Dedicated to empowering the community through education and support.',
            social_linkedin: '',
            display_order: 11.5
        } as TeamMember,
        {
            id: 'ziya-sayyed-manual',
            name: 'Ziya Sayyed',
            role: 'Core Team Member',
            category: 'core',
            image_url: ziyaSayyed,
            bio: 'Passionate about education and youth empowerment.',
            social_linkedin: '',
            display_order: 12
        } as TeamMember,
        {
            id: 'veerpat-sharma-manual',
            name: 'Veerpat Sharma',
            role: 'Core Team Member',
            category: 'core',
            image_url: veerpatSharma,
            bio: 'Dedicated team member supporting our initiatives.',
            social_linkedin: '',
            display_order: 13
        } as TeamMember,
        {
            id: 'kishor-jaiswar-manual',
            name: 'Kishor Jaiswar',
            role: 'Core Team Member',
            category: 'core',
            image_url: kishorJaiswar,
            bio: 'Committed to community service and development.',
            social_linkedin: '',
            display_order: 14
        } as TeamMember,
        {
            id: 'nisha-tayde-manual',
            name: 'Nisha Tayde',
            role: 'Core Team Member',
            category: 'core',
            image_url: nishaTayde,
            bio: 'Dedicated to community welfare and educational support.',
            social_linkedin: '',
            display_order: 14.5
        } as TeamMember,
        {
            id: 'mehtab-shaikh-manual',
            name: 'Mehtab Shaikh',
            role: 'Core Team Member',
            category: 'core',
            image_url: mehtabShaikh,
            bio: 'Dedicated team member driving our mission forward with passion.',
            social_linkedin: '',
            display_order: 14.6
        } as TeamMember,
        {
            id: 'hussain-shaikh-manual',
            name: 'Hussain Shaikh',
            role: 'Core Team Member',
            category: 'core',
            image_url: hussainShaikh,
            bio: 'Dedicated team member driving our mission forward with passion.',
            social_linkedin: '',
            display_order: 14.7
        } as TeamMember,

        {
            id: 'arfat-idrisi-manual',
            name: 'Arfat Idrisi',
            role: 'Core Team Member',
            category: 'core',
            image_url: arfatIdrisi,
            bio: 'Driving change through dedicated effort.',
            social_linkedin: '',
            display_order: 15
        } as TeamMember,
        {
            id: 'junaid-idrisi-manual',
            name: 'Junaid Idrisi',
            role: 'Core Team Member',
            category: 'core',
            image_url: junaidIdrisi,
            bio: 'Supporting our mission with passion and energy.',
            social_linkedin: '',
            display_order: 16
        } as TeamMember,
        {
            id: 'raza-ansari-manual',
            name: 'Raza Ansari',
            role: 'Core Team Member',
            category: 'core',
            image_url: razaAnsari,
            bio: 'Dedicated contribution to our core initiatives.',
            social_linkedin: '',
            display_order: 17
        } as TeamMember
    );

    const mumbaiVolunteers = mumbaiTeam.filter(m =>
        m.category === 'volunteer' &&
        !m.name.includes('Sajid') &&
        !m.name.includes('Mira') &&
        !m.name.includes('Ziya') &&
        !m.name.includes('Raza Ansari') &&
        !m.name.includes('Hussain')
    );

    // 2. ADVISORY TEAM (Grouped separately as requested)
    let advisoryBoard = sortedMembers.filter(m => m.team_type === 'Advisory' || m.category === 'advisory')
        .filter(m => !m.name.includes('Pradeep Kaur'));

    // Manually add Gurudatt Rao if not present
    const gurudattExists = advisoryBoard.find(d => d.name.includes('Gurudatt'));
    if (!gurudattExists) {
        advisoryBoard.push({
            id: 'gurudatt-rao-manual',
            name: 'Gurudatt Rao',
            role: 'Advisory Board Member',
            category: 'advisory',
            team_type: 'Advisory',
            image_url: gurudattRao,
            bio: 'Providing expert guidance and strategic advice to help us achieve our mission.',
            social_linkedin: '',
            display_order: 1
        } as TeamMember);
    } else {
        // Update image if he exists
        advisoryBoard = advisoryBoard.map(d => {
            if (d.name.includes('Gurudatt')) {
                return { ...d, photo_url: undefined, image_url: gurudattRao };
            }
            return d;
        });
    }

    // Manually add Vinod Tilwani if not present
    const vinodExists = advisoryBoard.find(d => d.name.includes('Vinod') || d.name.includes('Tilwani'));
    if (!vinodExists) {
        advisoryBoard.push({
            id: 'vinod-tilwani-manual',
            name: 'CA Vinod Tilwani',
            role: 'Advisory Board Member',
            category: 'advisory',
            team_type: 'Advisory',
            image_url: vinodTilwani,
            bio: 'Supporting our mission with financial expertise and guidance.',
            social_linkedin: 'https://www.linkedin.com/in/vinodtilwani/',
            display_order: 2
        } as TeamMember);
    } else {
        // Update image if he exists
        advisoryBoard = advisoryBoard.map(d => {
            if (d.name.includes('Vinod') || d.name.includes('Tilwani')) {
                return { ...d, photo_url: undefined, image_url: vinodTilwani, role: 'Advisory Board Member' };
            }
            return d;
        });
    }

    // Manually add Ashish Pandey if not present
    const ashishExists = advisoryBoard.find(d => d.name.includes('Ashish') || d.name.includes('Pandey'));
    if (!ashishExists) {
        advisoryBoard.push({
            id: 'ashish-pandey-manual',
            name: 'Ashish Pandey',
            role: 'Advocate',
            category: 'advisory',
            team_type: 'Advisory',
            image_url: ashishPandey,
            bio: 'Expert legal counsel and advocate supporting our mission with integrity and guidance.',
            social_linkedin: '',
            display_order: 3
        } as TeamMember);
    } else {
        // Update image if he exists in DB
        advisoryBoard = advisoryBoard.map(d => {
            if (d.name.includes('Ashish') || d.name.includes('Pandey')) {
                return { ...d, photo_url: undefined, image_url: ashishPandey, role: 'Advocate' };
            }
            return d;
        });
    }


    // 3. RAJASTHAN TEAM
    let rajasthanTeam = sortedMembers.filter(m =>
        (m.team_type === 'Rajasthan' || m.region === 'rajasthan') &&
        !m.name.includes('Veerpat') &&
        !m.name.includes('Kishor') &&
        !m.name.includes('Arfat') &&
        !m.name.includes('Junaid') &&
        !m.name.includes('Juned')
    );

    // Manually add Raza Nagori if not present
    const razaExists = rajasthanTeam.find(d => d.name.includes('Raza Nagori'));
    if (!razaExists) {
        rajasthanTeam.push({
            id: 'raza-nagori-manual',
            name: 'Raza Nagori',
            role: 'Core Team Member',
            category: 'rajasthan',
            team_type: 'Rajasthan',
            region: 'rajasthan',
            image_url: razaNagori,
            bio: 'Dedicated to expanding our educational initiatives in Rajasthan.',
            social_linkedin: '',
            display_order: 1
        } as TeamMember);
    } else {
        rajasthanTeam = rajasthanTeam.map(d => {
            if (d.name.includes('Raza Nagori')) {
                return { ...d, photo_url: undefined, image_url: razaNagori, role: 'Core Team Member' };
            }
            return d;
        });
    }

    // Manually add Soban Nagori if not present
    const sobanExists = rajasthanTeam.find(d => d.name.includes('Soban'));
    if (!sobanExists) {
        rajasthanTeam.push({
            id: 'soban-nagori-manual',
            name: 'Soban Nagori',
            role: 'Rajasthan Team Member',
            category: 'rajasthan',
            team_type: 'Rajasthan',
            region: 'rajasthan',
            image_url: sobanNagori,
            bio: 'Passionate about bringing positive change to communities in Rajasthan.',
            social_linkedin: '',
            display_order: 2
        } as TeamMember);
    } else {
        rajasthanTeam = rajasthanTeam.map(d => {
            if (d.name.includes('Soban')) {
                return { ...d, photo_url: undefined, image_url: sobanNagori };
            }
            return d;
        });
    }

    // Manually add Conen Raza if not present
    const conenExists = rajasthanTeam.find(d => d.name.includes('Conen'));
    if (!conenExists) {
        rajasthanTeam.push({
            id: 'conen-raza-manual',
            name: 'Conen Raza',
            role: 'Core Team Member',
            category: 'rajasthan',
            team_type: 'Rajasthan',
            region: 'rajasthan',
            image_url: conenRaza,
            bio: 'Dedicated contribution to our core initiatives in Rajasthan.',
            social_linkedin: '',
            display_order: 3
        } as TeamMember);
    } else {
        rajasthanTeam = rajasthanTeam.map(d => {
            if (d.name.includes('Conen')) {
                return { ...d, photo_url: undefined, image_url: conenRaza };
            }
            return d;
        });
    }

    // Manually add Aman Arbi if not present
    const amanExists = rajasthanTeam.find(d => d.name.includes('Aman Arbi'));
    if (!amanExists) {
        rajasthanTeam.push({
            id: 'aman-arbi-manual',
            name: 'Aman Arbi',
            role: 'Rajasthan Team Member',
            category: 'rajasthan',
            team_type: 'Rajasthan',
            region: 'rajasthan',
            image_url: amanArbi,
            bio: 'Passionate about community development and supporting our mission in Rajasthan.',
            social_linkedin: '',
            display_order: 4
        } as TeamMember);
    } else {
        rajasthanTeam = rajasthanTeam.map(d => {
            if (d.name.includes('Aman Arbi')) {
                return { ...d, photo_url: undefined, image_url: amanArbi };
            }
            return d;
        });
    }

    // Manually add Arman Nagori if not present
    const armanExists = rajasthanTeam.find(d => d.name.includes('Arman Nagori'));
    if (!armanExists) {
        rajasthanTeam.push({
            id: 'arman-nagori-manual',
            name: 'Arman Nagori',
            role: 'Rajasthan Team Member',
            category: 'rajasthan',
            team_type: 'Rajasthan',
            region: 'rajasthan',
            image_url: armanNagori,
            bio: 'Dedicated to supporting our educational outreach and community efforts in Rajasthan.',
            social_linkedin: '',
            display_order: 5
        } as TeamMember);
    } else {
        rajasthanTeam = rajasthanTeam.map(d => {
            if (d.name.includes('Arman Nagori')) {
                return { ...d, photo_url: undefined, image_url: armanNagori };
            }
            return d;
        });
    }

    // 4. YOUNG TEAM
    let youngTeam = sortedMembers.filter(m => m.category === 'young');

    // Manually add Jubair Nagori to Young Team
    const jubairExists = youngTeam.find(d => d.name.includes('Jubair Nagori'));
    if (!jubairExists) {
        youngTeam.push({
            id: 'jubair-nagori-manual',
            name: 'Jubair Nagori',
            role: 'Young Team Member',
            category: 'young',
            team_type: 'Young',
            image_url: jubairNagori,
            bio: 'Active member of the Young Team, dedicated to driving community initiatives.',
            display_order: 1
        } as TeamMember);
    } else {
        youngTeam = youngTeam.map(d => {
            if (d.name.includes('Jubair Nagori')) {
                return { ...d, photo_url: undefined, image_url: jubairNagori };
            }
            return d;
        });
    }

    return (
        <>
            <Helmet>
                <title>Our Team | Founder & Directors | Gully Classes Foundation</title>
                <meta name="description" content="Meet the dedicated team, founders, and directors behind Gully Classes Foundation's mission to empower underprivileged children in Mumbai." />
                <meta property="og:title" content="Our Team | Founder & Directors | Gully Classes Foundation" />
                <meta property="og:description" content="Meet the people driving change through education and community development at Gully Classes Foundation." />
            </Helmet>
            <Layout>
            <PageHero
                title="Meet Our Team"
                subtitle="The People Behind the Mission"
                description="Dedicated individuals working tirelessly to create lasting change in our communities."
            />

            <div className="bg-background min-h-screen">

                {/* --- TOGGLE BUTTONS --- */}
                <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md border-b">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex justify-center">
                            <div className="bg-muted p-1 rounded-xl lg:rounded-full flex flex-wrap md:flex-nowrap justify-center gap-1 md:gap-0">
                                <button
                                    onClick={() => setActiveTeam("mumbai")}
                                    className={`px-4 md:px-8 py-2 rounded-full text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTeam === "mumbai"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Mumbai Team
                                </button>
                                <button
                                    onClick={() => setActiveTeam("advisory")}
                                    className={`px-4 md:px-8 py-2 rounded-full text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTeam === "advisory"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Advisory Board
                                </button>
                                <button
                                    onClick={() => setActiveTeam("rajasthan")}
                                    className={`px-4 md:px-8 py-2 rounded-full text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTeam === "rajasthan"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Rajasthan Team
                                </button>
                                <button
                                    onClick={() => setActiveTeam("young")}
                                    className={`px-4 md:px-8 py-2 rounded-full text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTeam === "young"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Young Team
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="section-padding container-tight">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="rounded-xl overflow-hidden border border-border/50 animate-pulse">
                                    <div className="aspect-[4/5] bg-muted"></div>
                                    <div className="p-4 space-y-2">
                                        <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
                                        <div className="h-3 bg-muted rounded w-1/2 mx-auto"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        {activeTeam === "mumbai" ? (
                            <motion.div
                                key="mumbai"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* --- MUMBAI TEAM CONTENT --- */}

                                {/* 1. Founder & Director Section */}
                                <section className="section-padding container-tight">
                                    <SectionTitle
                                        subtitle="Leadership"
                                        title="Founder & Directors"
                                        description="Guiding our vision and ensuring we stay true to our mission."
                                    />
                                    {directors.length > 0 ? (
                                        <div className="flex flex-wrap justify-center gap-8">
                                            {directors.map((member, index) => (
                                                <div key={member.id || index} className="w-full md:w-[45%] lg:w-[30%] flex">
                                                    <TeamMemberCard member={member} index={index} />
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            No directors info available.
                                        </div>
                                    )}
                                </section>

                                {/* Advisory Section Removed from Mumbai Tab */}


                                {/* 3. Core Team Section */}
                                <section className="section-padding container-tight">
                                    <SectionTitle
                                        subtitle="Execution"
                                        title="Core Team"
                                        description="The driving force behind our daily operations and impact in Mumbai."
                                    />
                                    {mumbaiCore.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                            {mumbaiCore.map((member, index) => (
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            No core team info available.
                                        </div>
                                    )}
                                </section>

                                {/* 4. Team (Volunteers) Section */}
                                <section className="section-padding bg-muted/30">
                                    <div className="container-tight">
                                        <SectionTitle
                                            subtitle="Support"
                                            title="Dedicated Volunteers"
                                            description="Passionate volunteers making a real difference on the ground."
                                        />
                                        {mumbaiVolunteers.length > 0 ? (
                                            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                                                {mumbaiVolunteers.map((member, index) => (
                                                    <TeamMemberCard key={member.id || index} member={member} index={index} />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                No volunteer info available.
                                            </div>
                                        )}
                                    </div>
                                </section>
                            </motion.div>
                        ) : activeTeam === "advisory" ? (
                            <motion.div
                                key="advisory"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="min-h-[50vh]"
                            >
                                <section className="py-12 bg-muted/30">
                                    <div className="container mx-auto px-4">
                                        <SectionTitle
                                            subtitle="Guidance"
                                            title="Advisory Board"
                                            description="Providing expert counsel and strategic direction."
                                        />
                                        {advisoryBoard.length > 0 ? (
                                            <div className="flex flex-wrap justify-center gap-8">
                                                {advisoryBoard.map((member, index) => (
                                                    <div key={member.id || index} className="w-full md:w-80">
                                                        <TeamMemberCard member={member} index={index} variant="compact" />
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                No advisory board info available.
                                            </div>
                                        )}
                                    </div>
                                </section>
                            </motion.div>
                        ) : activeTeam === "rajasthan" ? (
                            <motion.div
                                key="rajasthan"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="min-h-[50vh]"
                            >
                                {/* --- RAJASTHAN TEAM CONTENT --- */}

                                <section className="section-padding container-tight">
                                    <SectionTitle
                                        subtitle="Execution"
                                        title="Rajasthan Core Team"
                                        description="Driving our mission forward in Rajasthan."
                                    />
                                    {rajasthanTeam.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                            {rajasthanTeam.map((member, index) => (
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <p className="text-muted-foreground text-lg italic">
                                                No team members found for Rajasthan.
                                            </p>
                                        </div>
                                    )}
                                </section>
                            </motion.div>

                        ) : (
                            <motion.div
                                key="young"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="min-h-[50vh]"
                            >
                                {/* --- YOUNG TEAM CONTENT --- */}

                                <section className="section-padding container-tight">
                                    <SectionTitle
                                        subtitle="Future Leaders"
                                        title="Young Team"
                                        description="The energetic youth driving change and innovation."
                                    />
                                    {youngTeam.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                            {youngTeam.map((member, index) => (
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <p className="text-muted-foreground text-lg italic">
                                                Meet our Young Team soon! We are updating the profiles.
                                            </p>
                                        </div>
                                    )}
                                </section>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}

                {/* 5. Donors Section - Visible for both */}
                <section className="section-padding container-tight border-t border-border">
                    <SectionTitle
                        subtitle="Gratitude"
                        title="Our Esteemed Donors"
                        description="We are deeply grateful for the generosity that fuels our work."
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                        {donors.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className={`relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-4 transition-colors duration-300 ${member.role === "Gold Donor" ? "border-primary/20 group-hover:border-yellow-400" :
                                    member.role === "Silver Donor" ? "border-primary/20 group-hover:border-gray-400" :
                                        "border-primary/20 group-hover:border-primary"
                                    }`}>
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-lg font-bold">{member.name}</h3>
                                <p className={`text-sm font-medium ${member.role === "Gold Donor" ? "text-yellow-600" :
                                    member.role === "Silver Donor" ? "text-gray-500" :
                                        "text-primary"
                                    }`}>{member.role}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground mb-6">Want to join this list of changemakers?</p>
                        <a href="/donate" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors">
                            <Heart className="w-4 h-4 fill-current" />
                            Become a Donor
                        </a>
                    </div>
                </section>
            </div>
        </Layout>
        </>
    );
}

function FlagIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" x2="4" y1="22" y2="15" />
        </svg>
    )
}
