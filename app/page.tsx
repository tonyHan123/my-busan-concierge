"use client";

import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";

const heroImage = "/images/haeundae.jpg";

const WHY_CARDS = [
  {
    img: "/images/why-concierge.jpg",
    title: "White-glove Concierge Support",
    bullets: [
      "Dedicated personal travel concierge",
      "24/7 on-trip support",
      "Pre-trip VIP reconfirmation",
      "Vetted, concierge-approved vendors",
      "Optional enhancements & add-ons",
    ],
  },
  {
    img: "/images/why-unboxing.jpg",
    title: "Signature Welcome Experience",
    bullets: [
      "Delivered in a luxe welcome kit",
      "Pre-curated, high-end experiences",
      "Seamless booking: air · hotel · transfers",
      "Built-in trip insurance options",
      "Personalized digital itinerary app",
    ],
  },
  {
    img: "/images/why-tech.jpg",
    title: "Simple Tech, Smart Redemptions",
    bullets: [
      "Online quote & redemption portal",
      "Custom destination catalog by brand",
      "Post-travel tax reporting",
      "No group logistics or admin hassle",
    ],
  },
];

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="font-semibold tracking-wide text-lg">
          BUSAN ELITE CONCIERGE
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#intro" className="hover:opacity-70">
            Introduction
          </a>
          <a href="/site/services/medical" className="hover:opacity-70">
            Medical / K-beauty
          </a>
          <a href="/site/services/business" className="hover:opacity-70">
            Business
          </a>
          <a href="/site/services/tourism" className="hover:opacity-70">
            Tourism
          </a>
          <a href="/site/services/accommodation" className="hover:opacity-70">
            Accommodation
          </a>
          <a href="#contact" className="hover:opacity-70">
            Contact
          </a>
          <a href="#contact">
            <Button className="rounded-2xl">Get Your Quote</Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header
      className="relative h-[86vh] w-full flex items-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto max-w-7xl px-6 text-white">
        <div className="max-w-3xl pt-24">
          <p className="uppercase tracking-widest text-xs md:text-sm mb-4 opacity-90">
            Premium Business & Tour Concierge — Busan
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6">
            Bespoke Tours, VIP Events & Executive Meetings
          </h1>
          <p className="text-base md:text-lg text-white/90 mb-8">
            Fluent English team · Former U.S. police security lead · Experts
            across MICE, medical and lifestyle experiences
          </p>
          <div className="flex gap-3">
            <a href="#services">
              <Button size="lg" className="rounded-2xl">
                Explore Services
              </Button>
            </a>
            <a href="#contact">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-2xl"
              >
                Contact
              </Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/** ---------- Introduction Section ---------- */
