# Nexora Digital Agency Website

A premium, international-level Next.js website for Nexora Digital - a modern tech startup agency.

## 🚀 Features

### Premium Design System
- **Modern Tech Aesthetic**: Futuristic design with vibrant gradients, glassmorphism, and smooth animations
- **Brand Colors**: Purple (#6C63FF), Neon Blue (#4AE0FF), Cyan (#22D3EE)
- **Custom Animations**: Fade-in, slide-up, glow effects, and floating elements
- **Responsive Design**: Perfect on all devices from mobile to desktop

### Complete Pages
1. **Home/Landing Page**
   - Hero section with animated gradient background
   - Services preview grid
   - Featured projects showcase
   - Why Choose Nexora section
   - Client testimonials
   - Final CTA section

2. **Services Page**
   - 5 detailed service offerings
   - Tech stack for each service
   - Process timeline visualization
   - Feature breakdowns

3. **Portfolio Page**
   - Project showcase grid
   - Category filtering
   - Detailed case study previews
   - Tech stack badges
   - Key results metrics

4. **About Page**
   - Company mission and philosophy
   - Core values
   - Professional approach
   - International positioning

5. **Contact Page**
   - Full contact form with validation
   - Multiple contact methods (Email, WhatsApp, Telegram)
   - FAQ section
   - Global availability showcase

### Technical Features
- ✅ **Next.js 15** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **SEO Optimized** with meta tags, Open Graph, and semantic HTML
- ✅ **Performance Optimized** with Next.js Image and Font optimization
- ✅ **Fully Responsive** mobile-first design
- ✅ **Glassmorphism UI** components
- ✅ **Smooth Animations** with custom Tailwind keyframes

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm run start
```

## 🚀 Deployment

### Recommended: Vercel

This project is optimized for Vercel deployment:

1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

Or simply:
- Push your code to GitHub
- Import the repository in [Vercel](https://vercel.com)
- Vercel will automatically detect Next.js and deploy

### Other Platforms
- **Netlify**: Works with Next.js
- **AWS Amplify**: Supports Next.js
- **Railway**: One-click Next.js deployment

## 📁 Project Structure

```
nexora-digital/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── layout.tsx           # Root layout with navbar/footer
│   └── globals.css          # Global styles
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── GradientText.tsx
│   │   ├── Section.tsx
│   │   └── ContactForm.tsx
│   └── layout/              # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
└── package.json
```

## 🎨 Design System

### Colors
```css
--color-primary-purple: #6C63FF
--color-primary-blue: #4AE0FF
--color-primary-cyan: #22D3EE
--color-dark-navy: #0F172A
--color-dark-jet: #0A0A0A
--color-light-soft: #F9FAFB
```

### Typography
- **Primary Font**: Inter (body text)
- **Display Font**: Outfit (headings)

### Components
- **Glass Cards**: Frosted glass effect with backdrop blur
- **Gradient Buttons**: Animated hover effects with glow
- **Badges**: Tech stack and category labels
- **Sections**: Consistent spacing wrappers

## 🔧 Customization

### Update Brand Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    purple: "#6C63FF",  // Your color
    blue: "#4AE0FF",
    cyan: "#22D3EE",
  },
}
```

### Modify Content
- **Services**: Edit `/app/services/page.tsx`
- **Portfolio Projects**: Edit `/app/portfolio/page.tsx`
- **Contact Info**: Edit `/app/contact/page.tsx`
- **Company Info**: Edit `/app/about/page.tsx`

### Add New Pages
Create a new folder in `/app/` with a `page.tsx` file.

## 📊 Performance

- ✅ **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- ✅ **Core Web Vitals**: Optimized for LCP, FID, CLS
- ✅ **Mobile-First**: Responsive across all devices
- ✅ **Fast Navigation**: Client-side routing with Next.js

## 🌐 SEO Features

- Meta tags on all pages
- Open Graph tags for social sharing
- Semantic HTML structure
- Optimized images with Next.js Image
- Sitemap ready
- Mobile responsive

## 📝 License

This project was created for Nexora Digital.

## 🤝 Support

For questions or support:
- Email: hello@nexoradigital.com
- Website: [Live Demo URL]

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
