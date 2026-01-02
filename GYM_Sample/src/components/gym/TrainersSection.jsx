import { useScrollAnimation } from '@/hooks/useScrollAnimation.js';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Steel',
    role: 'Head Strength Coach',
    specialization: 'Powerlifting & Olympic Lifting',
    initials: 'MS',
  },
  {
    name: 'Sarah Phoenix',
    role: 'CrossFit Lead',
    specialization: 'HIIT & Functional Training',
    initials: 'SP',
  },
  {
    name: 'David Chen',
    role: 'Nutrition Expert',
    specialization: 'Body Transformation',
    initials: 'DC',
  },
  {
    name: 'Elena Rivera',
    role: 'Yoga & Recovery',
    specialization: 'Flexibility & Mindfulness',
    initials: 'ER',
  },
];

export const TrainersSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="trainers" className="relative py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p
            className={`text-primary font-semibold tracking-wider uppercase mb-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Expert Team
          </p>
          <h2
            className={`font-display text-5xl md:text-6xl leading-tight mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            MEET YOUR{' '}
            <span className="text-gradient">COACHES</span>
          </h2>
          <p
            className={`text-muted-foreground text-lg transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Our certified trainers bring years of experience and passion to help you 
            achieve your fitness goals.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl bg-card border border-border transition-all duration-500 group-hover:border-primary/50 group-hover:-translate-y-3">
                {/* Image placeholder with gradient */}
                <div className="relative aspect-[3/4] bg-gradient-to-br from-secondary to-muted overflow-hidden">
                  {/* Initials placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-8xl text-muted-foreground/20">
                      {trainer.initials}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
                    <div className="flex gap-4">
                      {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                        <a
                          key={i}
                          href="#"
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all duration-300 translate-y-4 group-hover:translate-y-0"
                          style={{ transitionDelay: `${i * 100}ms` }}
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 text-center">
                  <h3 className="font-display text-2xl mb-1 group-hover:text-primary transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-primary text-sm font-semibold mb-2">{trainer.role}</p>
                  <p className="text-muted-foreground text-sm">{trainer.specialization}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
