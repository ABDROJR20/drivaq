# Drivaq Web App

**Drivaq** is a full-stack vehicle recovery and transport marketplace web application built with **Next.js (App Router)**, **TypeScript**, **MongoDB**, **Socket.IO**, **Google Maps**, and **Stripe**. It connects customers needing vehicle recovery with verified recovery drivers nearby—helping drivers monetize return journeys (*"Stop driving back empty"*).

---

## Features

### Customer Portal (`/customer`)
- **Authentication & Verification**: Sign up, login, email/OTP verification, and password recovery.
- **Recovery Booking Flow**: Interactive booking form with pickup/drop-off selection via Google Maps, vehicle details, and recovery add-ons (winch, spec lift, non-rolling, no keys, motorway, out-of-hours, custom add-ons).
- **Dynamic Pricing**: Automatic fare calculation based on admin-configured base rates, distance, surcharges, and return-load discounts.
- **Online Payments**: Secure GBP checkout via Stripe Checkout.
- **Live Job Tracking**: Real-time driver location tracking over Socket.IO (`/customer/track/[id]`).
- **Communication & History**: In-app real-time chat, notifications, booking history, driver ratings/reviews, and support pages.

### Driver Portal (`/driver`)
- **Onboarding & Compliance**: Registration, approval workflow, and document submission (Driver License, Insurance, MOT, V5C, Proof of Address, Right to Work) plus vehicle & recovery truck details.
- **Availability & Job Matching**: Online/offline status toggling and automated matching based on location, vehicle compatibility, and planned routes.
- **Planned Routes & Return Loads**: Create and manage `One Way` and `Return Load` routes (`/driver/planned-routes`).
- **Job Management**: Search available jobs, accept/update job statuses (`ACCEPTED`, `EN_ROUTE`, `ARRIVED`, `IN_PROGRESS`, `COMPLETED`), and stream live GPS updates.
- **Earnings & Payouts**: Stripe Connect onboarding & dashboard access, earnings tracking, and driver subscription management.

### Admin Portal (`/admin`)
- **Dashboard & Analytics**: Platform overview via `/admin/dashboard`.
- **User & Fleet Management**: Manage customers, review/approve/reject drivers and their compliance documents, and monitor jobs (`/admin/customer-management`, `/admin/driver-management`, `/admin/jobs-management`).
- **Dynamic Pricing Engine**: Configure base price, included miles, per-mile rate, commission percentage, return-load discount, surcharges, custom add-ons, and driver subscription pricing (`/admin/pricing`).
- **Subscriptions & Notifications**: Manage driver subscriptions and platform notifications.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router + Pages API for Socket.IO), React 19, TypeScript
- **Styling & UI**: Tailwind CSS v4, Headless UI, Lucide React, React Icons, `next-themes`, `react-hot-toast`
- **Database**: MongoDB with [Mongoose](https://mongoosejs.com/)
- **Real-Time Engine**: [Socket.IO](https://socket.io/) (live location tracking, chat, and notifications)
- **Maps**: Google Maps (`@react-google-maps/api`)
- **Payments & Payouts**: Stripe Checkout, Stripe Connect, Billing Portal, and Webhooks
- **Email**: Nodemailer (SMTP / Gmail support for OTP and transactional emails)
- **Security**: `bcryptjs` password hashing

---

## Project Structure

```text
drivaq-web-app/
├── app/
│   ├── admin/                # Admin auth & protected management pages
│   ├── api/                  # App Router REST API endpoints
│   │   ├── admin/            # Admin dashboard, users, jobs, pricing, subscriptions
│   │   ├── auth/             # Login, signup, OTP, password reset/change
│   │   ├── chat/             # Messaging & conversation endpoints
│   │   ├── customer/         # Booking, active bookings, history, reviews, profile
│   │   ├── driver/           # Jobs, routes, documents, vehicle, earnings, status
│   │   ├── notifications/    # Notification APIs
│   │   ├── stripe/           # Checkout, Connect, portal, subscription, webhook
│   │   ├── db-test/          # Database connectivity check
│   │   └── seed-admin/       # Default admin user seeder
│   ├── customer/             # Customer auth & protected portal pages
│   ├── driver/               # Driver auth, waiting list & protected portal pages
│   ├── cookie-policy/        # Legal pages
│   ├── privacy-policy/
│   ├── terms/
│   ├── layout.tsx            # Root layout & global providers
│   └── page.tsx              # Public landing page
├── components/               # Shared UI, booking, dashboard, landing & map components
├── lib/                      # DB connection, Stripe client, email templates, matching logic
├── models/                   # Mongoose schemas (User, Job, Route, PricingSettings, etc.)
├── pages/api/socket/io.ts    # Socket.IO server endpoint (/api/socket/io)
└── public/                   # Static assets
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** 20+ and **npm**
- A **MongoDB** database (local or MongoDB Atlas)
- A **Google Maps** API key
- A **Stripe** account (with Checkout, Connect, and Webhook secret)
- An **SMTP** account (e.g., Gmail App Password or Mailtrap) for emails

### 2. Installation

```bash
git clone <repository-url>
cd drivaq-web-app
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the project root (you can use `env.example` as a template) and configure the following variables:

```env
# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# MongoDB Connection (connects to the "Drivaq" database)
MONGODB_URI=your_mongodb_connection_string

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_google_maps_api_key

# Stripe
STRIPE_PUBLIC_KEY=pk_test_your_stripe_publishable_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret

# Email / SMTP (EMAIL_USER & EMAIL_PASS, or explicit SMTP_* vars)
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
# Optional explicit SMTP overrides:
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=465
# SMTP_USER=your_smtp_user
# SMTP_PASS=your_smtp_password
```

> **Note:** Replace all placeholder values with your own credentials. Never commit real `.env` or `.env.local` files to version control.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the codebase |

---

## Database & Admin Setup

1. **Test Database Connection**: Visit `GET /api/db-test` while the server is running to verify MongoDB connectivity.
2. **Seed Default Admin Account**: Visit `GET /api/seed-admin` to create or update the default admin user defined in `app/api/seed-admin/route.ts` (`admin@drivaq.com` / `admin123`). Be sure to change this password immediately in non-local environments.

---

## Stripe Webhooks (Local Development)

To test Stripe Checkout and subscription webhooks locally, forward events to `/api/stripe/webhook` using the [Stripe CLI](https://stripe.com/docs/stripe-cli):

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the signing secret printed by the CLI into `STRIPE_WEBHOOK_SECRET` in `.env.local`.

---

## Real-Time Architecture

Socket.IO is mounted at `/api/socket/io` (`pages/api/socket/io.ts`) and bridges real-time events across:
- **User & Role Rooms**: `user_<userId>` and `role_<role>` for targeted notifications and alerts.
- **Live Job Tracking**: `job_<jobId>` rooms where drivers emit `update_location` events and customers receive `location_update` coordinates in real time.
