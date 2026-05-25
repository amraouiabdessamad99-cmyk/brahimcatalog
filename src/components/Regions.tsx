import React from 'react';
import { MapPin, ArrowRight, Compass } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { regionsData } from '../data/properties';

interface RegionsProps {
  currentLang: Language;
  onSelectRegionFilter: (regionId: string) => void;
  onNavigateToProperties: () => void;
}

export default function Regions({ currentLang, onSelectRegionFilter, onNavigateToProperties }: RegionsProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const handleRegionClick = (regionId: string) => {
    onSelectRegionFilter(regionId);
    onNavigateToProperties();
  };

  return (
    <section id="regions" className="py-16 sm:py-24 bg-neutral-900 border-t border-b border-amber-500/5 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
          <div className={`max-w-2xl ${isRtl ? 'text-right' : 'text-left'}`}>
            <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold flex items-center gap-1.5 justify-start">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.navRegions}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-wide mt-3 mb-4">
              {t.regionsSubtitle}
            </h2>
            <p className="text-neutral-450 text-sm sm:text-base leading-relaxed">
              {t.regionsDescription}
            </p>
          </div>
          
          <button 
            onClick={() => handleRegionClick('all')}
            className="flex items-center gap-2 text-sm text-amber-500 font-bold hover:text-amber-400 group cursor-pointer self-start"
          >
            <span>{currentLang === 'AR' ? 'عرض جميع المناطق' : 'Découvrir toutes les villes'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Regions Grid Box with Hover zoom and custom tag overlays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regionsData.map((reg) => (
            <div 
              key={reg.id}
              onClick={() => handleRegionClick(reg.id)}
              className="group relative h-96 rounded-xl overflow-hidden border border-neutral-800 shadow-2xl cursor-pointer"
            >
              {/* Image with extreme Zoom & brightness treatment */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={reg.image}
                  alt={reg.name[currentLang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.5] group-hover:brightness-[0.4] filter contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>
              </div>

              {/* Top city tag badge */}
              <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} px-3 py-1 bg-neutral-950/80 backdrop-blur-sm border border-amber-500/25 rounded text-xs text-amber-500 font-mono`}>
                {reg.name[currentLang]}
              </div>

              {/* Bottom detail text */}
              <div className={`absolute bottom-0 inset-x-0 p-6 flex flex-col ${isRtl ? 'text-right' : 'text-left'}`}>
                
                {/* Accent tagline */}
                <span className="text-amber-500 text-xs font-medium uppercase tracking-wider mb-1">
                  {reg.tagline[currentLang]}
                </span>

                {/* City name */}
                <h3 className="text-2xl font-serif font-extrabold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {reg.name[currentLang]}
                </h3>

                {/* Subtext description */}
                <p className="text-xs text-neutral-300 leading-relaxed font-light mb-4 line-clamp-2 md:line-clamp-3">
                  {reg.description[currentLang]}
                </p>

                {/* Call to action element */}
                <div className={`inline-flex items-center gap-1.5 text-xs text-amber-500 font-semibold group-hover:text-amber-400 ${isRtl ? 'justify-start flex-row-reverse' : 'justify-start'}`}>
                  <span>{currentLang === 'AR' ? 'تصفح العقارات المتاحة' : 'Explorer les biens'}</span>
                  <Compass className="w-3.5 h-3.5" />
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
