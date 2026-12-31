import { Link } from "react-router-dom";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Heart,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import logo from "@/assets/gully-classes-logo-new.jpg";
const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Work", href: "/our-work" },
  { name: "Gallery", href: "/gallery" },
  { name: "Annual Reports", href: "/annual-report" },
  { name: "FAQ", href: "/faq" },
];

const getInvolved = [
  { name: "Volunteer", href: "/get-involved" },
  { name: "Partner With Us", href: "/partners" },
  { name: "Donate", href: "/donate" },
  { name: "Fundraiser & Donors", href: "/fundraiser" },
  { name: "Pay Zakat Online", href: "/zakat" },
  { name: "Pay Sadaqah Mumbai", href: "/sadqah" },
  { name: "Contact Us", href: "/contact" },
];

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="currentColor"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/gullyclasses", label: "Facebook" },
  { icon: XIcon, href: "https://x.com/gullyclasses", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/gullyclassesfoundation", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/gullyclasses", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@gullyclasses", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground font-sans">
      {/* Newsletter Section - kept as is but with container-tight */}
      <div className="bg-secondary py-12">
        <div className="container-tight">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-display text-secondary-foreground mb-4">
              Stay Updated With Our Impact
            </h3>
            <p className="text-secondary-foreground/80 mb-6">
              Subscribe to our newsletter and get updates on our programs, success stories, and ways to contribute.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto w-full px-4 sm:px-0">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border-none text-foreground w-full"
              />
              <Button className="btn-primary gap-2 w-full sm:w-auto">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-[40px] md:py-[70px]">
        <div className="container-tight">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

            {/* Column 1: Brand & Social */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              <Link to="/" className="flex flex-col items-center md:items-start gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-white shadow-xl p-0.5 transition-transform hover:scale-105">
                  <img src={logo} alt="Gully Classes Foundation" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-display leading-tight tracking-tight">Gully Classes<br className="hidden md:block" /> Foundation</h2>
                </div>
              </Link>
              <p className="text-primary-foreground/80 leading-relaxed max-w-xs">
                Empowering underprivileged children through quality education and creating pathways to a brighter future.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-4 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 hover:bg-secondary hover:text-secondary-foreground rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-lg font-bold font-display mb-8 text-white uppercase tracking-widest text-sm">Quick Links</h3>
              <ul className="space-y-4 w-full">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors inline-flex items-center gap-3 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden md:block" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300 font-medium">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Get Involved */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-lg font-bold font-display mb-8 text-white uppercase tracking-widest text-sm">Get Involved</h3>
              <ul className="space-y-4 w-full">
                {getInvolved.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors inline-flex items-center gap-3 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden md:block" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300 font-medium">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-lg font-bold font-display mb-8 text-white uppercase tracking-widest text-sm">Contact Us</h3>
              <ul className="space-y-6 w-full">
                <li className="flex flex-col md:flex-row items-center md:items-start gap-4">
                  <MapPin className="w-6 h-6 text-secondary shrink-0 md:mt-1" />
                  <span className="text-primary-foreground/80 text-sm leading-relaxed font-medium">
                    Gully Classes Foundation,<br />
                    Akbarlala Compound,<br />
                    Azad Nagar, Ghatkopar West,<br />
                    Mumbai 400086
                  </span>
                </li>
                <li className="flex flex-col md:flex-row items-center md:items-start gap-4">
                  <Phone className="w-6 h-6 text-secondary shrink-0" />
                  <a
                    href="tel:+919323263322"
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm font-bold tracking-wide"
                  >
                    +91 93232 63322
                  </a>
                </li>
                <li className="flex flex-col md:flex-row items-center md:items-start gap-4">
                  <Mail className="w-6 h-6 text-secondary shrink-0 md:mt-1" />
                  <div className="flex flex-col gap-2">
                    <a
                      href="mailto:info@gcfindia.in"
                      className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm font-medium"
                    >
                      info@gcfindia.in
                    </a>
                    <a
                      href="mailto:gullyclasses@gmail.com"
                      className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm font-medium"
                    >
                      gullyclasses@gmail.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container-tight pt-8 pb-16 md:pb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-xs md:text-sm text-primary-foreground/70">
            <div className="flex flex-col items-center md:items-start gap-2">
              <p className="text-center md:text-left font-medium">
                © {new Date().getFullYear()} Gully Classes Foundation. All rights reserved.
              </p>
              <p className="text-[10px] text-primary-foreground/40 text-center md:text-left">
                Registered NGO in Mumbai, Maharashtra
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 font-semibold">
              <Link to="#" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Privacy Policy</Link>
              <Link to="#" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Terms of Service</Link>
              <Link to="#" className="hover:text-secondary transition-colors underline-offset-4 hover:underline">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
