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
];

const getInvolved = [
  { name: "Volunteer", href: "/get-involved" },
  { name: "Partner With Us", href: "/partners" },
  { name: "Donate", href: "/donate" },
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
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* Column 1: Brand & Social */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              <Link to="/" className="flex flex-col items-center md:items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-white shadow-md p-0.5">
                  <img src={logo} alt="Gully Classes Foundation" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display leading-tight">Gully Classes Foundation</h2>
                </div>
              </Link>
              <p className="text-primary-foreground/80 leading-relaxed max-w-xs mx-auto md:mx-0">
                Empowering underprivileged children through quality education and creating pathways to a brighter future.
              </p>

              {/* Social Icons - Clean Row */}
              <div className="flex items-center gap-4 mt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/10 hover:bg-secondary hover:text-secondary-foreground rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col items-start pl-0 md:pl-0 border-none md:border-none">
              <h3 className="text-lg font-bold font-display mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3 w-full">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors inline-flex items-center gap-2 group w-full"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Get Involved */}
            <div className="flex flex-col items-start pl-0 md:pl-0 border-none md:border-none">
              <h3 className="text-lg font-bold font-display mb-6 text-white">Get Involved</h3>
              <ul className="space-y-3 w-full">
                {getInvolved.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors inline-flex items-center gap-2 group w-full"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-start pl-0 md:pl-0 border-none md:border-none">
              <h3 className="text-lg font-bold font-display mb-6 text-white">Contact Us</h3>
              <ul className="space-y-5 w-full">
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <span className="text-primary-foreground/80 text-sm leading-relaxed">
                    Gully Classes Foundation,<br />
                    Akbarlala Compound, Azad Nagar,<br />
                    Ghatkopar West, Mumbai 400086
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-secondary shrink-0" />
                  <a
                    href="tel:+919323263322"
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                  >
                    +91 93232 63322
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <div className="flex flex-col gap-1">
                    <a
                      href="mailto:info@gcfindia.in"
                      className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                    >
                      info@gcfindia.in
                    </a>
                    <a
                      href="mailto:gullyclasses@gmail.com"
                      className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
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
      <div className="border-t border-white/10 bg-primary-dark/20">
        <div className="container-tight py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-primary-foreground/60">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} Gully Classes Foundation. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="#" className="hover:text-secondary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-secondary transition-colors">Terms of Service</Link>
              <Link to="#" className="hover:text-secondary transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
