# Narendra Bareddy - Portfolio Website

A modern, professional, and responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, professional UI with dark mode theme
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Smooth Animations**: Beautiful animations using Framer Motion
- **SEO Optimized**: Meta tags and semantic HTML for better search engine visibility
- **Fast Performance**: Built with Next.js 14 for optimal performance
- **Type Safe**: Written in TypeScript for better code quality

## 📋 Sections

1. **Hero Section**: Eye-catching introduction with animated typing effect
2. **About Me**: Professional summary and key highlights
3. **Technical Skills**: Categorized skills with proficiency levels
4. **Work Experience**: Timeline of professional experience
5. **Projects**: Showcase of enterprise-level projects
6. **Certifications & Achievements**: Professional credentials and awards
7. **GitHub Activity**: GitHub profile integration
8. **Contact**: Contact form and information
9. **Footer**: Quick links and social media

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Fonts**: Inter (Google Fonts)

## 📦 Installation

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Steps

1. **Clone or navigate to the project directory**:
   ```bash
   cd narendra-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

1. **Create an optimized production build**:
   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Start the production server**:
   ```bash
   npm start
   # or
   yarn start
   ```

## 📁 Project Structure

```
narendra-portfolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Skills.tsx           # Skills section
│   ├── Experience.tsx       # Experience timeline
│   ├── Projects.tsx         # Projects showcase
│   ├── Certifications.tsx   # Certifications & achievements
│   ├── GitHub.tsx           # GitHub activity
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Footer
├── public/
│   └── resume.pdf           # Resume file (add your resume here)
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies
```

## 🎨 Customization

### Update Personal Information

1. **Contact Details**: Update in `components/Hero.tsx` and `components/Contact.tsx`
2. **Work Experience**: Modify the `experiences` array in `components/Experience.tsx`
3. **Projects**: Update the `projects` array in `components/Projects.tsx`
4. **Skills**: Modify the `skillCategories` array in `components/Skills.tsx`
5. **About Section**: Edit content in `components/About.tsx`

### Add Your Resume

Place your resume PDF file in the `public` folder as `resume.pdf`, or update the path in `components/Hero.tsx`:

```typescript
link.href = '/your-resume-name.pdf'
```

### Change Colors

Update the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your custom colors
  }
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and configure settings
   - Click "Deploy"

3. **Your site will be live** at `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Next.js:
- AWS Amplify
- Google Cloud Platform
- Azure Static Web Apps
- Railway
- Render

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Environment Variables

If you want to integrate with external services (email, analytics, etc.), create a `.env.local` file:

```env
NEXT_PUBLIC_EMAIL_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAIL_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAIL_PUBLIC_KEY=your_public_key
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Contact

**Narendra Bareddy**
- Email: bareddy.venkata99@gmail.com
- LinkedIn: [linkedin.com/in/narendrabareddy](https://www.linkedin.com/in/narendrabareddy/)
- GitHub: [github.com/narendrabareddy](https://github.com/narendrabareddy)
- Phone: +91 9398336034

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- React Icons for the icon library

---

**Built with ❤️ using Next.js and Tailwind CSS**