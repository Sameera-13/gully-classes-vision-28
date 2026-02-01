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

import logo from "@/assets/gully-classes-logo-transparent.png";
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
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="bg-secondary py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-display text-secondary-foreground mb-4">
              Stay Updated With Our Impact
            </h3>
            <p className="text-secondary-foreground/80 mb-6">
              Subscribe to our newsletter and get updates on our programs, success stories, and ways to contribute.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border-none text-foreground"
              />
              <Button className="btn-primary gap-2">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* About */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex flex-col items-start gap-3 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center bg-white">
                  <img src={logo} alt="Gully Classes Foundation" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display leading-tight">Gully Classes Foundation</h2>
                </div>
              </Link>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                Empowering underprivileged children through quality education and creating pathways to a brighter future.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 hover:bg-secondary hover:text-secondary-foreground rounded-lg flex items-center justify-center transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 font-display">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Involved */}
            <div>
              <h3 className="text-lg font-semibold mb-6 font-display">Get Involved</h3>
              <ul className="space-y-3">
                {getInvolved.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-6 font-display">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-primary-foreground/80">
                    Gully Classes Foundation, Akbarlala Compound, Azad Nagar, Ghatkopar west, Mumbai 400086
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                  <div className="flex flex-wrap gap-1 text-primary-foreground/80">
                    <a
                      href="tel:+919323263322"
                      className="hover:text-secondary transition-colors"
                    >
                      +91 9323263322
                    </a>
                    <span>/</span>
                    <a
                      href="tel:+919950993330"
                      className="hover:text-secondary transition-colors"
                    >
                      +91 9950993330
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                  <div className="flex flex-wrap gap-1 text-primary-foreground/80">
                    <a
                      href="mailto:info@gcfindia.in"
                      className="hover:text-secondary transition-colors"
                    >
                      info@gcfindia.in
                    </a>
                    <span>/</span>
                    <a
                      href="mailto:gullyclasses@gmail.com"
                      className="hover:text-secondary transition-colors"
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
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
            <p className="flex items-center gap-1">
              © 2024 Gully Classes Foundation. Made with <Heart className="w-4 h-4 text-yellow-400 fill-yellow-400" /> for education.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="hover:text-secondary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-secondary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
