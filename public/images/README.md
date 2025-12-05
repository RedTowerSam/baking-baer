# Image Assets for The Baking Baer Bakery

This directory contains all image assets for the website.

## Directory Structure

- `/products/` - Product photos (cupcakes, cakes, cheesecakes, cookies, macarons, etc.)
- `/staff/` - Team member photos
- `/events/` - Wedding and event photos

## Image Requirements

### Products
- Suggested size: 800x800px minimum (square aspect ratio)
- Format: JPG or PNG
- Optimized for web (under 500KB per image)

### Staff
- Suggested size: 400x400px minimum (square aspect ratio)
- Format: JPG or PNG
- Clean, professional headshots with neutral or branded backgrounds

### Events
- Suggested size: 1200x800px minimum
- Format: JPG or PNG
- Showcase wedding cakes, dessert tables, and event setups

## TODO: Images to Replace

### Home Page
- [ ] Hero/featured product image (Thanksgiving special - maple bourbon pecan cheesecake)
- [ ] Cupcake display photo
- [ ] Cake photo
- [ ] Specialty dessert photo

### Menu Page
- [ ] Macarons photo (red, white, and blue)
- [ ] Mickey Mouse themed cookies
- [ ] Animal-themed cookies

### Staff Page
- [ ] Rebekah Baer photo
- [ ] Brooke Nafziger photo (white backdrop)
- [ ] Kierra Riggenbach photo (yellow backdrop)
- [ ] Adelle Baker photo

### Weddings & Events Page
- [ ] Wedding cake photo
- [ ] Dessert bar/table setup
- [ ] Event photo showcase

## Next.js Image Component

All images should be imported using Next.js `<Image>` component for automatic optimization:

```tsx
import Image from "next/image";

<Image
  src="/images/products/example.jpg"
  alt="Descriptive alt text"
  width={800}
  height={800}
  priority // Only for above-the-fold images
/>
```

