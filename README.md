# 🌶 Spice Route — Premium Indian Fine Dining Website

A production-ready, visually stunning restaurant website for **Spice Route**, a premium Indian fine dining restaurant. Built with Next.js 14, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Full-Screen Hero** with parallax effects, glassmorphism reservation card, and cinematic overlay
- **Signature Dishes** grid with hover animations, spice level indicators, and dietary badges
- **About Section** with storytelling split layout, animated timeline, and chef spotlight card
- **Dining Experience** bento grid showcasing all dining spaces and events
- **Testimonials Carousel** with auto-play, smooth transitions, and mini review cards
- **Reservation Form** with Zod validation, accessible labels, inline errors, and success state
- **Masonry Gallery** with category filtering, lightbox modal, and zoom hover effects
- **Contact Section** with embedded Google Maps, opening hours, and contact form
- **Footer** with newsletter subscription, quick links, social links, and contact info
- **Sticky Glassmorphism Navbar** with active section tracking and mobile slide-in menu
- **Skip-to-content** link for keyboard accessibility
- **WCAG-compliant** — semantic HTML, ARIA labels, focus-visible states, reduced-motion support
- **Fully Responsive** — mobile-first design, optimized for all screen sizes

## 🛠 Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — custom luxury palette, glassmorphism utilities
- **Framer Motion** — scroll-triggered animations, page transitions, carousel
- **React Hook Form + Zod** — reservation and contact form validation
- **Sonner** — elegant toast notifications
- **Lucide React** — accessible icon library

## 🚀 Getting Started

### 1. Unzip and install

```bash
unzip spice-route.zip
cd spice-route
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
spice-route/
├── app/
│   ├── globals.css          # Custom CSS variables, glassmorphism, animations
│   ├── layout.tsx           # Root layout with metadata and fonts
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky frosted glass navbar with mobile menu
│   │   └── Footer.tsx       # Multi-column footer with newsletter
│   ├── sections/
│   │   ├── HeroSection.tsx         # Fullscreen cinematic hero
│   │   ├── MenuSection.tsx         # Signature dishes grid
│   │   ├── AboutSection.tsx        # Chef story & timeline
│   │   ├── ExperienceSection.tsx   # Bento grid dining experiences
│   │   ├── TestimonialsSection.tsx # Auto-play testimonial carousel
│   │   ├── ReservationSection.tsx  # Full reservation form
│   │   ├── GallerySection.tsx      # Masonry gallery with lightbox
│   │   └── ContactSection.tsx      # Map, hours, contact form
│   └── ui/
│       ├── AnimatedSection.tsx  # Scroll-triggered reveal wrapper
│       └── SectionHeader.tsx    # Consistent section heading component
├── lib/
│   ├── data.ts              # All restaurant content (dishes, testimonials, etc.)
│   └── utils.ts             # cn() utility
├── types/
│   └── index.ts             # TypeScript types
├── tailwind.config.ts       # Custom colors, animations, fonts
└── .env.example
```

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Background | `#0F0F0F` (Deep Charcoal) |
| Saffron Accent | `#E6A34A` |
| Ivory Text | `#F8F5F0` |
| Dark Maroon | `#5C1E1E` |
| Glass BG | `rgba(255,255,255,0.06)` + `backdrop-filter: blur(20px)` |
| Heading Font | Playfair Display |
| Body Font | Inter |

## ♿ Accessibility

- Semantic HTML5 structure with proper heading hierarchy
- Skip-to-content link for keyboard users
- `aria-label`, `aria-required`, `aria-invalid`, `aria-live` attributes throughout
- Focus-visible outlines on all interactive elements
- `@media (prefers-reduced-motion: reduce)` support
- Color contrast ratios exceed WCAG AA standards
- All images have descriptive `alt` text / `aria-label`
- Form fields have explicit `<label>` associations
- Mobile tap targets ≥ 44×44px

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push to a GitHub repository
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. No environment variables needed for the base site
4. Deploy!

### Docker / Self-hosted

```bash
npm run build
npm start
# Runs on port 3000 by default
```

## 📝 Customization

- **Content**: Edit `lib/data.ts` to update dishes, testimonials, gallery images, and experiences
- **Colors**: Modify `tailwind.config.ts` to adjust the color palette
- **Images**: Replace Unsplash URLs in `lib/data.ts` with your own hosted images
- **Google Maps**: Update the `src` in `ContactSection.tsx` with your actual Google Maps embed URL
- **Contact Details**: Update address, phone, email in `lib/data.ts` and `Footer.tsx`

## 📄 License

MIT — Free to use for personal and commercial projects.
