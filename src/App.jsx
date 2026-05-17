import { AboutSection } from './components/AboutSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { EventsSection } from './components/EventsSection.jsx';
import { Footer } from './components/Footer.jsx';
import { GallerySection } from './components/GallerySection.jsx';
import { Hero } from './components/Hero.jsx';
import { MenuSection } from './components/MenuSection.jsx';
import { Navbar } from './components/Navbar.jsx';

export default function App() {
  return (
    <div className="min-h-dvh bg-brand-cream text-brand-burgundy-dark">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <EventsSection />
        <GallerySection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
