# Shayan Ali Khan — Portfolio

A premium, responsive personal portfolio for **Shayan Ali Khan**, SEO, GEO, AEO & Web Development Specialist, plus a dedicated case-study page for **The Dentx Studio**.

Built with **React 19 + TypeScript + Vite 8**, **React Router 7**, handcrafted CSS, `lucide-react` icons and self-hosted variable fonts (Inter + Plus Jakarta Sans). No UI framework or CSS utility library is used.

**Live site:** https://my-portfolio-xi-seven-49.vercel.app · **Repository:** https://github.com/shayanalikhan324-netizen/my-portfolio

## Quick start

Requires Node `^20.19.0` or `>=22.12.0` (Vite 8 requirement). Developed and verified on Node 26 with npm 11.

```bash
npm install
npm run dev        # start dev server at http://127.0.0.1:5173
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build to dist/
npm run preview    # serve dist/ at http://127.0.0.1:4173
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: 1 Hero · 2 Services · 3 Why Work With Me · 4 Featured Projects · 5 Case Studies & Results · 6 My Process · 7 About Me (with Experience and Education & Certifications) · 8 Tools & Technologies · 9 Testimonials · 10 Contact |
| `/projects/the-dentx-studio` | The Dentx Studio SEO case study |
| `*` | 404 page (sets `robots: noindex, follow`) |

Navigation links to home sections use clean hash URLs such as `/#services` and `/#contact`. `ScrollManager` handles section offset and scroll-to-top on route changes.

## Editing content

All portfolio copy and data live in **`src/data/site.ts`**: profile details, navigation (`navLinks`, `footerLinks`, `sectionIds`), hero, services, why-work-with-me reasons, projects (`featuredProject`, `blogProject`, `futureProjects`, `projectScreenshots`), results case study and measurement framework (`resultsSection`), process steps (`processSection`), about, experience, education/certification, grouped tools (`toolGroups` — Google Tools, SEO & Research, AI Assistants, Web Development), testimonials, contact section and enquiry steps (`contactSection`), case study content and page metadata.

- Section components are in `src/components/home/`; layout pieces in `src/components/layout/`; shared UI in `src/components/ui/`.
- Page components are in `src/pages/`.
- Styles are hand-written CSS, imported in order from `src/main.tsx`:
  `base.css` → `layout.css` → `home.css` → `sections-a.css` → `sections-b.css` → `sections-c.css` → `pages.css` → `responsive.css`.
- Dynamic head tags (title, description, canonical, Open Graph, Twitter, robots) are managed by `src/hooks/usePageMeta.ts`.
- Static home-page SEO and the `WebSite` / `Person` JSON-LD (including a `hasOfferCatalog` for the four services) live in `index.html`. The case study injects `CreativeWork` JSON-LD in `src/pages/CaseStudyPage.tsx`.

## Before going live

### 1. Domain / canonical URL

The site is deployed at **`https://my-portfolio-xi-seven-49.vercel.app`** and that URL is used as the canonical production URL. When a custom domain is ready, replace it everywhere:

- `src/data/site.ts` → `SITE_URL` (also used for the case-study JSON-LD URL)
- `index.html` → canonical, `og:url`, `og:image`, `twitter:image`, and `@id` / `url` / `image` values in JSON-LD
- `public/robots.txt` → `Sitemap:` line
- `public/sitemap.xml` → both `<loc>` entries (and update `<lastmod>` when content changes)

Then search the project for `my-portfolio-xi-seven-49.vercel.app` (excluding `node_modules/`, `dist/`, `.vercel/`) to confirm nothing was missed, rebuild, and redeploy.

### 2. Placeholders & supplied assets

| Item | Status & where it appears | Notes |
| --- | --- | --- |
| **LinkedIn profile URL** | Pending — `profile.linkedinUrl` in `src/data/site.ts` (currently `""`) | Paste the real URL. The LinkedIn cards in **Contact** and the **Footer** (icon + text link) automatically become clickable external links when this value is set. Optionally add the URL to `sameAs` in `index.html` JSON-LD. |
| **Learn SEO Today blog** | Added — `blogProject` in `src/data/site.ts` (`https://seowithshayan.blogspot.com/`) | Live project card in **Featured Projects** linking to the blog, labelled with its 7 published guides. Update `guideCount` and the description if the post count or focus changes. |
| **The Dentx Studio website URL** | Added — `DENTX_URL` / `DENTX_LABEL` in `src/data/site.ts` (`https://thedentxstudio.com/`) | Linked as an external link in the home project card meta, Results case-study card, case-study snapshot, "Website & screenshots" status list, and the case-study JSON-LD `about.url`. |
| **The Dentx Studio screenshots** | Added — live captures of `https://thedentxstudio.com/` in `public/images/projects/` and `projectScreenshots` in `src/data/site.ts` | Four 1440×900 captures (homepage, treatments overview, dental implants page, contact page) served as WebP with JPG fallback. `ProjectPreview.tsx` shows the framed homepage in the home project card and case-study media block; `ProjectGallery.tsx` renders the 4-image gallery under `#screenshots` on the case study, with JPGs opening in full size. To refresh, retake at 1440×900, save the same file names as `.webp` + `.jpg`, and update `alt`/captions in `site.ts` if the pages change. |
| **DigiSkills.pk certificate image** | Added — `cert-preview` block in `src/components/home/EducationCertifications.tsx`; `certification.image*`, `issueDate`, `certificateId`, `verifyUrl` in `site.ts` | Filled from the supplied PDF (`public/images/seo-certificate.jpg` / `.webp`, 1400×990). If the certificate is reissued, regenerate both images and update the issue date, certificate ID and alt text in `site.ts`. |
| **Future projects** | `futureProjects` in `src/data/site.ts` and `src/components/home/Projects.tsx` | Replace the two reserved placeholder cards (bottom row of the Featured Projects grid) with real projects once they are ready to share. |
| **Testimonials** | `testimonials` in `src/data/site.ts` and `src/components/home/Testimonials.tsx` | Intentionally shows an honest empty state until genuine, permitted client feedback exists. Replace the empty-state copy with real quotes only when available. |
| **Profile photo / OG image** | `profile.photoJpg`, `profile.photoWebp`, `profile.photoWidth`, `profile.photoHeight`, `profile.ogImage` in `site.ts`; files in `public/images/` | Regenerate `shayan-ali-khan.jpg` / `.webp` from the grey-background portrait source (1024×1536 PNG) if the photo changes. Current files: 577×606 JPG (~32 KB) and WebP (~28 KB), cropped from the top of the portrait. The social image is `og-image.png` (1200×630, JPG fallback also present). |

