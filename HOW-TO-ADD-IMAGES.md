# How to Add Images to Your Site

## Quick Overview

Images go in the `/public/images/` folder and are referenced in your code. Here's the process:

## Step 1: Organize Your Images

Place your images in these folders:
```
public/images/
├── products/     # Cupcakes, cakes, cheesecakes, cookies, etc.
├── staff/        # Team member photos
└── events/       # Wedding and event photos
```

## Step 2: Add Your Image Files

1. Get your images ready (JPG or PNG format recommended)
2. Rename them to something descriptive, like:
   - `cupcake-display.jpg`
   - `rebekah-baer.jpg`
   - `wedding-cake-1.jpg`
3. Move them into the appropriate folder

## Step 3: Update the Code

### Example: Home Page Product Images

**Current code in `app/page.tsx` (around line 97):**
```tsx
<div className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">
  {/* TODO: Replace with actual image - A tiered tray of delicious cupcakes */}
  <p className="text-gray-500 text-center px-4">Cupcakes</p>
</div>
```

**Replace with:**
```tsx
<div className="aspect-square rounded-lg overflow-hidden">
  <Image
    src="/images/products/cupcake-display.jpg"
    alt="A tiered tray of delicious cupcakes"
    width={800}
    height={800}
    className="w-full h-full object-cover"
  />
</div>
```

**Don't forget to add the import at the top of the file:**
```tsx
import Image from "next/image";
```

## Step 4: Image Optimization Tips

### Sizing
- **Product images**: 800x800px (square)
- **Staff photos**: 400x400px (square)
- **Event photos**: 1200x800px (landscape)

### File Size
- Keep images under 500KB each
- Use online tools like [TinyPNG](https://tinypng.com/) to compress

### Format
- Use JPG for photographs
- Use PNG for graphics with transparency
- Next.js will automatically convert to WebP/AVIF

## Full Example: Replacing All Images on Home Page

Here's what the full image gallery section should look like in `app/page.tsx`:

```tsx
import Image from "next/image";

// ... rest of your imports ...

export default function HomePage() {
  return (
    <>
      {/* ... other sections ... */}
      
      {/* Product Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="aspect-square rounded-lg overflow-hidden">
          <Image
            src="/images/products/cupcakes.jpg"
            alt="A tiered tray of delicious cupcakes"
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-square rounded-lg overflow-hidden">
          <Image
            src="/images/products/chocolate-cake.jpg"
            alt="Chocolate and cookies cake"
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-square rounded-lg overflow-hidden">
          <Image
            src="/images/products/orange-cupcakes.jpg"
            alt="Orange mimosa cupcakes"
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
}
```

## Where to Find TODO Comments

All image placeholders are marked with `TODO` comments. Search for "TODO" in these files:

- `app/page.tsx` - Home page images
- `app/menu/MenuClient.tsx` - Menu page images
- `app/staff/page.tsx` - Staff photos
- `app/weddings-events/page.tsx` - Event photos

## Need to Download Images from Squarespace?

1. Visit your Squarespace site
2. Right-click on an image
3. Select "Save Image As..."
4. Save to your local machine
5. Move to the appropriate `/public/images/` folder

## Testing Your Images

After adding images:
1. Save the file
2. The Next.js dev server will auto-reload
3. Check http://localhost:3000 in your browser
4. Images should appear in place of the gray placeholders

## Common Issues

**Image not showing?**
- Check the path: `/images/products/your-file.jpg` (no `/public/` in the path)
- Make sure the file name matches exactly (case-sensitive)
- Check the file is actually in the folder

**Image looks stretched or squished?**
- Use `object-cover` class for consistent sizing
- Make sure your source image is roughly square (for square placeholders)

**Image loads slowly?**
- Compress your images (aim for under 500KB)
- Next.js will automatically optimize them

## Quick Reference: All Image Locations

### Home Page (`app/page.tsx`)
- Seasonal featured product (line ~57)
- 3 product gallery images (line ~97-115)

### Menu Page (`app/menu/MenuClient.tsx`)
- 3 product showcase images (line ~192-204)

### Staff Page (`app/staff/page.tsx`)
- 4 staff member photos (in each `StaffMemberCard` component)

### Weddings & Events (`app/weddings-events/page.tsx`)
- 3 event gallery images (line ~43-59)

