# HYRIS - Professional Business Website

A modern, responsive Next.js website for HYRIS, a strategic business consulting company specializing in events, public relations, corporate gifting, and business consulting.

## 🚀 Features

### Core Sections
- **Hero Section**: Dynamic greeting, compelling headline, and call-to-action
- **Services Section**: Four main service categories with detailed descriptions
- **About Section**: Company mission, vision, values, and approach methodology
- **Testimonials**: Client feedback, statistics, and social proof
- **Contact Section**: Contact form, office details, and business hours

### Advanced Features
- **Floating CTA Button**: Smart floating action button with multiple options
- **AI Gift Selector**: Interactive tool for corporate gift recommendations
- **WhatsApp Integration**: Quick chat functionality
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Optimized for all devices
- **Smooth Animations**: Framer Motion powered interactions

### Technical Features
- **Next.js 14**: Latest React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Beautiful icons
- **Headless UI**: Accessible components

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hyris-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── HeroSection.tsx      # Hero/landing section
│   ├── ServicesSection.tsx  # Services showcase
│   ├── AboutSection.tsx     # About us and approach
│   ├── TestimonialsSection.tsx # Client testimonials
│   ├── ContactSection.tsx   # Contact form and info
│   ├── Footer.tsx           # Site footer
│   ├── FloatingCTA.tsx      # Floating action button
│   └── AIGiftSelector.tsx   # AI gift recommendation tool
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue to Purple gradient
- **Secondary**: Green, Orange, Pink accents
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Responsive**: Scales appropriately across devices

### Animations
- **Scroll-triggered**: Elements animate as they come into view
- **Hover effects**: Interactive feedback on user actions
- **Page transitions**: Smooth navigation between sections

## 🔧 Customization

### Branding
- Update company name in `Header.tsx` and `Footer.tsx`
- Modify colors in Tailwind classes throughout components
- Replace logo placeholder with actual logo

### Content
- Update service descriptions in `ServicesSection.tsx`
- Modify testimonials in `TestimonialsSection.tsx`
- Change contact information in `ContactSection.tsx`

### Styling
- Customize colors in `tailwind.config.js`
- Modify animations in `globals.css`
- Update component styles in individual files

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Build command: `npm run build`
- **AWS Amplify**: Standard Next.js deployment
- **Docker**: Use provided Dockerfile

## 📊 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components load as needed
- **SEO Optimized**: Meta tags and structured data

## 🔒 Security Features

- **TypeScript**: Type safety
- **ESLint**: Code quality and security checks
- **Form Validation**: Client-side validation
- **XSS Protection**: Built-in Next.js security

## 📈 Analytics & Tracking

Ready for integration with:
- Google Analytics
- Facebook Pixel
- Hotjar
- Custom tracking solutions

## 🛠️ Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

## 📞 Support

For technical support or customization requests, please contact the development team.

## 📄 License

This project is proprietary software developed for HYRIS. All rights reserved.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**