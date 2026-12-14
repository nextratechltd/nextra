import { company, footerLinks, socialLinks } from "../data/content";

function SocialIcon({ name }: { name: string }) {
  const iconProps = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true };
  if (name === "Facebook") {
    return (
      <svg {...iconProps}>
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.5v3h2.9V21h3.1z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg {...iconProps}>
      <path d="M16.6 3h-2.9v12.2a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.5 5.5 0 1 0 4.7 5.5V9.1a6.7 6.7 0 0 0 3.9 1.2V7.4a3.9 3.9 0 0 1-3.9-4.4z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-night text-[#C9D4E0]">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-10 pt-16 text-sm leading-relaxed md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <img src="/images/logo-light.png" alt="Nextra Technologies Ltd" className="w-52" />
          <p className="mt-4">
            Solar energy and surveillance systems, supplied and installed by {company.name}.
          </p>
        </div>

        <nav aria-label="Company">
          <p className="mb-3 font-heading font-semibold text-white">Company</p>
          <ul className="flex flex-col gap-2">
            {footerLinks.company.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Solutions">
          <p className="mb-3 font-heading font-semibold text-white">Solutions</p>
          <ul className="flex flex-col gap-2">
            {footerLinks.solutions.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-heading font-semibold text-white">Get in touch</p>
          <p>{company.phone}</p>
          <p>{company.email}</p>
          <p>{company.address}</p>
          <ul className="mt-4 flex gap-3">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Nextra Technologies on ${social.name}`}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A3370] text-white transition-colors hover:border-brand-light hover:text-brand-light"
                >
                  <SocialIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] border-t border-[#2A3370] px-5 py-6 text-[13px] md:px-8">
        © {new Date().getFullYear()} {company.name} ({company.rcNumber}). All rights reserved.
      </div>
    </footer>
  );
}
