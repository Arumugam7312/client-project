# CustomTees – Next.js E-Commerce App

A production-ready, SEO-friendly custom T-shirt e-commerce platform built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Features

### Customer Pages
- **Home** (`/`) – Hero, features, bestsellers, CTA
- **Shop** (`/shop`) – Product grid with category filters & pagination
- **Product Detail** (`/product/[slug]`) – Dynamic pages, color/size selectors, JSON-LD schema
- **Checkout** (`/checkout`) – Cart review + shipping form
- **Payment** (`/payment`) – UPI QR code + VPA flow
- **Order Success** (`/order-success`) – Confirmation with next steps

### Admin Pages
- **Dashboard** (`/admin/dashboard`) – Stats, orders table, status management
- **Add Product** (`/admin/add-product`) – Product form with media upload UI

## 🔍 SEO Features (Next.js Built-in)

- **Metadata API** – Title, description, OG tags, Twitter cards per page
- **`generateStaticParams`** – Product pages are statically generated at build time
- **JSON-LD Structured Data** – Product & Order schemas on product/success pages
- **`sitemap.ts`** – Auto-generated XML sitemap at `/sitemap.xml`
- **`robots.ts`** – Crawler rules, admin/checkout pages excluded
- **Semantic HTML** – `<article>`, `<section>`, `<nav>`, `<header>`, `aria-label`
- **`next/image`** – Lazy loading, optimized images with proper `alt` tags
- **`next/link`** – Client-side navigation, prefetching
- **Canonical URLs** – Set in metadata per page
- **`noindex`** on** – Checkout, payment, order-success, admin pages

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Images | Next.js Image Optimization |
| SEO | Next.js Metadata API |

## 📁 Project Structure

```
customtees/
├── app/
│   ├── page.tsx              # Home
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── sitemap.ts            # SEO sitemap
│   ├── robots.ts             # SEO robots
│   ├── shop/page.tsx         # Shop page
│   ├── product/[slug]/       # Dynamic product pages
│   ├── checkout/page.tsx     # Checkout
│   ├── payment/page.tsx      # UPI payment
│   ├── order-success/        # Order confirmation
│   └── admin/
│       ├── layout.tsx        # Admin layout (sidebar)
│       ├── dashboard/        # Order management
│       └── add-product/      # Product creation
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── admin/AdminSidebar.tsx
└── lib/
    └── data.ts               # Types + mock data
```

## 🏁 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔌 Next Steps (Production)

1. **Database** – Replace `lib/data.ts` with Prisma + PostgreSQL or Supabase
2. **Auth** – Add NextAuth.js for admin authentication
3. **UPI Integration** – Integrate Razorpay or PayU for automated UPI verification
4. **Image Upload** – Connect Cloudinary or AWS S3 for product images
5. **Email** – Add Resend or SendGrid for order confirmations
6. **State Management** – Add Zustand or Context API for cart state

## 📄 License

MIT
