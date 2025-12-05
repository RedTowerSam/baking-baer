# Setup & Next Steps

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, React, TypeScript, and Tailwind CSS.

### 2. Start Development Server

```bash
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000)

## What's Included

✅ **Complete Project Structure**
- All configuration files (package.json, tsconfig.json, tailwind.config.ts, etc.)
- Next.js App Router setup with TypeScript
- Tailwind CSS with custom colors extracted from Squarespace site

✅ **All Pages Built**
- Home page (`/`) - with events, about section, and testimonial
- Menu page (`/menu`) - with tabbed interface and full cheesecake pricing
- Staff page (`/staff`) - with all 4 team member profiles
- Weddings & Events page (`/weddings-events`) - with service details

✅ **Shared Components**
- NavBar with responsive navigation
- Footer with contact info and social links
- Section wrapper for consistent spacing
- TestimonialStrip for customer quotes

✅ **Design System**
- Colors: Extracted baer-rose (#C79288) and baer-cream (#E6E4E8)
- Typography: Cormorant Garamond for headings
- All styling matches Squarespace site

✅ **SEO Metadata**
- Page-specific titles and descriptions
- Optimized for Central Illinois bakery keywords

## Next Steps for Content

### 1. Add Images

All image placeholders are marked with `TODO` comments. Add your images to:
- `/public/images/products/` - product photos
- `/public/images/staff/` - team photos
- `/public/images/events/` - wedding/event photos

See `/public/images/README.md` for a complete checklist.

### 2. Complete Menu Content

The menu page has the cheesecake section complete, but needs:
- Cakes & Cupcakes tab content (in `app/menu/MenuClient.tsx`)
- Cookies & Candies tab content (in `app/menu/MenuClient.tsx`)
- Current rotating menu items (at top of menu page)

### 3. Update Event Information

Home page has placeholder events:
- Tasty Truck Tuesday - Oct. 28
- Tremont Hometown Christmas - Dec. 6

Update these in `app/page.tsx` with current events.

### 4. Add Seasonal Content

The home page has a Thanksgiving special section. Update this for current seasonal offerings in `app/page.tsx`.

## Component-by-Component Refinement

Now that the initial build is complete, you can go through each page and component to:

1. **Compare with Squarespace** - Open both sites side-by-side
2. **Adjust spacing** - Fine-tune padding, margins, and layout
3. **Match colors exactly** - Verify all colors match the original
4. **Refine typography** - Adjust font sizes and weights
5. **Add images** - Replace all gray placeholder boxes

## Testing Checklist

Before deploying, test:

- [ ] All navigation links work
- [ ] All external links (social media, email, phone) work
- [ ] Responsive design on mobile, tablet, and desktop
- [ ] Images load properly
- [ ] Menu tabs switch correctly
- [ ] Footer displays correctly on all pages
- [ ] SEO metadata is correct for each page

## Deployment to Vercel

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial Baking Baer website build"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub

3. Click "New Project" and select your repository

4. Vercel will auto-detect Next.js and configure everything

5. Click "Deploy"

Your site will be live at `<project-name>.vercel.app`

## Custom Domain

To use `thebakingbaerbakery.com`:

1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Follow Vercel's instructions to update DNS records
4. Wait for DNS propagation (can take up to 48 hours)

## Need Help?

- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind CSS Docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)

## Project Status

**MVP Complete! ✅**

All core pages built with content matching the Squarespace site. Ready for:
1. Image additions
2. Content refinements
3. Component-by-component design tweaks
4. Deployment

Future 2.0 features (not in this MVP):
- Data-driven menu system
- Contact forms
- Event calendar
- Online ordering
- CMS integration

