# CSS Custom Properties Reference

## Complete List of CSS Variables

All CSS custom properties are defined in `src/styles/globals.css` and can be used throughout the project.

---

## 🎨 Color Variables

### Primary Colors
```css
--primary: #ef4444;          /* Main brand red */
--primary-rgb: 239, 68, 68;  /* RGB version for transparency */
```

### Secondary Colors
```css
--secondary: #1f2937;        /* Dark gray for secondary elements */
--accent: #f97316;           /* Orange accent color */
```

### Semantic Colors
```css
--background: #0f172a;       /* Page background (dark blue) */
--foreground: #f8fafc;       /* Text foreground (light) */
--card: #1e293b;             /* Card backgrounds (dark slate) */
--destructive: #dc2626;      /* Danger/error color */
```

### Neutral Colors
```css
--border: #334155;           /* Border colors */
--muted: #64748b;            /* Muted backgrounds */
--muted-foreground: #94a3b8; /* Muted text */
```

---

## 📏 Spacing System

### Incremental Spacing
```css
--spacing-xs: 0.25rem;    /* 4px */
--spacing-sm: 0.5rem;     /* 8px */
--spacing-md: 1rem;       /* 16px */
--spacing-lg: 1.5rem;     /* 24px */
--spacing-xl: 2rem;       /* 32px */
--spacing-2xl: 3rem;      /* 48px */
--spacing-3xl: 4rem;      /* 64px */
--spacing-4xl: 6rem;      /* 96px */
```

**Usage:**
```css
.component {
  margin: var(--spacing-md);
  padding: var(--spacing-lg);
  gap: var(--spacing-sm);
}
```

---

## 🔤 Typography

### Font Families
```css
--font-family-display: "Bebas Neue", sans-serif;  /* Headings */
--font-family-base: "Inter", sans-serif;          /* Body text */
```

### Font Weights
```css
--font-weight-light: 300;       /* Light */
--font-weight-normal: 400;      /* Regular */
--font-weight-medium: 500;      /* Medium */
--font-weight-semibold: 600;    /* Semibold */
--font-weight-bold: 700;        /* Bold */
```

**Usage:**
```css
h1 {
  font-family: var(--font-family-display);
  font-weight: var(--font-weight-bold);
}

p {
  font-family: var(--font-family-base);
  font-weight: var(--font-weight-normal);
}
```

---

## 🔲 Border Radius

### Radius Levels
```css
--radius-sm: 0.375rem;    /* 6px - Small corners */
--radius-md: 0.5rem;      /* 8px - Default corners */
--radius-lg: 0.75rem;     /* 12px - Large corners */
--radius-xl: 1rem;        /* 16px - Extra large corners */
--radius-2xl: 1.5rem;     /* 24px - Huge corners */
```

**Usage:**
```css
.button {
  border-radius: var(--radius-md);
}

.card {
  border-radius: var(--radius-lg);
}

.rounded-pill {
  border-radius: var(--radius-2xl);
}
```

---

## ⏱️ Transition/Animation Timing

### Transition Durations
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);   /* Quick */
--transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);   /* Normal */
--transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);   /* Slow */
```

**Usage:**
```css
button {
  transition: all var(--transition-fast);
}

.fade-transition {
  transition: opacity var(--transition-base);
}

.slide-transition {
  transition: transform var(--transition-slow);
}
```

---

## 🌈 Gradient Variables

### Predefined Gradients
```css
--gradient-primary: linear-gradient(135deg, hsl(0 100% 50%), hsl(38 100% 50%));
--gradient-dark: linear-gradient(180deg, hsl(0 0% 4%), hsl(0 0% 8%));
```

**Usage:**
```css
.gradient-bg {
  background: var(--gradient-primary);
}

