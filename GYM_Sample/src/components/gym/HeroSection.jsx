import { useParallax } from '@/hooks/useScrollAnimation.js';
import { ArrowRight, Play } from 'lucide-react';
import { HeroBackgroundThree } from './HeroBackgroundThree.jsx';

export const HeroSection = () => {
  const scrollY = useParallax();

  return (
    <section id="home" className="hero">
      {/* Three.js Background */}
      <HeroBackgroundThree />

      {/* Static gradient background */}
      <div className="hero-bg" />

      {/* Content */}
      <div className="hero-content">
        <p className="hero-subtitle">Transform Your Body</p>

        <h1 className="hero-title">
          <span>FORGE YOUR</span>
          <span>LEGEND</span>
        </h1>

        <p className="hero-description">
          Unleash your potential at Iron Forge Gym. Where champions are built, 
          limits are broken, and legends are born.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta-group">
          <button className="hero-cta primary">
            Start Your Journey
            <ArrowRight size={20} />
          </button>
          <button className="hero-cta secondary">
            <Play size={20} />
            Watch Video
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator" style={{ opacity: Math.max(0, 1 - scrollY * 0.01) }}>
        <div className="scroll-wheel">
          <div className="scroll-dot" />
        </div>
      </div>
    </section>
  );
};
