# Deliva Marketing Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a two-page, French-language, brand-compliant marketing site for Deliva Express (home + partner-recruitment page) whose every section drives toward one CTA: download the app.

**Architecture:** Server-rendered Next.js App Router pages composed from small, single-responsibility section components. A root layout supplies the shared Header/Footer. Two custom primitives — `Logo` and `MediaSlot` — check at render time (via `fs.existsSync`) whether a real brand asset has been dropped into `/public`, and fall back to a clean branded placeholder when it hasn't, so no code changes are needed when real assets arrive later.

**Tech Stack:** Next.js 16.4.6 (App Router, Tailwind CSS v4, already scaffolded), `next/font/google` (Montserrat), `framer-motion` (scroll/hover motion), `lucide-react` (line icons), `react-icons` (Apple/Google Play glyphs for download buttons).

**Spec:** This plan implements the design agreed in conversation (no separate spec file was written — see the brainstorming conversation preceding this plan for the approved design doc and the follow-up corrections on logo/media/testimonials/stats handling).

## Global Constraints

- Next.js version stays at the scaffolded 16.4.6; no downgrade. Routing/layout/font APIs confirmed unchanged against `node_modules/next/dist/docs/`.
- Brand colors, exact: carmin red `#AD122A`, deep navy `#0E1F2B`. The brandbook PDF lists the "Gris Très Clair / Blanc Cassé" swatch as `#0E1F2B` too — that's a duplicate of the navy hex and clearly a typo in the source document. Use `#F5F4F2` as the off-white instead (inferred correction — flag this to the user in the final summary).
- Typography: Montserrat only, via `next/font/google`, weights 400/500/600/700/800.
- All copy is French (`<html lang="fr">`), and every factual claim must trace back to the brandbook content already gathered (purpose, mission, the three values — Confiance, Transparence, Rapidité — and the three audience segments). No invented stats, quotes, team bios, or testimonials.
- Primary CTA everywhere is app download (App Store + Google Play). Both store links are placeholder `href="#"` until the app is published — do not fabricate real store URLs.
- Logo is **not** to be designed by us. `Logo` and `MediaSlot` must auto-detect real files dropped into `/public` and use them; until then they render a clearly-branded placeholder, never a broken image.
- Fixed placeholder asset paths (must match exactly, so the user can drop in files later with zero code changes):
  - `/public/brand/logo.svg` — full-color logo (**already provided** — real Deliva Express lockup, navy `#0E1F2B` strokes/fills, 332×154 viewBox)
  - `/public/brand/logo-white.svg` — reversed logo for dark backgrounds (**already provided** — same lockup in white)
  - `/public/images/hero-home.jpg` — 1920×1080
  - `/public/images/segment-vendeurs.jpg` — ~1000×1250
  - `/public/images/segment-clients.jpg` — ~1000×1250
  - `/public/images/segment-partenaires.jpg` — ~1000×1250
  - `/public/images/partner-hero.jpg` — 1920×1080
  - `/public/images/partner-secondary.jpg` — ~1200×900
  - Favicon/app icon (`src/app/favicon.ico`, optionally `src/app/icon.png`) is a build-time Next.js file convention, not something `MediaSlot` can auto-swap — note in the final summary that it must be replaced manually.
- Video hero is a possible future enhancement, not in this plan's scope — `MediaSlot` handles still images only.
- Partner-page contact details (phone/WhatsApp number, email) do not exist yet — use clearly-marked placeholder values and flag them in the final summary as needing real info.
- No new runtime dependencies beyond `framer-motion`, `lucide-react`, `react-icons`. No test framework is installed and none is required by this plan — verification is via `npm run build` (type-checks + compiles the whole app) plus targeted `grep` checks against rendered/source output for the specific risks called out below.

## Review Focus