### 3. Content accuracy

The site intentionally avoids fabricated claims:

- No traffic, ranking, lead or revenue results are shown for The Dentx Studio because the project is in progress. The **Case Studies & Results** section, the case-study callout and the page copy all state this; the measurement framework lists only the tools that will be used to verify future results ("No metrics are published until they are confirmed.").
- The Testimonials section shows an honest empty state explaining that no public client quotes have been collected yet, rather than invented feedback.
- The Learn SEO Today project card reflects the live blog (7 published guides at `seowithshayan.blogspot.com`).
- The hero Search Console card is decorative and explicitly labelled **Illustrative**.
- The Rehman Marketing Agency entry lists only the verified role, dates and two bullet points.
- The certificate shows only details verified from the supplied DigiSkills PDF: provider, duration, description, issue date (20 Jul 2026), certificate ID (FWGAXH6MK) and the official verification link.

Keep this standard when adding new content or metrics.

## SEO & metadata

- Per-route title, meta description, canonical URL, robots value, Open Graph and Twitter tags via `usePageMeta`.
- Structured data: `WebSite` + `Person` (static in `index.html`) and `CreativeWork` for the case study.
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`.
- Google Search Console: property `https://my-portfolio-xi-seven-49.vercel.app/` verified via the HTML meta tag in `index.html`; `sitemap.xml` submitted (2 URLs).
- Custom "SA" favicon set: `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`.
- Descriptive image alt text on the portrait and all Dentx Studio screenshots; decorative visuals and charts are `aria-hidden`.
- The profile portrait and Dentx Studio screenshots are served as WebP with JPG fallbacks.

**Note on SPA metadata:** page tags are updated on the client after React renders. Googlebot renders JavaScript, so this is indexable, but link-preview scrapers that do not execute JavaScript may show the default home-page tags for the case-study URL. If first-class previews for `/projects/the-dentx-studio` are required, add prerendering/SSG or inject route-specific meta at the edge.

## Accessibility & interaction

- Semantic landmarks, one `h1` per page, logical heading order, skip-to-content link.
- Sticky header with active-section highlighting; mobile drawer with focus trap, Escape close, focus restore, body scroll lock, and automatic close on navigation or desktop resize.
- Contact form: custom validation (required name ≥ 2 characters, valid email, message ≥ 10 characters, optional subject), inline errors with `aria-invalid` / `aria-describedby`, focus moved to the first invalid field, and a polite live-region status. Submitting opens the visitor's email app with a pre-filled `mailto:` message to `shayanalikhan324@gmail.com`. **No data is stored or sent to a server.**
- `prefers-reduced-motion` support for reveal animations, smooth scrolling, floating cards and menu transitions.
- Verified with axe-core (0 violations across home desktop/mobile, mobile menu open, case study desktop/mobile, and 404) and checked for horizontal overflow from 320px to 1440px.

## Deployment

`npm run build` outputs a static site in `dist/`.

SPA fallback configuration is included:

- **Netlify:** `public/_redirects` (copied to `dist/_redirects`)
- **Vercel:** `vercel.json`

On another host, configure unknown routes to serve `/index.html` (or the nearest `index.html`) with HTTP 200 so direct visits to `/projects/the-dentx-studio` work.

## Project structure

```text
index.html                     static SEO defaults, JSON-LD, favicon + portrait preload
vercel.json                    SPA rewrites for Vercel
public/
  images/                      optimized portrait + OG image
  images/projects/             live The Dentx Studio screenshots (WebP + JPG, 1440×900)
  favicon* / icon-* / apple-touch-icon.png
  robots.txt, sitemap.xml, site.webmanifest, _redirects
src/
  main.tsx, App.tsx, vite-env.d.ts
  data/site.ts                 single source of truth for content and metadata
  hooks/                       usePageMeta, useActiveSection
  components/
    layout/                    Header, Footer, Layout, ScrollManager, BackToTop
    home/                      Hero, Services, WhyWorkWithMe, Projects, CaseStudies,
                               Process, About, Experience, EducationCertifications,
                               Tools, Testimonials, Contact
    ui/                        BrandIcons, ProjectGallery, ProjectPreview, Reveal,
                               SectionHeading
  pages/                       HomePage, CaseStudyPage, NotFoundPage
  styles/                      8 handcrafted CSS files
```

## External links

- Blog — [Learn SEO Today](https://seowithshayan.blogspot.com/)
- WhatsApp — [wa.me/923434562906](https://wa.me/923434562906)
- Email — [shayanalikhan324@gmail.com](mailto:shayanalikhan324@gmail.com)
