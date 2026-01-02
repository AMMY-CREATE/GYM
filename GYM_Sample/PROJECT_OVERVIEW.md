# Iron Forge Gym - Modern Web Application

A high-performance, fully responsive gym website built with **React**, **JavaScript**, **Vanilla CSS**, **GSAP**, and **Three.js**. This project demonstrates modern web development practices with smooth animations, 3D graphics, and mobile-first design.

## ✨ Features

### 🎨 Technology Stack
- **Frontend Framework**: React 18+ with JSX
- **Language**: Pure JavaScript (ES6+)
- **Styling**: Vanilla CSS with CSS Custom Properties (Variables)
- **Animations**: GSAP (GreenSock Animation Platform)
- **3D Graphics**: Three.js for interactive 3D scenes
- **Build Tool**: Vite 5.4.19
- **Icons**: Lucide React

### 📱 Responsive Design
- Mobile-first approach
- Breakpoints at 480px, 640px, 768px, 1024px+
- Fluid typography using `clamp()`
- Touch-friendly navigation

### 🎬 Animation Features
- Smooth scroll animations with GSAP
- Parallax effects
- Counter animations for statistics
- Fade-in and slide-in effects
- 3D particle system using Three.js
- Glowing effects and hover transitions

### 📄 Component Structure

#### Main Components (`src/components/gym/`)
1. **Navigation.jsx** - Fixed header with scroll detection
2. **HeroSection.jsx** - 3D background with Three.js particles
3. **AboutSection.jsx** - Features and statistics
4. **ProgramsSection.jsx** - 6 program cards
5. **PricingSection.jsx** - 3 pricing tiers with comparison table
6. **StatsSection.jsx** - Achievement counters
7. **TrainersSection.jsx** - Professional trainer profiles
8. **TestimonialsSection.jsx** - Customer testimonials
9. **ContactSection.jsx** - Contact form
10. **Footer.jsx** - Newsletter and links
11. **HeroBackgroundThree.jsx** - Three.js 3D particle system

#### Styling (`src/styles/`)
- `globals.css` - Global variables, animations, and utilities
- `Navigation.css` - Navigation bar styling
- `HeroSection.css` - Hero section with parallax
- `AboutSection.css` - About section layout
- `ProgramsSection.css` - Programs grid
- `PricingSection.css` - Pricing tiers styling
- `StatsSection.css` - Statistics counters
- `TrainersSection.css` - Trainer cards
- `TestimonialsSection.css` - Testimonial cards
- `ContactSection.css` - Contact form styling
- `Footer.css` - Footer layout

### 🎨 Design System

#### Colors
```css
--primary: #ef4444 (Red)
--secondary: #1f2937 (Dark Gray)
--accent: #f97316 (Orange)
--background: #0f172a (Dark Blue)
--foreground: #f8fafc (Light Gray)
--card: #1e293b (Dark Slate)
--destructive: #dc2626 (Dark Red)
```

#### Typography
- Display Font: Bebas Neue (headings)
- Body Font: Inter (content)
- Font Weights: 300 (light), 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

#### Spacing System
```css
--spacing-xs: 0.25rem
--spacing-sm: 0.5rem
--spacing-md: 1rem
--spacing-lg: 1.5rem
--spacing-xl: 2rem
--spacing-2xl: 3rem
--spacing-3xl: 4rem
--spacing-4xl: 6rem
```

### 🎬 Animation Keyframes
- `fadeUp` - Fade in with upward motion
- `fadeIn` - Simple fade in
- `slideInFromLeft` - Slide from left
- `slideInFromRight` - Slide from right
- `float` - Floating motion
- `glow` - Glowing pulse effect
- `pulse` - Pulse animation
- `bounce` - Bouncing motion
- `rotate` - Rotation effect
- `progressFill` - Progress bar fill

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm 7+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Running the Application

**Development Mode:**
```bash
npm run dev
```
Visit `http://localhost:8080/` in your browser.

**Production Build:**
```bash
npm run build
```
Optimized build files are output to the `dist/` directory.

## 📁 Project Structure

