# Deploy Spheron GPU Dashboard to Vercel

## Complete Step-by-Step Guide

### Step 1: Initialize Git Repository (if not already done)

```bash
cd /Users/impossible/Documents/akiya_action_engine_v6

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Spheron GPU Dashboard"
```

---

### Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `spheron-gpu-dashboard` (or any name)
3. **Don't** initialize with README/gitignore (we have them)
4. Click "Create repository"

---

### Step 3: Push Code to GitHub

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/spheron-gpu-dashboard.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

### Step 4: Install Dependencies Locally (Optional but Recommended)

```bash
# Install dependencies
npm install

# Test locally
npm start

# Visit: http://localhost:3000
```

---

### Step 5: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **"New Project"**
4. Find and click your `spheron-gpu-dashboard` repository
5. Click **"Import"**
6. **Framework Preset**: Select **"Other"** (or leave blank)
7. **Root Directory**: Leave as default
8. Click **"Deploy"**

✅ Your app will deploy in ~1-2 minutes!

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project
cd /Users/impossible/Documents/akiya_action_engine_v6

# Deploy
vercel

# Follow prompts:
# - Link to existing project? → No
# - Project name → spheron-gpu-dashboard
# - Which directory to deploy? → ./
# - Auto-detect settings? → Yes
```

---

### Step 6: Verify Deployment

After deployment, Vercel will give you a URL like:
```
https://spheron-gpu-dashboard.vercel.app
```

✅ Visit it to confirm everything works!

You should see:
- Dashboard loading with "Real-time data loaded from Spheron GPU Marketplace" ✅
- GPU listing with live pricing
- All metrics populated

---

## Project Structure

```
spheron-gpu-dashboard/
├── server.js              # Express server with API proxy
├── package.json          # Node.js dependencies
├── vercel.json          # Vercel configuration
├── .gitignore           # Git ignore file
├── public/
│   └── index.html       # Dashboard frontend
└── DEPLOYMENT.md        # This file
```

---

## What Each File Does

| File | Purpose |
|------|---------|
| `server.js` | Express.js backend that proxies Spheron API calls (solves CORS) |
| `package.json` | Defines dependencies (express, cors) and build scripts |
| `vercel.json` | Tells Vercel how to build and route requests |
| `public/index.html` | Frontend dashboard (statically served) |

---

## How It Works on Vercel

1. **Frontend** (`public/index.html`) makes API calls to `/api/gpu-offers`
2. **Backend** (`server.js`) receives requests and proxies them to Spheron's API
3. **Vercel** automatically handles:
   - CORS ✅
   - SSL/TLS encryption ✅
   - Scaling ✅
   - Auto-refresh every 60 seconds ✅

---

## Environment Variables (Optional)

If you want to add environment variables later, you can:

1. Go to Vercel Dashboard → Your Project → Settings
2. Click "Environment Variables"
3. Add variables as needed

---

## Updates & Redeployment

Every time you push to GitHub:

```bash
git add .
git commit -m "Update: [description]"
git push origin main
```

Vercel automatically redeploys! 🚀

---

## Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution**: Run `npm install` locally first

### Issue: Dashboard shows error
**Check**:
1. Vercel build logs (Deployments tab)
2. Browser console (F12)
3. Vercel Function logs

### Issue: API data not loading
**Check**:
1. Is `server.js` running? (Check Vercel logs)
2. Can you access `/health` endpoint? (`https://your-url.vercel.app/health`)

---

## Optional: Custom Domain

1. Go to Vercel Dashboard → Your Project → Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions

---

## Summary

✅ Files ready: `server.js`, `package.json`, `vercel.json`, `public/index.html`
✅ Code pushed: Ready for GitHub
✅ Deployment: Click one button on Vercel!

**Total time to deploy: ~10 minutes** 🚀

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Express Docs: https://expressjs.com
- GitHub Help: https://docs.github.com
