"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Accessibility, CheckCircle2, CreditCard, Nfc } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(45,106,79,0.15) 0%, transparent 60%)" }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Get in Touch</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Contact Us
          </h1>
          <p className="text-[#9ca3af] text-lg">We&apos;re open 24/7 — pop in or give us a call.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info + Map */}
          <div className="space-y-6">
            <SectionHeading title="Visit Us" />
            {[
              { icon: MapPin, label: "Address", value: "358-362 Green St, London E13 9AP" },
              { icon: Phone, label: "Phone", value: "+44 20 8471 3638", href: "tel:+442084713638" },
              { icon: Clock, label: "Hours", value: "Open 24 Hours, 7 Days a Week" },
              { icon: Accessibility, label: "Accessibility", value: "Wheelchair accessible entrance & car park" },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 flex items-start gap-4"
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

            {/* Payment methods */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5">
              <p className="text-xs uppercase tracking-widest text-[#9ca3af] mb-4">We Accept</p>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: CreditCard, label: "Credit Card" },
                  { icon: CreditCard, label: "Debit Card" },
                  { icon: Nfc, label: "Contactless" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-2 bg-[#111111] border border-[#2a2a2a] rounded-lg text-[#9ca3af] text-xs"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#40916c]" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] h-72">
              <iframe
                src="https://maps.google.com/maps?q=358-362+Green+St+London+E13+9AP&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Upton Park Snooker Centre Map"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <SectionHeading title="Send a Message" />
            {submitted ? (
              <div className="bg-[#2d6a4f]/20 border border-[#40916c]/40 rounded-2xl p-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#40916c] mx-auto mb-4" />
                <h3 className="text-[#f5f5f5] text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                  Message Sent!
                </h3>
                <p className="text-[#9ca3af]">Thanks for reaching out. We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#9ca3af] mb-2">Message *</label>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-[#f5f5f5] placeholder-[#9ca3af] focus:outline-none focus:border-[#40916c] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#f0c040] transition-all duration-200 text-base"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
