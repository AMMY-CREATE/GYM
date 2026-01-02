import { useScrollAnimation } from '@/hooks/useScrollAnimation.js';
import { Button } from '@/components/ui/button.jsx';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: 'month',
    description: 'Perfect for beginners',
    features: [
      'Access to gym floor',
      'Basic equipment use',
      'Locker room access',
      '2 group classes/week',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: 59,
    period: 'month',
    description: 'Most popular choice',
    features: [
      'Everything in Starter',
      'Unlimited group classes',
      'Personal training (2x/month)',
      'Nutrition consultation',
      'Sauna & recovery zone',
      'Guest passes (2/month)',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: 99,
    period: 'month',
    description: 'For serious athletes',
    features: [
      'Everything in Pro',
      'Unlimited personal training',
      'Priority class booking',
      'Custom meal plans',
      '24/7 VIP access',
      'Exclusive member events',
      'Free merchandise',
    ],
    popular: false,
  },
];

export const PricingSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="pricing" className="relative py-32 bg-card overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p
            className={`text-primary font-semibold tracking-wider uppercase mb-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Membership Plans
          </p>
          <h2
            className={`font-display text-5xl md:text-6xl leading-tight mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            CHOOSE YOUR{' '}
            <span className="text-gradient">PLAN</span>
          </h2>
          <p
            className={`text-muted-foreground text-lg transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
            }`}
          >
            Flexible membership options designed to fit your lifestyle and goals. 
            No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1 bg-gradient-to-r from-primary to-accent px-4 py-1 rounded-full text-sm font-semibold text-white">
                    <Star className="w-4 h-4 fill-current" />
                    Best Value
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`h-full rounded-2xl p-8 transition-all duration-500 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-primary/20 to-accent/10 border-2 border-primary scale-105 shadow-2xl'
                    : 'bg-background border border-border hover:border-primary/30'
                } group-hover:-translate-y-2`}
              >
                {/* Plan name */}
                <h3 className="font-display text-3xl mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-display text-gradient">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full font-semibold py-6 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground glow-primary'
                      : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground hover:border-primary'
                  }`}
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
