# ALI INTERIOR — website

Marketing site for **ALI INTERIOR** (Ahmed Ali Plaster of Paris Designs), a POP & PVC interior-work business in Nagpur.
Next.js (App Router) + TypeScript + Tailwind CSS 4, Framer Motion, Lenis, and Three.js (React Three Fiber) for the 3D parts.
No backend, no database, no environment variables — it deploys to Vercel with zero configuration.

---

## 1. Run it locally

You need **Node.js 20 or newer**.

```bash
cd ali-interior
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (also type-checks)
npm start          # serve the production build on http://localhost:3000
npm run lint       # code check
```

---

## 2. Where to edit things

Everything you will normally change lives in three folders: `data/`, `content/` and `public/gallery/`.

### Business details → `data/business.ts`
Name, tagline, footer line, **phone numbers**, Instagram handles, **address**, services list, service-area list, map links and the website address.

- Phone numbers are 10 digits, no `+91` (the site adds it).
- `primaryPhone` is the number used by the floating Call / WhatsApp buttons and the Home page buttons.
- `siteUrl` — **change this to your real domain** once you have one (used for the sitemap, Google data and share previews).
- `mapEmbedUrl` / `mapLinkUrl` — replace the placeholders:
  1. Open your business on Google Maps → **Share** → **Embed a map** → copy the address inside `src="..."` → paste into `mapEmbedUrl`.
  2. Share → **Copy link** → paste into `mapLinkUrl`.
- `address.postalCode` — add your PIN code if you want it shown.
- `serviceArea` — list the localities you really serve (shown on the About page).

### Rates → `data/rates.ts`
One line per item: `{ id, name, note?, price, unit, group }`.
Change `price` to update both the Rate Card table and the Estimator. Update `RATES_DATE_LABEL` and `RATES_DISCLAIMER` when you revise rates. The six conditions are in the `conditions` array in the same file.

### Words on the site → `content/en.ts`
Every heading, paragraph, button label, FAQ and page title/description is in this one file.
Look for the `// TODO` note on the About page's "workshop approach" and make it match how you actually work.

**Adding Hindi later:** copy `content/en.ts` to `content/hi.ts`, translate the values (keep the same keys), then return it from `getContent("hi")` in `content/index.ts` and add a language toggle.

### Photos → `public/gallery/`
The 12 images there are **generated placeholders**. To use real photos:
1. Export your photo as `.jpg`.
2. Give it the **same file name** as the placeholder (e.g. `ceiling-01.jpg`) and overwrite it.
3. In `data/gallery.ts`, set that item's `placeholder: false` (this removes the "Sample" tag) and, if your photo has a different shape, update its `width` / `height`.
4. To add more photos, add a new entry to the `gallery` array (and set `featured: true` to show it on the Home page showcase).

Tips: aim for roughly 1200 px on the long side, under about 300 KB per image. Next.js resizes and compresses them automatically.

### Stats and testimonials → `data/stats.ts`, `data/testimonials.ts`
Both are **empty on purpose** and the sections stay hidden until you add real entries. Only add true numbers and genuine, permitted client words.

### Ceiling Studio options → `data/studio.ts`
The ceiling types and light tones. (The 3D shapes themselves are in `components/three/StudioScene.tsx`.)

### Colours and fonts → `app/globals.css`, `app/layout.tsx`
Palette variables are at the top of `globals.css`. Fonts (Cormorant Garamond + Manrope) are set in `layout.tsx`.

---

## 3. How the 3D works (and when it switches off)

- **Home hero** and **Ceiling Studio** use procedural 3D (no model files), loaded only when needed and only when they scroll into view. Pixel density is capped, and if the frame rate drops the effects reduce themselves.
- 3D is **not** started on small screens, touch-only devices, low-memory / low-core devices, data-saver mode, or when the visitor prefers reduced motion. They see a CSS hero and a 2D ceiling preview instead.
- On the Designs page, those visitors get a **"Try the 3D view"** button if their browser supports WebGL.
- If anything in the 3D fails, the page quietly falls back to the 2D version.

---

## 4. Project structure

