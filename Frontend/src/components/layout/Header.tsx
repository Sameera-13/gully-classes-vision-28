import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo-main.png";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Work", href: "/our-work" },
  { name: "Partners", href: "/partners" },
  { name: "Media Coverage", href: "/media-coverage" },
  { name: "Gallery", href: "/gallery" },
  { name: "Get Involved", href: "/get-involved" },
  { name: "Contact Us", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileAboutOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isOpen
        ? "bg-primary py-2 shadow-md"
        : scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-primary py-4"
        }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-primary transition-transform group-hover:scale-105 border-2 border-white/20">
              <img
                src={logo}
                alt="Gully Classes Foundation"
                className="w-full h-full object-cover transform scale-110"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-lg font-bold font-display transition-colors whitespace-nowrap ${isOpen || !scrolled ? 'text-white' : 'text-primary'}`}>
                Gully Classes Foundation
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              if (item.name === "About Us") {
                return (
                  <div key={item.name} className="relative group">
                    <button
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${scrolled
                        ? "text-foreground/80 hover:text-primary hover:bg-primary/5"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                        }`}
                    >
                      {item.name}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {/* Dropdown */}
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px]">
                      <div className="bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden py-2">
                        <Link
                          to="/about"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Vision & Mission
                        </Link>
                        <Link
                          to="/team"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Our Team
                        </Link>
                        <Link
                          to="/legal"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Legal
                        </Link>
                        <Link
                          to="/finance"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Financial
                        </Link>
                        <Link
                          to="/annual-report"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Annual Reports
                        </Link>
                        <Link
                          to="/awards"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          Awards & Recognitions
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
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 link-underline ${location.pathname === item.href
                    ? scrolled
                      ? "text-primary bg-primary/5"
                      : "text-secondary bg-white/10"
                    : scrolled
                      ? "text-foreground/80 hover:text-primary hover:bg-primary/5"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/donate">
              <Button variant="secondary" className="btn-secondary btn-hero gap-2 py-2 px-5">
                <Heart className="w-4 h-4 fill-current" />
                Donate Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${isOpen || !scrolled ? "text-white" : "text-foreground"
              }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1">
                {navigation.map((item) => {
                  if (item.name === "About Us") {
                    return (
                      <div key={item.name} className="space-y-1">
                        <button
                          onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                          className="flex items-center justify-between w-full px-4 py-2 font-medium text-white transition-colors hover:bg-white/10 rounded-lg"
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
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/about"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Vision & Mission
                                </Link>
                                <Link
                                  to="/team"
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/team"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Our Team
                                </Link>
                                <Link
                                  to="/legal"
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/legal"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Legal
                                </Link>
                                <Link
                                  to="/finance"
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/finance"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Financial
                                </Link>
                                <Link
                                  to="/annual-report"
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/annual-report"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Annual Reports
                                </Link>
                                <Link
                                  to="/awards"
                                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname === "/awards"
                                    ? "bg-white text-primary"
                                    : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                  Awards & Recognitions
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
                      className={`block px-4 py-3 rounded-lg font-medium transition-colors ${location.pathname === item.href
                        ? "bg-white text-primary"
                        : "text-white hover:bg-white/10"
                        }`}
                    >
                      {item.name}
                    </Link>
                  )
                })}
                <Link to="/donate" className="block pt-2">
                  <Button variant="secondary" className="w-full btn-secondary gap-2">
                    <Heart className="w-4 h-4 fill-current" />
                    Donate Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
