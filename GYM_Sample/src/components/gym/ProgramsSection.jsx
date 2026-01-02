import { useScrollAnimation } from '@/hooks/useScrollAnimation.js';
import { Flame, Dumbbell, Users, Heart, Target, Zap } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build raw power with our comprehensive strength programs designed for all levels.',
    color: 'from-primary to-red-600',
  },
  {
    icon: Flame,
    title: 'Fat Loss',
    description: 'High-intensity workouts combined with nutrition plans for maximum fat burning.',
    color: 'from-accent to-orange-600',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'Energizing group sessions that make fitness fun and keep you motivated.',
    color: 'from-primary to-rose-600',
  },
  {
    icon: Heart,
    title: 'Cardio Zone',
    description: 'State-of-the-art cardio equipment with personalized heart rate training.',
    color: 'from-red-500 to-primary',
  },
  {
    icon: Target,
    title: 'Personal Training',
    description: 'One-on-one sessions with elite trainers tailored to your specific goals.',
    color: 'from-accent to-yellow-500',
  },
  {
    icon: Zap,
    title: 'CrossFit',
    description: 'High-intensity functional movements that build strength and endurance.',
    color: 'from-primary to-orange-500',
  },
];

export const ProgramsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="programs" className="relative py-32 bg-card overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p
            className={`text-primary font-semibold tracking-wider uppercase mb-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Our Programs
          </p>
          <h2
            className={`font-display text-5xl md:text-6xl leading-tight mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            TRAINING PROGRAMS{' '}
            <span className="text-gradient">DESIGNED FOR YOU</span>
          </h2>
          <p
            className={`text-muted-foreground text-lg transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            From beginners to elite athletes, our diverse range of programs caters to every 
            fitness goal and experience level.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`group relative bg-background border border-border rounded-2xl p-8 transition-all duration-500 hover:border-primary/50 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />

              {/* Icon */}
              <div
                className={`relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${program.color} mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
              >
                <program.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="relative font-display text-2xl mb-3 group-hover:text-primary transition-colors">
                {program.title}
              </h3>
              <p className="relative text-muted-foreground">
                {program.description}
              </p>

              {/* Arrow indicator */}
              <div className="relative mt-6 flex items-center text-primary opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <span className="text-sm font-semibold mr-2">Learn More</span>
                <span className="text-xl">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
