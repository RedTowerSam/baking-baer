# Cursor Project Kickoff – The Baking Baer Bakery (MVP 1:1 Rebuild)

You are setting up a **minimal, MVP rebuild** of the existing Squarespace site for **The Baking Baer Bakery**.

**Key constraint:**  
This is a **direct 1:1 rebuild** in Next.js – same pages, same content structure, same basic layout.  
No new UX flows, no big visual redesigns. The goal is to get off Squarespace and onto Vercel, using a common tech stack.

Do **not** push to Git; just scaffold files and code in the local workspace.

Later, a **2.0 redesign** will refactor IA, menu structure, and data models. For this MVP, prioritize **speed and fidelity** over architecture perfection.

---

## High-level goals

- Rebuild the current Squarespace site as a **multi-page Next.js app**.
- Preserve existing content and overall layout as closely as practical.
- Keep the codebase **clean enough** that it’s easy to refactor to 2.0 later.
- Add only **light SEO improvements** (title tags, meta descriptions, sensible headings).
- Deploy target: **Vercel**.

---

## Tech stack & conventions

Use this stack and structure:

- **Next.js (App Router)** – latest stable
- **TypeScript**
- **Tailwind CSS** for styling
- **next/font** optional – for now you can use a neutral sans-serif (e.g. Inter) or a system font stack.
- Deployed to **Vercel** (no deployment config needed in this step; just keep defaults compatible).

### Required project files

Create and configure at minimum:

- `package.json` with scripts for:
  - `dev`, `build`, `start`, `lint`
- `tsconfig.json`
- `next.config.mjs`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `app/layout.tsx`
- `app/globals.css`
- Route files:
  - `app/page.tsx`                // Home
  - `app/menu/page.tsx`           // Menu
  - `app/staff/page.tsx`          // Staff / Team
  - `app/weddings-events/page.tsx`// Weddings & Events

Create a `components/` folder for shared layout and sections.

You can add small utility files if helpful, but keep MVP as lean as possible.

---

## Overall layout & shared components

Create a shared page chrome that all routes use.

### `app/layout.tsx`

- Wrap the app with a consistent layout.
- Include:
  - `<header>` with site logo/name and main navigation
  - `<main>` for page content
  - `<footer>` for repeated contact/service-area info

Use a max-width centered content container on all pages (e.g. `max-w-5xl mx-auto px-4`).

### Shared components

Create these in `components/`:

- `NavBar.tsx`
- `Footer.tsx`
- `Section.tsx` – generic wrapper for consistent vertical spacing
- `Hero.tsx` – home-page hero
- `TestimonialStrip.tsx` – reusable testimonial layout

#### `NavBar`

- Left: logo image placeholder or text **“The Baking Baer Bakery”**.
- Right: horizontal nav items linking to routes:
  - Home (`/`)
  - Menu (`/menu`)
  - Staff (`/staff`)
  - Weddings & Events (`/weddings-events`)
- Include social icons row (Facebook, Instagram) as simple icon placeholders with `TODO` comments to wire real links.

#### `Footer`

Global footer used on all pages. Include:

- Business name: **The Baking Baer Bakery**
- Service area line (paraphrased; actual copy will be edited later):
  - e.g., “Serving Tazewell County, Peoria, and the surrounding Central Illinois area.”
- Phone number placeholder with `TODO` comment to insert the actual number from the existing site.
- Optional: repeat social icons.

Use a subtle background and smaller text size to keep it visually distinct from main content.

#### `Section`

Small helper component for consistent spacing, e.g.:

```tsx
type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={["py-12", className].filter(Boolean).join(" ")}>
      {children}
    </section>
  );
}
```

Use this for all major horizontal page blocks.

#### `TestimonialStrip`

- Simple band that shows a testimonial quote, name, and optional star/rating icon.
- Accept props so multiple pages can reuse it:

```tsx
type TestimonialStripProps = {
  quote: string;
  author: string;
};

export function TestimonialStrip({ quote, author }: TestimonialStripProps) {
  return (
    <Section className="bg-neutral-100">
      <div className="text-center max-w-2xl mx-auto">
        <p className="italic">“{quote}”</p>
        <p className="mt-2 font-semibold">— {author}</p>
      </div>
    </Section>
  );
}
```

In the MVP, you can hardcode the specific testimonials inline where they’re used; we’ll centralize them in 2.0.

---

## Page structure – MVP 1:1 routes

Create four main routes that mirror the existing Squarespace navigation.

### 1. Home – `app/page.tsx`

**Goal:** replicate the current home page sections and hierarchy.

Structure with components and sections similar to:

- Hero
- Intro / “About The Baking Baer”
- Product imagery band
- Testimonial
- Service area / contact info (plus footer)

#### Hero

- Big heading along the lines of “Come see The Baking Baer!”
- 1–2 short paragraphs describing what the bakery does (custom desserts, food truck, specialty items).
- CTA buttons:
  - **View Menu** → `/menu`
  - **Weddings & Events** → `/weddings-events`
- Background image placeholder or main hero food truck / bakery photo with `TODO` comment.

#### “About The Baking Baer” section

- Heading: **About The Baking Baer**
- A paragraph or two telling Rebekah’s story (chemistry background, baking since childhood, contests/awards, etc.).
- Optional: highlight Rebekah by name for added personality.

#### Product imagery / highlights

- A simple grid of 2–4 images:
  - Cheesecakes, cupcakes, macarons, case shots, etc.
