# CSS Animations & Utilities Guide

## 🎬 Available Animations

All animations are defined in `src/styles/globals.css` and can be used throughout the project.

### 1. **fadeUp** - Fade In with Upward Motion
```css
animation: fadeUp 0.6s ease-out forwards;
```
**Characteristics**:
- Starts from `opacity: 0; transform: translateY(20px);`
- Ends at `opacity: 1; transform: translateY(0);`
- Duration: 0.6s
- Easing: ease-out
- Perfect for: Text, cards, elements on scroll

**Usage**:
```jsx
<div className="animate-fade-up">Content</div>
```

---

### 2. **fadeIn** - Simple Fade In
```css
animation: fadeIn 0.8s ease-in-out forwards;
```
**Characteristics**:
- Simple opacity transition from 0 to 1
- Duration: 0.8s
- Easing: ease-in-out
- Perfect for: Background elements, overlays

---

### 3. **slideInFromLeft** - Slide from Left with Fade
```css
animation: slideInFromLeft 0.8s ease-out forwards;
```
**Characteristics**:
- Starts from `translateX(-30px); opacity: 0;`
- Ends at `translateX(0); opacity: 1;`
- Duration: 0.8s
- Easing: ease-out
- Perfect for: Menu items, navigation, lists

---

### 4. **slideInFromRight** - Slide from Right with Fade
```css
animation: slideInFromRight 0.8s ease-out forwards;
```
**Characteristics**:
- Starts from `translateX(30px); opacity: 0;`
- Ends at `translateX(0); opacity: 1;`
- Duration: 0.8s
- Easing: ease-out
- Perfect for: Images, content blocks

---

### 5. **float** - Gentle Floating Motion
```css
animation: float 3s ease-in-out infinite;
```
**Characteristics**:
- Oscillates between `translateY(-10px)` and `translateY(10px)`
- Duration: 3s (continuous)
- Easing: ease-in-out
- Infinite loop
- Perfect for: Scroll indicators, hover elements, icons

---

### 6. **glow** - Glowing Pulse Effect
```css
animation: glow 2s ease-in-out infinite;
```
**Characteristics**:
- Pulses shadow: `0 0 20px rgba(239, 68, 68, 0.5)` to `0 0 40px rgba(239, 68, 68, 0.8)`
- Duration: 2s
- Easing: ease-in-out
- Infinite loop
- Perfect for: CTA buttons, highlight elements

---

### 7. **pulse** - Opacity Pulse
```css
animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```
**Characteristics**:
- Oscillates opacity: 1 → 0.5 → 1
- Duration: 2s
- Easing: cubic-bezier(0.4, 0, 0.6, 1)
- Infinite loop
- Perfect for: Loading indicators, subtle highlights

---

### 8. **bounce** - Bouncing Motion
```css
animation: bounce 1s ease-in-out infinite;
```
**Characteristics**:
- Oscillates between `translateY(-10px)` and `translateY(0)`
- Duration: 1s
- Easing: ease-in-out
- Infinite loop
- Perfect for: Scroll indicators, call-to-action

---

### 9. **rotate** - Rotation Animation
```css
animation: rotate 20s linear infinite;
```
**Characteristics**:
- Rotates 360 degrees continuously
- Duration: 20s
- Easing: linear
- Infinite loop
- Perfect for: Decorative elements, loaders

---

## 📦 Animation Utility Classes

Use these predefined classes in your JSX:

### Fade Animations
```jsx
<div className="animate-fade-up">Fades in and moves up</div>
<div className="animate-fade-in">Simple fade in</div>
```

### Slide Animations
```jsx
<div className="animate-slide-in-left">Slides in from left</div>
<div className="animate-slide-in-right">Slides in from right</div>
```

### Motion Animations
```jsx
<div className="animate-float">Floating motion</div>
<div className="animate-bounce">Bouncing motion</div>
<div className="animate-rotate">Rotating</div>
```

### Glow Effects
```jsx
<button className="animate-glow">Glowing button</button>
<div className="animate-pulse-glow">Pulsing glow</div>
```

---

## 🎨 Color Animations

### Gradient Text
```jsx
<h1 className="text-gradient">
  This text has a gradient color
</h1>
```
Creates a gradient from primary to accent color.

### Glow Effects
```jsx
<button className="glow-primary">Glowing button</button>
<div className="glow-accent">Accent glow</div>
```

---