- **Cache Components + `fs.existsSync` in Server Components:** this Next.js version enables Cache Components by default (confirmed in the build output). `Logo` and `MediaSlot` read the filesystem at render time — confirm this doesn't trip "Dynamic Server Usage" errors on otherwise fully static pages. Tested in Task 4 (first real usage) and re-confirmed in the final build in Task 11.
- **Missing media never renders a broken image:** when a `MediaSlot`/`Logo` target file doesn't exist (the normal state until real assets arrive), the output must be a styled placeholder block, never an `<img>`/`<Image>` tag pointing at a 404. Tested in Task 4.
- **Internal navigation resolves:** the audience-segment "partner" card and the nav/footer must link to `/devenir-partenaire` with `next/link`, and that route must actually exist and build. Tested in Tasks 7 and 10.
- **Placeholder data reads as a placeholder, not a fabricated fact:** stats and testimonials must show obvious placeholder markers (e.g. `—` / `[à venir]`), never specific invented numbers or quotes. Tested in Task 9.
- **Download CTAs are accessible, not icon-only decoration:** the Apple/Google Play buttons need real accessible text/`aria-label`, and the mobile nav needs a real toggle control (not hover-only), so the single primary CTA is actually usable on touch/screen-reader. Tested in Task 3.

---

## File Structure

```
src/
  app/
    layout.tsx                         (modify — fonts, metadata, lang="fr", Header/Footer)
    globals.css                        (modify — brand theme tokens)
    page.tsx                           (modify — home page composition)
    devenir-partenaire/
      page.tsx                         (create — partner page composition)
  components/
    layout/
      Container.tsx                    (create)
      Header.tsx                       (create)
      Footer.tsx                       (create)
    brand/
      Logo.tsx                         (create)
      DownloadButtons.tsx              (create)
    media/
      MediaSlot.tsx                    (create)
    ui/
      SectionHeading.tsx               (create)
    sections/
      Hero.tsx                         (create)
      HeroHeading.tsx                  (create)
      ProblemMission.tsx               (create)
      Values.tsx                       (create)
      Segments.tsx                     (create)
      AppShowcase.tsx                  (create)
      PhoneMockup.tsx                  (create)
      Stats.tsx                        (create)
      Testimonials.tsx                 (create)
      FinalCta.tsx                     (create)
      partner/
        PartnerHero.tsx                (create)
        WhyJoin.tsx                    (create)
        HowToJoin.tsx                  (create)
        ContactCta.tsx                 (create)
public/
  brand/
    logo.svg                            (already present — full-color logo)
    logo-white.svg                      (already present — reversed logo)
  images/                               (create dir — 6 named photos dropped in later)
```

---

### Task 1: Install dependencies

**Files:**
- Modify: `package.json`, `package-lock.json`

**Interfaces:**
- Produces: `framer-motion`, `lucide-react`, `react-icons` available as imports for all later tasks.

- [ ] **Step 1: Install packages**

Run: `npm install framer-motion lucide-react react-icons`

- [ ] **Step 2: Verify the project still builds**

Run: `npm run build`
Expected: build succeeds (same output shape as the current default page, no new errors).

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add framer-motion, lucide-react, react-icons"
```

---

### Task 2: Brand theme tokens and root layout shell

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: Tailwind theme tokens usable as utility classes in every later task: `bg-carmin`, `text-carmin`, `bg-navy`, `text-navy`, `bg-offwhite`, `text-offwhite`, plus `--font-montserrat` wired as the global sans font.

- [ ] **Step 1: Replace the default color tokens in `src/app/globals.css`**

Set `@theme inline` tokens so Tailwind generates `carmin`/`navy`/`offwhite` utilities from these exact values:
```css
--color-carmin: #AD122A;
--color-navy: #0E1F2B;
--color-offwhite: #F5F4F2;
```
Remove the Geist font variable references (`--font-sans`, `--font-mono` tied to `--font-geist-*`); point `--font-sans` at `--font-montserrat` instead (defined in `layout.tsx` in the next step). Set `body` background to `var(--color-offwhite)` and default text color to `var(--color-navy)`. Drop the `prefers-color-scheme: dark` block — this brand has one fixed light theme, no dark mode.

- [ ] **Step 2: Wire Montserrat and page metadata in `src/app/layout.tsx`**

Replace the Geist font imports with:
```ts
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});
```
Apply `montserrat.variable` as the `<html>` className, set `<html lang="fr">`, and set `metadata` (`title: "Deliva Express — Livraison du dernier kilomètre"`, a one-sentence French `description` drawn from the brandbook's "raison d'être"). Leave `{children}` as the only body content for now (Header/Footer land in Task 3).

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds, no leftover references to Geist fonts.
Run: `grep -q 'lang="fr"' src/app/layout.tsx && echo OK`
Expected: `OK`

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: brand theme tokens, Montserrat font, French metadata"
```

