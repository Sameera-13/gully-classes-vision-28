import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart, ChevronDown, User, Briefcase, Phone, Target, Users, Scale, Landmark, FileText, Award, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { getApiUrl } from "@/lib/api";
import { fetchTotalVolunteerCount } from "@/services/volunteerService";
import logo from "@/assets/gully-classes-logo-new.jpg";
import empowerLogo from "@/assets/empower-logo.png";
import gullyStrayCareLogo from "@/assets/gully_stray_care_logo_v2.jpg";
import safaiYatraLogo from "@/assets/safai-yatra.png";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Work", href: "/our-work" },
  { name: "Partners", href: "/partners" },
  { name: "Media Coverage", href: "/media-coverage" },
  { name: "Blog", href: "/blog" },
  { name: "Gallery", href: "/gallery" },
  { name: "FAQ", href: "/faq" },
  { name: "Get Involved", href: "/get-involved" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileGetInvolvedOpen, setMobileGetInvolvedOpen] = useState(false);
  const [vCount, setVCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setMobileAboutOpen(false);
    setMobileGetInvolvedOpen(false);

    // Dynamic volunteer count sync - Run on Home and Safai Yatra page
    if (location.pathname === '/safai-yatra' || location.pathname === '/') {
      const fetchVCount = async () => {
        try {
          const total = await fetchTotalVolunteerCount();
          setVCount(total);
          const topEl = document.getElementById('vol-count-top');
          const mainEl = document.getElementById('vol-count-main');
          if (topEl) topEl.innerText = "1500+";
          if (mainEl) mainEl.innerText = "1500+";
        } catch (err) {
          console.error("Header vCount fetch failed:", err);
        }
      };

      fetchVCount();
      const interval = setInterval(fetchVCount, 5000);
      return () => clearInterval(interval);
    }
  }, [location]);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-[100] transition-all duration-300 shadow-md bg-white`}
    >

      {/* Top Section: Logo */}
      <div className="bg-white py-3 md:py-4 border-b border-gray-100">
        <div className="w-full pl-4 pr-[10px] md:px-8 flex items-center">
          <Link to="/" className="flex items-center group">
            <div className="w-[45px] h-[45px] rounded-full overflow-hidden shadow-sm transition-transform group-hover:scale-105 border border-gray-200 flex-shrink-0">
              <img
                src={logo}
                alt="Gully Classes Foundation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="ml-2">
              <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold font-display text-primary whitespace-nowrap">
                Gully Classes Foundation
              </h1>
            </div>
          </Link>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-5 ml-auto">
            <a
              href="https://empowerstop.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center hover:opacity-80 transition-opacity"
            >
              <img
                src={empowerLogo}
                alt="Empower"
                className="h-7 w-auto object-contain"
              />
            </a>

            {/* Gully Stray Care Logo */}
            <a
              href="https://gullystraycare.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img
                src={gullyStrayCareLogo}
                alt="Gully Stray Care"
                className="h-10 w-10 object-cover rounded-full shadow-sm"
              />
            </a>

            {/* Safai Yatra Logo */}
            <Link
              to="/safai-yatra"
              className="flex items-center hover:scale-110 transition-transform px-1"
              title="Safai Yatra"
            >
              <img
                src={safaiYatraLogo}
                alt="Safai Yatra"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <Link to="/donate">
              <Button className="btn-secondary btn-hero gap-2 px-5 h-9 text-sm shadow-md hover:shadow-lg transition-all duration-300">
                <Heart className="w-4 h-4 fill-current" />
                Donate Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button - Fixed in Right Side Corner */}
          <div className="lg:hidden flex items-center gap-3 ml-auto">
            <Link
              to="/safai-yatra"
              className="flex items-center"
            >
              <img
                src={safaiYatraLogo}
                alt="Safai Yatra"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-foreground transition-colors p-0 bg-transparent"
            >
              {isOpen ? (
                <X className="w-[22px] h-[22px]" />
              ) : (
                <Menu className="w-[22px] h-[22px]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Navigation (Desktop) */}
      <div className="hidden lg:block bg-primary">
        <div className="w-full px-4 md:px-8">
          <nav className="flex items-center justify-center">
            <div className="flex items-center">
              {navigation.map((item) => {
                if (item.name === "About Us") {
                  return (
                    <div key={item.name} className="relative group">
                      <button
                        className="flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200"
                      >
                        {item.name}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {/* Dropdown */}
                      <div className="absolute top-full left-0 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px] z-[110]">
                        <div className="bg-white rounded-b-lg shadow-xl border-x border-b border-gray-100 overflow-hidden py-2">
                          <Link
                            to="/about"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Target className="w-4 h-4" />
                            Vision & Mission
                          </Link>
                          <Link
                            to="/team"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Users className="w-4 h-4" />
                            Our Team
                          </Link>
                          <Link
                            to="/legal"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Scale className="w-4 h-4" />
                            Legal
                          </Link>
                          <Link
                            to="/finance"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Landmark className="w-4 h-4" />
                            Financial
                          </Link>
                          <Link
                            to="/annual-report"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <FileText className="w-4 h-4" />
                            Annual Reports
                          </Link>
                          <Link
                            to="/awards"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Award className="w-4 h-4" />
                            Awards & Recognitions
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (item.name === "Get Involved") {
                  return (
                    <div key={item.name} className="relative group">
                      <button
                        className="flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200"
                      >
                        {item.name}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {/* Dropdown */}
                      <div className="absolute top-full left-0 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px] z-[110]">
                        <div className="bg-white rounded-b-lg shadow-xl border-x border-b border-gray-100 overflow-hidden py-2">
                          <Link
                            to="/volunteer"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <User className="w-4 h-4" />
                            Volunteer with Us
                          </Link>
                          <Link
                            to="/internship"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Briefcase className="w-4 h-4" />
                            Internship
                          </Link>
                          <Link
                            to="/fundraiser"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <HeartHandshake className="w-4 h-4" />
                            Fundraiser &amp; Donors
                          </Link>
                          <Link
                            to="/contact"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Phone className="w-4 h-4" />
                            Contact Us
                          </Link>
                          <Link
                            to="/zakat"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <HeartHandshake className="w-4 h-4" />
                            Zakat
                          </Link>
                          <Link
                            to="/sadqah"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors flex items-center gap-2"
                          >
                            <Heart className="w-4 h-4" />
                            Sadqah
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-4 py-2.5 text-sm font-medium transition-all duration-200 ${location.pathname === item.href
                      ? "bg-white/10 text-white"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary border-t border-primary/10 overflow-hidden"
          >
            <div className="py-4 space-y-1 container mx-auto px-4">
              {navigation.map((item) => {
                if (item.name === "About Us") {
                  return (
                    <div key={item.name} className="space-y-1">
                      <button
                        onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 font-medium text-white transition-colors hover:bg-white/10 rounded-lg"
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${mobileAboutOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileAboutOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-6 space-y-1 pb-1">
                              <Link
                                to="/about"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/about"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <Target className="w-4 h-4" />
                                Vision & Mission
                              </Link>
                              <Link
                                to="/team"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/team"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <Users className="w-4 h-4" />
                                Our Team
                              </Link>
                              <Link
                                to="/legal"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/legal"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <Scale className="w-4 h-4" />
                                Legal
                              </Link>
                              <Link
                                to="/finance"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/finance"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <Landmark className="w-4 h-4" />
                                Financial
                              </Link>
                              <Link
                                to="/annual-report"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/annual-report"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <FileText className="w-4 h-4" />
                                Annual Reports
                              </Link>
                              <Link
                                to="/awards"
                                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center justify-center gap-2 ${location.pathname === "/awards"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                <Award className="w-4 h-4" />
                                Awards & Recognitions
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (item.name === "Get Involved") {
                  return (
                    <div key={item.name} className="space-y-1">
                      <button
                        onClick={() => setMobileGetInvolvedOpen(!mobileGetInvolvedOpen)}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 font-medium text-white transition-colors hover:bg-white/10 rounded-lg"
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${mobileGetInvolvedOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileGetInvolvedOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-6 space-y-1 pb-1">
                              <Link
                                to="/volunteer"
                                className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/volunteer"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                Volunteer with Us
                              </Link>
                              <Link
                                to="/internship"
                                className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/internship"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                Internship
                              </Link>
                              <Link
                                to="/fundraiser"
                                className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/fundraiser"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                Fundraiser &amp; Donors
                              </Link>
                              <Link
                                to="/contact"
                                className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/contact"
                                  ? "bg-white text-primary"
                                  : "text-white/80 hover:bg-white/10"
                                  }`}
                              >
                                Contact Us
                              </Link>
                                <Link
                                  to="/zakat"
                                  className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/zakat"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Zakat
                                </Link>
                                <Link
                                  to="/sadqah"
                                  className={`block w-full text-center px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/sadqah"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Sadqah
                                </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block w-full text-center px-4 py-3 rounded-lg font-medium transition-colors ${location.pathname === item.href
                      ? "bg-white text-primary"
                      : "text-white hover:bg-white/10"
                      }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <Link to="/donate" className="block pt-2">
                <Button variant="secondary" className="w-full btn-secondary gap-2 bg-white text-primary hover:bg-white/90">
                  <Heart className="w-4 h-4 fill-current" />
                  Donate Now
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
