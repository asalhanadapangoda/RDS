# Phase 02 — Design System, UI/UX & Figma-Ready Layout Specification

**Brand System:** RDS Group Corporate Architecture & Avelora Interior Solutions  
**Executable Tokens:** [design-tokens.js](file:///c:/Users/User/Desktop/rds-group/packages/standards/tokens/design-tokens.js) · [tokens.css](file:///c:/Users/User/Desktop/rds-group/packages/standards/tokens/tokens.css)

---

## 1. Visual Language & Creative Direction

### 1.1 RDS Group Corporate Identity (Default Theme)
Inspired by architectural engineering precision — clean structural grids, hairline rules (`1px`), generous breathing room, and monumental project photography framed cleanly against charcoal and off-white stone surfaces.

- **Primary Surfaces:** Pure White (`#FFFFFF`), Architectural Off-White (`#F4F3EF`), Primary Charcoal (`#17191D`)
- **Primary Structural Accent:** Steel Blue (`#253B55`, hover `#1D2F45`)
- **Metallic / Precision Highlight:** Architectural Gold (`#D4AF37` on dark surfaces & thin rules; `#8C6D14` when used for small text on light backgrounds to guarantee WCAG AA contrast)
- **Supporting Neutrals:** Silver Grey (`#A7ADB4` on dark), Slate Body (`#3E4652`), Slate Muted (`#5B6470`), Stone Border (`#DDDBD4`)
- **Strict Exclusions:** No red-washed backgrounds, no heavy drop-shadows, no bubbly rounded cards (`max radius: 4px`), no decorative glassmorphism, no stock/AI photos masquerading as real RDS sites.

### 1.2 Avelora Interior Solutions Identity (`[data-brand="avelora"]`)
Scoped automatically across `/businesses/avelora*` so Avelora commands its own serene, residential & hospitality interior-design atmosphere:
- **Primary Surfaces:** Warm Cream (`#F7F3EC`), Travertine (`#EAE2D6`), Deep Espresso (`#261E19`)
- **Primary Accent:** Natural Walnut (`#6E4F3A`, hover `#583E2C`)
- **Highlight:** Brushed Brass (`#B8924A` on dark/dividers; `#7D5E22` for light-surface text)
- **Typography Pairing:** Refined `Manrope` light/medium display headings with airy tracking + warm `Inter` body copy.

---

## 2. Typography Scale

| Role | Font Family | Size / Clamp | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Display Hero** | Manrope | `clamp(2.5rem, 5.2vw, 4.75rem)` | 700 | `1.04` | `-0.03em` | Homepage & division hero headlines |
| **Heading 1** | Manrope | `clamp(2.125rem, 4vw, 3.5rem)` | 700 | `1.08` | `-0.025em` | Page headers & case-study titles |
| **Heading 2** | Manrope | `clamp(1.75rem, 3vw, 2.625rem)` | 600 | `1.14` | `-0.02em` | Major section headings |
| **Heading 3** | Manrope | `clamp(1.375rem, 2vw, 1.75rem)` | 600 | `1.24` | `-0.015em` | Project titles, pillar titles, group units |
| **Heading 4** | Manrope | `clamp(1.125rem, 1.3vw, 1.25rem)` | 600 | `1.35` | `-0.01em` | Sub-sections, stage titles, modals |
| **Body Large** | Inter | `1.125rem` (18px) | 400 | `1.65` | `0` | Lead introductions & editorial statements |
| **Body Default** | Inter | `1rem` (16px) | 400 | `1.65` | `0` | Standard copy & descriptions |
| **Body Small** | Inter | `0.875rem` (14px) | 400 | `1.55` | `0` | Captions, metadata, table cells |
| **Eyebrow / Index** | Inter | `0.75rem` (12px) | 600 | `1.20` | `+0.16em` | Uppercase section indices (`01 / EXPERTISE`) |
| **Engineering Data** | Inter (`tabular-nums`) | Variable | 600 | `1.15` | `-0.01em` | Sq.ft areas, stage numbers, verified stats |

---

## 3. Grid, Spacing & Responsive Breakpoints

| Breakpoint | Width | Columns | Container Max | Gutter | Section Vertical Padding |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Small Mobile (`xs`) | `360px` | 4 | `100%` | `16px` | `56px` |
| Mobile (`sm`) | `640px` | 4 | `100%` | `16px` | `64px` |
| Tablet (`md`) | `768px` | 8 | `100%` | `24px` | `88px` |
| Laptop (`lg`) | `1024px` | 12 | `1024px` | `24px` | `96px` |
| Standard Desktop (`xl`) | `1280px` | 12 | `1280px` | `32px` | `112px` |
| Large Desktop (`2xl`) | `1536px+` | 12 | `1360px` | `32px` | `128px` |

---

## 4. Core UI Component Architecture

1. **Global Sticky Header & Mega Navigation**
   - Transparent-over-hero transitioning on scroll to solid `#17191D` (RDS) or `#261E19` (Avelora) with `1px` bottom border.
   - Desktop links: `About`, `Expertise` (6-pillar architectural dropdown), `Projects`, `Facilities`, `Our Group` (4 business units with distinct Avelora callout), `Insights`, `Contact` + high-contrast primary CTA (`Request Proposal`).
   - Mobile Drawer: Full-height slide-over panel with keyboard focus trap, large `48px` touch targets, expandable sub-menus, and direct phone/email quick actions.
2. **Buttons & Interactive Links**
   - *Primary:* Steel Blue `#253B55` (or Walnut `#6E4F3A` in Avelora), white text, `2px` radius, crisp arrow slide-right hover.
   - *Secondary (Dark Surface):* `1px solid #A7ADB4` outline, `#FFFFFF` text, transitions to `#D4AF37` gold border/accent.
   - *Secondary (Light Surface):* `1px solid #17191D`, `#17191D` text, transitions to solid charcoal fill.
   - *Editorial Link:* Underlined with animated hairline sweep (`scaleX` from left).
3. **Authentic Project Media Frame & Verified Placeholder State**
   - Explicit `aspect-ratio` containers (`16/10`, `4/3`, `16/9`) preventing CLS (`CLS = 0`).
   - For real Cloudinary/Drive imagery: `f_auto,q_auto` responsive `srcset` + lazy loading (`fetchpriority="high"` on hero LCP only).
   - For verified projects awaiting approved photography (e.g., *John Keells Logistics*, *Uma Oya Control Building*): Crisp architectural blueprint grid (`bg-architectural-grid-dark`), structural elevation line graphic, project spec badge, and honest *"Approved project photography pending publication"* caption — never fake stock/AI imagery.
4. **Asymmetric Editorial Layouts (Replacing Generic Card Grids)**
   - **Featured Projects:** Lead wide 8-col flagship showcase paired with 4-col editorial detail panel, followed by staggered 7/5 asymmetric feature pairs with hover zoom (`scale(1.04)`) and reveal metadata bar.
   - **Core Expertise (6 Pillars):** Interactive split-panel showcase (numbered `01`–`06` structural index on left + large framed architectural visual & scope summary on right on desktop; clean expandable accordion panels on mobile).
   - **8-Stage Delivery Process:** Interactive horizontal/vertical architectural stepper with GSAP scroll progress bar, active stage photo/diagram, deliverables list, and quality gate badge.
5. **Interactive Media Modules**
   - **Gallery Lightbox:** Full-screen dark viewer with keyboard navigation (`Esc`, `←`, `→`), caption, aspect-safe image/video playback, and touch swipe.
   - **Before / After Comparison Slider:** Accessible draggable + keyboard-adjustable (`ArrowLeft`/`ArrowRight`) divider comparing structural erection stages or interior transformations.
6. **Integrated `/admin/*` CMS Theme (Ant Design)**
   - Configured via `ConfigProvider` using `ADMIN_ANTD_THEME` from `@rds/standards/tokens`.
   - Dark Charcoal sidebar (`#17191D`), Steel Blue active navigation (`#253B55`), Off-White workspace canvas (`#F4F3EF`), White form/table panels (`#FFFFFF`), `4px` radius, strictly lazy-loaded so zero Ant Design CSS/JS enters public pages.

---

## 5. Figma-Ready Wireframe Blueprints

### 5.1 Homepage — 11-Section Architectural Cadence

| Order | Section | Surface | Layout Pattern | Key Data & Interaction |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **Premium Hero** | Dark (`#17191D`) | Full-bleed `100svh` real project photo/video canvas + dark architectural vignette + left-aligned editorial lockup + bottom-right scroll cue | Headline: *ENGINEERING STRENGTH. BUILDING EXCELLENCE.* · CTAs: *Explore Projects* (`/projects`) & *Request a Proposal* (`/contact`) |
| **02** | **Company Introduction** | White (`#FFFFFF`) | 5/7 asymmetric split: uppercase eyebrow + monumental statement left; group overview, capabilities summary & company profile link right | Pulled from `companies` (RDS Building Constructors / Group overview) |
| **03** | **Experience & Statistics** | Charcoal (`#17191D`) + subtle blueprint grid | 4-column hairline-divided metric strip (`1px` vertical dividers + gold micro-rules) | Animated verified counters from `siteSettings.verifiedStats` (`14,000 sq.ft` Workshop, `9` Documented Portfolio Projects, `6` Core Pillars, `4` Group Divisions) |
| **04** | **Core Expertise (6 Pillars)** | Off-White (`#F4F3EF`) | Interactive numbered split showcase (`01`–`06`) with live visual preview & direct links to `/expertise/:slug` | 6 verified RDS Building Constructors capabilities |
| **05** | **Featured Projects** | White (`#FFFFFF`) | Asymmetric editorial portfolio (1 hero 8/4 spread + staggered 7/5 & 5/7 pairs) | Real project photography, client (where approved), location, sq.ft area, category, status |
| **06** | **Our Facilities** | Charcoal (`#17191D`) | Split media showcase + 6-process horizontal fabrication strip (Cutting, Drilling, Welding, Grinding, Surface Prep, Painting) | Thalagala `14,000 sq.ft` workshop specs, equipment & link to `/facilities` |
| **07** | **Project Delivery Process** | Off-White (`#F4F3EF`) | Interactive 8-stage timeline with clickable/scroll-linked stage indicator & stage visual/deliverables panel | 8 verified stages from Consultation to Final Handover (`/our-process`) |
| **08** | **Group Companies** | White (`#FFFFFF`) | 3-column architectural steel & heavy divisions grid + full-width **Avelora Interior Solutions** warm-cream (`#F7F3EC`) editorial showcase banner | Visual distinction between RDS industrial units and Avelora luxury interiors |
| **09** | **Quality & Safety** | Off-White (`#F4F3EF`) | 2-column structured QA & Safety commitment matrix + verified registration credentials bar (`PV 00213594`) | Strictly verified QA & safety practices (`/quality-safety`) |
| **10** | **Call to Action** | Steel Blue (`#253B55`) + subtle grid | Centered/split architectural enquiry band: *HAVE A PROJECT IN MIND?* | *Discuss Your Project* (`/contact`) + *Contact Our Team* (direct phone/email) |
| **11** | **Footer** | Charcoal (`#17191D`) | 12-col structured footer: Brand overview (4), Quick Links (2), Group Units (3), Contact & Workshop (3) + bottom legal/copyright bar | Dynamic from `siteSettings` & `companies` |

### 5.2 Key Secondary Templates
- **Project Explorer (`/projects`):** Architectural header + sticky filter bar (Category pills from real DB categories, Business Unit select, Status `All / Completed / Ongoing`, Location filter, Search input, Sort select) + editorial 2/3-col grid + pagination + zero-results recovery.
- **Project Case Study (`/projects/:slug`):** Breadcrumb + full-bleed hero media + 4-column engineering spec strip (Client, Location, Building Area, Status/Date) + Overview & Scope + Engineering Details + Interactive Photo Gallery with Lightbox + Video Showcase + optional Before/After Slider + Related Projects CTA.
- **Avelora Interior Solutions (`/businesses/avelora*`):** Wrapped in `<div data-brand="avelora">`, dedicated warm sub-navigation (`Overview`, `About`, `Services`, `Projects`, `Custom Furniture`, `Consultation`), minimalist full-bleed lookbook typography, 5 signature interior design style showcases, bespoke furniture catalog, and dedicated Avelora consultation form routing to `rdsyashodha@gmail.com`.
