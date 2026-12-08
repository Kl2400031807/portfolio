import { AboutSection } from '@/components/AboutSection';
import { EducationSection } from '@/components/EducationSection';
import { Footer } from '@/components/Footer';
import { FoundationalSections } from '@/components/FoundationalSections';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <FoundationalSections />
      </main>
      <Footer />
    </>
  );
}
