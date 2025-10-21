# Fast Food Restaurant SaaS - Design Guidelines

## Design Approach
**Reference-Based Design** drawing inspiration from modern food delivery leaders (Uber Eats, DoorDash, McDonald's App) with emphasis on appetizing visuals, quick-scan menus, and frictionless ordering flow.

**Core Principles:**
- Food-first visual hierarchy with high-quality imagery
- Bold, vibrant colors that stimulate appetite
- Instant visual feedback for cart interactions
- Trust-building elements throughout checkout flow

---

## Color Palette

### Light Mode
- **Primary Brand**: 220 85% 50% (vibrant blue for trust/professionalism)
- **Accent/CTA**: 15 90% 55% (warm orange/red for appetite stimulation and urgency)
- **Success**: 142 71% 45% (confirmation states, order success)
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white cards)
- **Text Primary**: 220 15% 20% (near-black)
- **Text Secondary**: 220 10% 50% (muted gray)

### Dark Mode
- **Primary Brand**: 220 80% 60% (lighter blue)
- **Accent/CTA**: 15 85% 60% (warm orange maintaining vibrancy)
- **Success**: 142 65% 50%
- **Background**: 220 15% 10% (deep charcoal)
- **Surface**: 220 12% 15% (elevated cards)
- **Text Primary**: 0 0% 95% (near-white)
- **Text Secondary**: 220 5% 65% (light gray)

---

## Typography

**Font Stack:**
- **Primary**: 'Inter', system-ui, -apple-system (clean, modern readability)
- **Display/Headings**: 'Poppins', 'Inter' (bold, attention-grabbing for menu items)

**Scale:**
- Hero Headline: text-5xl md:text-6xl font-bold (landing hero)
- Section Headers: text-3xl md:text-4xl font-bold
- Menu Item Names: text-xl font-semibold
- Body Text: text-base (16px)
- Price Display: text-lg md:text-xl font-bold (prominent pricing)
- Captions/Meta: text-sm text-secondary

---

## Layout System

**Spacing Primitives:** Consistently use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, my-8, py-16)

**Container Strategy:**
- Page containers: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Content sections: py-12 md:py-16 lg:py-20
- Menu grid: gap-4 md:gap-6
- Card padding: p-4 md:p-6

**Grid Patterns:**
- Featured Items: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Menu Categories: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Cart Items: Single column with horizontal layout on tablet+

---

## Component Library

### Navigation
**Header:**
- Fixed position with backdrop blur (sticky-top, backdrop-blur-lg)
- Logo left, navigation center, cart icon + user menu right
- Cart badge shows item count (absolute positioned, accent color)
- Mobile: Hamburger menu with slide-in drawer

### Landing Page Sections

**Hero Section (80vh min-height):**
- Full-width background with gradient overlay (from-black/60 to-black/20)
- Large hero image showing signature menu items
- Centered headline: "Delicious Fast Food, Delivered Fast"
- Subheading highlighting USP (e.g., "Order in 60 seconds, delivered in 30 minutes")
- Dual CTAs: Primary "Order Now" (accent color) + Secondary "View Menu" (outline with blur background)

**Featured Categories (4-column grid):**
- Category cards with image backgrounds
- Overlay gradient with category name
- Hover: slight scale transform, increased overlay opacity

**Popular Items (3-column grid):**
- Menu item cards with appetizing food photography
- Item name, brief description, price
- "Add to Cart" button (accent color, transitions to check icon on add)
- Dietary badges (vegetarian, spicy, new) as small pills

**How It Works (3-step process):**
- Icon + number sequence
- Steps: "Browse Menu" → "Customize & Add" → "Quick Checkout"
- Horizontal layout desktop, vertical mobile

**Social Proof:**
- 2-column testimonials with customer photos
- Star ratings, customer names, order details
- Subtle card backgrounds with shadow

**CTA Section:**
- Vibrant gradient background (accent color variations)
- Large centered text "Ready to Order?"
- Primary CTA button with arrow icon

### Menu Pages

**Category Tabs/Pills:**
- Horizontal scrollable on mobile
- Active state: accent background, white text
- Inactive: transparent with border

**Menu Item Cards:**
- Food image (aspect-ratio-4/3, object-cover)
- Item name, description (2-line clamp), price
- Customization indicator if available
- Quantity selector appears on hover/tap
- "Add to Cart" button with loading state

**Filter/Sort Bar:**
- Dietary filters as toggleable chips
- Price range slider
- Sort dropdown (Popular, Price Low-High, etc.)

### Cart Page

**Cart Item Row:**
- Thumbnail image left
- Item details (name, customizations) center
- Quantity controls (-, count, +) 
- Price and remove button right
- Divider between items

**Order Summary Card:**
- Sticky on scroll (desktop)
- Itemized subtotal, delivery fee, tax
- Total in large, bold text
- Promo code input field
- "Proceed to Checkout" (accent, full-width)

### Authentication

**Sign In/Sign Up Forms:**
- Clean centered card (max-w-md)
- Social login buttons (Google, GitHub) with icons
- Divider: "Or continue with email"
- Email/password fields with validation
- Primary submit button, secondary link to switch form
- Trust indicators: "Your data is secure" with lock icon

### Checkout Flow

**Multi-step Indicator:**
- Progress bar at top showing: Delivery → Payment → Review
- Active step highlighted, completed steps with check icon

**Delivery Address:**
- Address autocomplete/suggestions
- Delivery instructions textarea
- Delivery time selector (ASAP or scheduled)

**Payment Section:**
- Stripe Elements integration (clean, minimal styling)
- Card input with validation icons
- Security badges (SSL, PCI compliant)
- Order summary always visible

**Order Confirmation:**
- Success animation (check icon with scale)
- Order number in large text
- Estimated delivery time
- Order tracking link
- "Order Again" and "View Order History" CTAs

---

## Images

**Required Images:**

1. **Hero Image (1920x1080):** Wide shot of signature burgers, fries, and drinks on vibrant background with steam/action
2. **Category Images (800x800):** Burgers, Pizza, Sides, Drinks, Desserts - appetizing close-ups
3. **Menu Items (600x600):** Individual product photos on neutral backgrounds, well-lit, professional food photography
4. **Testimonial Photos (100x100):** Circular customer avatars
5. **How It Works Icons:** Browse (menu icon), Customize (sliders), Checkout (credit card) - use icon library

**Image Treatment:**
- Subtle shadow on food cards: shadow-lg
- Border radius: rounded-lg for cards, rounded-xl for hero
- Lazy loading for all menu images
- Hover effect on menu items: slight scale (scale-105) with smooth transition

---

## Interactions

**Cart Feedback:**
- Add to cart: Button morphs to success checkmark, toast notification "Added to cart"
- Quantity change: Instant update with subtle number animation
- Item removal: Slide-out animation with undo option (3s timeout)

**Loading States:**
- Skeleton screens for menu loading (shimmer effect)
- Button loading: Spinner icon, disabled state
- Page transitions: Fade effect (200ms duration)

**Scroll Behaviors:**
- Header shadow appears on scroll
- Category tabs sticky below header
- "Back to top" button fades in after 2 viewports

---

## Responsive Strategy

**Breakpoints:**
- Mobile: < 768px (single column, touch-optimized)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (3-4 column grids, sticky sidebars)

**Mobile Optimizations:**
- Bottom navigation bar (Home, Menu, Cart, Profile)
- Larger touch targets (min-height: 44px)
- Simplified header (logo + cart only)
- Full-screen cart and menu overlays