import { useScrollAnimation } from '@/hooks/useScrollAnimation.js';
import { useEffect, useState } from 'react';
import { Users, Trophy, Clock, Dumbbell } from 'lucide-react';

const stats = [
  { icon: Users, value: 5000, suffix: '+', label: 'Active Members' },
  { icon: Trophy, value: 150, suffix: '+', label: 'Awards Won' },
  { icon: Clock, value: 15, suffix: '', label: 'Years Experience' },
  { icon: Dumbbell, value: 50, suffix: '+', label: 'Expert Trainers' },
];

const Counter = ({ target, isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return <span>{count}</span>;
};

export const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section className="relative py-20 bg-card overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, hsl(var(--primary)) 0, hsl(var(--primary)) 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center group ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="font-display text-5xl md:text-6xl text-foreground mb-2">
                <Counter target={stat.value} isVisible={isVisible} />
                <span className="text-primary">{stat.suffix}</span>
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
