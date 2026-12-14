import { useState } from "react";
import { company, navLinks } from "../data/content";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

/** Floating pill navigation that sits on top of the hero. */
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="absolute inset-x-0 top-0 z-20 px-4 pt-4 md:px-8 md:pt-6">
      <div className="mx-auto max-w-[1240px] rounded-3xl bg-white shadow-lg shadow-night/25 md:rounded-full">
        <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2 md:py-3 md:pl-6 md:pr-3.5">
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/images/logo-mark.png" alt="" className="h-10 w-auto" />
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-bold text-ink">{company.shortName}</span>
              <span className="hidden text-[10px] uppercase tracking-wider text-muted sm:block">Technologies Ltd</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden gap-7 text-[15px] font-medium lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-brand">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-sm font-semibold text-ink xl:flex">
              <PhoneIcon className="h-[18px] w-[18px]" />
              {company.phone}
            </span>
            <a
              href="#custom-quote"
              className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink md:px-5 md:text-[15px]"
            >
              Get a quote
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile menu: grid-rows trick lets the height animate from 0 to its natural size. */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
            isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <nav aria-label="Mobile" className="overflow-hidden">
            <ul className="flex flex-col gap-1 px-4 pb-4 pt-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-xl px-3 py-3 font-medium text-ink transition-colors hover:bg-mist"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
