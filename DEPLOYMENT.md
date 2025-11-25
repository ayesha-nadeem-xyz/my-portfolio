# 🚀 Deployment Guide

## Deploy to Vercel (Recommended - Free)

### Option 1: Using Vercel Dashboard (Easiest)

1. **Push to GitHub**
   ```bash
   cd portfolio
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"
   - Done! Your site is live at `https://your-portfolio.vercel.app`

### Option 2: Using Vercel CLI

```bash
npm install -g vercel
cd portfolio
vercel
```

Follow the prompts and your site will be deployed.

## Deploy to Netlify

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. Install Netlify Next.js plugin

Or use the Netlify CLI:
```bash
npm install -g netlify-cli
cd portfolio
netlify init
netlify deploy --prod
```

## Deploy to Custom Server

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

3. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name "portfolio" -- start
   pm2 save
   pm2 startup
   ```

## Environment Variables

If you add any environment variables, make sure to:

1. Create `.env.local` file locally (never commit this)
2. Add the same variables in your hosting platform:
   - **Vercel**: Project Settings → Environment Variables
   - **Netlify**: Site Settings → Environment Variables

## Custom Domain

### On Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### On Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration instructions

## Performance Optimization Tips

✅ Already implemented:
- Static generation for project pages
- Image optimization (Next.js built-in)
- Code splitting
- CSS optimization
- Minification

Additional optimizations:
- Add real images in WebP format
- Enable Vercel Analytics
- Use Vercel Speed Insights
- Add Open Graph images for social sharing

## Post-Deployment Checklist

- [ ] Test all pages on mobile
- [ ] Verify dark/light mode works
- [ ] Check all links work
- [ ] Test navigation
- [ ] Verify resume download works
- [ ] Check social media links
- [ ] Test on different browsers
- [ ] Verify SEO meta tags
- [ ] Submit sitemap to Google Search Console
- [ ] Set up analytics (optional)

## Continuous Deployment

With Vercel/Netlify, every push to your main branch automatically:
1. Triggers a new build
2. Runs tests (if configured)
3. Deploys to production
4. Provides a unique preview URL

## Monitoring

### Vercel
- Built-in analytics
- Web Vitals monitoring
- Error tracking
- Deployment logs

### Google Analytics (Optional)
Add to `src/app/layout.tsx`:
```tsx
import Script from 'next/script'

// In the component
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"
  strategy="afterInteractive"
/>
```

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Netlify Docs: https://docs.netlify.com

---

Your portfolio is ready to go live! 🎉
