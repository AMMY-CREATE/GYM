import { Navigation } from '@/components/gym/Navigation.jsx';
import { HeroSection } from '@/components/gym/HeroSection.jsx';
import { StatsSection } from '@/components/gym/StatsSection.jsx';
import { AboutSection } from '@/components/gym/AboutSection.jsx';
import { ProgramsSection } from '@/components/gym/ProgramsSection.jsx';
import { TrainersSection } from '@/components/gym/TrainersSection.jsx';
import { PricingSection } from '@/components/gym/PricingSection.jsx';
import { TestimonialsSection } from '@/components/gym/TestimonialsSection.jsx';
import { ContactSection } from '@/components/gym/ContactSection.jsx';
import { Footer } from '@/components/gym/Footer.jsx';

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ProgramsSection />
      <TrainersSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
