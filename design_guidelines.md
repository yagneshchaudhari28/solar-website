# Solar Panel Installation Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from clean energy leaders like Tesla Solar, SunPower, and modern eco-tech companies. The design emphasizes trust, sustainability, and professional expertise while maintaining approachability for homeowners.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Forest Green: 150 70% 35% (primary brand color)
- Ocean Blue: 200 85% 45% (secondary brand color)
- Pure White: 0 0% 100% (background and text contrast)

**Supporting Colors:**
- Light Green: 150 40% 85% (subtle backgrounds)
- Light Blue: 200 30% 90% (section dividers)
- Charcoal: 220 10% 20% (dark text)

**Gradients:**
- Hero overlay: Forest Green to Ocean Blue (diagonal)
- Section backgrounds: Light Blue to White (subtle vertical)

### Typography
**Primary Font:** Inter (Google Fonts)
- Headlines: 600-700 weight
- Body text: 400-500 weight
- Buttons/CTAs: 600 weight

**Font Scale:**
- Hero headline: text-5xl to text-6xl
- Section titles: text-3xl to text-4xl
- Card titles: text-xl
- Body text: text-base to text-lg

### Layout System
**Spacing Units:** Tailwind spacing of 4, 8, 12, and 16 units
- Component padding: p-8, p-12
- Section margins: mb-16, mt-16
- Card spacing: gap-8
- Container max-width: max-w-7xl

### Component Library

**Navigation:**
- Sticky header with white background and subtle shadow
- Logo on left, navigation links center, CTA button right
- Mobile: Hamburger menu with slide-out overlay

**Buttons:**
- Primary: Forest Green background, white text, rounded-lg
- Secondary: White background with Forest Green border
- CTA: Ocean Blue background with subtle gradient

**Cards:**
- White background with subtle shadow (shadow-lg)
- Rounded corners (rounded-xl)
- Hover: slight scale transform and shadow increase

**Hero Section:**
- Full viewport height with background image overlay
- Centered content with headline, subtitle, and CTA
- Gradient overlay for text readability

## Images Section

**Hero Background:** Large, high-quality image of modern solar panels on a residential roof with blue sky. The image should convey professionalism and clean energy. Size: Full viewport width, 70vh minimum height.

**Feature Cards:** Simple, modern icons for each benefit (leaf for eco-friendly, dollar sign for savings, sun for renewable, headset for support). Use outline style icons in Forest Green.

**Team Photos:** Professional headshots with consistent lighting and background. Circular crop with subtle border.

**Project Gallery:** High-resolution photos of completed installations showing before/after or during installation. Mix of residential rooftops and commercial buildings.

**Partner Logos:** Clean, monochrome versions of solar equipment manufacturer logos arranged in a grid.

**About Page:** Company office exterior or team working on installation to build trust and authenticity.

## Visual Treatment
- Clean, minimal design with generous whitespace
- Subtle shadows and rounded corners for modern feel
- Smooth hover transitions (300ms ease-in-out)
- Gradient overlays on hero sections for text contrast
- Consistent 16:9 aspect ratio for project images

## Responsive Design
- Mobile-first approach with breakpoints at sm, md, lg, xl
- Single column on mobile, expanding to multi-column grids
- Collapsible navigation for mobile devices
- Touch-friendly button sizes (minimum 44px height)