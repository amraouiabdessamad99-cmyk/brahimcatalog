import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

const logoImage = "https://i.ibb.co/4RhQ2t5F/Chat-GPT-Image-15-mai-2026-17-00-29-1.png";

interface FooterProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export default function Footer({ currentLang, onNavigate, onOpenAdmin }: FooterProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const footerNav = [
    { id: 'accueil', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'regions', label: t.navRegions },
    { id: 'properties', label: t.navProperties },
    { id: 'about', label: t.navAbout },
    { id: 'contact', label: t.navContact },
  ];

  return (
    <footer className="bg-neutral-950 border-t border-amber-500/10 text-white z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-neutral-900 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
          
          {/* Logo Brand */}
          <div className={`flex flex-col ${isRtl ? 'items-end' : 'items-start'}`}>
            <div className={`flex items-center space-x-3 space-x-reverse justify-start`}>
              <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/30 bg-neutral-900 flex justify-center items-center shadow-lg">
                <img 
                  src={logoImage} 
                  alt="Brahim Propiedades" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif font-bold text-base tracking-widest text-amber-500">BRAHIM PROPIEDADES</span>
            </div>
            <p className="text-xs text-neutral-450 mt-2 font-light max-w-sm">
              Votre spécialiste immobilier au Nord du Maroc: Martil, M'diq, Fnideq, Cabo Negro, Tamuda Bay.
            </p>
          </div>

          {/* Site Quick Map Links */}
          <nav className={`flex flex-wrap gap-x-6 gap-y-2 justify-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            {footerNav.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="text-xs text-neutral-400 hover:text-amber-500 transition-colors cursor-pointer uppercase tracking-widest font-mono"
              >
                {item.label}
              </button>
            ))}
          </nav>

        </div>

        {/* Bottom Credits with correct year 2026 */}
        <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 text-neutral-500 text-xs ${isRtl ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            &copy; 1447-2026 <span className="text-neutral-400 font-semibold">Brahim Propiedades</span>. Tous droits réservés.
          </div>
          
          <div className="flex items-center gap-1 text-neutral-600 justify-center">
            <span>Specialist Brokerage Nord d'exception</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500/30" />
            <span 
              onClick={onOpenAdmin}
              className="cursor-pointer hover:text-amber-500 hover:scale-[1.03] active:scale-95 duration-200 transition-all select-none font-medium hover:underline text-neutral-500 hover:text-amber-500"
              title="Console Admin / Administrative Console"
            >
              brahim.propiedades
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