---

### Task 3: Global chrome — Logo, Container, DownloadButtons, Header, Footer

**Files:**
- Create: `src/components/brand/Logo.tsx`
- Create: `src/components/brand/DownloadButtons.tsx`
- Create: `src/components/layout/Container.tsx`
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces:
  - `Container({ children, className }: { children: React.ReactNode; className?: string })` — centered max-width wrapper (`max-w-7xl mx-auto px-6`), used by every section from here on.
  - `Logo({ variant = "color", className }: { variant?: "color" | "white"; className?: string })` — Server Component. Checks `fs.existsSync(path.join(process.cwd(), "public/brand", variant === "white" ? "logo-white.svg" : "logo.svg"))`. If present, renders that SVG via `next/image` at a fixed height (e.g. 32px) with width auto. If absent, renders a text wordmark: `"Deliva"` in `font-extrabold` + `"Express"` in a smaller weight underneath, colored navy (variant `color`) or white (variant `white`). (In practice the real files already exist at `/public/brand/logo.svg` and `/public/brand/logo-white.svg`, so the `next/image` branch is the one exercised; the text fallback still matters for `MediaSlot`-style robustness and for anyone who deletes the files.)
  - `DownloadButtons({ className }: { className?: string })` — renders two `<a href="#">` pill buttons side by side, each with a `react-icons` glyph (`FaApple`, `FaGooglePlay`) plus two-line text ("Télécharger sur l'" / "App Store" and "Disponible sur" / "Google Play"), each with an explicit `aria-label` (e.g. `"Télécharger Deliva sur l'App Store"`).
- Consumes: Tailwind tokens from Task 2 (`bg-navy`, `text-offwhite`, etc.).

- [ ] **Step 1: Implement `Container`**

Simple wrapper component as described above.

- [ ] **Step 2: Implement `Logo`**

Server Component (no `"use client"`), using Node's `fs`/`path` exactly as specified in Interfaces.

- [ ] **Step 3: Implement `DownloadButtons`**

As specified in Interfaces. Both anchors get `rel="noopener noreferrer"` even though `href="#"` for now (will become real store links later).

- [ ] **Step 4: Implement `Header`**

Sticky nav (`fixed`/`sticky top-0`) with navy background once scrolled (can start simple: solid `bg-navy/95 backdrop-blur` always, no scroll-based transparency — simpler and still modern). Contains `Logo` (white variant), nav links (`Accueil` → `/`, `Devenir partenaire` → `/devenir-partenaire`, using `next/link`), and a compact `DownloadButtons` or single "Télécharger" button on the right. Include a mobile menu: a real toggle `<button aria-label="Ouvrir le menu" aria-expanded={...}>` (client component, `"use client"`) that shows/hides the nav links in a dropdown panel — do not rely on CSS `:hover` alone, since this is the Review Focus item on CTA accessibility.

- [ ] **Step 5: Implement `Footer`**

Navy background, `Logo` (white variant), nav links repeated, `DownloadButtons`, and a row of placeholder social icons (`lucide-react` `Facebook`, `Instagram`, `Linkedin` wrapped in `<a href="#" aria-label="...">`), plus a copyright line ("© 2026 Deliva Express. Tous droits réservés.").

- [ ] **Step 6: Wire into `src/app/layout.tsx`**

Render `<Header />` before `{children}` and `<Footer />` after, inside `<body>`.

