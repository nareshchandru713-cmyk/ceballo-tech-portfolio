import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/hero/HeroSection';
import { ServiceMatrix } from '@/components/services/ServiceMatrix';
import { OperationalStrategy } from '@/components/timeline/OperationalStrategy';
import { StudioManifesto } from '@/components/manifesto/StudioManifesto';
import { ArchitecturalCTA } from '@/components/cta/ArchitecturalCTA';

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <HeroSection />
      <ServiceMatrix />
      <OperationalStrategy />
      <StudioManifesto />
      <ArchitecturalCTA />
      <Footer />
    </main>
  );
}
