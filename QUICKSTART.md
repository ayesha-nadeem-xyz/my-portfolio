# 🚀 Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd portfolio
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Customize Your Portfolio

#### Update Personal Info

**Navigation & Branding** (`src/components/navbar.tsx`)
- Line 43: Change "Portfolio" to your name or brand

**Home Page** (`src/app/page.tsx`)
- Lines 60-67: Update hero heading and tagline
- Lines 74-77: Update description
- Lines 108-113: Update statistics

**About Page** (`src/app/about/page.tsx`)
- Lines 63-72: Update your bio story
- Lines 14-25: Update skills categories
- Lines 28-51: Update timeline/experience

**Projects** (`src/lib/projects-data.ts`)
- Replace sample projects with your own
- Add real project images to `/public/projects/`
- Update tags, descriptions, and links

**Resume** (`src/app/resume/page.tsx`)
- Lines 8-11: Update contact info
- Lines 12: Update summary
- Lines 13-41: Update work experience
- Lines 42-48: Update education
- Lines 49-54: Update skills
- Lines 55-59: Update certifications

**Contact Page** (`src/app/contact/page.tsx`)
- Lines 7-34: Update social media links

**Footer** (`src/components/footer.tsx`)
- Line 10: Update social links
- Line 32: Update copyright name

## 🎨 Customization Tips

### Change Theme Colors
Edit `src/app/globals.css` to modify CSS variables for colors.

### Add Your Resume PDF
1. Add PDF to `/public/resume.pdf`
2. Update download handler in `src/app/resume/page.tsx`

### Add Project Images
1. Create `/public/projects/` folder
2. Add images (e.g., `project-name.jpg`)
3. Update `image` field in `src/lib/projects-data.ts`

## 📦 Build for Production
```bash
npm run build
npm start
```

## 🚀 Deploy to Vercel
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Done! 🎉

## 🆘 Need Help?
Check `PORTFOLIO_README.md` for detailed documentation.
