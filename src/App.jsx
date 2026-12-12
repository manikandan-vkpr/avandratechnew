import React, { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import WhyChooseUs from './sections/WhyChooseUs';
import Projects from './sections/Projects';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { scrollToSection } from './utils/scrollToSection';

const SECTION_IDS = ['home', 'about', 'services', 'projects', 'contact'];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      requestAnimationFrame(() => scrollToSection(hash, true));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#33475B]">
      <Header activeSection={activeSection} />

      <main className="flex-1">
        <Hero />
        <About />
        <Services onSelectService={setSelectedService} />
        <WhyChooseUs />
        <Projects />
        <Testimonials />
        <Contact selectedService={selectedService} />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}
