# 🚀 Deployment Guide

## Complete Application Setup

Your FlowMate SaaS application is ready! Here's how to get it running.

## ✅ What's Included

- **Frontend**: Next.js 14 with TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes, Prisma ORM
- **Authentication**: NextAuth.js (Google OAuth + Email/Password)
- **Database**: PostgreSQL support
- **Payments**: Stripe integration
- **Integrations**: WhatsApp, SMS (Twilio), Email (Resend)
- **Features**: 
  - Drag-drop workflow builder
  - Analytics dashboard
  - Team management
  - Role-based access control
  - Subscription tiers
  - Usage tracking

## 📦 Local Development Setup

### Step 1: Database Setup (Choose One)

#### Option A: Supabase (Recommended - Free)

1. Create account at https://supabase.com
2. Create new project
3. Go to Settings → Database
4. Copy "Connection String" (URI format)
5. Update `.env`:
   ```bash
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

#### Option B: Railway

1. Sign up at https://railway.app
2. New Project → Provision PostgreSQL
3. Copy connection string
4. Update `.env`

#### Option C: Neon

1. Sign up at https://neon.tech
2. Create project
3. Copy connection string
4. Update `.env`

### Step 2: Initialize Database

```bash
npx prisma generate
npx prisma db push
```

### Step 3: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## 🌐 Production Deployment (Vercel)

### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Database (Supabase/Railway/Neon)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables (copy from `.env`)
   - Click "Deploy"

3. **Set Environment Variables in Vercel**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env`:
     - `DATABASE_URL`
     - `NEXTAUTH_URL` (your Vercel URL)
     - `NEXTAUTH_SECRET`
     - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
     - `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY`
     - `RESEND_API_KEY`
     - Other integration keys as needed

4. **Update OAuth URLs**
   - Google Console: Add Vercel URL to authorized redirect URIs
   - Stripe: Add webhook endpoint: `https://your-app.vercel.app/api/stripe/webhook`

## 🔑 Required API Keys & Setup

### 1. Google OAuth (Optional)

1. Go to https://console.cloud.google.com
2. Create new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env`

### 2. Stripe (For Payments)

1. Sign up at https://stripe.com
2. Get API keys from Dashboard
3. Create products and prices
4. Update price IDs in `lib/subscription-limits.ts`
5. Set up webhook endpoint: `/api/stripe/webhook`
6. Copy webhook secret to `.env`

### 3. Resend (Email)

1. Sign up at https://resend.com
2. Verify domain (or use test domain)
3. Get API key
4. Add to `.env` as `RESEND_API_KEY`

### 4. Twilio (SMS - Optional)

1. Sign up at https://twilio.com
2. Get Account SID, Auth Token, Phone Number
3. Add to `.env`

### 5. WhatsApp Business API (Optional)

1. Apply at https://developers.facebook.com
2. Get Phone Number ID and Access Token
3. Add to `.env`

## 📊 Database Migration

When deploying to production:

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Or use migrations
npx prisma migrate deploy
```

## 🔒 Security Checklist

- [ ] Generate strong `NEXTAUTH_SECRET` (use `openssl rand -base64 32`)
- [ ] Never commit `.env` file to git
- [ ] Use environment-specific API keys (test vs production)
- [ ] Enable HTTPS in production
- [ ] Set up Stripe webhooks correctly
- [ ] Configure CORS if needed
- [ ] Enable rate limiting for APIs
- [ ] Set up monitoring (Vercel Analytics, Sentry)

## 📈 Post-Deployment

### 1. Test Authentication
- Sign up with email
- Test Google OAuth
- Verify password reset

### 2. Test Workflows
- Create a workflow
- Add nodes and connect them
- Save and execute
- Check dashboard analytics

### 3. Test Payments
- Use Stripe test cards
- Test subscription upgrade
- Verify webhook handling

### 4. Set Up Monitoring
- Vercel Analytics
- Sentry for error tracking
- Uptime monitoring

## 🆘 Troubleshooting

### Database Connection Errors
```bash
# Test connection
npx prisma db pull

# Reset database (WARNING: deletes data)
npx prisma db push --force-reset
```

### Build Errors
```bash
# Clear cache
rm -rf .next
npm install
npm run build
```

### Environment Variable Issues
- Ensure all required variables are set
- Check for typos in variable names
- Restart dev server after changes

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js](https://next-auth.js.org)
- [Stripe Integration](https://stripe.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

## 🎯 Quick Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database commands
npx prisma studio          # Open database GUI
npx prisma db push         # Push schema changes
npx prisma generate        # Generate Prisma Client
npx prisma migrate dev     # Create migration

# Linting
npm run lint
```

## 💡 Tips for Production

1. **Database Backups**: Enable automated backups in Supabase/Railway
2. **Scaling**: Use connection pooling (PgBouncer) for database
3. **Caching**: Consider Redis for session storage
4. **CDN**: Vercel automatically uses CDN for static assets
5. **Monitoring**: Set up alerts for errors and downtime

## 🎉 You're Live!

Once deployed, your app will be available at:
- Development: http://localhost:3000
- Production: https://your-app.vercel.app

Share the link with your team and start automating workflows!
