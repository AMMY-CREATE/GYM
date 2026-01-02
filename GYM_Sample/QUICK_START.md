# Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```
This installs all required packages:
- React 18+
- Vite build tool
- GSAP animation library
- Three.js 3D graphics
- Lucide React icons

### Step 2: Start Development Server
```bash
npm run dev
```

**Output:**
```
VITE v5.4.19 ready in 394 ms

➜  Local:   http://localhost:8080/
➜  Network: http://192.168.x.x:8080/
```

### Step 3: Open in Browser
Visit `http://localhost:8080/` to see the website!

---

## 📝 Making Your First Change

### Change the Primary Color

Edit `src/styles/globals.css`:

```css
:root {
  --primary: #ef4444;  /* Change this to your color */
  --accent: #f97316;   /* Or change the accent */
}
```

The website updates automatically! ⚡

### Change the Gym Name

Edit `src/components/gym/Navigation.jsx`:

```jsx
<span className="navbar-brand">
  YOUR GYM <span className="navbar-brand-accent">NAME</span>
</span>
```

---

## 🎨 Update Content

### Edit Hero Section Text

File: `src/components/gym/HeroSection.jsx`

```jsx
<p className="hero-subtitle">Transform Your Body</p>

<h1 className="hero-title">
  <span>YOUR TITLE</span>
  <span>HERE</span>
</h1>

<p className="hero-description">
  Your description text...
</p>
```

### Edit About Section

File: `src/components/gym/AboutSection.jsx`

```jsx
<h2>Your Heading</h2>
<p>Your content...</p>
```

---

## 📦 Build for Production

```bash
npm run build
```

Creates optimized files in `dist/` folder ready to deploy!

**Output:**
```
dist/index.html                1.13 kB
dist/assets/index-*.css       50.26 kB
dist/assets/index-*.js       837.78 kB
```

---

## 🎨 Styling Guide

### Using CSS Classes

All components use CSS classes defined in `src/styles/`:

```jsx
<div className="hero">
  <div className="hero-content">
    <h1 className="hero-title">Title</h1>
    <p className="hero-description">Description</p>
    <button className="hero-cta primary">Button</button>
  </div>
</div>
```

### CSS Variables

Change colors, spacing, fonts globally:

```css
:root {
  --primary: #ef4444;
  --secondary: #1f2937;
  --accent: #f97316;
  --background: #0f172a;
  --foreground: #f8fafc;
  --card: #1e293b;
  --border: #334155;
  --muted: #64748b;
  --muted-foreground: #94a3b8;
}
```

### Responsive Design

Mobile-first breakpoints:

```css
/* Mobile first (0px+) */
.container { width: 100%; }

/* Small tablets (480px+) */
@media (min-width: 480px) { ... }

/* Tablets (768px+) */
@media (min-width: 768px) { ... }

/* Desktops (1024px+) */
@media (min-width: 1024px) { ... }
```

---

## 🎬 Adding Animations

### Pre-built Animation Classes

Use any of these classes:

```jsx
<div className="animate-fade-up">Fades in and moves up</div>
<div className="animate-slide-in-left">Slides in from left</div>
<div className="animate-float">Floating motion</div>
<div className="animate-bounce">Bouncing</div>
<button className="glow-primary">Glowing button</button>
```

### Add Animation Delay

```jsx
<div 
  className="animate-fade-up"
  style={{ animationDelay: '0.1s' }}
>
  Content with delay
</div>
```

### Stagger Multiple Elements

```jsx
{items.map((item, i) => (
  <div 
    key={i}
    className="animate-fade-up"
    style={{ animationDelay: `${i * 0.1}s` }}
  >
    {item}
  </div>
))}
```

---

## 🔧 File Organization

### Important Files to Know

```
src/
├── components/gym/          👈 Main section components
│   ├── Navigation.jsx
│   ├── HeroSection.jsx
│   ├── AboutSection.jsx
│   └── ...
├── styles/                   👈 CSS files
│   ├── globals.css          (Variables, animations)
│   ├── Navigation.css
│   ├── HeroSection.css
│   └── ...
├── App.jsx                   👈 Main app component
├── main.jsx                  👈 Entry point
└── index.css                 👈 Main imports
```

---

## 🚨 Troubleshooting

### Dev server won't start
```bash
# Kill any process using port 8080
# Then try again
npm run dev
```

### Changes not showing
- Save the file (Ctrl+S or Cmd+S)
- Check browser console for errors (F12)
- Hard refresh page (Ctrl+Shift+R)

### CSS not applying
- Check if CSS file is imported in `src/index.css`
- Verify class name matches exactly
- Check for typos in component

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Learn More

### Project Documentation
- **PROJECT_OVERVIEW.md** - Full feature overview
- **IMPLEMENTATION_SUMMARY.md** - What was built
- **ANIMATIONS_GUIDE.md** - All animations explained

### External Resources
- **React Docs**: https://react.dev/
- **Vite Guide**: https://vitejs.dev/guide/
- **CSS Guide**: https://developer.mozilla.org/en-US/docs/Web/CSS/
- **GSAP Docs**: https://greensock.com/gsap/
- **Three.js Docs**: https://threejs.org/docs/

---

## 💡 Pro Tips

### Keyboard Shortcuts in Dev Server
When dev server is running, press:
- `r` + Enter - Restart server
- `o` + Enter - Open in browser
- `c` + Enter - Clear console
- `q` + Enter - Quit server
- `h` + Enter - Show help

### Fast CSS Changes
Edit any CSS file in `src/styles/` and save. The page updates instantly! ⚡

### Debug React Components
Install React DevTools browser extension for advanced debugging.

### Performance Monitoring
Open browser DevTools (F12) > Performance tab to monitor animations.

---

## 🎯 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Visit `http://localhost:8080/`
4. ✅ Make a small CSS change
5. ✅ Edit component content
6. ✅ Build for production with `npm run build`
7. ✅ Deploy to hosting!

---

## 🆘 Need Help?

### Common Issues

**Q: Port 8080 already in use?**  
A: Change port in `vite.config.js`:
```js
export default {
  server: {
    port: 3000  // Change to any available port
  }
}
```

**Q: Want to use custom fonts?**  
A: Update fonts.googleapis.com import in `src/index.css`

**Q: Need dark mode?**  
A: Add CSS custom properties rule for `.dark` class in `globals.css`

**Q: How to add a new section?**  
A: 
1. Create component in `src/components/gym/NewSection.jsx`
2. Create CSS in `src/styles/NewSection.css`
3. Import in `src/index.css`
4. Add component to `src/pages/Index.jsx`

---

## 📊 Project Stats

- **Lines of CSS**: 2,500+
- **Components**: 10 main sections
- **Animations**: 9 keyframe animations
- **CSS Variables**: 40+ custom properties
- **Build Time**: ~5 seconds
- **Bundle Size**: 8.44 KB (CSS gzip) + 233.3 KB (JS gzip)

---

**You're all set! Happy coding! 🚀**

For detailed information, check out **PROJECT_OVERVIEW.md**
