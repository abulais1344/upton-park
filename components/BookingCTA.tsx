import { Phone } from "lucide-react";

interface BookingCTAProps {
  title?: string;
}

export default function BookingCTA({
  title = "Ready to Play?",
}: BookingCTAProps) {
  return (
    <section className="relative border-y border-[#2a2a2a] py-12 overflow-hidden">
      <img
        src="/images/balls-racked.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3
            className="text-2xl font-bold text-[#f5f5f5]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            {title}
          </h3>
          <p className="text-[#9ca3af] mt-1">
            Call us to book a table or just walk in — we&apos;re always open.
          </p>
        </div>
        <a
          href="tel:+442084713638"
          className="flex items-center gap-3 px-8 py-4 bg-[#d4a017] text-[#0a0a0a] font-bold rounded-lg hover:bg-[#f0c040] transition-colors duration-200 text-lg whitespace-nowrap"
        >
          <Phone className="w-5 h-5" />
          +44 20 8471 3638
        </a>
      </div>
    </section>
  );
}
