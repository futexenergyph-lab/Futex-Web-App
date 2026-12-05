import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Wrench,
  Zap,
  Award,
  ArrowRight,
  CheckCircle2,
  Target,
  Eye,
  HardHat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  COMPANY,
  ACCREDITATION,
  KEY_FEATURES,
  MISSION,
  VISION,
  OUR_COMMITMENT,
} from "@/lib/company";

// ---------------------------------------------------------------------------
// Homepage — dark-navy + green theme approved from the company-profile mockup.
// All buttons keep their original destinations (/contact#book, /packages, ...).
// ---------------------------------------------------------------------------

const NAVY = "bg-[#0b1830]";

const HERO_BADGES = [
  { icon: ShieldCheck, label: ["DOE Accredited", "EVCS Provider"] },
  { icon: Wrench, label: ["Professional", "Workmanship"] },
  { icon: Zap, label: ["Hassle-Free", "Home Charging"] },
  { icon: Award, label: ["One-Year", "Warranty"] },
];

const FEATURE_IMAGES = [
  "/images/home/feat-protection.jpg",
  "/images/home/feat-app.jpg",
  "/images/home/feat-enclosure.webp",
];

const PACKAGE_TICKS = [
  "Smart EV Chargers",
  "GBT & Type 1 / Type 2",
  "Full Installation Packages",
  "Smart App Control",
  "1-Year Warranty",
];

const EV_CLIENTS = [
  { img: "client-bobby-andrews", name: "Mr. Bobby Andrews", brand: "Tesla" },
  { img: "client-nash-racela", name: "Coach Nash Racela", brand: "VinFast" },
  { img: "client-boss-toyo", name: "Boss Toyo", brand: "GMC Hummer EV" },
  { img: "client-cj-oftana", name: "CJ Oftana", brand: "BYD" },
  { img: "client-john-prats", name: "John Prats", brand: "DongFeng" },
  { img: "client-muhlach", name: "Muhlach Family", brand: "Denza · Pan de Muhlach" },
];

const SOLAR_PHOTOS = [
  { img: "solar-1", place: "Marikina City" },
  { img: "solar-2", place: "Nasugbu, Batangas" },
  { img: "solar-3", place: "Caloocan City" },
  { img: "solar-4", place: "Binangonan, Rizal" },
];

const SOLAR_LOCATIONS = [
  "Marikina City",
  "Nasugbu, Batangas",
  "Caloocan City",
  "Mendez, Cavite",
  "Ayala Alabang",
  "Binangonan, Rizal",
  "Calamba, Laguna",
];

const DOE_ROWS = [
  ["Accreditation", "EVCS Provider – Service"],
  ["Level", "National Accreditation"],
  ["Issued", "April 30, 2026"],
  ["Valid Until", ACCREDITATION.validUntil],
  ["Certificate No.", ACCREDITATION.number],
];

