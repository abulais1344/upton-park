import Link from "next/link";
import { MapPin, Phone, Circle, CreditCard, Nfc, Accessibility } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/facilities", label: "Facilities" },
  { href: "/table-rates", label: "Table Rates" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#2d6a4f] rounded-full flex items-center justify-center">
                <Circle className="w-4 h-4 text-[#d4a017]" fill="#d4a017" />
              </div>
              <div>
                <span
                  className="font-bold text-[#f5f5f5] block leading-none"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Upton Park Snooker
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#9ca3af]">
                  Est. 1985 · London&apos;s Premier Snooker Venue
                </span>
              </div>
            </div>
            <p className="text-[#9ca3af] text-sm leading-relaxed mt-4">
              London&apos;s home of snooker since 1985. A legacy built by champions,
              open to all.
            </p>
            {/* Payment icons */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-[#9ca3af] mb-3">
                We Accept
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-[#9ca3af] text-xs">
                  <CreditCard className="w-3.5 h-3.5" />
                  Credit Card
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-[#9ca3af] text-xs">
                  <CreditCard className="w-3.5 h-3.5" />
                  Debit Card
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-[#9ca3af] text-xs">
                  <Nfc className="w-3.5 h-3.5" />
                  Contactless
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-[#f5f5f5] font-semibold mb-5 uppercase tracking-widest text-xs"
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9ca3af] hover:text-[#d4a017] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#f5f5f5] font-semibold mb-5 uppercase tracking-widest text-xs">
              Visit Us
            </h4>
            <div className="space-y-4 text-sm text-[#9ca3af]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4a017] mt-0.5 shrink-0" />
                <span>358-362 Green St<br />London, E13 9AP</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#d4a017] shrink-0" />
                <a href="tel:+442084713638" className="hover:text-[#f5f5f5] transition-colors">
                  +44 20 8471 3638
                </a>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-4 h-4 flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-[#40916c]" />
                </div>
                <span>Open 24 Hours, 7 Days a Week</span>
              </div>
              <div className="flex items-start gap-3">
                <Accessibility className="w-4 h-4 text-[#9ca3af] mt-0.5 shrink-0" />
                <span>Wheelchair accessible entrance &amp; parking</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#9ca3af]">
          <p>&copy; 2025 Upton Park Snooker Centre. All rights reserved.</p>
          <p className="text-xs">Est. 1985 · 358-362 Green St, London E13 9AP</p>
        </div>
      </div>
    </footer>
  );
}
