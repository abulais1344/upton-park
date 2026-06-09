import { Trophy, Star, Users, Beer, Accessibility, Tag } from "lucide-react";
import FacilityCard from "@/components/FacilityCard";
import BookingCTA from "@/components/BookingCTA";
import SectionHeading from "@/components/SectionHeading";

const facilities = [
  {
    icon: Trophy,
    title: "Main Snooker Area",
    description:
      "12 full-size and 1 ¾-size snooker tables. Every table is professionally maintained to match-play standard with pristine baize and accurate pockets.",
    detail: "12 full-size + 1 ¾-size tables",
    image: "/images/hall-classic.jpg",
  },
  {
    icon: Star,
    title: "Match Area",
    description:
      "3 full-size dedicated match tables in a quieter zone, offering a competition atmosphere. Perfect for league practice, club nights, and one-on-one challenges.",
    detail: "3 full-size match tables",
    image: "/images/hall-dark.jpg",
  },
  {
    icon: Users,
    title: "American Pool Rooms",
    description:
      "Two dedicated pool rooms featuring 9 American pool tables. Great for groups, parties, and beginners who want a more relaxed game.",
    detail: "9 pool tables across 2 rooms",
    image: "/images/balls-racked.webp",
  },
  {
    icon: Beer,
    title: "Lounge Bar",
    description:
      "A fully licensed lounge bar with table service. Enjoy beer, wine, spirits, soft drinks, and snacks while you watch the action or relax between sessions.",
    detail: "Full bar & table service",
    image: "/images/hall-main.jpg",
  },
];

const tags = ["Casual", "Quiet", "Great for Groups", "Tournament Ready", "24 Hours", "Accessible"];

export default function FacilitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[400px] flex items-center">
        <img
          src="/images/hall-main.jpg"
          alt="Upton Park Snooker Centre facilities"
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
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">The Club</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Facilities
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            25 tables, a licensed bar, and 40 years of tradition — everything you need for the perfect session.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {facilities.map((f) => (
            <FacilityCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Atmosphere tags */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Tag className="w-5 h-5 text-[#d4a017]" />
            <h3 className="text-[#f5f5f5] font-semibold text-lg" style={{ fontFamily: "Playfair Display, serif" }}>
              Atmosphere
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-[#2d6a4f]/20 border border-[#2d6a4f]/40 text-[#40916c] text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="bg-[#0d0d0d] border-y border-[#2a2a2a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Accessibility" subtitle="Upton Park Snooker Centre is committed to being inclusive." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Accessibility,
                title: "Wheelchair Accessible Entrance",
                desc: "Step-free access to the main entrance and all table areas.",
              },
              {
                icon: Accessibility,
                title: "Accessible Car Park",
                desc: "Dedicated wheelchair-accessible parking spaces available on site.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#2d6a4f]/20 rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#40916c]" />
                </div>
                <div>
                  <p className="text-[#f5f5f5] font-medium mb-1">{title}</p>
                  <p className="text-[#9ca3af] text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