const PROMISE_CARDS = [
  {
    icon: HardHat,
    title: "Professional Workmanship",
    desc: "Clean, precise, and professional installation.",
  },
  {
    icon: Zap,
    title: "Hassle-Free Home Charging",
    desc: "Convenient, worry-free charging every day.",
  },
  {
    icon: ShieldCheck,
    title: "One-Year Warranty",
    desc: "After-installation warranty and support.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.14em] ${
        light ? "text-[#7ee0a0]" : "text-[#16923c]"
      }`}
    >
      {children}
    </p>
  );
}

function Dash() {
  return <div className="mt-3 h-1 w-12 rounded bg-[#22b14c]" />;
}

export default function HomePage() {
  return (
    <>
      {/* ===== Hero — full-bleed cover banner ===== */}
      <section className={`relative overflow-hidden ${NAVY} text-white`}>
        <div className="absolute inset-0">
          <Image
            src="/images/home/hero-wide.jpg"
            alt="Modern home with rooftop solar panels and an EV charging on a Futex wall charger"
            fill
            priority
            sizes="100vw"
            className="hidden object-cover object-[68%_55%] md:block"
          />
          <Image
            src="/images/home/hero-mobile.jpg"
            alt="Modern home with rooftop solar panels and an EV charging on a Futex wall charger"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_40%] md:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#081021]/55 via-[#081021]/40 to-[#081021]/90 md:bg-gradient-to-r md:from-[#081021]/95 md:via-[#081021]/60 md:to-[#081021]/5" />
        </div>
        <div className="container relative z-10 max-w-none">
          <div className="max-w-2xl pb-16 pt-44 md:py-24">
            <p className="font-sans text-4xl font-bold leading-tight md:text-5xl">
              FUTEX Energy
            </p>
            <h1 className="mt-1 text-3xl font-bold italic leading-tight md:text-4xl">
              Future-Ready
              <br />
              Power Solutions
            </h1>
            <p className="mt-4 text-[15px] font-semibold text-white/90">
              EV Charging · Solar Energy · Smart Energy Systems
            </p>
            <p className="mt-3 max-w-lg text-[15px] text-white/75">
              From home charging to solar power, Futex delivers innovative,
              safe, and reliable clean-energy solutions for a more sustainable
              future.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent">
                <Link href="/contact#book">
                  Book an Installation <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/packages">View Packages &amp; Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badge strip */}
      <section className="border-t border-white/10 bg-[#0e1f3d] text-white">
        <div className="container grid grid-cols-2 gap-x-2 gap-y-4 py-5 md:grid-cols-4">
          {HERO_BADGES.map((b) => (
            <span
              key={b.label[0]}
              className="flex items-center justify-center gap-2.5 text-[13px] font-semibold text-white/85"
            >
              <b.icon className="h-5 w-5 shrink-0 text-[#35d06a]" />
              <span>
                {b.label[0]}
                <br />
                {b.label[1]}
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* ===== Mission & Vision ===== */}
      <section className="container py-16 md:py-20">
        <Eyebrow>About Futex</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold text-[#132035]">
          Our Mission &amp; Vision
        </h2>
        <Dash />
        <p className="mt-3 text-sm text-muted-foreground">
          What drives us, and where we are headed.
        </p>
        <div className="mt-8 grid gap-7 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: MISSION },
            { icon: Eye, title: "Our Vision", text: VISION },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-xl border-t-4 border-[#22b14c] bg-[#eef3fa] p-7"
            >
              <h3 className="flex items-center gap-2.5 text-xl font-bold text-[#132035]">
                <c.icon className="h-5 w-5 text-[#16923c]" /> {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4a586e]">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Our Story ===== */}
      <section className={`${NAVY} py-16 text-white`}>
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow light>Our Story</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold">
              From solar installer to complete clean-energy provider.
            </h2>
            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
                <span className="rounded-full bg-[#22b14c] px-4 py-1.5 font-bold">
                  2023
                </span>
                <p className="pt-1.5 text-[15px] text-white/80">
                  Started as a solar panel installer.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="rounded-full bg-[#22b14c] px-4 py-1.5 font-bold">
                  2026
                </span>
                <p className="pt-1.5 text-[15px] text-white/80">
                  Expanded into EV charger installation and EV auto-parts
                  installation services — riding the EV boom to offer complete
                  clean-energy solutions.
                </p>
              </div>
            </div>
          </div>
          <Image
            src="/images/home/team.jpg"
            alt="The Futex Energy team"
            width={1009}
            height={656}
            className="rounded-2xl border border-white/15 shadow-2xl"
          />
        </div>
      </section>

      {/* ===== Key features ===== */}
      <section className="container py-16 md:py-20">
        <Eyebrow>Key Features</Eyebrow>
        <h2 className="mt-2 max-w-xl text-3xl font-bold text-[#132035]">
          Built for safety, convenience, and lasting performance.
        </h2>
        <Dash />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {KEY_FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="overflow-hidden rounded-xl bg-[#eef3fa]"
            >
              <Image
                src={FEATURE_IMAGES[i]}
                alt={f.title}
                width={800}
                height={600}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <div className="h-1 w-9 rounded bg-[#22b14c]" />
                <h3 className="mt-2.5 font-semibold text-[#132035]">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm text-[#4a586e]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== EV Charger Packages band ===== */}
      <section className={`${NAVY} py-16 text-white`}>
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow light>Futex Energy · Products</Eyebrow>
            <h2 className="mt-2 text-4xl font-bold uppercase leading-tight">
              EV Charger
              <br />
              <span className="text-[#35d06a]">Packages</span>
            </h2>
            <p className="mt-3 text-white/75">
              Smart EV Charging Solutions for Every Home.
            </p>
            <ul className="mt-6 space-y-3">
              {PACKAGE_TICKS.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2.5 font-semibold text-white/90"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#35d06a]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button asChild size="lg" variant="accent">
                <Link href="/packages">
                  View Packages <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-white/50">
              Full package inclusions and prices are on the Packages &amp;
              Pricing page.
            </p>
          </div>
          <Image
            src="/images/home/pkg-photo.jpg"
            alt="Futex Smart EV Charger turnover"
            width={1787}
            height={2000}
            className="rounded-2xl border border-white/15"
          />
        </div>
      </section>

      {/* ===== DOE Accreditation ===== */}
      <section className="container grid items-start gap-10 py-16 md:grid-cols-2 md:py-20">
        <div>
          <Eyebrow>DOE Accreditation</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold text-[#132035]">
            Recognized by the Department of Energy.
          </h2>
          <Dash />
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4a586e]">
            {COMPANY.legalName} is accredited by the{" "}
            <b>Department of Energy – Energy Utilization Management Bureau</b>{" "}
            as an Electric Vehicle Charging Station (EVCS) provider under DOE
            Department Circular No. 2023-05-0011.
          </p>
          <div className="mt-5 space-y-2.5">
            {DOE_ROWS.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[140px_1fr] gap-3 rounded-md border-l-4 border-[#22b14c] bg-[#eef3fa] px-4 py-3 text-sm"
              >
                <span className="text-[#4a586e]">{k}</span>
                <b className="text-[#132035]">{v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border bg-white p-3 shadow-lg">
          <Image
            src="/images/home/doe-cert.jpg"
            alt="DOE Certificate of Accreditation"
            width={1204}
            height={1714}
            className="w-full rounded-md"
          />
        </div>
      </section>

      {/* ===== EV projects — featured clients ===== */}
      <section className="bg-[#eef3fa] py-16 md:py-20">
        <div className="container">
          <Eyebrow>Our Projects</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold text-[#132035]">
            EV Charger Installation Projects
          </h2>
          <Dash />
          <p className="mt-3 text-sm text-muted-foreground">
            Completed home &amp; commercial EV charger installations.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {EV_CLIENTS.map((c) => (
              <figure
                key={c.name}
                className="overflow-hidden rounded-xl border bg-white shadow-sm"
              >
                <Image
                  src={`/images/home/${c.img}.jpg`}
                  alt={`${c.brand} EV charger installation for ${c.name}`}
                  width={990}
                  height={1554}
                  className="aspect-[3/3.4] w-full object-cover object-[50%_25%]"
                />
                <figcaption className="px-3.5 py-2.5 text-sm">
                  <b className="block text-[#132035]">{c.name}</b>
                  <span className="text-xs text-[#4a586e]">{c.brand}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-7">
            <Button asChild className="bg-[#0b1830] hover:bg-[#13244a]">
              <Link href="/services">
                View All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== Solar projects band ===== */}
      <section className={`${NAVY} py-16 text-white`}>
        <div className="container">
          <Eyebrow light>Futex Energy · Portfolio</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold">Solar Projects</h2>
          <Dash />
          <p className="mt-3 max-w-xl text-sm text-white/70">
            Completed hybrid solar + battery systems — Seraphim panels, Sungrow
            hybrid inverters, LiFePO4 storage.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {SOLAR_PHOTOS.map((s) => (
              <Image
                key={s.img}
                src={`/images/home/${s.img}.jpg`}
                alt={`Rooftop solar panel installation — ${s.place}`}
                width={972}
                height={1728}
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {SOLAR_LOCATIONS.map((l) => (
              <span
                key={l}
                className="rounded-full border border-[#35d06a]/40 bg-[#35d06a]/15 px-3.5 py-1 text-xs font-semibold text-[#7ee0a0]"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Commitment + Promise ===== */}
      <section className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
        <div>
          <Eyebrow>Our Commitment</Eyebrow>
          <blockquote className="mt-4 rounded-xl border-l-4 border-[#22b14c] bg-[#eef3fa] p-7">
            <span className="text-5xl font-bold leading-none text-[#22b14c]">
              &ldquo;
            </span>
            <p className="mt-2 text-xl font-medium text-[#132035]">
              {OUR_COMMITMENT}
            </p>
          </blockquote>
        </div>
        <div>
          <Eyebrow>Our Promise</Eyebrow>
          <h2 className="mt-1 text-xl font-bold text-[#132035]">
            What every Futex customer can expect.
          </h2>
          <div className="mt-4 space-y-3.5">
            {PROMISE_CARDS.map((p) => (
              <div
                key={p.title}
                className="flex items-start gap-3.5 rounded-xl border bg-background p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#22b14c]/15 text-[#16923c]">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#132035]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#4a586e]">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA band ===== */}
      <section className="bg-gradient-to-br from-[#0a4da2] via-[#0b1830] to-[#0b3a2a] py-16 text-center text-white">
        <div className="container">
          <h2 className="text-3xl font-bold">
            Ready to Power Your Home or Business with Clean Energy?
          </h2>
          <p className="mt-3 text-white/70">
            Get a customized EV charging or solar solution from Futex Energy
            today.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/contact#book">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm font-medium uppercase tracking-wide text-white/60">
            {COMPANY.closingLine}
          </p>
        </div>
      </section>
    </>
  );
}
