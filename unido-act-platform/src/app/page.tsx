import HeroSection from '@/components/landing/HeroSection';
import ImpactSection from '@/components/landing/ImpactSection';
import PillarsSection from '@/components/landing/PillarsSection';
import RegionalSection from '@/components/landing/RegionalSection';
import NewsSection from '@/components/landing/NewsSection';
import PressSection from '@/components/landing/PressSection';
import ContactSection from '@/components/landing/ContactSection';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      <ImpactSection />
      <PillarsSection />
      <RegionalSection />
      <NewsSection />
      <PressSection />
      <ContactSection />
    </main>
  );
}
