"use client";

import { useState } from "react";
import { CheckCircle2, Trophy, Users, Shield, Sword } from "lucide-react";
import BookingCTA from "@/components/BookingCTA";
import SectionHeading from "@/components/SectionHeading";

const benefits = [
  { icon: Trophy, text: "Access to all 25 snooker and pool tables" },
  { icon: CheckCircle2, text: "Members-only discounted rates" },
  { icon: Shield, text: "Hall of Fame legacy — join a club with history" },
  { icon: Sword, text: "Competition eligibility for club tournaments" },
  { icon: Users, text: "Dedicated members area & lounge access" },
  { icon: CheckCircle2, text: "Priority table booking during peak hours" },
];

export default function MembershipPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email) {
      setError("Please fill in your name and email.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-24 overflow-hidden min-h-[420px] flex items-center"
      >
        <img
          src="/images/hall-main.jpg"
          alt="Upton Park Snooker Centre"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 60% 30%, rgba(64,145,108,0.15) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Exclusive</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Join the Club
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-xl mx-auto">
            Become part of a legacy. Members enjoy exclusive rates, tournament access,
            and a community built over four decades.
          </p>
        </div>
      </section>

      {/* Benefits — 2-col: image left, benefits right */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Side image */}
          <div className="relative rounded-2xl overflow-hidden bg-[#1a1a1a] hidden lg:block" style={{ minHeight: "480px" }}>
            <img
              src="/images/hall-classic.jpg"
              alt="Upton Park Snooker Club"
              loading="lazy"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          <div>
            <SectionHeading title="Member Benefits" subtitle="Everything included with your membership." />
            <div className="grid grid-cols-1 gap-4">
              {benefits.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="card-hover bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-[#d4a017]/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#d4a017]" />
                  </div>
                  <p className="text-[#f5f5f5] text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Members Login Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9ca3af] mb-2">Members Area</p>
            <h3 className="text-[#f5f5f5] text-xl font-bold" style={{ fontFamily: "Playfair Display, serif" }}>
              Member Login Portal
            </h3>
            <p className="text-[#9ca3af] text-sm mt-1">Access your account, booking history, and exclusive member offers.</p>
          </div>
          <button
            disabled
            className="px-8 py-3 bg-[#2a2a2a] text-[#9ca3af] rounded-lg text-sm font-medium cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>
      </section>

      {/* Membership Enquiry Form */}
      <section className="bg-[#0d0d0d] border-y border-[#2a2a2a] py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Membership Enquiry"
            subtitle="Fill in your details and we'll be in touch with everything you need to know."
            centered
          />

          {submitted ? (
            <div className="mt-8 bg-[#2d6a4f]/20 border border-[#40916c]/40 rounded-2xl p-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#40916c] mx-auto mb-4" />
              <h3 className="text-[#f5f5f5] text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                Enquiry Received!
              </h3>
              <p className="text-[#9ca3af]">We&apos;ll get back to you within 24 hours. Thank you for your interest.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {error && (
                <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3">
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+44..."
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Any questions about membership?"
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#f0c040] transition-all duration-200 text-base"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </section>

      <BookingCTA title="Questions about membership?" />
    </>
  );
}
