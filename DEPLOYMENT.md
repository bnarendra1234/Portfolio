# Deployment Guide

This guide provides step-by-step instructions for deploying your portfolio website to various platforms.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Updated all personal information in components
- [ ] Added your actual resume PDF to `/public/resume.pdf`
- [ ] Tested the site locally (`npm run dev`)
- [ ] Built the project successfully (`npm run build`)
- [ ] Committed all changes to Git
- [ ] Created a GitHub repository (for most deployment options)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the recommended platform as it's created by the Next.js team and offers the best integration.

#### Steps:

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your site is live!**
   - You'll get a URL like: `https://your-project.vercel.app`
   - You can add a custom domain in project settings

#### Automatic Deployments:
- Every push to `main` branch automatically deploys
- Pull requests get preview deployments

---

### Option 2: Netlify

#### Steps:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

3. **Or Deploy via GitHub**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

---

### Option 3: GitHub Pages (Static Export)

For GitHub Pages, you need to export the site as static HTML.

1. **Update `next.config.js`**:
   ```javascript
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   }
   ```

2. **Build and export**:
   ```bash
   npm run build
   ```

3. **Deploy to GitHub Pages**:
   ```bash
   # Install gh-pages
   npm install --save-dev gh-pages
   
   # Add to package.json scripts:
   "deploy": "gh-pages -d out"
   
   # Deploy
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch `gh-pages`
   - Save

---

### Option 4: AWS Amplify

1. **Push code to GitHub**

2. **Deploy via AWS Amplify**:
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Connect your GitHub repository
   - Build settings (auto-detected):
     ```yaml
     version: 1
     frontend:
       phases:
         preBuild:
           commands:
             - npm install
         build:
           commands:
             - npm run build
       artifacts:
         baseDirectory: .next
         files:
           - '**/*'
       cache:
         paths:
           - node_modules/**/*
     ```
   - Click "Save and deploy"

---

### Option 5: Railway

1. **Push code to GitHub**

2. **Deploy via Railway**:
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway auto-detects Next.js
   - Click "Deploy"

---

### Option 6: Render

1. **Push code to GitHub**

2. **Deploy via Render**:
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Settings:
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`
   - Click "Create Web Service"

---

## 🌐 Custom Domain Setup

### For Vercel:

1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### For Netlify:

1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

---

## 🔧 Environment Variables

If you add environment variables (e.g., for email service, analytics):

### Vercel:
1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy

### Netlify:
1. Go to Site settings → Build & deploy → Environment
2. Add your variables
3. Trigger a new deploy

---

## 📊 Analytics Setup (Optional)

### Google Analytics:

1. **Get tracking ID** from Google Analytics

2. **Add to `app/layout.tsx`**:
   ```typescript
   import Script from 'next/script'
   
   // In the component:
   <Script
     src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
     strategy="afterInteractive"
   />
   <Script id="google-analytics" strategy="afterInteractive">
     {`
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());
       gtag('config', 'GA_MEASUREMENT_ID');
     `}
   </Script>
   ```

### Vercel Analytics:

1. Install: `npm install @vercel/analytics`
2. Add to `app/layout.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react'
   
   // In the component:
   <Analytics />
   ```

---

## 🔍 SEO Optimization

### Update Meta Tags:

In `app/layout.tsx`, update the metadata:

```typescript
export const metadata: Metadata = {
  title: 'Your Name | Software Engineer',
  description: 'Your custom description',
  keywords: 'your, keywords, here',
  openGraph: {
    title: 'Your Name | Software Engineer',
    description: 'Your custom description',
    url: 'https://yourdomain.com',
    siteName: 'Your Name Portfolio',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
}
```

### Add Sitemap:

Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://yourdomain.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

---

## 🐛 Troubleshooting

### Build Errors:

1. **Clear cache and rebuild**:
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **Check TypeScript errors**:
   ```bash
   npm run lint
   ```

### Deployment Issues:

1. **Check build logs** in your deployment platform
2. **Verify Node.js version** (should be 18.x or higher)
3. **Check environment variables** are set correctly

---

## 📞 Support

If you encounter issues:

1. Check the [Next.js Documentation](https://nextjs.org/docs)
2. Visit [Vercel Documentation](https://vercel.com/docs)
3. Check platform-specific documentation
4. Open an issue on GitHub

---

## ✅ Post-Deployment

After successful deployment:

- [ ] Test all sections and links
- [ ] Verify mobile responsiveness
- [ ] Test contact form
- [ ] Check resume download
- [ ] Verify all social media links
- [ ] Test on different browsers
- [ ] Set up analytics (optional)
- [ ] Submit to Google Search Console
- [ ] Share your portfolio!

---

**Congratulations! Your portfolio is now live! 🎉**