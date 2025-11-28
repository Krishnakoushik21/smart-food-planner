# 📤 Push to GitHub - Step by Step Guide

## Your Repository
**URL:** https://github.com/Krishnakoushik21/smart-food-planner.git

## Prerequisites
You need to install Git first. Choose ONE of these methods:

---

## Method 1: Using GitHub Desktop (EASIEST - Recommended for Beginners)

### Step 1: Install GitHub Desktop
1. Download from: https://desktop.github.com/
2. Install and open GitHub Desktop
3. Sign in with your GitHub account (Krishnakoushik21)

### Step 2: Add Your Project
1. Click **File** → **Add Local Repository**
2. Click **Choose...** and select: `C:\Users\acer\Desktop\New folder`
3. Click **Add Repository**

### Step 3: Publish to GitHub
1. Click **Publish repository** button (top right)
2. Repository name: `smart-food-planner`
3. **UNCHECK** "Keep this code private" (if you want it public)
4. Click **Publish Repository**

✅ **Done!** Your code is now on GitHub!

---

## Method 2: Using Git Command Line

### Step 1: Install Git
1. Download from: https://git-scm.com/download/win
2. Install with default settings
3. **Restart your terminal/PowerShell**

### Step 2: Configure Git (First Time Only)
```bash
git config --global user.name "Krishnakoushik21"
git config --global user.email "your-email@example.com"
```

### Step 3: Push Your Code
Open PowerShell in `C:\Users\acer\Desktop\New folder` and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial commit: Smart Food Planner with glassmorphism UI"

# Set main branch
git branch -M main

# Add remote repository
git remote add origin https://github.com/Krishnakoushik21/smart-food-planner.git

# Push to GitHub
git push -u origin main
```

---

## Method 3: Manual Upload (If Git is not working)

1. Go to: https://github.com/Krishnakoushik21/smart-food-planner
2. Click **Add file** → **Upload files**
3. Drag and drop ALL files from `C:\Users\acer\Desktop\New folder`
   - **EXCEPT:** `node_modules` folders, `.env` files
4. Write commit message: "Initial commit"
5. Click **Commit changes**

---

## ⚠️ Important Notes

### Files That Will NOT Be Pushed (Protected by .gitignore):
- ✅ `.env` (your MongoDB credentials are safe!)
- ✅ `node_modules/` (too large, will be installed via npm)
- ✅ `dist/` and `build/` folders

### Files That WILL Be Pushed:
- ✅ All source code (`frontend/src`, `backend/`)
- ✅ `package.json` files
- ✅ `README.md`
- ✅ `.gitignore`

---

## 🔐 After Pushing

### For Other Developers to Use Your Project:

1. They clone your repo:
```bash
git clone https://github.com/Krishnakoushik21/smart-food-planner.git
cd smart-food-planner
```

2. Install dependencies:
```bash
cd backend && npm install
cd ../frontend && npm install
```

3. Create their own `.env` file with their MongoDB credentials

4. Run the app:
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## 🎉 Success!

Once pushed, your repository will be live at:
**https://github.com/Krishnakoushik21/smart-food-planner**

You can share this link with anyone!

---

## 💡 Tips

- **Update your code later:** Just run `git add .`, `git commit -m "message"`, `git push`
- **Add a nice cover image:** Upload a screenshot to your README
- **Enable GitHub Pages:** Deploy your frontend for free
- **Add topics:** Go to repo settings → add topics like `react`, `nodejs`, `food-planner`
