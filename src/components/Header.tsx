import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle, Globe } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

const logoImage = "https://i.ibb.co/4RhQ2t5F/Chat-GPT-Image-15-mai-2026-17-00-29-1.png";

interface HeaderProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ currentLang, setLang, onNavigate, activeSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const navItems = [
    { id: 'accueil', name: t.navHome },
    { id: 'services', name: t.navServices },
    { id: 'regions', name: t.navRegions },
    { id: 'properties', name: t.navProperties },
    { id: 'about', name: t.navAbout },
    { id: 'contact', name: t.navContact },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'FR', label: 'Français' },
    { code: 'AR', label: 'العربية' },
    { code: 'ES', label: 'Español' },
    { code: 'EN', label: 'English' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-amber-500/10 shadow-lg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('accueil')}
            className={`flex items-center space-x-3 space-x-reverse cursor-pointer ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full overflow-hidden border border-amber-500/35 bg-neutral-900 group shadow-lg transition-all duration-300 hover:border-amber-400">
              <img 
                src={logoImage} 
                alt="Brahim Propiedades" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute -inset-0.5 rounded-full border border-amber-400/20 blur-sm pointer-events-none"></div>
            </div>
            <div className={`flex flex-col ${isRtl ? 'items-end' : 'items-start'}`}>
              <span className="font-serif font-bold text-lg tracking-wider text-amber-500 leading-none">
                BRAHIM
              </span>
              <span className="text-[10px] tracking-widest text-neutral-400 font-mono font-medium mt-1">
                PROPIEDADES
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className={`hidden md:flex space-x-1 lg:space-x-4 ${isRtl ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`} id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-sm font-medium transition-colors cursor-pointer rounded-md ${
                  activeSection === item.id 
                    ? 'text-amber-500 bg-amber-500/10 font-bold' 
                    : 'text-neutral-300 hover:text-amber-500 hover:bg-neutral-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Quick Language + CTA Actions (Desktop) */}
          <div className={`hidden md:flex items-center space-x-4 ${isRtl ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`} id="language-actions">
            
            {/* Language dropdown / selector button toggled */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-xs tracking-wider text-neutral-300 hover:text-amber-500 bg-neutral-900 px-3 py-1.5 rounded border border-neutral-800 cursor-pointer">
                <Globe className="w-3.5 h-3.5 mr-1" />
                <span>{currentLang}</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-32 bg-neutral-950 border border-neutral-800 rounded-md shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLang(lang.code)}
                      className={`w-full text-left px-4 py-2 text-xs transition-colors cursor-pointer block ${
                        currentLang === lang.code 
                          ? 'text-amber-500 bg-amber-500/5 font-bold' 
                          : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action with glow */}
            <a
              href="https://wa.me/212694101419"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-medium text-white rounded-md group bg-gradient-to-br from-amber-500 to-amber-600 hover:text-neutral-950 focus:ring-4 focus:outline-none focus:ring-amber-800 mt-2"
            >
              <span className="relative px-3.5 py-1.5 transition-all ease-in duration-75 bg-neutral-950 rounded-md group-hover:bg-opacity-0 flex items-center space-x-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:text-neutral-950" />
                <span className="font-mono tracking-wider font-semibold group-hover:text-neutral-950">WhatsApp</span>
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            
            {/* Lang Switcher Fast Button */}
            <button 
              onClick={() => {
                const order: Language[] = ['FR', 'AR', 'ES', 'EN'];
                const nextIndex = (order.indexOf(currentLang) + 1) % order.length;
                setLang(order[nextIndex]);
              }}
              className="p-1 px-2.5 bg-neutral-900 border border-neutral-800 rounded text-xs text-amber-500 font-bold flex items-center space-x-1 cursor-pointer"
            >
              <Globe className="w-3 h-3 mr-0.5" />
              <span>{currentLang}</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none"
              aria-expanded="false"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu, show/hide based on menu state */}
      {isMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-b border-neutral-900">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'bg-amber-500/10 text-amber-500 font-bold pl-6' 
                    : 'text-neutral-300 hover:bg-neutral-900 hover:text-amber-500'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            <div className="pt-4 pb-2 border-t border-neutral-900 px-4 flex justify-between items-center">
              <span className="text-xs text-neutral-400 font-medium">Changer de langue</span>
              <div className="flex space-x-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLang(lang.code)}
                    className={`px-2 py-1 text-xs rounded border transition-colors ${
                      currentLang === lang.code 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-500 font-bold' 
                        : 'border-neutral-800 bg-neutral-900 text-neutral-450 hover:text-white'
                    }`}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 px-4 flex flex-col space-y-2">
              <a
                href="https://wa.me/212694101419"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-center text-sm font-semibold flex items-center justify-center space-x-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact Brahim (WhatsApp)</span>
              </a>
              <div className="text-center text-[10px] text-neutral-500 uppercase font-mono pt-1">
                {currentLang === 'AR' ? 'اتصال هاتفي مباشر' : 'Appel Direct / Call Direct'}
              </div>
              <a
                href="tel:+212694101419"
                className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 rounded text-center text-sm font-semibold flex items-center justify-center space-x-1.5"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+212 694-101419</span>
              </a>
              <a
                href="tel:+212776305890"
                className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 rounded text-center text-sm font-semibold flex items-center justify-center space-x-1.5"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+212 776-305890</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
