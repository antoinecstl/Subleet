# Claude Project Notes

## Project

Subleet website, built with Next.js App Router, React 19, and TypeScript.
The site is French-first. All styling lives in `app/globals.css` (plain CSS, no
Tailwind); components are server components unless they need state.

## Commands

- Install dependencies: `npm install`
- Run locally: `npm run dev`
- Production build: `npm run build`
- Start production server: `npm run start`
- Lint: `npm run lint`

Note: the current `lint` script uses `next lint`. If the installed Next.js
version no longer supports that command, prefer validating with
`npx tsc --noEmit` and `npm run build`.

## Structure

- `app/`: Next.js routes, layouts, metadata, sitemap, robots, and API routes.
- `components/`: reusable page sections and navigation/footer components.
- `lib/products.ts`: names, URLs and taglines of Fi-Hub and HubAgent.
- `lib/contact-subjects.ts`: contact subjects, shared by the form and the API.
- `lib/blog-posts.ts`: blog content/source data.
- `lib/order-demo.ts`, `components/OrderDemo.tsx`: the demo on `/sur-mesure`
  (`/demo` redirects to it). It really parses the email text and
  the .xlsx file, with rules, in the browser. Catalogue and customers are fictional.
- `public/assets/`: static assets. `fi-hub/` holds real app screenshots (sample
  portfolio); refresh them from the Fi-Hub site when its UI changes.

## Conventions

- Keep pages and components typed with TypeScript.
- Prefer existing route and component patterns before introducing new
  abstractions.
- Use `@/` imports for project-local modules.
- Preserve the French tone of the site copy.
- Visual identity: one flat sky-blue field (`--field`), white, and ink. One
  typeface, Schibsted Grotesk. Tokens are the CSS variables in `:root`.
- The Subleet mark (ring, disc, two bars; `components/Mark.tsx`) is the only
  decorative motif. On the home page its two bars lead to custom work and to our
  own products.
- Avoid: cream backgrounds, serif italics, uppercase monospace labels, 01/02/03
  numbering, offset shadows, gradients, grain, scroll-reveal animations.
- Show real product screenshots, never mock dashboards. Mark fictional examples
  as such. Write concrete copy and claim only what the products do.
- Product names are written `Fi-Hub` and `HubAgent`.
- Avoid broad refactors when making focused content or UI changes.

## Contact API

The contact form endpoint is `app/api/contact/route.ts`.
It uses Resend and requires `RESEND_API_KEY` in the environment. The handler
also includes basic validation, a honeypot field, and per-instance rate
limiting.

## Verification

Before handing off meaningful code changes, run the most relevant checks:

- `npx tsc --noEmit` for TypeScript validation.
- `npm run build` for Next.js production validation.
- `npm run lint` only if the local Next.js setup supports it.

If a command cannot run because dependencies, network, or environment variables
are missing, mention that explicitly in the handoff.

