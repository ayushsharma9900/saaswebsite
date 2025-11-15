# ⚡ Ultra Quick Start - 3 Steps Only!

## Before You Begin

✅ You're already here → all dependencies installed
✅ Just need a database connection

---

## 🚀 3-Step Setup

### Step 1: Get Supabase Database (3 minutes)

**Go to:** https://supabase.com/dashboard

1. Sign in with GitHub
2. Click "New project"
3. Fill in:
   - **Name:** `flowmate`
   - **Password:** Create & save a strong password
   - **Region:** Closest to you
4. Click "Create new project"
5. ⏳ Wait ~2 minutes for database to be ready

### Step 2: Get Connection String (1 minute)

Once database is ready:

1. Click **Settings** ⚙️ (bottom left)
2. Click **Database** 
3. Scroll to **Connection String**
4. Select **URI** tab
5. Copy the string
6. **Important:** Replace `[YOUR-PASSWORD]` with your actual password

It should look like:
```
postgresql://postgres:your_password@db.abc123xyz.supabase.co:5432/postgres
```

### Step 3: Run Setup Script (1 minute)

**Double-click:** `setup.bat`

- Paste your database URL when prompted
- Wait for setup to complete
- Browser opens automatically to http://localhost:3000

**Done!** 🎉

---

## 🎯 What Happens Next

1. **Landing Page** - See the professional homepage
2. **Click "Get Started"** - Create your account
3. **Build Workflow** - Create your first automation
4. **Dashboard** - View analytics

---

## 🆘 Troubleshooting

### "Database connection failed"
- Double-check your password in the connection string
- Ensure no extra spaces
- Verify database is "Active" in Supabase

### "Port 3000 already in use"
- Close other applications using port 3000
- Or edit package.json to use port 3001

### "npx command not found"
- Ensure Node.js is installed
- Run: `node --version` to verify

---

## 📱 After Setup - Create Your First Workflow

1. Sign up on http://localhost:3000
2. Go to **Workflows**
3. Click **Create Workflow**
4. Drag an **Email** node from sidebar
5. Connect nodes
6. Configure email details
7. Click **Save**
8. Click **Test Run**
9. Check **Dashboard** for results!

---

## 🎓 Optional: Add More Features Later

Once running, you can add:
- **Google OAuth** - Social login
- **Stripe** - Accept payments
- **Resend** - Send emails
- **Twilio** - Send SMS

See `SETUP.md` for detailed integration guides.

---

## 💡 Tips

- Use test mode for all services initially
- Start with simple workflows
- Check terminal for helpful error messages
- Use `npx prisma studio` to view database

---

**Ready? Double-click `setup.bat` and paste your Supabase URL!** 🚀
