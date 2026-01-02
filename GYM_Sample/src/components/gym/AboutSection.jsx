import { useScrollAnimation, useParallax } from '@/hooks/useScrollAnimation.js';
import { CheckCircle } from 'lucide-react';

const features = [
  'State-of-the-art equipment',
  '24/7 gym access',
  'Personal training available',
  'Nutrition guidance included',
  'Group fitness classes',
  'Recovery zone & sauna',
];

export const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const scrollY = useParallax();

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Floating background elements */}
      <div
        className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${(scrollY - 800) * 0.1}px)` }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${(scrollY - 800) * -0.15}px)` }}
      />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: 3D Image Cards */}
          <div className="relative perspective-1000">
            <div
              className={`preserve-3d transition-all duration-1000 ${
                isVisible ? 'opacity-100' : 'opacity-0 translate-x-[-60px]'
              }`}
              style={{
                transform: isVisible
                  ? `rotateY(${Math.min((scrollY - 600) * 0.02, 10)}deg)`
                  : 'rotateY(-20deg)',
              }}
            >
              {/* Main image placeholder */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-card to-secondary aspect-[4/5] border border-border">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-display text-4xl text-primary">IF</span>
                    </div>
                    <p className="text-muted-foreground">Premium Gym Facility</p>
                  </div>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating stats card */}
              <div
                className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-6 shadow-2xl animate-float"
                style={{ animationDelay: '1s' }}
              >
                <p className="font-display text-4xl text-gradient">15+</p>
                <p className="text-muted-foreground text-sm">Years of Excellence</p>
              </div>

              {/* Second floating card */}
              <div
                className="absolute -top-4 -left-4 bg-primary text-primary-foreground rounded-xl p-4 shadow-xl animate-float"
                style={{ animationDelay: '0.5s' }}
              >
                <p className="font-display text-2xl">#1</p>
                <p className="text-xs">Rated Gym</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
              }`}
            >
              <p className="text-primary font-semibold tracking-wider uppercase mb-2">
                About Us
              </p>
              <h2 className="font-display text-5xl md:text-6xl leading-tight mb-6">
                MORE THAN JUST A{' '}
                <span className="text-gradient">GYM</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                At Iron Forge, we believe in building more than just muscles. We forge 
                champions through dedication, expert guidance, and a community that 
                pushes you to be your best. Our state-of-the-art facility combines 
                cutting-edge equipment with proven training methodologies.
              </p>
            </div>

            {/* Features grid */}
            <div
              className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
            >
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 group"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 transition-transform group-hover:scale-110" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
