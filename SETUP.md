# Setup Guide - Quick Start

This guide will help you set up and run the portfolio website on your local machine.

## 🎯 Quick Start (5 Minutes)

### Step 1: Install Dependencies

Navigate to the project folder and install all required packages:

```bash
cd narendra-portfolio
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- React Icons
- React Type Animation

### Step 2: Run Development Server

Start the development server:

```bash
npm run dev
```

Open your browser and visit: **http://localhost:3000**

You should see your portfolio website running! 🎉

### Step 3: Make It Yours

The TypeScript errors you see are normal - they'll disappear once you install dependencies. Now customize the content:

## 📝 Customization Checklist

### 1. Update Personal Information

#### Hero Section (`components/Hero.tsx`)
- Line 45: Update name
- Line 54-65: Update title/roles in TypeAnimation
- Line 73: Update tagline
- Line 125-148: Update social media links

#### Contact Section (`components/Contact.tsx`)
- Line 34-66: Update contact information
- Update email, phone, LinkedIn, GitHub links

#### About Section (`components/About.tsx`)
- Line 56-62: Update professional summary
- Line 70-89: Update statistics and highlights

### 2. Update Work Experience (`components/Experience.tsx`)

Replace the `experiences` array (lines 13-48) with your actual work history:

```typescript
const experiences = [
  {
    company: 'Your Company',
    role: 'Your Role',
    period: 'Start Date – End Date',
    location: 'Location/Client',
    achievements: [
      'Your achievement 1',
      'Your achievement 2',
      // Add more...
    ],
    technologies: ['Tech1', 'Tech2', 'Tech3']
  },
  // Add more experiences...
]
```

### 3. Update Projects (`components/Projects.tsx`)

Replace the `projects` array (lines 13-70) with your actual projects:

```typescript
const projects = [
  {
    title: 'Your Project Name',
    description: 'Project description...',
    technologies: ['Tech1', 'Tech2'],
    features: [
      'Feature 1',
      'Feature 2',
    ],
    github: 'https://github.com/username/repo',
    demo: 'https://demo-url.com'
  },
  // Add more projects...
]
```

### 4. Update Skills (`components/Skills.tsx`)

Modify the `skillCategories` array (lines 32-95) to match your skills:

```typescript
const skillCategories = [
  {
    title: 'Backend',
    skills: [
      { name: 'Java', icon: FaJava, level: 95 },
      // Add your skills with proficiency levels (0-100)
    ]
  },
  // Add more categories...
]
```

### 5. Update Certifications (`components/Certifications.tsx`)

Update certifications (lines 13-18) and achievements (lines 20-47):

```typescript
const certifications = [
  {
    title: 'Your Certification',
    issuer: 'Issuing Organization',
    icon: FaCertificate,
    color: 'from-blue-500 to-blue-700'
  }
]
```

### 6. Add Your Resume

Replace the placeholder resume:

1. Create your resume PDF
2. Save it as `resume.pdf` in the `public` folder
3. Or update the filename in `components/Hero.tsx` (line 11)

### 7. Update Metadata (`app/layout.tsx`)

Update SEO information (lines 7-17):

```typescript
export const metadata: Metadata = {
  title: 'Your Name | Your Title',
  description: 'Your description',
  keywords: 'your, keywords, here',
  // Update other fields...
}
```

## 🎨 Styling Customization

### Change Color Scheme

Edit `tailwind.config.ts` (lines 9-24) to change the primary color:

```typescript
primary: {
  500: '#0ea5e9',  // Main color
  600: '#0284c7',  // Hover color
  // Adjust other shades...
}
```

### Modify Animations

Edit animation settings in `tailwind.config.ts` (lines 26-50) or component-level animations in individual files.

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📱 Testing Responsiveness

Test your portfolio on different screen sizes:

1. **Desktop**: Default view at http://localhost:3000
2. **Tablet**: Open browser DevTools (F12) → Toggle device toolbar
3. **Mobile**: Use DevTools mobile view or test on actual device

## 🐛 Common Issues & Solutions

### Issue: TypeScript Errors

**Solution**: Install dependencies first:
```bash
npm install
```

### Issue: Port 3000 Already in Use

**Solution**: Use a different port:
```bash
npm run dev -- -p 3001
```

### Issue: Styles Not Loading

**Solution**: Clear cache and restart:
```bash
rm -rf .next
npm run dev
```

### Issue: Images Not Loading

**Solution**: Place images in `public` folder and reference as `/image.jpg`

## 📦 Project Structure Overview

```
narendra-portfolio/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout (metadata here)
│   └── page.tsx           # Home page (imports all components)
│
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section (update name, title)
│   ├── About.tsx         # About section (update bio)
│   ├── Skills.tsx        # Skills section (update skills)
│   ├── Experience.tsx    # Work experience (update jobs)
│   ├── Projects.tsx      # Projects showcase (update projects)
│   ├── Certifications.tsx # Certs & achievements
│   ├── GitHub.tsx        # GitHub activity
│   ├── Contact.tsx       # Contact form (update contact info)
│   └── Footer.tsx        # Footer
│
├── public/               # Static files
│   └── resume.pdf       # Your resume (replace this!)
│
├── tailwind.config.ts   # Tailwind configuration (colors)
├── tsconfig.json        # TypeScript configuration
├── next.config.js       # Next.js configuration
└── package.json         # Dependencies
```

## 🚀 Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Run development server (`npm run dev`)
3. ✅ Update personal information in all components
4. ✅ Add your actual resume PDF
5. ✅ Test all sections and links
6. ✅ Customize colors and styling (optional)
7. ✅ Build for production (`npm run build`)
8. ✅ Deploy to Vercel/Netlify (see DEPLOYMENT.md)

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 💡 Tips

1. **Start Small**: Update one section at a time
2. **Test Often**: Check changes in browser after each update
3. **Use Git**: Commit changes regularly
4. **Mobile First**: Always test mobile responsiveness
5. **Performance**: Keep images optimized and under 500KB

## 🆘 Need Help?

- Check the README.md for detailed documentation
- Review DEPLOYMENT.md for deployment instructions
- Check component files for inline comments
- Search Next.js documentation for specific features

---

**Ready to build your portfolio? Let's go! 🚀**

Run `npm install` and `npm run dev` to get started!