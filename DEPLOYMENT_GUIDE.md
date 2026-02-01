# 🚀 Quick Deployment Guide

## Deploy to GitHub Pages in 5 Minutes

### Prerequisites
- A GitHub account (free)
- Your three files: `index.html`, `style.css`, `script.js`

### Step-by-Step Instructions

#### 1️⃣ Create Repository (2 minutes)
1. Go to https://github.com
2. Click the "+" icon → "New repository"
3. Repository name: `budget-meal-genius` (or any name you like)
4. Select: **Public** ✅
5. Click "Create repository"

#### 2️⃣ Upload Files (1 minute)
1. Click "uploading an existing file"
2. Drag and drop all three files:
   - `index.html`
   - `style.css`
   - `script.js`
3. Scroll down and click "Commit changes"

#### 3️⃣ Enable GitHub Pages (1 minute)
1. Click "Settings" tab
2. Click "Pages" in the left sidebar
3. Under "Branch":
   - Select "main"
   - Select "/ (root)"
   - Click "Save"

#### 4️⃣ Access Your Live Site (1 minute)
Wait 1-2 minutes, then visit:
```
https://YOUR-USERNAME.github.io/budget-meal-genius/
```

Replace `YOUR-USERNAME` with your actual GitHub username.

---

## Alternative: Run Locally (30 seconds)

1. Put all three files in one folder
2. Double-click `index.html`
3. It opens in your browser - done! ✅

---

## Using Git Command Line (Advanced)

```bash
# Navigate to your project folder
cd path/to/your/folder

# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Initial commit - Budget Meal Genius"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR-USERNAME/budget-meal-genius.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then follow Step 3️⃣ above to enable GitHub Pages.

---

## Troubleshooting

**Q: My page shows 404 error**
- Wait 2-3 minutes after enabling Pages
- Check that files are in the root folder (not in a subfolder)
- Ensure repository is Public

**Q: Styling doesn't work**
- Make sure all three files are in the same directory
- Check file names are exactly: `index.html`, `style.css`, `script.js`

**Q: How do I update my site?**
- Upload new files to GitHub (same process)
- Or use git push for changes
- Site updates automatically within 1-2 minutes

---

## Need Help?

- Read the full README.md for detailed documentation
- Check GitHub Pages documentation: https://pages.github.com
- Verify all files are uploaded correctly

---

**That's it! Your Budget Meal Genius is now live! 🎉**
