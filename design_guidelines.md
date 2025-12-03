# Chester County Food Bank Web App - Design Guidelines

## Design Approach

**Selected System**: Material Design 3 (Material You) principles adapted for community health accessibility

**Justification**: This project requires maximum accessibility, mobile optimization, and clarity for users with varying digital literacy. Material Design's emphasis on usability, clear hierarchy, and touch-friendly components aligns perfectly with serving community members on mobile devices with limited data.

**Core Principles**:
- Accessibility-first: High contrast, large touch targets, clear labels
- Speed-conscious: Minimal animations, optimized assets
- Warmth & approachability: Friendly, non-clinical feel for community health
- Clarity over creativity: Prioritize comprehension and ease of use

---

## Typography

**Font Stack**: Inter (Google Fonts) - exceptional legibility at small sizes, optimized for screens

**Hierarchy**:
- **Page Titles**: text-3xl md:text-4xl, font-bold (36-48px)
- **Section Headings**: text-2xl md:text-3xl, font-semibold (30-36px)
- **Card Titles**: text-xl, font-semibold (20px)
- **Body Text**: text-base md:text-lg, font-normal (16-18px) - larger for readability
- **Labels/Meta**: text-sm, font-medium (14px)
- **Minimum touch target labels**: text-base (16px minimum)

**Line Height**: Use relaxed line spacing (leading-relaxed) for body text to enhance readability

---

## Layout System

**Spacing Units**: Tailwind units of **4, 6, 8, 12, 16** (e.g., p-4, gap-6, my-8, py-12)

**Container Strategy**:
- Max width: max-w-7xl for main content areas
- Padding: px-4 md:px-6 lg:px-8 (generous mobile padding for easy thumb reach)
- Recipe cards/content: max-w-prose for optimal reading

**Grid System**:
- Mobile: Single column (grid-cols-1)
- Tablet: Two columns for recipes/resources (md:grid-cols-2)
- Desktop: Three columns maximum (lg:grid-cols-3)

**Touch Targets**: Minimum 48px height for all interactive elements (h-12 minimum)

---

## Component Library

### Navigation
- **Mobile**: Bottom navigation bar with 3-4 primary sections (Home, Recipes, Resources, Learn)
- **Desktop**: Horizontal top navigation with persistent search bar
- Large icons (h-6 w-6) with clear text labels
- Active state with underline or subtle highlight

### Cards (Recipes & Resources)
- Rounded corners: rounded-lg
- Padding: p-6
- Image aspect ratio: aspect-video or aspect-square
- Card layout: Image top, title, brief description, metadata badges
- Touch-friendly: entire card is tappable area

### Search & Filters
- Prominent search bar: Large input field (h-12) with search icon
- Filter chips: Pill-shaped, multi-select with clear visual active state
- Horizontal scrolling filter row on mobile (snap-x)

### Recipe Detail Pages
- Hero image: aspect-video, full-width
- Ingredients list: Large text (text-lg), generous spacing (gap-4)
- Step-by-step: Numbered, one instruction per card/section
- "Anti-inflammatory benefits" callout box with distinct styling

### Educational Content
- Short paragraphs (max 3-4 sentences)
- Bullet points with generous spacing
- Visual examples: Image grid of anti-inflammatory foods (grid-cols-2 md:grid-cols-3)
- Callout boxes for key concepts

### Resource Directory
- List/Card view toggle
- Location badge with distance (if geolocation available)
- Clear category tags (Food Pantry, Farmers Market, etc.)
- Contact info prominently displayed (phone, address)

### Buttons & CTAs
- Primary buttons: h-12, px-8, rounded-lg, text-base, font-semibold
- Secondary buttons: Similar sizing with outline variant
- Icon buttons: h-12 w-12 minimum (for favorites, share, etc.)

---

## Images

**Hero Image**: Full-width hero on homepage showing diverse community members with fresh, colorful produce. Warm, welcoming, authentic photography (not stock). Height: h-64 md:h-80.

**Recipe Images**: Each recipe card needs appealing food photography. Images should show finished dishes on simple backgrounds. Consistent aspect ratios (aspect-video).

**Educational Page**: Grid of anti-inflammatory foods - colorful vegetables, fruits, whole grains, fish. Clean, well-lit product photography style.

**Resource Listings**: Optional map integration or location illustrations for food pantries/markets.

---

## Accessibility Requirements

- **Contrast**: WCAG AAA compliance for all text
- **Focus states**: Clear 2-3px focus rings on all interactive elements
- **Screen reader labels**: All icons and images have descriptive alt text
- **Form inputs**: Large labels (text-base), clear error states with icons
- **Touch targets**: 48px minimum, generous spacing between clickable elements

---

## Performance Considerations

- Lazy load images below the fold
- Use WebP format with fallbacks
- Limit icon library to essential icons only (Heroicons recommended)
- No autoplay videos or heavy animations
- Progressive image loading with low-quality placeholders

---

## Page-Specific Layouts

**Homepage**: Hero image with tagline → Quick navigation cards (3 sections) → Featured recipes (3-4 cards) → Simple footer

**Recipe Collection**: Search bar → Horizontal filter chips → Recipe grid (responsive columns) → Load more button

**Recipe Detail**: Full-width image → Title & quick info → Ingredients list → Step-by-step instructions → Anti-inflammatory benefits callout → Related recipes

**Resources Directory**: Search with location filter → List/map view toggle → Resource cards with location, hours, contact

**Educational Page**: Page title → Introduction paragraph → Visual food grid → Sections with headings and short content → Simple Q&A accordion