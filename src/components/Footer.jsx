import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Share2, Video, Music, Briefcase, ArrowRight } from "lucide-react";
import { siteData } from "../data/site";

export default function Footer() {
  const { company } = siteData;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-[#c9973a] via-[#f5c96a] to-[#c9973a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-[#0a0f1e] text-2xl font-bold font-['Playfair_Display']">
              Ready to Invest in Your Future?
            </h3>
            <p className="text-[#0a0f1e]/70 mt-1 text-sm">
              Join 1,200+ families who've trusted SAMPARKBUILD with their land investment.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/projects"
              className="px-6 py-3 bg-[#0a0f1e] text-white rounded-lg font-semibold text-sm hover:bg-[#0f172a] transition-all flex items-center gap-2 group"
            >
              Explore Projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-white/20 text-[#0a0f1e] rounded-lg font-semibold text-sm hover:bg-white/30 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
                <span className="text-[#0a0f1e] font-bold text-lg font-['Playfair_Display']">S</span>
              </div>
              <div>
                <span className="text-white font-bold text-xl font-['Playfair_Display']">
                  SAMPARK<span className="gradient-text">BUILD</span>
                </span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Maharashtra's trusted real estate developer. Premium residential plots, transparent transactions, and rewarding opportunities for our agents.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Share2, href: company.social.facebook, label: "Facebook" },
                { Icon: Music, href: company.social.instagram, label: "Instagram" },
                { Icon: Video, href: company.social.youtube, label: "YouTube" },
                { Icon: Briefcase, href: company.social.linkedin, label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#c9973a] hover:border-[#c9973a]/40 hover:bg-[#c9973a]/10 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", to: "/" },
                { label: "Our Projects", to: "/projects" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
                { label: "10% Repurchase Benefit", to: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/50 hover:text-[#c9973a] text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-[#c9973a]/0 group-hover:bg-[#c9973a] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Agents */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">For Agents</h4>
            <ul className="space-y-3">
              {[
                { label: "Join as Sampark Sathi", to: "/join" },
                { label: "Agent Login", to: "/agent/login" },
                { label: "Commission Structure", to: "/join" },
                { label: "Rewards & Gifts", to: "/join" },
                { label: "Agent FAQ", to: "/join" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/50 hover:text-[#c9973a] text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-[#c9973a]/0 group-hover:bg-[#c9973a] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#c9973a] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">{company.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${company.phone}`}
                  className="flex gap-3 items-center text-white/50 hover:text-[#c9973a] text-sm transition-colors"
                >
                  <Phone size={16} className="text-[#c9973a] shrink-0" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex gap-3 items-center text-white/50 hover:text-[#c9973a] text-sm transition-colors"
                >
                  <Mail size={16} className="text-[#c9973a] shrink-0" />
                  {company.email}
                </a>
              </li>
              <li className="mt-4">
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg text-sm hover:bg-green-500/20 transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs text-center">
            © {year} SAMPARKBUILD. All rights reserved. RERA & MAHARERA Registered.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms of Use</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">RERA</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