```
ali-interior/
├─ app/
│  ├─ layout.tsx            fonts, site-wide metadata, JSON-LD, navbar, footer, floating buttons
│  ├─ page.tsx              Home
│  ├─ services/ designs/ rates/ process/ about/ contact/   one page.tsx each
│  ├─ not-found.tsx         404 page
│  ├─ sitemap.ts  robots.ts            generated /sitemap.xml and /robots.txt
│  ├─ opengraph-image.tsx   share-preview image (generated at build time)
│  ├─ icon.tsx              browser-tab icon
│  └─ globals.css           design tokens, grain texture, utilities
├─ components/
│  ├─ layout/               Navbar, Footer, FloatingActions, Logo, SmoothScroll, CursorGlow
│  ├─ sections/             Hero, Marquee, BentoServices, FlutedParallax, FeaturedShowcase,
│  │                        ProcessTeaser, ProcessSteps, TrustStrip, Faq, FinalCta, Stats, Testimonials
│  ├─ studio/               CeilingStudio, CeilingPreview2D, Gallery
│  ├─ rates/                RateTable, Estimator
│  ├─ contact/              EnquiryForm (opens WhatsApp, stores nothing)
│  ├─ three/                HeroScene, StudioScene, Frame, materials, in-view gate  (3D only)
│  ├─ seo/                  JsonLd
│  └─ ui/                   Button, Reveal, TiltCard, ServiceVisual, PageHero, Icons, ...
├─ content/                 en.ts (all copy), index.ts
├─ data/                    business.ts, rates.ts, gallery.ts, stats.ts, testimonials.ts, studio.ts
├─ lib/                     contact.ts (WhatsApp/tel links), seo.ts, capability.ts, format.ts, hooks.ts
└─ public/
   ├─ gallery/              project photos (placeholders for now) + README
   └─ grain.png             plaster texture tile
```

---

## 5. Deploy on Vercel

You need a free [GitHub](https://github.com) account and a free [Vercel](https://vercel.com) account.

**A. Put the code on GitHub**
1. On GitHub click **New repository**, name it (for example `ali-interior`), leave it empty, create it.
2. In the `ali-interior` folder run:
   ```bash
   git init
   git add .
   git commit -m "ALI INTERIOR website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/ali-interior.git
   git push -u origin main
   ```

**B. Import it in Vercel**
1. Go to vercel.com → **Add New… → Project**.
2. Choose the GitHub repository you just pushed and click **Import**.
3. Leave every setting as it is (Vercel detects Next.js automatically). No environment variables are needed.
4. Click **Deploy**. After about a minute you get a link like `https://ali-interior-xxxx.vercel.app`.

From now on, every `git push` to `main` redeploys the site automatically.

**No GitHub? Use the Vercel command line instead:**
```bash
cd ali-interior
npx vercel          # log in, accept the defaults → gives you a preview link
npx vercel --prod   # publish to the production address
```

### After the first deploy (5-minute checklist)
1. Open `data/business.ts` and set **`siteUrl`** to your real address (the `.vercel.app` link or your own domain), then push again.
2. Replace the **map** links (section 2) and add your **PIN code**.
3. Replace the **placeholder photos**.
4. In Vercel → *Settings → Domains*, add your own domain if you have one.
5. Submit `https://<your-site>/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and claim your **Google Business Profile** for Nagpur — this matters most for local search.
6. Test the share preview by pasting your link into WhatsApp.

---

## 6. SEO included

Unique title and description per page, canonical links, Open Graph + Twitter share image, `sitemap.xml`, `robots.txt`, **LocalBusiness** structured data (name, phones, address, Instagram, services) built from `data/business.ts`, FAQ structured data on Home, semantic headings and descriptive image alt text. Target phrases: *POP false ceiling Nagpur*, *PVC panel Nagpur*, *fluted wall panel Nagpur*, *gypsum ceiling Nagpur*.

## 7. Troubleshooting

- **Port 3000 already in use:** `npm run dev -- -p 3001`.
- **WhatsApp opens but the message is empty:** make sure phone numbers in `data/business.ts` are exactly 10 digits.
- **3D does not show on my phone:** that is intentional (see section 3). Use the "Try the 3D view" button on the Designs page.
- **Changes not visible after editing a data file:** stop and restart `npm run dev`.
- **I replaced a photo but the old one still shows:** Next.js caches resized images for a few hours. Stop the server, delete the `.next` folder (`rm -rf .next`), and start again. A new Vercel deployment always shows the new photo.

To choose which photo represents which service on the Home bento and Services page, edit `servicePhotos` at the bottom of `data/gallery.ts`.
