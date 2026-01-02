import { useScrollAnimation } from '@/hooks/useScrollAnimation.js';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'James Mitchell',
    role: 'Member for 2 years',
    content: 'Iron Forge completely transformed my fitness journey. The trainers are exceptional and the community keeps me motivated every single day.',
    rating: 5,
    initials: 'JM',
  },
  {
    name: 'Amanda Foster',
    role: 'Member for 1 year',
    content: 'Best gym I\'ve ever been to! The equipment is top-notch and the atmosphere is incredibly motivating. Lost 30 pounds in 6 months!',
    rating: 5,
    initials: 'AF',
  },
  {
    name: 'Robert Kim',
    role: 'Member for 3 years',
    content: 'The personal training here is world-class. My trainer pushed me to achieve goals I never thought possible. Highly recommend!',
    rating: 5,
    initials: 'RK',
  },
];

export const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p
            className={`text-primary font-semibold tracking-wider uppercase mb-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Testimonials
          </p>
          <h2
            className={`font-display text-5xl md:text-6xl leading-tight mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            SUCCESS{' '}
            <span className="text-gradient">STORIES</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
              }`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              <div className="relative bg-card border border-border rounded-2xl p-8 h-full transition-all duration-500 hover:border-primary/30 hover:-translate-y-2">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/80 leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="font-display text-lg text-white">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Motivational Quote */}
        <div
          className={`text-center mt-20 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          <p className="font-display text-3xl md:text-4xl text-muted-foreground/50">
            "THE ONLY BAD WORKOUT IS THE ONE THAT{' '}
            <span className="text-gradient">DIDN'T HAPPEN</span>"
          </p>
        </div>
      </div>
    </section>
  );
};