- Use `next/image` with placeholder local files and `TODO` comments to drop real images later.

#### Testimonial

- Use `TestimonialStrip` with one of the real customer quotes from the existing site.
- Hardcode the quote and name for now.

### 2. Menu – `app/menu/page.tsx`

**Goal:** preserve the existing messy-but-complete menu content in essentially the same visual order; MVP is not redesigning it yet.

Sections to recreate:

1. **Current Menu**
   - Heading: **Current Menu**
   - Subsections grouped by product type (e.g., cheesecakes, cupcakes, macarons, cake balls, cookies).
   - Under each, list the current flavors and pricing as simple text lists or paragraphs, matching the Squarespace content.
   - You may use `<ul>/<li>` lists or simple `<p>` blocks, but keep the hierarchy and copy recognizable.
   - Add a clear `// TODO` comment indicating this section will be refactored to a data-driven menu in 2.0.

2. **Special Order Menu**
   - Heading: **Special Order Menu**
   - Subsections like:
     - Cheesecakes
     - Cakes & Cupcakes
     - Cookies & Candies
   - Include size/price details and minimum order quantities exactly as they appear in the current site (the editor will paste in the real text).
   - This can be a series of `<h3>` headings with text content underneath, mirroring the current layout.

3. **Additional imagery & testimonial**
   - If the current menu page shows product photos and a testimonial near the bottom, mirror that pattern:
     - A `Section` with images.
     - A `TestimonialStrip` instance.

Keep styling plain and readable. No need for interactive tabs or fancy layout in MVP – that will come in the 2.0 refactor.

### 3. Staff – `app/staff/page.tsx`

**Goal:** match the current “Meet our Team” page.

- Page heading: **Meet Our Team**
- Grid or stacked layout for staff profiles:

Each profile card should support:

- Staff image
- Name
- Role/title (if present)
- Short bio paragraph (copied from existing site)

Create a `StaffMemberCard` component in the same file or in `components/StaffMemberCard.tsx` if you prefer, with props:

```tsx
type StaffMemberCardProps = {
  name: string;
  role?: string;
  bio: string;
  imageSrc: string;   // TODO: real image path
  imageAlt: string;
};
```

Render each of the four (or however many) team members with their current copy.

Optionally include a small testimonial or service-area reminder near the bottom if that’s present on the current site.

### 4. Weddings & Events – `app/weddings-events/page.tsx`

**Goal:** match current Weddings & Events content with its sections and tone.

Sections to include:

1. **Hero**
   - Heading: **Weddings & Events**
   - Short introductory copy explaining that the bakery offers custom dessert tables, wedding cakes, and event catering.
   - Hero image placeholder for a wedding cake or dessert bar.

2. **Custom Orders / Weddings / Special Events**
   - Mirror the existing headings and text, likely as separate sections:
     - **Custom Orders**
     - **Weddings**
     - **Special Events**
   - Each section gets a heading and a paragraph or bullet list describing services (tastings/consults, limited slots, deposit requirements, etc.).

3. **Tagline + Service area**
   - Include the tagline from the existing site (for example, “Life is short. Eat dessert first.”).
   - Repeat service-area + phone info in a dedicated `Section` or rely on the global footer.

4. **Images**
   - Add a gallery section (simple grid) for wedding/event dessert photos.
   - Use `next/image` with local files and `TODO` markers.

No new inquiry form yet in MVP; that will be added in 2.0 as a proper Contact/Request page.

---

## Globals & base styles

### `app/globals.css`

- Include Tailwind directives:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- Add minimal global rules if needed (e.g., full-height body, background color, base font).

Example:

```css
html,
body {
  height: 100%;
}
```

### Typography & spacing

- Use a simple sans-serif for now (system stack or `Inter` via `next/font`).
- Keep headings and paragraphs reasonably close to the existing visual sizes.
- Use the `Section` component to maintain consistent vertical rhythm across pages (`py-12` by default).

---

## Light SEO setup (MVP level)

For each page, set appropriate metadata using Next.js metadata exports:

- **Home**
  - Title: `The Baking Baer Bakery | Custom Desserts & Food Truck in Central Illinois`
  - Description: one concise sentence mentioning “bakery”, “Peoria”, and “Central Illinois”.

- **Menu**
  - Title: `Bakery Menu | The Baking Baer | Peoria, IL`
  - Description: mention current and special-order cheesecakes, cupcakes, macarons, cookies.

- **Staff**
  - Title: `Meet the Team | The Baking Baer Bakery`
  - Description: short phrase about the bakers behind the desserts.

- **Weddings & Events**
  - Title: `Weddings & Events | Custom Dessert Tables | The Baking Baer`
  - Description: mention wedding cakes, dessert bars, and event catering in Central Illinois.

The exact copy can be refined by the editor later; set reasonable placeholders for now.

---

## What to do now

1. Initialize the Next.js + TypeScript + Tailwind project using the structure above.
2. Implement layout (`layout.tsx`), `NavBar`, `Footer`, `Section`, `Hero`, and `TestimonialStrip` components.
3. Create the four page routes and scaffold their sections to mirror the current Squarespace content.
   - Use clear `TODO` comments where real text and image assets must be pasted in.
4. Add basic metadata (titles, descriptions) for SEO on each page.
5. Stop there. Do **not** add data-driven menu models, contact forms, or redesigned layouts in this MVP phase – those will be part of the 2.0 project.

This should give a clean, faithful 1:1 rebuild that’s easy to extend and refactor in the upcoming 2.0 work.
