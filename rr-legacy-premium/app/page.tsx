import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { OperatingModelSection } from '@/components/sections/OperatingModelSection';
import { FlagshipInitiativesSection } from '@/components/sections/FlagshipInitiativesSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ClosingCTASection } from '@/components/sections/ClosingCTASection';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-obsidian">
        <Navbar />
        <main>
          <HeroSection />
          <OperatingModelSection />
          <FlagshipInitiativesSection />
          <PhilosophySection />
          <ClosingCTASection />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