```
GYM_Sample/
├── src/
│   ├── components/
│   │   ├── gym/              # Main gym components
│   │   │   ├── Navigation.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ProgramsSection.jsx
│   │   │   ├── PricingSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── TrainersSection.jsx
│   │   │   ├── TestimonialsSection.jsx
│   │   │   ├── ContactSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── HeroBackgroundThree.jsx
│   │   └── ui/               # Reusable UI components
│   ├── styles/               # Component-specific CSS
│   │   ├── globals.css
│   │   ├── Navigation.css
│   │   ├── HeroSection.css
│   │   ├── AboutSection.css
│   │   ├── ProgramsSection.css
│   │   ├── PricingSection.css
│   │   ├── StatsSection.css
│   │   ├── TrainersSection.css
│   │   ├── TestimonialsSection.css
│   │   ├── ContactSection.css
│   │   └── Footer.css
│   ├── hooks/                # Custom React hooks
│   │   ├── useScrollAnimation.js
│   │   ├── use-mobile.jsx
│   │   └── use-toast.js
│   ├── lib/                  # Utility functions
│   │   └── utils.js
│   ├── pages/                # Page components
│   │   ├── Index.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── vite-env.d.ts
├── public/
│   └── robots.txt
├── package.json
├── vite.config.js
├── tailwind.config.js         # (Removed - using vanilla CSS)
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json
├── components.json
└── README.md
```

## 🎯 Key Features in Detail

### Three.js 3D Hero Background
The `HeroBackgroundThree.jsx` component creates:
- 300 animated particles with physics
- Geometric 3D shapes (box, sphere, octahedron)
- Wireframe rendering with transparency
- Real-time animation loop
- Responsive canvas sizing

### GSAP Animations
- Smooth scroll-triggered animations
- Parallax scrolling effects
- Counter animations with easing
- Sequential stagger animations
- Timeline-based complex animations

### Responsive Grid System
```css
/* Automatically responsive grids */
display: grid;
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
gap: 2rem;
```

### CSS Custom Properties
All colors, spacing, and sizing use CSS variables for easy theming:
```javascript
// Change colors globally
document.documentElement.style.setProperty('--primary', '#new-color');
```

## 🔧 Development

### Adding New Sections
1. Create JSX component in `src/components/gym/`
2. Create corresponding CSS file in `src/styles/`
3. Import CSS in `src/index.css`
4. Add component to `src/pages/Index.jsx`

### Customizing Colors
Edit CSS custom properties in `src/styles/globals.css`:
```css
:root {
  --primary: #ef4444;
  --accent: #f97316;
  /* ... more variables */
}
```

### Adding GSAP Animations
Use the `useScrollAnimation` hook for scroll-triggered animations:
```jsx
import { useParallax } from '@/hooks/useScrollAnimation.js';

const MyComponent = () => {
  const scrollY = useParallax();
  // Use scrollY for parallax calculations
};
```

## 📊 Performance Optimizations

- **Code Splitting**: Lazy loading of routes
- **CSS Optimization**: Purged unused styles
- **Image Optimization**: Responsive images with srcset
- **Bundle Size**: Minified and gzipped (8.44 kB gzip CSS + 233.3 kB gzip JS)
- **Three.js Optimization**: Efficient geometry and material reuse

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome for Android

## 📦 Dependencies

### Core
- `react@^18.2.0` - UI library
- `react-dom@^18.2.0` - React DOM
- `react-router-dom@^6.14.0` - Routing

### Animations & 3D
- `gsap@^3.12.0` - Animation library
- `three@^r128` - 3D graphics
- `lucide-react@^0.263.1` - Icons

### Development
- `vite@^5.4.19` - Build tool
- `@vitejs/plugin-react@^4.0.3` - React plugin
- `tailwindcss@^3.3.0` - CSS utilities (available for extending)
- `postcss@^8.4.27` - CSS processing
- `autoprefixer@^10.4.14` - Vendor prefixes

## 🐛 Troubleshooting

### Dev server not starting
```bash
# Clear node modules and reinstall
rm -r node_modules
npm install
npm run dev
```

### Build fails with CSS errors
```bash
# Ensure all imports are correct in src/index.css
# Verify all component CSS files exist in src/styles/
npm run build
```

### Three.js not rendering
- Check browser console for WebGL errors
- Ensure your GPU supports WebGL
- Try updating your browser

## 📝 License

This project is open-source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Built with ❤️ using React, GSAP, and Three.js**
