import { Phone, Clock, CreditCard, Nfc } from "lucide-react";
import BookingCTA from "@/components/BookingCTA";
import SectionHeading from "@/components/SectionHeading";

const rates = [
  { session: "Per Hour (Peak)", snooker: "Contact Us", pool: "Contact Us" },
  { session: "Per Hour (Off-Peak)", snooker: "Contact Us", pool: "Contact Us" },
  { session: "Half Hour", snooker: "Contact Us", pool: "Contact Us" },
  { session: "Full Day", snooker: "Contact Us", pool: "Contact Us" },
  { session: "Member Rate", snooker: "Discounted", pool: "Discounted" },
];

export default function TableRatesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[380px] flex items-center">
        <img
          src="/images/eight-ball.jpg"
          alt="Snooker table close-up"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, rgba(45,106,79,0.15) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Pricing</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Table Rates
          </h1>
          <p className="text-[#9ca3af] text-lg">
            Competitive pricing for everyone — from casual sessions to all-day play.
          </p>
        </div>
      </section>

      {/* Open 24h callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-[#111111] border border-[#2d6a4f]/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#2d6a4f]/20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#40916c]" />
            </div>
            <div>
              <p className="text-[#f5f5f5] font-semibold">Open 24 Hours, 7 Days a Week</p>
              <p className="text-[#9ca3af] text-sm">No need to book — just walk in any time</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#40916c] animate-pulse-dot" />
            <span className="text-[#40916c] text-sm font-medium">Open Now</span>
          </div>
        </div>
      </section>

      {/* Rate Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <SectionHeading title="Rate Overview" subtitle="All rates include table hire. Please contact us or visit for current pricing." />
        <div className="overflow-x-auto rounded-2xl border border-[#2a2a2a]">
          <table className="w-full">
            <thead>
              <tr className="bg-[#111111] border-b border-[#2a2a2a]">
                <th className="text-left px-6 py-4 text-xs uppercase tracking-widest text-[#9ca3af]">
                  Session Type
                </th>
                <th className="text-center px-6 py-4 text-xs uppercase tracking-widest text-[#9ca3af]">
                  Snooker Tables
                </th>
                <th className="text-center px-6 py-4 text-xs uppercase tracking-widest text-[#9ca3af]">
                  Pool Tables
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {rates.map((row, i) => (
                <tr
                  key={row.session}
                  className={`${i % 2 === 0 ? "bg-[#1a1a1a]" : "bg-[#111111]"} hover:bg-[#2a2a2a] transition-colors`}
                >
                  <td className="px-6 py-5 text-[#f5f5f5] font-medium">{row.session}</td>
                  <td className="px-6 py-5 text-center text-[#d4a017] font-semibold">{row.snooker}</td>
                  <td className="px-6 py-5 text-center text-[#d4a017] font-semibold">{row.pool}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[#9ca3af] text-sm text-center">
          * Prices vary by time. Contact us for exact rates or just walk in — no booking required.
        </p>
      </section>

      {/* Payment Methods */}
      <section className="bg-[#0d0d0d] py-16 border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#9ca3af] mb-8">Payment Methods</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              { icon: CreditCard, label: "Credit Card" },
              { icon: CreditCard, label: "Debit Card" },
              { icon: Nfc, label: "Contactless / NFC" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-[#9ca3af] text-sm"
              >
                <Icon className="w-4 h-4 text-[#40916c]" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call CTA */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-[#9ca3af] mb-4">Get current rates or reserve a table</p>
          <a
            href="tel:+442084713638"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#f0c040] transition-all duration-200 text-xl"
          >
            <Phone className="w-6 h-6" />
            Call to Book: +44 20 8471 3638
          </a>
        </div>
      </section>

      <BookingCTA title="Walk-ins always welcome" />
    </>
  );
}
