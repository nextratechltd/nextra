# Nextra Technologies website

Single-page site for Nextra Technologies Ltd (solar and surveillance).
Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in /dist
```

## Deploying to Cloudflare

Push the repo to GitHub, then in the Cloudflare dashboard create a Pages project from it (Workers & Pages, Create, Pages, Connect to Git).

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `.node-version` sets 22 (Vite 8 needs Node 20.19 or newer). If a build fails on the Node version, add an environment variable `NODE_VERSION` = `22`.

You can also deploy by hand: `npm run build`, then `npx wrangler pages deploy dist`.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/content.ts` | **All the text.** Anything in [square brackets] is a placeholder. Edit here to update the site. |
| `src/components/` | One component per section, in page order (see `src/App.tsx`). |
| `src/components/Reveal.tsx` | Wrapper that fades content in as it scrolls into view. |
| `src/hooks/useInView.ts` | The scroll-detection hook behind `Reveal`. |
| `tailwind.config.js` | Brand colours (from the logo) and fonts. |
| `public/images/hero.jpg` | Hero and contact-banner background. |
| `public/images/gallery/` | Photos for the "Our work" gallery. Add a photo here, then add a line to `gallery` in `content.ts`. |
| `public/images/installs/` | Installation photos used in the hero, about and industries sections. Paths are set in `content.ts`. |

## Before launch

1. Fill in `content.ts` (phone, WhatsApp number as digits e.g. `2348012345678`, email, address, prices, specs, FAQ answers).
2. Confirm the installation photos are Nextra's own work, and add more so photos are not repeated.
3. The Reviews section is switched off. To bring it back, add real reviews to `reviews` in `content.ts` and add `<Reviews />` back to `src/App.tsx`.
4. The contact form posts to Formspree (`formEndpoint` in `content.ts`), which emails each enquiry to the address registered on the Formspree form.
5. The footer logo is `public/images/logo-light.png`, a white-text version made from the transparent logo.

## Animations

- Hero text fades up on load (`animate-fade-up` in `tailwind.config.js`).
- Sections fade up on scroll using `<Reveal>`.
- FAQ and mobile menu open with a height transition.
- Buttons and cards lift on hover.
- All motion is switched off for visitors who set "reduce motion" in their system.
