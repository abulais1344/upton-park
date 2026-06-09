"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Users,
  Beer,
  Wine,
  UtensilsCrossed,
  Tv2,
  ChevronRight,
  Trophy,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import FacilityCard from "@/components/FacilityCard";
import PlayerCard from "@/components/PlayerCard";
import ReviewCard from "@/components/ReviewCard";
import BookingCTA from "@/components/BookingCTA";
import SectionHeading from "@/components/SectionHeading";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function RevealSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

const players = [
  { name: "Jimmy White", title: "Founder", description: "Six-time World Championship finalist, opened the club in 1985." },
  { name: "Tony Drago", title: "Co-Founder", description: "Maltese legend, fastest 147 in history, co-founded the club." },
  { name: "Ronnie O'Sullivan", title: "World No.1", description: "Seven-time World Champion, a regular visitor to the club." },
  { name: "Ken Doherty", title: "World Champion 1997", description: "Irish legend, lifted the World Championship trophy." },
  { name: "Peter Ebdon", title: "World Champion 2002", description: "Tactical genius and former world number one." },
];

const reviews = [
  {
    name: "Marcus T.",
    rating: 5,
    date: "March 2024",
    text: "Absolutely brilliant place. Tables are in immaculate condition and the atmosphere is fantastic. A true snooker institution.",
  },
  {
    name: "Sarah K.",
    rating: 4,
    date: "January 2024",
    text: "Great value for money and staff are really friendly. Love the history of this place — you can feel it the moment you walk in.",
  },
  {
    name: "James R.",
    rating: 5,
    date: "November 2023",
    text: "Been coming here for 10 years. The best snooker club in East London, hands down. The bar is a bonus — great table service.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden felt-texture">
        <img
          src="/images/hall-main.jpg"
          alt="Upton Park Snooker Centre — main hall"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 20%, rgba(45,106,79,0.18) 0%, transparent 65%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,160,23,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] border border-[#2a2a2a] rounded-full mb-8 animate-fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-[#40916c] animate-pulse-dot" />
            <span className="text-xs uppercase tracking-widest text-[#9ca3af]">
              Open 24 Hours
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#f5f5f5] leading-tight animate-fade-in-up"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            London&apos;s Premier
            <br />
            <span className="text-[#d4a017]">Snooker Venue</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-[#9ca3af] tracking-wide animate-fade-in-up delay-200">
            Est. 1985 &nbsp;·&nbsp; 25 Tables &nbsp;·&nbsp; Open 24 Hours
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <a
              href="tel:+442084713638"
              className="px-8 py-4 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#f0c040] transition-all duration-200 text-base"
            >
              Book a Table
            </a>
            <Link
              href="/table-rates"
              className="px-8 py-4 border border-[#2a2a2a] text-[#f5f5f5] font-medium rounded-lg hover:border-[#40916c] hover:text-[#40916c] transition-all duration-200 text-base"
            >
              View Table Rates
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9ca3af] animate-fade-in delay-500">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#9ca3af] to-transparent" />
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#111111] border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#2a2a2a]">
            <StatCard value="40+" label="Years of Excellence" />
            <StatCard value="25" label="Snooker & Pool Tables" />
            <StatCard value="4.2★" label="Google Rating · 315 Reviews" />
            <StatCard value="24/7" label="Open Every Day" />
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <RevealSection>
            <SectionHeading title="Where Champions Play" />
            <p className="text-[#9ca3af] leading-relaxed text-base mt-6">
              Upton Park Snooker Centre has been London&apos;s home of snooker since 1985,
              opened by legendary players Jimmy White and Tony Drago. Over four decades,
              the club has hosted world champions Ken Doherty, Peter Ebdon, and Ronnie
              O&apos;Sullivan — while remaining a welcoming home for every level of player.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <Link
                href="/about"
                className="flex items-center gap-2 text-[#d4a017] text-sm font-medium hover:text-[#f0c040] transition-colors"
              >
                Our Full Story <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/facilities"
                className="flex items-center gap-2 text-[#9ca3af] text-sm hover:text-[#f5f5f5] transition-colors"
              >
                Explore Facilities <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <RevealSection className="delay-200">
            <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden bg-[#111111] border border-[#2a2a2a]">
              <img
                src="/images/hall-classic.jpg"
                alt="Upton Park Snooker Club interior"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#d4a017] opacity-70 rounded-tl" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#d4a017] opacity-70 rounded-br" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Facilities ── */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              title="World-Class Facilities"
              subtitle="Purpose-built for serious play, open to everyone."
              centered
            />
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            {[
              {
                icon: Trophy,
                title: "Main Snooker Area",
                description:
                  "12 full-size and 1 ¾-size snooker tables in a spacious, well-lit environment. Professionally maintained to tournament standard.",
                detail: "13 tables",
              },
              {
                icon: Star,
                title: "Match Area",
                description:
                  "3 dedicated full-size match tables in a quieter section, perfect for competitive play and practising under pressure.",
                detail: "3 tables",
              },
              {
                icon: Users,
                title: "Pool Rooms",
                description:
                  "Two separate pool rooms housing 9 American pool tables — ideal for groups, casual players, and those new to cue sports.",
                detail: "9 pool tables",
              },
            ].map((f, i) => (
              <RevealSection key={f.title} className={`delay-${(i + 1) * 100}`}>
                <FacilityCard {...f} />
              </RevealSection>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#2a2a2a] text-[#9ca3af] rounded-lg hover:border-[#40916c] hover:text-[#40916c] transition-all duration-200 text-sm"
            >
              All Facilities <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bar & Lounge ── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <RevealSection>
            <SectionHeading title="Luxurious Lounge Bar" />
            <ul className="space-y-4 mt-6">
              {[
                "Table service by friendly, attentive staff",
                "Full alcohol menu: beer, spirits, wine & cocktails",
                "Touch screen & jackpot entertainment machines",
                "Duty managers always on hand",
                "Relaxed atmosphere perfect for socialising",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#9ca3af]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#d4a017] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </RevealSection>

          <RevealSection className="delay-200">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Beer, label: "Draught Beer" },
                { icon: Wine, label: "Wine & Spirits" },
                { icon: UtensilsCrossed, label: "Food & Snacks" },
                { icon: Tv2, label: "Entertainment" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex flex-col items-center gap-3 card-hover"
                >
                  <Icon className="w-8 h-8 text-[#40916c]" />
                  <span className="text-[#9ca3af] text-sm text-center">{label}</span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Membership Banner ── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d2018 0%, #1a3d2b 50%, #0d2018 100%)",
        }}
      >
        <div
          className="absolute inset-0 felt-texture opacity-40"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, rgba(64,145,108,0.15) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <RevealSection>
            <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Exclusive Access</p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-6"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Become a Member
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              Unlock members-only rates, priority table access, and become part of
              London&apos;s most storied snooker community.
            </p>
            <Link
              href="/membership"
              className="inline-block px-10 py-4 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#f0c040] transition-all duration-200 text-base"
            >
              View Membership Options
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ── Hall of Fame ── */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              title="Hall of Fame"
              subtitle="Legends who have graced our tables."
            />
          </RevealSection>
          <div className="flex gap-5 overflow-x-auto pb-4 -mx-4 px-4 mt-4">
            {players.map((p) => (
              <PlayerCard key={p.name} {...p} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#d4a017] text-sm hover:text-[#f0c040] transition-colors"
            >
              Full Club History <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <SectionHeading title="What Our Members Say" />
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-6 py-4 text-center shrink-0">
              <div className="flex items-center gap-1 justify-center mb-1">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d4a017] text-[#d4a017]" />
                ))}
                <Star className="w-4 h-4 text-[#d4a017]" />
              </div>
              <p
                className="text-2xl font-bold text-[#f5f5f5]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                4.2 / 5
              </p>
              <p className="text-[#9ca3af] text-xs mt-1">315 Google Reviews</p>
            </div>
          </div>
        </RevealSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <RevealSection key={r.name} className={`delay-${(i + 1) * 100}`}>
              <ReviewCard {...r} />
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ── Gallery ── */}
      {/* REPLACE ALL 6 WITH REAL CLUB PHOTOS FROM INSTAGRAM @uptonparksnooker when available */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            title="Inside the Club"
            subtitle="A glimpse of London's finest snooker venue."
            centered
          />
        </RevealSection>
        <div
          className="mt-8"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "auto",
            gap: "12px",
          }}
        >
          {/* Image 1 — tall, spans 2 rows */}
          <div
            className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group"
            style={{ gridRow: "span 2" }}
          >
            <img
              src="/images/hall-main.jpg"
              alt="Main snooker hall"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>

          {/* Image 2 */}
          <div className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group" style={{ height: "220px" }}>
            <img
              src="/images/balls-racked.webp"
              alt="Pool balls racked"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>

          {/* Image 3 */}
          <div className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group" style={{ height: "220px" }}>
            <img
              src="/images/hall-classic.jpg"
              alt="Classic snooker hall"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>

          {/* Image 4 */}
          <div className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group" style={{ height: "220px" }}>
            <img
              src="/images/eight-ball.jpg"
              alt="8-ball on snooker table"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>

          {/* Image 5 */}
          <div className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group" style={{ height: "220px" }}>
            <img
              src="/images/hall-dark.jpg"
              alt="Snooker tables"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>
        </div>

        {/* Mobile 2-col fallback row */}
        <div className="mt-3">
          <div className="relative overflow-hidden rounded-lg bg-[#1a1a1a] group h-56 md:h-72">
            <img
              src="/images/hall-classic.jpg"
              alt="Snooker club atmosphere"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Upton Park Snooker Centre
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Location & Hours ── */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              title="Find Us"
              subtitle="We're in the heart of East London — easy to reach and always open."
            />
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mt-4">
            <RevealSection>
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Address", value: "358-362 Green St, London E13 9AP" },
                  { icon: Phone, label: "Phone", value: "+44 20 8471 3638", href: "tel:+442084713638" },
                  { icon: Clock, label: "Opening Hours", value: "Open 24 Hours, 7 Days a Week" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 flex items-start gap-4 card-hover"
                  >
                    <Icon className="w-5 h-5 text-[#d4a017] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#9ca3af] mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="text-[#f5f5f5] font-medium hover:text-[#d4a017] transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="text-[#f5f5f5] font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection className="delay-200">
              <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] h-80">
                <iframe
                  src="https://maps.google.com/maps?q=358-362+Green+St+London+E13+9AP&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Upton Park Snooker Centre Location"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
