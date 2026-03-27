# Integration Guide - Redbox Restaurant Website

## Quick Start

All 13 pages are built and styled with premium design. The app is ready to view in the preview. To make it fully functional, follow these integration steps:

## 1. Database Setup (Choose One)

### Option A: Supabase (Recommended)
```bash
npm install @supabase/supabase-js
```
Create tables for:
- `users` - Customer accounts
- `reservations` - Table bookings
- `loyalty_points` - Customer loyalty
- `reviews` - Customer reviews
- `favorites` - Favorite dishes

### Option B: Neon PostgreSQL
```bash
npm install @neondatabase/serverless
```
Same tables as Supabase

### Option C: Prisma + PostgreSQL
```bash
npm install @prisma/client
npx prisma init
```

## 2. Authentication

### Supabase Auth (Easiest)
Already built into Supabase

### Auth.js (Custom)
```bash
npm install next-auth
```
Update `/accounts` page to use NextAuth session

## 3. Database Schema (SQL)

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  name VARCHAR,
  phone VARCHAR,
  created_at TIMESTAMP DEFAULT now()
);

-- Reservations table
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  branch VARCHAR NOT NULL,
  date DATE NOT NULL,
  time VARCHAR NOT NULL,
  guests INT NOT NULL,
  occasion VARCHAR,
  special_requests TEXT,
  status VARCHAR DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT now()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  rating INT NOT NULL,
  content TEXT NOT NULL,
  branch VARCHAR NOT NULL,
  images TEXT[],
  helpful INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT now()
);

-- Loyalty points table
CREATE TABLE loyalty_points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  points INT DEFAULT 0,
  tier VARCHAR DEFAULT 'Silver',
  created_at TIMESTAMP DEFAULT now()
);

-- Favorites table
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  dish_name VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);
```

## 4. API Routes

Create these API routes in `/app/api/`:

### Reservations
```typescript
// /app/api/reservations/route.ts
POST /api/reservations - Create reservation
GET /app/api/reservations - Get user reservations
```

### Reviews
```typescript
// /app/api/reviews/route.ts
POST /api/reviews - Submit review
GET /api/reviews - Get all reviews
```

### Loyalty
```typescript
// /app/api/loyalty/route.ts
GET /api/loyalty - Get user loyalty points
```

## 5. Payment Integration

### Stripe (Recommended)
```bash
npm install stripe @stripe/stripe-js
```

Add to `/reservation` page for payment:
```typescript
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);
```

### Razorpay (India)
```bash
npm install razorpay
```

## 6. Email/SMS Notifications

### SendGrid (Email)
```bash
npm install @sendgrid/mail
```

Send confirmation emails after reservation

### Twilio (SMS)
```bash
npm install twilio
```

Send SMS confirmations and reminders

## 7. Google Maps Integration

For branch locations in `/branches` page:

```bash
npm install @react-google-maps/api
```

```typescript
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
```

## 8. Image Storage

### Vercel Blob (Recommended)
```bash
npm install @vercel/blob
```

For menu item images, gallery, reviews

### Cloudinary
```bash
npm install next-cloudinary
```

## 9. Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

STRIPE_PUBLIC_KEY=your_key
STRIPE_SECRET_KEY=your_key

SENDGRID_API_KEY=your_key
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token

GOOGLE_MAPS_API_KEY=your_key

NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_id
```

## 10. File Uploads

To enable review/gallery image uploads:

```typescript
// Create upload endpoint
POST /app/api/upload

// Use with:
- Review form
- Gallery uploads
- User avatars
```

## 11. Search & Analytics

### Algolia (Search)
```bash
npm install algoliasearch
```

For menu search and blog search

### Vercel Analytics
Already integrated in layout.tsx

## 12. Key Pages to Connect

| Page | Action | API Needed |
|------|--------|-----------|
| `/reservation` | Create booking | POST /api/reservations |
| `/reviews` | Submit review | POST /api/reviews |
| `/accounts` | Save profile | PUT /api/users |
| `/accounts` | Get reservations | GET /api/reservations |
| `/menu` | Add to favorites | POST /api/favorites |
| `/offers` | Apply coupon | POST /api/coupons |

## 13. Testing Checklist

- [ ] Database connection working
- [ ] User registration/login functional
- [ ] Reservation form submits to database
- [ ] Reviews save with images
- [ ] Loyalty points accumulate
- [ ] Email confirmations send
- [ ] SMS reminders send
- [ ] Stripe payment processes
- [ ] Google Maps displays branches
- [ ] Analytics tracking works
- [ ] All images load properly
- [ ] Mobile responsive on all pages

## 14. Deployment

### Deploy to Vercel
```bash
vercel deploy
```

Add environment variables in Vercel dashboard

### Domain Setup
1. Point domain to Vercel
2. Add SSL certificate
3. Update contact forms with domain

## 15. Admin Dashboard (Optional)

Create admin pages to manage:
- Menu items
- Reservations
- Reviews (approve/reply)
- Loyalty points
- Offers
- Events
- Blog posts

Template in `/app/admin/`

## Support Checklist

Before going live:
- [ ] Live chat backend connected
- [ ] Email support set up
- [ ] Phone number on contact page
- [ ] WhatsApp integration ready
- [ ] FAQ page comprehensive
- [ ] Terms & conditions finalized
- [ ] Privacy policy updated

## Quick Navigation

- **Components**: `/components` - All UI components
- **Pages**: `/app` - All 13 pages
- **Styling**: `/app/globals.css` - Design system
- **Data**: `/lib/menu-data.ts` - Sample data
- **Documentation**: This file + `BUILD_SUMMARY.md`

## Performance Tips

1. Image optimization: Use Next.js Image component
2. Bundle optimization: Dynamic imports for heavy components
3. Database queries: Use proper indexing
4. Caching: Implement Redis for frequently accessed data
5. CDN: Use Vercel Blob or Cloudinary for images

---

**Ready to launch!** All pages are styled and ready for backend integration. Start with database setup and work through the integration guide step by step.

For questions on specific features, refer to `BUILD_SUMMARY.md` for detailed page descriptions.
