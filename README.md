# The Baking Baer Bakery Website

A Next.js rebuild of The Baking Baer Bakery website, migrated from Squarespace for better customization and easier content management.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Deployed on Vercel**

## Design System

### Colors
- **Primary Rose**: `#C79288` (baer-rose)
- **Cream Background**: `#E6E4E8` (baer-cream)
- **Base**: Black text on white background

### Typography
- **Headings**: Cormorant Garamond (serif)
- **Body**: System sans-serif stack

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
baking-baer/
├── app/
│   ├── layout.tsx              # Root layout with navigation and footer
│   ├── page.tsx                # Home page
│   ├── menu/
│   │   └── page.tsx            # Menu page
│   ├── staff/
│   │   └── page.tsx            # Staff page
│   └── weddings-events/
│       └── page.tsx            # Weddings & Events page
├── components/
│   ├── NavBar.tsx              # Site navigation
│   ├── Footer.tsx              # Site footer
│   ├── Section.tsx             # Reusable section wrapper
│   └── TestimonialStrip.tsx    # Testimonial component
├── public/
│   └── images/                 # Image assets (see images/README.md)
└── tailwind.config.ts          # Tailwind configuration
```

## Pages

### Home (`/`)
- Hero section with upcoming events
- Seasonal offerings/specials
- About section with Rebekah's story
- Product photo gallery
- Customer testimonial

### Menu (`/menu`)
- Current rotating menu
- Special order menu with tabbed interface:
  - Cheesecakes (with pricing and flavors)
  - Cakes & Cupcakes
  - Cookies & Candies
- Product showcase
- Customer testimonial

### Staff (`/staff`)
- Team member profiles:
  - Rebekah Baer (Owner)
  - Brooke Nafziger
  - Kierra Riggenbach
  - Adelle Baker

### Weddings & Events (`/weddings-events`)
- Custom orders information
- Wedding services details
- Special events offerings
- Photo gallery
- Consultation/booking information

## Contact Information

- **Phone**: (309) 202-8347
- **Email**: rebekah@thebakingbaerbakery.com
- **Instagram**: [@thebakingbaer](http://instagram.com/thebakingbaer)
- **Facebook**: [/thebakingbaer](http://facebook.com/thebakingbaer)
- **Service Area**: Tazewell, Peoria, and surrounding Central Illinois counties

## TODO: Content Updates

### Images
See `/public/images/README.md` for a complete list of images that need to be added.

### Menu Content
- Complete the "Cakes & Cupcakes" tab content
- Complete the "Cookies & Candies" tab content
- Add current rotating menu items to the top section

## Deployment

This project is configured for deployment on Vercel:

1. Push code to GitHub repository
2. Connect repository to Vercel
3. Vercel will automatically detect Next.js and configure build settings
4. Deploy!

## Development Notes

This is a **1:1 MVP rebuild** of the existing Squarespace site. The goal is feature parity with the current site while maintaining clean, extensible code for future enhancements.

### Future 2.0 Features (Not in MVP)
- Data-driven menu system
- Contact/inquiry forms
- Event calendar integration
- Online ordering
- CMS integration

## License

Private - All Rights Reserved

