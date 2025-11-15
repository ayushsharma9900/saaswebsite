# 🪟 Windows Local Setup Guide

Complete guide to run FlowMate on Windows without external database services.

## 🎯 Simplest Setup (Docker)

### Step 1: Install Docker Desktop

1. Download from https://www.docker.com/products/docker-desktop/
2. Install and restart computer
3. Open Docker Desktop
4. Wait for it to start (whale icon in system tray)

### Step 2: Create Docker Compose File

Already included in your project! The `docker-compose.yml` will start PostgreSQL locally.

### Step 3: Start Database

Open PowerShell in project folder:

```powershell
docker-compose up -d
```

This starts PostgreSQL on `localhost:5432`.

### Step 4: Update .env

The `.env` is already configured for local Docker PostgreSQL:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/flowmate"
```

### Step 5: Initialize Database

```powershell
npx prisma db push
```

### Step 6: Run Application

```powershell
npm run dev
```

Visit http://localhost:3000

## 🔄 Alternative: PostgreSQL Installer

If you don't want Docker:

### Step 1: Install PostgreSQL

1. Download from https://www.postgresql.org/download/windows/
2. Run installer
3. Set password (remember it!)
4. Default port: 5432
5. Finish installation

### Step 2: Create Database

Open "pgAdmin 4" (installed with PostgreSQL):

1. Connect to PostgreSQL
2. Right-click "Databases" → Create → Database
3. Name: `flowmate`
4. Save

### Step 3: Update .env

```bash
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/flowmate"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### Step 4: Initialize

```powershell
npx prisma db push
npm run dev
```

## 🚀 Quick Start (No Database - Demo Mode)

Want to see the UI without database setup?

### Create Mock Mode

1. Comment out database-dependent features temporarily
2. Run:

```powershell
npm run dev
```

3. Visit http://localhost:3000
4. You can see the UI, landing page, and static pages

## ✅ Verification Steps

After setup, verify everything works:

### 1. Check Database Connection

```powershell
npx prisma studio
```

Should open http://localhost:5555 with database GUI.

### 2. Create Test User

1. Go to http://localhost:3000
2. Click "Get Started"
3. Sign up with email
4. Should create account successfully

### 3. Create Test Workflow

1. Go to Workflows
2. Click "Create Workflow"
3. Drag some nodes
4. Save

## 🐛 Common Issues & Fixes

### Issue: Port 5432 Already in Use

**Fix:**
```powershell
# Find process using port
netstat -ano | findstr :5432

# Kill process (replace PID)
taskkill /PID <PID> /F

# Or change port in docker-compose.yml and .env
```

### Issue: Docker Not Starting

**Fix:**
1. Enable Hyper-V in Windows Features
2. Enable WSL 2
3. Restart computer
4. Start Docker Desktop as Administrator

### Issue: Prisma Connection Error

**Fix:**
```powershell
# Reset database
npx prisma db push --force-reset

# Regenerate client
npx prisma generate
```

### Issue: Module Not Found

**Fix:**
```powershell
# Clean install
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

### Issue: Port 3000 in Use

**Fix:**
```powershell
# Run on different port
$env:PORT=3001; npm run dev
```

## 📝 Daily Development Workflow

```powershell
# Start database (if using Docker)
docker-compose up -d

# Start app
npm run dev

# Open database GUI (optional)
npx prisma studio

# Stop database when done
docker-compose down
```

## 🔧 Useful Commands

```powershell
# Check if PostgreSQL is running
docker ps

# View database logs
docker-compose logs -f

# Restart database
docker-compose restart

# Stop everything
docker-compose down

# Remove database data (fresh start)
docker-compose down -v
```

## 🎨 Environment Setup

Your `.env` should look like:

```bash
# Database (Docker)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/flowmate"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-minimum-32-characters-long"

# Optional: Add these later
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
STRIPE_SECRET_KEY=""
RESEND_API_KEY=""
```

## 🎯 Minimal Working Setup

To get started with minimal configuration:

1. ✅ Install Node.js
2. ✅ Install Docker Desktop OR PostgreSQL
3. ✅ Run `npm install`
4. ✅ Start database
5. ✅ Run `npx prisma db push`
6. ✅ Run `npm run dev`

That's it! You have a working app.

## 🆘 Still Having Issues?

1. **Check Node.js version:** `node --version` (should be 18+)
2. **Check npm:** `npm --version`
3. **Verify Docker:** `docker --version`
4. **Check .env exists:** Should be in project root
5. **Review error messages:** Most errors are self-explanatory

## 📞 Need Help?

- Check error in terminal
- Look at browser console (F12)
- Review logs: `docker-compose logs`
- Database GUI: `npx prisma studio`

Happy coding! 🎉
