# Math Worksheet Generator

A web app for creating printable multiplication and division practice worksheets with adjustable parameters.

## Features

- **Multiplication Generator**: Adjustable top/bottom number ranges (1–12), problem count, sizes, answer keys
- **Division Generator**: Whole-number answers only, dividend up to 100, sortable by dividend, answer keys
- **Print-ready**: Clean print layout with no UI chrome

---

## Deployment Instructions

### Option A: Deploy to Vercel (Recommended — Easiest)

**Step 1: Install prerequisites**
- Install Node.js from https://nodejs.org (LTS version)
- Install Git from https://git-scm.com

**Step 2: Set up the project locally**
Open a terminal and run:
```bash
cd worksheet-generator
npm install
```

**Step 3: Test locally (optional)**
```bash
npm start
```
This opens http://localhost:3000 in your browser.

**Step 4: Push to GitHub**
1. Go to https://github.com and create a new repository (e.g., `worksheet-generator`)
2. Run these commands:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/worksheet-generator.git
git push -u origin main
```

**Step 5: Deploy on Vercel**
1. Go to https://vercel.com and sign in with your GitHub account
2. Click **"Add New Project"**
3. Select your `worksheet-generator` repository
4. Leave all settings as default (Vercel auto-detects React)
5. Click **"Deploy"**
6. Wait ~1 minute. You'll get a live URL like `worksheet-generator.vercel.app`

Every future `git push` to main will auto-deploy.

---

### Option B: Deploy to Netlify

**Steps 1–3: Same as above**

**Step 4: Build the project**
```bash
npm run build
```
This creates a `build/` folder.

**Step 5: Deploy**
- **Drag & drop**: Go to https://app.netlify.com/drop and drag the `build` folder
- **Or connect GitHub**: Go to https://app.netlify.com → New Site → Import from Git → select repo

---

### Option C: Deploy to GitHub Pages (Free, no account needed beyond GitHub)

**Steps 1–4: Same as Option A**

**Step 5: Install gh-pages**
```bash
npm install --save-dev gh-pages
```

**Step 6: Add to package.json**
Add these two lines to your `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/worksheet-generator",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build",
  ...existing scripts...
}
```

**Step 7: Deploy**
```bash
npm run deploy
```
Your site will be live at `https://YOUR_USERNAME.github.io/worksheet-generator`

---

## Custom Domain (Optional)

Both Vercel and Netlify support custom domains for free:
1. Buy a domain (e.g., from Namecheap, Google Domains, Cloudflare)
2. In Vercel/Netlify dashboard → Settings → Domains → Add your domain
3. Update your domain's DNS records as instructed

---

## Project Structure

```
worksheet-generator/
├── public/
│   └── index.html
├── src/
│   ├── index.js              # Entry point with routing
│   ├── index.css             # Global styles
│   ├── App.js                # Home page with navigation
│   ├── MultiplicationGenerator.js
│   └── DivisionGenerator.js
├── package.json
└── README.md
```
"# worksheet-generator" 
