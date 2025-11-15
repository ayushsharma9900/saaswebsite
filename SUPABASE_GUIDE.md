# 🗄️ Supabase Setup - Visual Guide

## What is Supabase?

Supabase is a **free PostgreSQL database** (perfect for this project!)

✅ No credit card required  
✅ 500MB database storage free  
✅ 2GB bandwidth free  
✅ Perfect for development and small production apps

---

## 📋 Step-by-Step with Screenshots

### Step 1: Go to Supabase

🔗 **Visit:** https://supabase.com

---

### Step 2: Sign In

Click **"Start your project"**

Best option: **Sign in with GitHub** (fastest!)

Or use email/password

---

### Step 3: Create New Project

Click **"New project"** button (top right)

---

### Step 4: Fill Project Details

**Organization:** Select or create one

**Project Details:**
- **Name:** `flowmate` (or anything you like)
- **Database Password:** 
  - Click "Generate a password"
  - **IMPORTANT:** Copy this password and save it somewhere safe!
  - You'll need it in a moment
- **Region:** Choose the one closest to you
  - Example: `East US` if you're in USA
  - `Europe (Frankfurt)` if you're in Europe
  - `Singapore` if you're in Asia

**Pricing Plan:** Leave as **Free** (it's perfect!)

Click **"Create new project"**

---

### Step 5: Wait for Database

You'll see a progress indicator

⏳ This takes about **2 minutes**

☕ Perfect time for a coffee!

When ready, you'll see a green "Active" status

---

### Step 6: Get Connection String

1. **Click the ⚙️ Settings icon** (bottom left sidebar)

2. **Click "Database"** (in the settings menu)

3. **Scroll down** to "Connection String" section

4. You'll see several tabs:
   - Postgres
   - URI ← **Click this one!**
   - JDBC
   - etc.

5. **Click the "URI" tab**

6. You'll see a string like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.abcdefghijk.supabase.co:5432/postgres
   ```

7. **Click "Copy" button**

8. **IMPORTANT:** Replace `[YOUR-PASSWORD]` with the actual password you saved in Step 4

   Example:
   - Before: `postgresql://postgres:[YOUR-PASSWORD]@db.abc.supabase.co:5432/postgres`
   - After: `postgresql://postgres:MySecurePass123@db.abc.supabase.co:5432/postgres`

---

### Step 7: Save Your Connection String

Your final connection string should look like:

```
postgresql://postgres:your_actual_password@db.projectref.supabase.co:5432/postgres
```

**Copy this entire string** - you'll paste it in the next step!

---

## ✅ You're Ready!

Now you have your Supabase database URL!

### Next: Run the Setup Script

**Option A: Automated Setup**
1. Double-click `setup.bat` in the project folder
2. Paste your connection string when prompted
3. Done!

**Option B: Manual Setup**
1. Open `.env` file
2. Find line with `DATABASE_URL=`
3. Replace with: `DATABASE_URL="your-connection-string"`
4. Save file
5. Run: `npx prisma db push`
6. Run: `npm run dev`

---

## 🎯 Verify It's Working

After running `npx prisma db push`, you should see:

```
✔ Generated Prisma Client
🚀 Your database is now in sync with your Prisma schema.
```

Then in Supabase dashboard:
1. Click **Table Editor** (left sidebar)
2. You should see tables like:
   - User
   - Organization
   - Workflow
   - etc.

**Perfect!** ✅ Your database is connected!

---

## 🔍 Exploring Your Database (Optional)

### In Supabase Dashboard:
- **Table Editor:** View and edit data
- **SQL Editor:** Run custom queries
- **Database:** See connection info

### Locally (Recommended):
```bash
npx prisma studio
```

Opens a visual database browser at http://localhost:5555

---

## 🆘 Common Issues

### "Invalid connection string format"
- Ensure you replaced `[YOUR-PASSWORD]` with actual password
- Check for extra spaces at beginning/end
- Password should not have `[` or `]` brackets

### "Could not connect to database"
- Verify project is "Active" in Supabase
- Check your internet connection
- Ensure database URL is complete

### "Password authentication failed"
- Double-check your password
- Try resetting database password in Supabase settings
- Get a new connection string

### "Too many connections"
- Free tier has connection limit
- Close unused connections
- Restart your Supabase project

---

## 💡 Pro Tips

1. **Save your password** - You'll need it often
2. **Bookmark Supabase dashboard** - Quick access
3. **Use Prisma Studio** - Better than Supabase UI for local dev
4. **Enable Row Level Security** - For production (later)
5. **Set up backups** - In Supabase settings (for production)

---

## 📊 What's Next?

Once connected:
1. Run `npm run dev`
2. Visit http://localhost:3000
3. Create your account
4. Build workflows!

All your data is safely stored in Supabase! 🎉

---

## 🔗 Useful Supabase Links

- Dashboard: https://supabase.com/dashboard
- Documentation: https://supabase.com/docs
- Community: https://github.com/supabase/supabase/discussions

---

**Need help?** Check the error message - they're usually clear!