- [ ] **Step 7: Verify**

Run: `npm run build`
Expected: succeeds — specifically confirms `fs.existsSync` inside a Server Component doesn't trigger a "Dynamic Server Usage" error under Cache Components (Review Focus item 1).
Run: start the dev server, `curl -s http://localhost:3000/ | grep -c 'logo.svg'`
Expected: ≥ 1 — since `/public/logo.svg` already exists, `Logo` should render the real `next/image` referencing it, not the text fallback (confirms the existence-check branch that matters once more assets land — Review Focus item 2 is instead exercised by `MediaSlot`'s missing-file case in Task 4).
Run: `grep -q 'aria-label' src/components/layout/Header.tsx && echo OK`
Expected: `OK` (mobile menu toggle and download buttons are labeled — Review Focus item 5).

- [ ] **Step 8: Commit**

```bash
git add src/components/brand src/components/layout src/app/layout.tsx
git commit -m "feat: global chrome (logo, header, footer, download buttons)"
```

---

### Task 4: MediaSlot placeholder/image component + Hero section

**Files:**
- Create: `src/components/media/MediaSlot.tsx`
- Create: `src/components/sections/Hero.tsx`
- Create: `src/components/sections/HeroHeading.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: `MediaSlot({ src, alt, label, aspectClassName, priority, className }: { src: string; alt: string; label: string; aspectClassName: string; priority?: boolean; className?: string })` — Server Component. `src` is a path relative to `/public` (e.g. `"/images/hero-home.jpg"`). Checks `fs.existsSync(path.join(process.cwd(), "public", src))`. If present: wraps `next/image` (`fill`, `sizes="100vw"`, `className="object-cover"`, `alt`, `priority`) in a `relative ${aspectClassName} overflow-hidden rounded-*` div. If absent: renders the same-sized div with a brand-gradient background (`bg-gradient-to-br from-navy to-carmin` or similar), a centered `lucide-react` `ImageIcon`/`Camera` glyph, and the `label` text underneath in small off-white type — visually intentional, never looking broken.
- Consumes: `Container` (Task 3), `DownloadButtons` (Task 3).

- [ ] **Step 1: Implement `MediaSlot`** as specified above.

- [ ] **Step 2: Implement `Hero`**

Full-viewport-height (`min-h-[90vh]`) section, navy background, `MediaSlot` as a full-bleed background layer (`src="/images/hero-home.jpg"`, `label="Photo hero — livreur Deliva en ville"`, `aspectClassName="absolute inset-0"`, `priority`), a dark gradient overlay for text legibility, and foreground content in `Container`: eyebrow text ("Livraison du dernier kilomètre"), a large headline built from the brandbook's raison d'être ("Fluidifier le commerce en Afrique..."), a one-line subheadline, and `DownloadButtons`.

Keep `Hero` itself a plain Server Component (no `"use client"`) so `MediaSlot`'s `fs.existsSync` check runs server-side. For the fade/slide-in motion on the headline, create a small separate component, e.g. `src/components/sections/HeroHeading.tsx`, marked `"use client"`, that takes the eyebrow/headline/subheadline/`DownloadButtons` as children or props and wraps them in `motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}`. `Hero` renders `<MediaSlot ... />` and `<HeroHeading ... />` side by side — only the small client leaf uses `framer-motion`.

- [ ] **Step 3: Compose `src/app/page.tsx`**

Render `<Hero />` as the first (and so far only) section.

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds.
Run: start dev server, `curl -s http://localhost:3000/ | grep -c 'Photo hero'`
Expected: ≥ 1 (placeholder label visible since `/public/images/hero-home.jpg` doesn't exist yet).

- [ ] **Step 5: Commit**

```bash
git add src/components/media src/components/sections/Hero.tsx src/components/sections/HeroHeading.tsx src/app/page.tsx
git commit -m "feat: media placeholder slot and home hero section"
```

---

### Task 5: Problem framing + Mission section

**Files:**
- Create: `src/components/sections/ProblemMission.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `Container` (Task 3), `SectionHeading` (defined in this task, since it's first needed here).
- Produces: `SectionHeading({ eyebrow, title, subtitle, light }: { eyebrow?: string; title: string; subtitle?: string; light?: boolean })` in `src/components/ui/SectionHeading.tsx` — reused by every later section task.

- [ ] **Step 1: Implement `SectionHeading`** in `src/components/ui/SectionHeading.tsx` as specified.

- [ ] **Step 2: Implement `ProblemMission`**

Off-white background section in `Container`, two stacked blocks using `SectionHeading`: (1) the market-context paragraph ("Au Cameroun et dans les métropoles africaines, Deliva résout le défi majeur du « dernier kilomètre »...") and (2) the mission statement ("Offrir aux vendeurs des marketplaces et aux acheteurs des solutions de livraison ultra-rapides..."), copied verbatim from the brandbook.

- [ ] **Step 3: Add to `src/app/page.tsx`** below `Hero`.

- [ ] **Step 4: Verify**

Run: `npm run build`
Run: `grep -q 'dernier kilomètre' src/components/sections/ProblemMission.tsx && echo OK`
Expected: `OK`

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/SectionHeading.tsx src/components/sections/ProblemMission.tsx src/app/page.tsx
git commit -m "feat: problem framing and mission section"
```

---

### Task 6: Values section (Confiance / Transparence / Rapidité)

**Files:**
- Create: `src/components/sections/Values.tsx`

**Interfaces:**
- Consumes: `Container`, `SectionHeading`.

- [ ] **Step 1: Implement `Values`**

A local array of 3 items `{ icon: LucideIcon, title: string, body: string }`: `{ ShieldCheck, "Confiance", "Garantir une sécurité absolue grâce à la vérification rigoureuse des mototaxis partenaires et à un réseau de points relais physiques agréés." }`, `{ Eye, "Transparence", "Assurer une visibilité totale et en temps réel à chaque étape du parcours, du ramassage chez le vendeur jusqu'à la remise en point relais ou au client." }`, `{ Zap, "Rapidité", "Éliminer les lenteurs de livraison grâce à une gestion dynamique des flottes et à un maillage territorial de proximité." }` (verbatim from the brandbook). Render as a 3-column responsive grid (`grid md:grid-cols-3 gap-8`) of cards: navy icon badge, title, body text. Add a `framer-motion` staggered reveal on scroll (`whileInView`) — mark this file `"use client"`.

- [ ] **Step 2: Add to `src/app/page.tsx`** below `ProblemMission`.

- [ ] **Step 3: Verify**

Run: `npm run build`
Run: `grep -c 'Confiance\|Transparence\|Rapidité' src/components/sections/Values.tsx`
Expected: 3 (all three values present).

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Values.tsx src/app/page.tsx
git commit -m "feat: brand values section"
```

---

### Task 7: Audience segments section

**Files:**
- Create: `src/components/sections/Segments.tsx`

**Interfaces:**
- Consumes: `Container`, `SectionHeading`, `MediaSlot`, `next/link`.

- [ ] **Step 1: Implement `Segments`**

3-column grid of cards, each with a `MediaSlot` (portrait `aspectClassName="aspect-[4/5]"`) above text:
1. Vendeurs & marketplaces — `src="/images/segment-vendeurs.jpg"`, label `"Photo — vendeur préparant une commande"`, body from brandbook ("Commerçants ayant besoin d'une prise en charge logistique immédiate et automatisée dès la validation d'une vente.").
2. Clients finaux — `src="/images/segment-clients.jpg"`, label `"Photo — client recevant un colis"`, body ("Acheteurs urbains exigeant une réception rapide, sécurisée et traçable de leurs commandes.").
3. Partenaires de terrain — `src="/images/segment-partenaires.jpg"`, label `"Photo — livreur moto-taxi partenaire"`, body ("Conducteurs de mototaxis professionnels et commerçants de quartier abritant les points relais."), plus a `next/link href="/devenir-partenaire"` "Devenir partenaire →" link/button at the bottom of this third card only.

- [ ] **Step 2: Add to `src/app/page.tsx`** below `Values`.

- [ ] **Step 3: Verify**

Run: `npm run build`
Run: `grep -q 'href="/devenir-partenaire"' src/components/sections/Segments.tsx && echo OK`
Expected: `OK` (Review Focus item 3 — internal link present and using `next/link`, route confirmed to exist once Task 10 lands; build in Task 11 confirms no 404).

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Segments.tsx src/app/page.tsx
git commit -m "feat: audience segments section"
```

---

### Task 8: App showcase (stylized phone mockup)

**Files:**
- Create: `src/components/sections/PhoneMockup.tsx`
- Create: `src/components/sections/AppShowcase.tsx`

**Interfaces:**
- Consumes: `Container`, `SectionHeading`, `DownloadButtons`.
- Produces: `PhoneMockup()` — no props; self-contained decorative component.

- [ ] **Step 1: Implement `PhoneMockup`**

Pure CSS/SVG phone frame (rounded rectangle, notch, border) containing a fake app UI built from `div`s: a carmin status bar with the `Logo` (small, white) and a "9:41" clock, a map-like background (simple gradient + a few `lucide-react` `MapPin` dots), and a bottom card showing a fake tracking state ("Colis en route" + a progress bar + an ETA). This is intentionally illustrative, not a real screenshot, per the design decision to avoid blocking on app assets.

- [ ] **Step 2: Implement `AppShowcase`**

Navy background section, `Container` with two columns: `PhoneMockup` on one side, on the other a `SectionHeading` plus 3 feature bullets (suivi en temps réel, sécurité des colis, points relais de proximité — phrased from the brandbook's values) and `DownloadButtons`.

- [ ] **Step 3: Add to `src/app/page.tsx`** below `Segments`.

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/PhoneMockup.tsx src/components/sections/AppShowcase.tsx src/app/page.tsx
git commit -m "feat: app showcase section with illustrative phone mockup"
```

---

### Task 9: Stats band + Testimonials section

**Files:**
- Create: `src/components/sections/Stats.tsx`
- Create: `src/components/sections/Testimonials.tsx`

**Interfaces:**
- Consumes: `Container`, `SectionHeading`.

- [ ] **Step 1: Implement `Stats`**

A local array of 4 `{ label: string, value: string }` placeholder items, e.g. `{ label: "Livraisons effectuées", value: "—" }`, `{ label: "Points relais partenaires", value: "—" }`, `{ label: "Villes couvertes", value: "—" }`, `{ label: "Taux de satisfaction", value: "—" }`, each with an inline `{/* TODO: remplacer par la vraie statistique avant mise en ligne */}` comment. Render as a 4-column band (navy or carmin background) with the `value` large and bold, `label` small underneath.

- [ ] **Step 2: Implement `Testimonials`**

3 placeholder cards, each with: a circular avatar placeholder (initial-less `lucide-react` `User` icon in a tinted circle — no invented name/initials), quote text literally `"« Témoignage à venir »"`, and name/role literally `"Nom à venir"` / `"Rôle à venir"`. Include a code comment at the top of the file: `// Placeholder content — replace with real testimonials before launch.`

- [ ] **Step 3: Add both to `src/app/page.tsx`** below `AppShowcase` (Stats then Testimonials), followed by a `FinalCta` component (next sub-step) and compose the full home page.

- [ ] **Step 4: Implement `FinalCta`** in `src/components/sections/FinalCta.tsx`

Full-width carmin band, centered `SectionHeading` ("Prêt à essayer Deliva ?" or similar short French line) and `DownloadButtons`. Add to `src/app/page.tsx` as the last section before the (already-global) footer.

- [ ] **Step 5: Verify**

Run: `npm run build`
Run: `grep -q 'Témoignage à venir' src/components/sections/Testimonials.tsx && grep -q '"—"' src/components/sections/Stats.tsx && echo OK`
Expected: `OK` (Review Focus item 4 — placeholders are visibly placeholders, not invented facts).

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Stats.tsx src/components/sections/Testimonials.tsx src/components/sections/FinalCta.tsx src/app/page.tsx
git commit -m "feat: stats band, testimonials, and final CTA; complete home page"
```

---

### Task 10: Partner recruitment page (`/devenir-partenaire`)

**Files:**
- Create: `src/components/sections/partner/PartnerHero.tsx`
- Create: `src/components/sections/partner/WhyJoin.tsx`
- Create: `src/components/sections/partner/HowToJoin.tsx`
- Create: `src/components/sections/partner/ContactCta.tsx`
- Create: `src/app/devenir-partenaire/page.tsx`

**Interfaces:**
- Consumes: `Container`, `SectionHeading`, `MediaSlot`, `DownloadButtons` (not used here — this page's CTA is contact, not download), `lucide-react` icons.

- [ ] **Step 1: Implement `PartnerHero`**

Similar structure to the home `Hero` but shorter (`min-h-[60vh]`), `MediaSlot src="/images/partner-hero.jpg"` label `"Photo — partenaire moto-taxi ou point relais"`, headline addressed directly to drivers/shopkeepers ("Devenez partenaire Deliva"), subheadline drawn from the brandbook's "partenaires de terrain" description.

- [ ] **Step 2: Implement `WhyJoin`**

`Container` with a `SectionHeading` and a `MediaSlot src="/images/partner-secondary.jpg"` alongside a benefits list (3–4 bullets: revenu complémentaire, flexibilité des horaires, réseau de confiance, visibilité locale via le point relais) — phrased consistently with the brand voice (direct, reassuring, dynamic) and not contradicting anything in the brandbook.

- [ ] **Step 3: Implement `HowToJoin`**

A simple numbered 3-step list ("1. Contactez-nous", "2. Vérification du véhicule/du commerce", "3. Rejoignez le réseau Deliva"), consistent with the brandbook's emphasis on rigorous verification of partners.

- [ ] **Step 4: Implement `ContactCta`**

Carmin band with a `SectionHeading` and three contact options as buttons/links: WhatsApp (`href="https://wa.me/000000000000"`), phone (`href="tel:+000000000000"`), email (`href="mailto:partenaires@deliva.africa"`). Add a visible code comment: `{/* TODO: replace placeholder contact details with real ones before launch */}`.

- [ ] **Step 5: Compose `src/app/devenir-partenaire/page.tsx`**

Render `PartnerHero`, `WhyJoin`, `HowToJoin`, `ContactCta` in order (Header/Footer already come from the root layout).

- [ ] **Step 6: Verify**

Run: `npm run build`
Expected: succeeds, and the build's route list includes `/devenir-partenaire` (confirms Review Focus item 3 — the link from Task 7 resolves).
Run: start dev server, `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/devenir-partenaire`
Expected: `200`

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/partner src/app/devenir-partenaire
git commit -m "feat: partner recruitment page"
```

---

### Task 11: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Full build**

Run: `npm run build`
Expected: zero errors or warnings about dynamic usage.

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Route smoke test**

Run: start `npm run start` (after build) in background, then:
`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` → expect `200`
`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/devenir-partenaire` → expect `200`
Stop the server.

- [ ] **Step 4: Confirm no broken-image state**

Run: `ls public/brand/logo.svg public/brand/logo-white.svg; ls public/images 2>/dev/null`
Expected: the two logo files exist (already provided); `public/images` is empty or missing (the 6 photos haven't arrived yet) — combined with Task 4/7's placeholder checks, this confirms the site is fully placeholder-safe for the still-missing assets as shipped.

- [ ] **Step 5: Write the asset manifest for the user**

Produce (in the final chat message, not a file) the exact list of paths from Global Constraints that need real files, plus the placeholder contact details in `ContactCta` that need replacing.

- [ ] **Step 6: Commit (if any fixes were needed in this task)**

```bash
git add -A
git commit -m "chore: final verification pass"
```
