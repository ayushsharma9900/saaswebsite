# 🚀 Quick Start Guide

## ✅ What's Already Done

- ✓ All dependencies installed
- ✓ Environment file created
- ✓ Project structure ready

## 🎯 Choose Your Setup Path

### Option 1: Supabase (Recommended - 100% Free)

**Why Supabase?**
- Free PostgreSQL database
- No credit card required
- Perfect for development and small production apps

**Steps:**

1. **Create Supabase Account**
   - Go to https://supabase.com
   - Sign up (free, no credit card)
   - Click "New Project"

2. **Get Database URL**
   - In your project, go to `Settings` → `Database`
   - Find "Connection String" → "URI"
   - Copy the connection string (looks like: `postgresql://postgres:[password]@db.[project].supabase.co:5432/postgres`)

3. **Update .env file**
   ```bash
   DATABASE_URL="your-supabase-connection-string-here"
   ```

4. **Initialize Database**
   ```bash
   npx prisma db push
   ```

5. **Start the app**
   ```bash
   npm run dev
   ```

6. **Open browser**
   - Visit http://localhost:3000
   - Sign up and start building workflows!

### Option 2: Railway (Also Free)

1. Go to https://railway.app
2. Sign up with GitHub
3. New Project → "Provision PostgreSQL"
4. Copy the "Postgres Connection URL"
5. Update DATABASE_URL in .env
6. Run: `npx prisma db push`
7. Run: `npm run dev`

### Option 3: Neon (Serverless PostgreSQL)

1. Go to https://neon.tech
2. Sign up (free tier available)
3. Create a new project
4. Copy the connection string
5. Update DATABASE_URL in .env
6. Run: `npx prisma db push`
7. Run: `npm run dev`

## 🎨 First Steps After Setup

1. **Create Account**
   - Go to http://localhost:3000
   - Click "Get Started"
   - Sign up with email or Google

2. **Create Your First Workflow**
   - Navigate to "Workflows"
   - Click "Create Workflow"
   - Drag nodes from the sidebar
   - Connect them together
   - Configure each node
   - Click "Save"

3. **Test Your Workflow**
   - Click "Test Run"
   - Check the dashboard for results

## 🔧 Optional: Enable Integrations

### Email Notifications (Resend - Free)

1. Sign up at https://resend.com
2. Get API key
3. Add to .env:
   ```bash
   RESEND_API_KEY="re_your_key_here"
   ```

### Google OAuth (Optional)

1. Go to https://console.cloud.google.com
2. Create project
3. Enable Google+ API
4. Create OAuth credentials
5. Add to .env:
   ```bash
   GOOGLE_CLIENT_ID="your_client_id"
   GOOGLE_CLIENT_SECRET="your_client_secret"
   ```

### Stripe Payments (For Production)

1. Sign up at https://stripe.com
2. Get test API keys
3. Add to .env:
   ```bash
   STRIPE_SECRET_KEY="sk_test_your_key"
   STRIPE_PUBLISHABLE_KEY="pk_test_your_key"
   ```

## 💡 Tips

- **Start Simple**: Begin with just the database setup
- **Add Integrations Later**: Email, SMS, etc. can be added when needed
- **Use Test Mode**: All payment providers have test modes
- **Read the Logs**: Check terminal for helpful error messages

## 🆘 Troubleshooting

**Port already in use?**
```bash
# Use a different port
PORT=3001 npm run dev
```

**Database connection error?**
- Verify your DATABASE_URL is correct
- Check if your database service is running
- Try pinging the database from Supabase/Railway dashboard

**Need help?**
- Check SETUP.md for detailed configuration
- Review error messages carefully
- Restart the dev server: Ctrl+C then `npm run dev`

## 🎉 You're Ready!

Once you complete Option 1 (Supabase), you'll have a fully functional workflow automation platform running locally!
