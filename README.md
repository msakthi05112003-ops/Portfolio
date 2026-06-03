# Sakthivel M - Premium Portfolio Website

A modern, high-performance portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and advanced animations.

## 🌟 Features

- **Modern Dark Theme** with glassmorphism UI
- **Smooth Animations** using Framer Motion and GSAP
- **Fully Responsive** mobile-first design
- **SEO Optimized** with proper metadata and structured data
- **Fast Loading** with Next.js 15 optimizations
- **Professional Design** inspired by Apple, Stripe, Linear, and Vercel
- **Interactive Components** with hover effects and transitions
- **Contact Form** with validation
- **Accessibility Features** for better UX

## 📋 Sections

- **Hero** - Animated introduction with CTA buttons
- **About** - Profile information and stats
- **Skills** - Technical expertise with progress bars
- **Projects** - Showcase of completed projects
- **Education** - Academic background and achievements
- **Achievements** - Recognition and awards
- **Contact** - Contact form and social links
- **Footer** - Navigation and copyright

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, CSS-in-JS
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Package Manager**: npm or yarn

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn

### Setup

1. **Navigate to the project directory**
   ```bash
   cd My_portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   Create a `.env.local` file (if needed for future integrations):
   ```bash
   # Add any environment variables here
   ```

## 🚀 Development

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The site will be available at `http://localhost:3000`

### File Structure

```
My_portfolio/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   └── ui/                  # Reusable UI components
│       ├── SectionTitle.tsx
│       ├── SkillCard.tsx
│       └── ProjectCard.tsx
├── lib/                     # Utilities and helpers
│   ├── animations.ts        # Framer Motion configurations
│   └── constants.ts         # App constants
├── hooks/                   # Custom React hooks
├── utils/                   # Utility functions
├── styles/                  # Global styles
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies

```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  dark: { /* ... */ },
  glass: { /* ... */ },
}
```

### Content
Update content in respective component files:
- Hero section: `components/sections/Hero.tsx`
- Skills: `components/sections/Skills.tsx`
- Projects: `components/sections/Projects.tsx`

### Animations
Modify animation configurations in `lib/animations.ts` or component-specific animations.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast compliance

## 🔍 SEO

- Meta tags and descriptions
- Open Graph support
- Structured data
- Sitemap (can be generated)
- Mobile-friendly design

## 🚢 Production Build

Create an optimized production build:

```bash
npm run build
npm start
```

## 📝 Performance Optimization

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- CSS optimization with Tailwind CSS
- JavaScript minification
- Font optimization

## 🐛 Known Issues

- Contact form requires backend integration
- Social links need to be updated with actual URLs

## 📄 License

This project is personal portfolio and can be customized for your use.

## 👨‍💻 Author

**Sakthivel M**
- Email: msakthi05112003@gmail.com
- Phone: +91 9566428247
- Location: Srivilliputhur, Tamil Nadu, India

## 🙏 Credits

- Design Inspiration: Apple, Stripe, Linear, Vercel
- Icons: Lucide React
- Animations: Framer Motion, GSAP
- Styling: Tailwind CSS

---

**Last Updated**: May 2026
**Version**: 1.0.0
