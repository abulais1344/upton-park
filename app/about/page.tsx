import { Trophy, Heart, Users } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";
import SectionHeading from "@/components/SectionHeading";
import BookingCTA from "@/components/BookingCTA";

const players = [
  {
    name: "Jimmy White",
    title: "Founder",
    description:
      "Six-time World Championship finalist and snooker legend. Jimmy co-founded Upton Park Snooker Centre in 1985, bringing world-class facilities to East London.",
  },
  {
    name: "Tony Drago",
    title: "Co-Founder",
    description:
      "The Maltese Falcon — holder of the fastest competitive 147 break. Tony helped establish the club as one of London's premier snooker venues.",
  },
  {
    name: "Ronnie O'Sullivan",
    title: "World No.1 · 7× World Champion",
    description:
      "Widely regarded as the greatest snooker player of all time, Ronnie has visited and played at Upton Park over the years.",
  },
  {
    name: "Ken Doherty",
    title: "World Champion 1997",
    description:
      "The Darlin' of Dublin, Ken Doherty shocked the world by defeating Stephen Hendry in the 1997 World Championship final.",
  },
  {
    name: "Peter Ebdon",
    title: "World Champion 2002",
    description:
      "Former world number one and known for his tenacious match play, Peter Ebdon lifted the World Championship trophy in 2002.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-24 overflow-hidden min-h-[420px] flex items-center"
      >
        <img
          src="/images/hall-classic.jpg"
          alt="Upton Park Snooker Centre"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(45,106,79,0.2) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Est. 1985</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Story
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            Four decades of snooker history, world champions, and community — all under one roof.
          </p>
        </div>
      </section>

      {/* Club History */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Club History" />

        <div className="space-y-8 mt-2">
          {[
            {
              year: "1985",
              icon: Trophy,
              title: "The Beginning",
              text: "Upton Park Snooker Centre was founded in 1985 by two of snooker's most celebrated names — Jimmy White and Tony Drago. Their vision was simple: create a world-class snooker venue in the heart of East London, accessible to every level of player.",
            },
            {
              year: "1990s",
              icon: Heart,
              title: "A Community Hub",
              text: "Through the 1990s, the club grew into the social heart of the local community. World champions began visiting, league nights were established, and the club developed a reputation for immaculate tables and a welcoming atmosphere.",
            },
            {
              year: "2000s",
              icon: Users,
              title: "Champions on the Tables",
              text: "Legendary players including Ken Doherty, Peter Ebdon, and Ronnie O'Sullivan all played at Upton Park. The club hosted Jimmy White exhibition matches, cementing its status as London's premier snooker destination.",
            },
            {
              year: "Today",
              icon: Trophy,
              title: "40 Years Strong",
              text: "Now in its fifth decade, Upton Park Snooker Centre continues to thrive with 25 tables, a fully licensed bar, and an open-door policy for players of all ages and abilities. Open 24 hours, 7 days a week.",
            },
          ].map(({ year, icon: Icon, title, text }) => (
            <div key={year} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#2d6a4f]/20 border border-[#2d6a4f]/40 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#40916c]" />
                </div>
                <div className="w-px flex-1 bg-[#2a2a2a] mt-3" />
              </div>
              <div className="pb-8">
                <span className="text-xs uppercase tracking-widest text-[#d4a017]">{year}</span>
                <h3 className="text-xl font-bold text-[#f5f5f5] mt-1 mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                  {title}
                </h3>
                <p className="text-[#9ca3af] leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Banner */}
      {/* REPLACE WITH REAL CLUB PHOTO when available */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
        <div className="relative rounded-xl overflow-hidden h-72">
          <img
            src="/images/hall-main.jpg"
            alt="Snooker tables at Upton Park"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <p className="absolute bottom-4 left-6 text-[#9ca3af] text-sm tracking-widest uppercase">
            Upton Park Snooker Centre — Est. 1985
          </p>
        </div>
      </section>

      {/* Hall of Fame */}
      <section className="bg-[#0d0d0d] border-y border-[#2a2a2a] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Hall of Fame"
            subtitle="The legends who have made Upton Park part of snooker history."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {players.map((p) => (
              <PlayerCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Sean O'Sullivan */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 md:p-12">
          <p className="text-xs uppercase tracking-widest text-[#d4a017] mb-4">Local Legend</p>
          <h2
            className="text-3xl font-bold text-[#f5f5f5] mb-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Sean O&apos;Sullivan
          </h2>
          <p className="text-[#9ca3af] leading-relaxed">
            A former player and coach with deep roots in the East London snooker scene,
            Sean O&apos;Sullivan has been a familiar face at Upton Park for many years.
            Known for his dedication to developing local talent and sharing the club&apos;s
            rich history with new generations of players, Sean embodies everything the
            club stands for: passion, community, and a love of the game.
          </p>
        </div>
      </section>

      {/* Club Ethos */}
      <section className="bg-[#0d0d0d] border-t border-[#2a2a2a] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#40916c] mb-4">Our Philosophy</p>
          <h2
            className="text-4xl font-bold text-[#f5f5f5] mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            A Club for Everyone
          </h2>
          <p className="text-[#9ca3af] text-lg leading-relaxed">
            From world champions to first-timers picking up a cue for the first time —
            Upton Park Snooker Centre has always been a place where everyone is welcome.
            Walk in any time, 24 hours a day, and experience London&apos;s most iconic
            snooker club for yourself.
          </p>
        </div>
      </section>

      <BookingCTA title="Come and Play" />
    </>
  );
}
