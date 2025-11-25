# Personal Portfolio Website

A modern, fully responsive personal portfolio website built with Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, and ShadCN UI.

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 14 (App Router), React, TypeScript
- **Beautiful UI**: Styled with Tailwind CSS and ShadCN UI components
- **Smooth Animations**: Powered by Framer Motion for elegant transitions
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Fully Responsive**: Optimized for all screen sizes
- **Futuristic Design**: Glassmorphism, neon accents, and smooth gradients
- **SEO Optimized**: Built-in Next.js SEO features
- **Fast Performance**: Optimized for Vercel deployment

## 📄 Pages

1. **Home** - Hero section with animated elements and call-to-action buttons
2. **About** - Bio, skills showcase, and experience/education timeline
3. **Projects** - Grid of projects with individual detail pages
4. **Resume** - Two-column professional resume layout with download option
5. **Contact** - Social media links and contact information

## 🛠️ Tech Stack

### Core
- Next.js 14 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4

### UI & Animation
- ShadCN UI
- Framer Motion
- Lucide React Icons
- next-themes (dark mode)

### Utilities
- class-variance-authority
- clsx
- tailwind-merge

## 📦 Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Update Personal Information

1. **Home Page** (`src/app/page.tsx`):
   - Update hero text, description, and statistics

2. **About Page** (`src/app/about/page.tsx`):
   - Modify bio content, skills, and timeline data

3. **Projects** (`src/lib/projects-data.ts`):
   - Add/edit your projects with details, tags, and links

4. **Resume** (`src/app/resume/page.tsx`):
   - Update work experience, education, skills, and certifications

5. **Contact** (`src/app/contact/page.tsx`):
   - Update social media links and contact information

6. **Footer** (`src/components/footer.tsx`):
   - Update copyright name and social links

### Theme Colors

The theme uses CSS variables defined in `src/app/globals.css`. You can customize:
- Primary/secondary colors
- Background/foreground colors
- Border and accent colors

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Visit [Vercel](https://vercel.com)

3. Import your repository

4. Vercel will automatically detect Next.js and configure the build settings

5. Click "Deploy"

Your site will be live at `https://your-project.vercel.app`

### Manual Deployment

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── resume/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   └── card.tsx
│   │   ├── footer.tsx
│   │   ├── navbar.tsx
│   │   └── theme-provider.tsx
│   └── lib/
│       ├── projects-data.ts
│       └── utils.ts
├── public/
├── components.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## 🎨 Adding Your Resume PDF

1. Add your resume PDF to the `public` folder (e.g., `public/resume.pdf`)

2. Update the download handler in `src/app/resume/page.tsx`:

```typescript
const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/resume.pdf';
  link.download = 'YourName_Resume.pdf';
  link.click();
};
```

## 🖼️ Adding Project Images

1. Add project images to `public` folder (e.g., `public/projects/project-name.jpg`)

2. Update image paths in `src/lib/projects-data.ts`:

```typescript
image: "/projects/project-name.jpg"
```

## 🌟 Features to Add (Optional)

- [ ] Blog section with MDX support
- [ ] Contact form with email service
- [ ] Analytics integration (Google Analytics, Vercel Analytics)
- [ ] CMS integration (Sanity, Contentful)
- [ ] Testimonials section
- [ ] Interactive animations
- [ ] Performance monitoring

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Support

If you have any questions or need help, feel free to reach out through the contact page or open an issue.

---

Built with ❤️ using Next.js and modern web technologies
