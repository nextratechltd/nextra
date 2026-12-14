import { buildWhatsAppLink, company, defaultWhatsAppMessage, hero, stats } from "../data/content";
import { PinIcon, WhatsAppIcon } from "./Icons";
import Navbar from "./Navbar";

/** Full-width hero: background photo, dark overlay, headline, buttons and stats. */
export default function Hero() {
  return (
    <header id="top" className="relative min-h-[780px] overflow-hidden bg-night">
      <img src={hero.image} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-night/85" />

      <Navbar />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-44 pt-36 md:px-8 md:pb-56 md:pt-44">
        <p className="mb-5 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-sm text-white">
          <PinIcon className="h-4 w-4 text-brand-light" />
          Serving {company.serviceArea}
        </p>

        <h1 className="max-w-3xl animate-fade-up font-heading text-4xl font-bold leading-[1.08] text-white [animation-delay:150ms] md:text-6xl">
          {hero.headline} <span className="text-brand-light">{hero.highlight}</span>
        </h1>

        <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-[#DCE5EF] [animation-delay:300ms] md:text-lg">
          {hero.text}
        </p>

        <div className="mt-9 flex animate-fade-up flex-col gap-4 [animation-delay:450ms] sm:flex-row">
          <a
            href="#custom-quote"
            className="rounded-full bg-brand px-8 py-4 text-center text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-ink"
          >
            Get a free quote
          </a>
          <a
            href="#solutions"
            className="rounded-full border-2 border-white/70 px-8 py-3.5 text-center text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-ink"
          >
            View packages
          </a>
        </div>

        <dl className="mt-16 grid max-w-xl animate-fade-up grid-cols-3 gap-6 [animation-delay:600ms]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="font-heading text-3xl font-bold text-white">{stat.value}</dd>
              <dt className="mt-1 text-sm text-[#C9D4E0]">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Floating cards along the bottom of the hero */}
      <div className="absolute inset-x-5 bottom-8 flex flex-col items-stretch gap-4 md:inset-x-8 md:flex-row md:items-end md:justify-between">
        <a
          href={buildWhatsAppLink(defaultWhatsAppMessage)}
          className="inline-flex items-center gap-3 self-start rounded-full bg-white py-2.5 pl-2.5 pr-5 shadow-lg shadow-night/30 transition hover:-translate-y-0.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
            <WhatsAppIcon />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-ink">Chat on WhatsApp</span>
            <span className="text-xs text-muted">We are available [HOURS]</span>
          </span>
        </a>

        <div className="hidden w-72 rounded-2xl bg-white p-5 shadow-xl shadow-night/30 md:block">
          <p className="text-[13px] text-muted">Complete packages from</p>
          <p className="mt-1 font-heading text-3xl font-bold text-ink">{hero.startingPrice}</p>
          <a href="#solutions" className="mt-3 inline-block text-sm font-semibold text-ink underline">
            See all packages
          </a>
        </div>
      </div>
    </header>
  );
}
