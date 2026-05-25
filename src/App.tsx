import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, Instagram, Play } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutAgent from './components/AboutAgent';
import Services from './components/Services';
import Regions from './components/Regions';
import PropertiesGallery from './components/PropertiesGallery';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AdminPanel, { recordCurrentVisit } from './components/AdminPanel';
import { Language } from './types';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('FR');
  const [activeSection, setActiveSection] = useState('accueil');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Search filter states managed at parent level to bridge Hero, Regions, and PropertiesGallery
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Handle document language reading direction based on code
  const isRtl = currentLang === 'AR';

  useEffect(() => {
    recordCurrentVisit();
  }, []);

  useEffect(() => {
    // Dynamic RTL text alignment
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang.toLowerCase();
  }, [currentLang, isRtl]);

  // Monitor scroll for header active sections and scroll to top trigger
  useEffect(() => {
    const handleScroll = () => {
      // Toggle scroll to top button
      setShowScrollTop(window.scrollY > 500);

      // Track current viewport offset for sections
      const sections = ['accueil', 'services', 'regions', 'properties', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler inside the iframe context
  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Bridge search action trigger
  const handleSearchFilter = (regionKey: string, typeKey: string) => {
    setSelectedRegion(regionKey);
    setSelectedType(typeKey);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-neutral-950`}>
      
      {/* Header Panel */}
      <Header
        currentLang={currentLang}
        setLang={(lang) => setCurrentLang(lang)}
        onNavigate={handleNavigateToSection}
        activeSection={activeSection}
      />

      {/* Main Container Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero
          currentLang={currentLang}
          onNavigateToSection={handleNavigateToSection}
          onSearchFilter={handleSearchFilter}
        />

        {/* Services Showcase Cards */}
        <Services currentLang={currentLang} />

        {/* Region & Locations Highlight */}
        <Regions
          currentLang={currentLang}
          onSelectRegionFilter={(regId) => setSelectedRegion(regId)}
          onNavigateToProperties={() => handleNavigateToSection('properties')}
        />

        {/* Selected Interactive Core Listings Gallery */}
        <PropertiesGallery
          currentLang={currentLang}
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
        />

        {/* Bio profile - Qui sommes-nous with secure generated portrait */}
        <AboutAgent
          currentLang={currentLang}
          onNavigateToContact={() => handleNavigateToSection('contact')}
        />

        {/* Real Estate Local Verified Testimonials */}
        <Testimonials currentLang={currentLang} />

        {/* Premium Lead Form & Live Contacts details */}
        <ContactForm currentLang={currentLang} />

      </main>

      {/* Footer Credentials */}
      <Footer
        currentLang={currentLang}
        onNavigate={handleNavigateToSection}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Admin Panel Console Overlay */}
      <AdminPanel
        currentLang={currentLang}
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Floating CTA Channel & Scroll Top */}
      <div 
        className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-50 flex flex-col items-center space-y-3`}
        id="floating-anchors"
      >
        
        {/* Fast Instagram float button */}
        <a
          href="https://www.instagram.com/brahim.propiedades"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-gradient-to-tr from-pink-500 to-amber-500 rounded-full text-white shadow-2xl hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          title="Consulter Instagram"
        >
          <Instagram className="w-5 h-5" />
        </a>

        {/* WhatsApp Fast Pulsing Floating Button */}
        <a
          href="https://wa.me/212694101419"
          target="_blank"
          rel="noopener noreferrer"
          className="relative p-4 bg-emerald-500 rounded-full text-white shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center cursor-pointer group"
          title="WhatsApp Agent Brahim"
        >
          <MessageCircle className="w-6 h-6" />
          {/* Subtle slow ripple notification loop */}
          <span className="absolute -inset-1 rounded-full bg-emerald-500/30 blur-sm animate-ping -z-10 group-hover:bg-emerald-500/50"></span>
        </a>

        {/* Scroll Top Icon */}
        {showScrollTop && (
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-neutral-900 border border-neutral-800 rounded-full text-amber-500 hover:text-white shadow-lg shadow-black/50 hover:bg-neutral-800 transition-all cursor-pointer"
            title="Retour en haut"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

      </div>

    </div>
  );
}
