# Setup Guide

## ✅ Completed Steps

1. ✓ Dependencies installed
2. ✓ Environment file created (.env)

## 🔧 Next Steps

### 1. Configure Environment Variables

Edit the `.env` file with your actual credentials:

```bash
# Database - Use one of these services:
# - Supabase (free tier): https://supabase.com
# - Railway: https://railway.app
# - Neon: https://neon.tech

DATABASE_URL="postgresql://user:password@localhost:5432/workflow_saas"

# NextAuth - Generate a secret key:
# Run: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"

# Google OAuth (Optional)
# Get credentials: https://console.cloud.google.com
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe (Required for payments)
# Get keys: https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

# Email Service - Resend (Free tier: 3000 emails/month)
# Sign up: https://resend.com
RESEND_API_KEY="re_your-resend-api-key"

# SMS - Twilio (Optional)
# Sign up: https://www.twilio.com
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="+1234567890"

# WhatsApp Business API (Optional)
# Apply: https://developers.facebook.com/docs/whatsapp
WHATSAPP_PHONE_NUMBER_ID="your-phone-number-id"
WHATSAPP_ACCESS_TOKEN="your-whatsapp-access-token"
```

### 2. Set Up Database

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL locally
# Then update DATABASE_URL in .env
npx prisma db push
```

**Option B: Supabase (Recommended - Free)**
1. Go to https://supabase.com
2. Create a new project
3. Copy the connection string from Settings > Database
4. Update DATABASE_URL in .env
5. Run:
```bash
npx prisma db push
```

**Option C: Railway**
1. Go to https://railway.app
2. Create a new PostgreSQL database
3. Copy the connection string
4. Update DATABASE_URL in .env
5. Run:
```bash
npx prisma db push
```

### 3. Generate a NextAuth Secret

Run this command to generate a secure secret:
```bash
# On Windows (PowerShell)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# On Linux/Mac
openssl rand -base64 32
```

Copy the output and set it as NEXTAUTH_SECRET in .env

### 4. Set Up Stripe (for subscriptions)

1. Create account at https://dashboard.stripe.com
2. Get your test API keys
3. Add to .env
4. Create products and prices in Stripe Dashboard
5. Update price IDs in `lib/subscription-limits.ts`

### 5. Set Up Email Service (Resend)

1. Sign up at https://resend.com (free tier: 3000 emails/month)
2. Verify your domain or use their test domain
3. Get API key
4. Add to .env as RESEND_API_KEY

### 6. Run the Application

```bash
npm run dev
```

Visit http://localhost:3000

## 🚀 Quick Start (Minimal Setup)

To run the app with minimal setup (no integrations):

1. Use SQLite instead of PostgreSQL:

Edit `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

2. Update .env with minimal config:
```bash
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

3. Run:
```bash
npx prisma db push
npm run dev
```

## 📝 Creating Your First Workflow

1. Sign up at http://localhost:3000/auth/signup
2. Go to Workflows
3. Click "Create Workflow"
4. Drag nodes from sidebar
5. Connect them
6. Configure each node
7. Save and test

## 🔍 Troubleshooting

**Database connection failed:**
- Check DATABASE_URL format
- Ensure database server is running
- Verify credentials

**Authentication not working:**
- Check NEXTAUTH_SECRET is set
- Verify NEXTAUTH_URL matches your domain

**Stripe webhook errors:**
- Use Stripe CLI for local testing: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Stripe Docs](https://stripe.com/docs)
- [React Flow Docs](https://reactflow.dev)