.gradient-text {
  background: var(--gradient-primary);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## ✨ Shadow Variables

### Glow Effects
```css
--shadow-glow: 0 0 60px hsl(0 100% 50% / 0.3);     /* Red glow */
--shadow-accent: 0 0 40px hsl(38 100% 50% / 0.2);  /* Orange glow */
```

**Usage:**
```css
.glowing-button {
  box-shadow: var(--shadow-glow);
}

.accent-glow {
  box-shadow: var(--shadow-accent);
}
```

---

## 📋 Complete Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--primary` | #ef4444 | Main CTA, links, accents |
| `--accent` | #f97316 | Secondary highlights |
| `--secondary` | #1f2937 | Secondary elements |
| `--background` | #0f172a | Page background |
| `--foreground` | #f8fafc | Main text color |
| `--card` | #1e293b | Card backgrounds |
| `--border` | #334155 | Borders, dividers |
| `--muted` | #64748b | Muted backgrounds |
| `--muted-foreground` | #94a3b8 | Muted text |
| `--destructive` | #dc2626 | Errors, dangerous actions |

---

## 🎯 Using Variables in Components

### React/JSX Example
```jsx
<div style={{
  padding: 'var(--spacing-lg)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--card)',
  color: 'var(--foreground)',
  transition: 'all var(--transition-base)'
}}>
  Component using CSS variables
</div>
```

### CSS Example
```css
.custom-component {
  padding: var(--spacing-lg);
  margin: var(--spacing-md);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--card);
  color: var(--foreground);
  font-family: var(--font-family-base);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-base);
}

.custom-component:hover {
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}
```

---

## 🌗 Creating a Theme

### Light Theme Variables
```css
:root {
  --background: #ffffff;
  --foreground: #000000;
  --card: #f5f5f5;
  --border: #e0e0e0;
  --muted: #d0d0d0;
  --muted-foreground: #666666;
}
```

### Dark Theme Variables (Current)
```css
:root {
  --background: #0f172a;
  --foreground: #f8fafc;
  --card: #1e293b;
  --border: #334155;
  --muted: #64748b;
  --muted-foreground: #94a3b8;
}
```

### Switch Themes with JavaScript
```javascript
// Light mode
document.documentElement.style.setProperty('--background', '#ffffff');
document.documentElement.style.setProperty('--foreground', '#000000');
// ... set other colors

// Or use CSS class
document.documentElement.classList.toggle('light-mode');
```

---

## 🔄 Fallback Values

### Safe Usage with Fallbacks
```css
.component {
  color: var(--foreground, #f8fafc);
  background: var(--card, #1e293b);
  padding: var(--spacing-md, 1rem);
}
```

---

## 📐 Responsive Spacing

### Mobile-First Spacing
```css
/* Mobile */
.container {
  padding: var(--spacing-sm);
}

/* Tablets */
@media (min-width: 768px) {
  .container {
    padding: var(--spacing-md);
  }
}

/* Desktops */
@media (min-width: 1024px) {
  .container {
    padding: var(--spacing-lg);
  }
}
```

---

## 🎨 Variable Inheritance

### Parent-Child Inheritance
```css
.parent {
  --primary-brightness: 100%;
}

.child {
  color: hsl(0 100% var(--primary-brightness));
}

.child.dim {
  --primary-brightness: 50%;
}
```

---

## 📊 HSL vs Hex Colors

### Why HSL?
The project uses HSL (Hue, Saturation, Lightness) in some places for easy color manipulation:

```css
/* Hex - Hard to adjust */
color: #ef4444;

/* HSL - Easy to adjust */
color: hsl(0 100% 50%);

/* With alpha transparency */
box-shadow: 0 0 60px hsl(0 100% 50% / 0.3);
```

---

## 🚀 Performance Tips

### Use Variables for Consistency
✅ **Good** - Single source of truth
```css
.button {
  background: var(--primary);
  border-radius: var(--radius-md);
}
```

❌ **Avoid** - Hard-coded values
```css
.button {
  background: #ef4444;
  border-radius: 8px;
}
```

### Minimize Variable Lookups
✅ **Good** - Direct variable use
```css
transition: all var(--transition-base);
```

❌ **Avoid** - Multiple variable lookups
```css
transition: color var(--transition-base), 
            background var(--transition-base),
            border var(--transition-base);
```

---

## 📝 Quick Reference Card

```
COLORS:
  Primary:    var(--primary)                #ef4444
  Accent:     var(--accent)                 #f97316
  Background: var(--background)             #0f172a
  Text:       var(--foreground)             #f8fafc

SPACING:
  Small:  var(--spacing-sm)    0.5rem (8px)
  Med:    var(--spacing-md)    1rem   (16px)
  Large:  var(--spacing-lg)    1.5rem (24px)

RADIUS:
  Small:  var(--radius-sm)     6px
  Med:    var(--radius-md)     8px
  Large:  var(--radius-lg)     12px

FONTS:
  Display: var(--font-family-display)  Bebas Neue
  Body:    var(--font-family-base)     Inter
  Bold:    var(--font-weight-bold)     700

ANIMATION:
  Fast:    var(--transition-fast)      150ms
  Normal:  var(--transition-base)      300ms
  Slow:    var(--transition-slow)      500ms
```

---

## 🎯 Best Practices

1. **Always use variables** - Don't hard-code colors or spacing
2. **Name consistently** - Follow the naming pattern
3. **Group related variables** - Keep colors together, spacing together
4. **Document custom variables** - Add comments for new variables
5. **Use CSS variables for theming** - Easy to implement dark/light modes
6. **Provide fallbacks** - Use `var(name, fallback)` for safety

---

**All variables are defined in `src/styles/globals.css` and available globally throughout the project!**