function ImpactVideo() {
  return (
    <section
      id="intro"
      aria-label="Do you have a plan to visit busan?"
      className="bg-white scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <h2 className="text-center text-2xl md:text-3xl font-semibold tracking-tight mb-4">
          Do you have a plan to visit Busan? <br className="hidden md:block" />
          Choose us
        </h2>
        <div className="mx-auto mb-6 h-1 w-16 rounded bg-slate-300" />

        <div className="relative w-full overflow-hidden rounded-2xl shadow">
          <div className="aspect-video">
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
              poster="/images/haeundae.jpg"
            >
              <source src="/videos/unforgettable.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

/** ---------- Our Main Services (modern cards) ---------- */
function Services() {
  const items = [
    {
      id: "medical",
      href: "/site/services/medical",
      img: "/images/svc-medical.jpg",
      n: "1",
      title: "Medical / K-beauty Tours",
      desc: [
        "A. Hospital reservations & check-ups",
        "B. Medical interpretation",
        "C. Aesthetic, beauty & massage coordination",
      ],
    },
    {
      id: "business",
      href: "/site/services/business",
      img: "/images/svc-business.jpg",
      n: "2",
      title: "Business Meetings",
      desc: [
        "A. Venue sourcing & business plan",
        "B. Interpretation services",
        "C. Shopping & group sightseeing",
      ],
    },
    {
      id: "tourism",
      href: "/site/services/tourism",
      img: "/images/svc-tours.jpg",
      n: "3",
      title: "Tourism Consulting",
      desc: [
        "A. Curated gourmet & attractions tours",
        "Custom routes, transport & guide arrangements",
        "Incentive tour design upon request",
      ],
    },
    {
      id: "accommodation",
      href: "/site/services/accommodation",
      img: "/images/svc-stay.jpg",
      n: "4",
      title: "Long-Stay Accommodation Support",
      desc: [
        "Hotel · residence · serviced apartment partnerships",
        "Monthly long-stay plans & airport pickup",
        "Settlement assistance for comfortable stays",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl md:text-4xl font-semibold tracking-tight">
          Our Main Services
        </h2>
        <div className="mx-auto mt-4 mb-10 h-1 w-16 rounded bg-slate-300" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="group overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg scroll-mt-24"
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center justify-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold shadow">
                  {s.n}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                  {s.desc.map((line, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="select-none">✓</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={s.href}
                  className="mt-5 inline-block text-sm font-medium underline underline-offset-4 transition group-hover:no-underline"
                >
                  Learn more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** ---------- Remaining Sections ---------- */
function WhyUs() {
  return (
    <section id="whyus" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-4">
          WITH BEC, EVERY GUEST RECEIVES
        </h2>
        <div className="mx-auto h-0.5 w-16 bg-slate-300 mb-10" />
        <div className="grid md:grid-cols-3 gap-6">
          {WHY_CARDS.map((c) => (
            <div
              key={c.title}
              className="relative overflow-hidden rounded-2xl shadow-lg border bg-white"
            >
              <img
                src={c.img}
                alt={c.title}
                className="w-full h-56 object-cover"
              />
              <div className="bg-[#2C7A7B] text-white p-6">
                <h3 className="text-xl font-semibold mb-3 leading-snug">
                  {c.title}
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed">
                  {c.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioBanner() {
  return (
    <section id="portfolio" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">
            Portfolio & Case Studies
          </h3>
          <p className="text-slate-600 mb-6">
            From executive meetings and hosted buyer programs to private
            culinary tours and wellness checkups — see how we deliver for
            global clients.
          </p>
          <div className="flex gap-3">
            <Button className="rounded-2xl">Latest Cases</Button>
            <Button variant="secondary" className="rounded-2xl">
              Client Stories
            </Button>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={heroImage}
            alt="Haeundae preview"
            className="w-full h-72 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl border p-8 md:p-12 bg-white shadow-sm">
          <h3 className="text-2xl md:text-3xl font-semibold mb-3">
            Contact & Reservations
          </h3>
          <p className="text-slate-600 mb-8">
            Tell us your dates, party size, and purpose (tour / business /
            security / long-stay). We respond within 24h.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>+82 (0)51-000-0000</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <a
                  className="underline"
                  href="mailto:booking@busanelite.com"
                >
                  booking@busanelite.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Haeundae, Busan, South Korea</span>
              </div>
            </div>
            <form
              className="space-y-4"
              action="mailto:booking@busanelite.com"
              method="post"
              encType="text/plain"
            >
              <input
                className="w-full border rounded-xl px-4 py-3"
                placeholder="Name"
              />
              <input
                className="w-full border rounded-xl px-4 py-3"
                placeholder="Email"
              />
              <textarea
                className="w-full border rounded-xl px-4 py-3 h-28"
                placeholder="Message (dates / party size / requests)"
              />
              <Button className="rounded-2xl" type="submit">
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t bg-white">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          © {new Date().getFullYear()} Busan Elite Concierge. All rights
          reserved.
        </div>
        <div className="text-sm text-slate-600 flex gap-4">
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <a href="#" className="hover:underline">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <div className="font-sans">
      <Nav />
      <Hero />
      <ImpactVideo />
      <Services />
      <WhyUs />
      <PortfolioBanner />
      <Contact />
      <Footer />
    </div>
  );
}