## ⏱️ Animation Timing

### Duration Variables
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
```

### Usage
```jsx
<div style={{ transition: 'all var(--transition-fast)' }}>
  Fast transition
</div>
```

---

## 🎬 GSAP Animations

Animations can be enhanced with GSAP for more control:

### Scroll Triggers
```jsx
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.to('.element', {
  scrollTrigger: {
    trigger: '.element',
    start: 'top center',
    end: 'bottom center',
    markers: true
  },
  duration: 1,
  x: 100,
  opacity: 1
});
```

### Timeline Animations
```jsx
const tl = gsap.timeline();

tl.to('.element1', { duration: 1, opacity: 1 })
  .to('.element2', { duration: 1, x: 100 }, '-=0.5')
  .to('.element3', { duration: 1, rotation: 360 });
```

---

## 🎯 Animation Best Practices

### 1. **Stagger Animations**
```jsx
<div>
  {items.map((item, i) => (
    <div 
      key={i}
      style={{ animationDelay: `${i * 0.1}s` }}
      className="animate-fade-up"
    >
      {item}
    </div>
  ))}
</div>
```

### 2. **Conditional Animations**
```jsx
<div 
  className={`transition ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
>
  Content
</div>
```

### 3. **Hover Animations**
```css
.element:hover {
  animation: bounce 0.6s ease-out;
}
```

### 4. **Performance Optimization**
- Use `transform` and `opacity` for animations (GPU accelerated)
- Avoid animating `width`, `height`, or `left`, `right`
- Use `will-change` CSS property for heavy animations

```css
.animated-element {
  will-change: transform, opacity;
  animation: fadeUp 0.6s ease-out;
}
```

---

## 📊 Animation Timing Functions

### Easing Options Available
```css
/* Standard */
ease
ease-in
ease-out
ease-in-out
linear

/* Cubic Bezier */
cubic-bezier(0.4, 0, 0.2, 1)
cubic-bezier(0.34, 1.56, 0.64, 1) /* elastic */
```

### Choosing the Right Easing
- **ease-out**: Entering animations (fade in, slide in)
- **ease-in-out**: Floating, hovering animations
- **linear**: Continuous rotations, loops
- **cubic-bezier**: Custom easing for unique effects

---

## 🔧 Custom Animation Example

### Create a New Animation
Add to `src/styles/globals.css`:

```css
@keyframes customAnimation {
  0% {
    opacity: 0;
    transform: translateY(-20px) scale(0.9);
  }
  50% {
    opacity: 1;
    transform: translateY(-10px) scale(1);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-custom {
  animation: customAnimation 0.6s ease-out forwards;
}
```

### Use in JSX
```jsx
<div className="animate-custom">Custom animation</div>
```

---

## 📱 Responsive Animations

Disable animations on mobile for better performance:

```css
@media (max-width: 768px) {
  .animate-fade-up,
  .animate-slide-in-left,
  .animate-slide-in-right {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
```

---

## 🎯 Common Animation Patterns

### 1. Sequential Card Animations
```jsx
<div className="card-grid">
  {cards.map((card, i) => (
    <div 
      key={i}
      className="animate-fade-up"
      style={{ animationDelay: `${i * 150}ms` }}
    >
      {card.content}
    </div>
  ))}
</div>
```

### 2. Hover Effects
```css
.button {
  transition: all var(--transition-base);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(239, 68, 68, 0.3);
}
```

### 3. Scroll-Triggered Reveals
```jsx
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
        }
      });
    },
    { threshold: 0.1 }
  );

  return () => observer.disconnect();
}, []);
```

---

## 🚀 Performance Tips

1. **Use `will-change` sparingly**
   ```css
   .animated {
     will-change: transform, opacity;
   }
   ```

2. **Prefer transform over position**
   ```css
   /* Good - GPU accelerated */
   transform: translateX(100px);
   
   /* Avoid - repaints */
   left: 100px;
   ```

3. **Batch animations**
   ```jsx
   // Use stagger delays
   animationDelay: `${index * 100}ms`
   ```

4. **Reduce animations on mobile**
   - Shorter durations
   - Smaller movements
   - Disable heavy 3D transforms

---

## 📚 Additional Resources

- **MDN CSS Animations**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation
- **GSAP Docs**: https://greensock.com/gsap/
- **Easing Functions**: https://easings.net/

---

**All animations are GPU-accelerated and optimized for 60 FPS performance.**
