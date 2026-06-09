"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Circle } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/facilities", label: "Facilities" },
  { href: "/table-rates", label: "Table Rates" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#2d6a4f] rounded-full flex items-center justify-center">
              <Circle className="w-4 h-4 text-[#d4a017]" fill="#d4a017" />
            </div>
            <div>
              <span
                className="font-bold text-[#f5f5f5] block leading-none"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Upton Park
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#9ca3af] leading-none">
                Snooker Centre
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#9ca3af] hover:text-[#f5f5f5] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+442084713638"
              className="ml-2 px-5 py-2 bg-[#d4a017] text-[#0a0a0a] text-sm font-semibold rounded hover:bg-[#f0c040] transition-colors duration-200"
            >
              Book Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#f5f5f5] p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#111111] border-t border-[#2a2a2a]">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-3 px-2 text-[#9ca3af] hover:text-[#f5f5f5] border-b border-[#2a2a2a] last:border-0 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+442084713638"
              className="mt-3 px-5 py-3 bg-[#d4a017] text-[#0a0a0a] font-semibold rounded text-center hover:bg-[#f0c040] transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
