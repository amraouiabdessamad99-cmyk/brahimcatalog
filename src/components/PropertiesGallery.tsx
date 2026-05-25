import React from 'react';
import { Home, MessageCircle, BedDouble, Bath, Square, MapPin } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { propertiesData, regionsData } from '../data/properties';

interface PropertiesGalleryProps {
  currentLang: Language;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
}

export default function PropertiesGallery({
  currentLang,
  selectedRegion,
  setSelectedRegion,
  selectedType,
  setSelectedType
}: PropertiesGalleryProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  // Extract translation tags
  const getRegionName = (locKey: string) => {
    const reg = regionsData.find(r => r.id === locKey);
    return reg ? reg.name[currentLang] : locKey;
  };

  // Filter listings
  const filteredProperties = propertiesData.filter((prop) => {
    const matchesRegion = selectedRegion === 'all' || prop.location === selectedRegion;
    const matchesType = selectedType === 'all' || prop.type === selectedType;
    return matchesRegion && matchesType;
  });

  const propertyTypes = [
    { key: 'all', label: t.all },
    { key: 'Appartement', label: t.propertyTypeAppartement },
    { key: 'Studio', label: t.propertyTypeStudio },
    { key: 'Villa', label: t.propertyTypeVilla },
  ];

  const cities = [
    { key: 'all', name: t.all },
    { key: 'cabo-negro', name: "Cabo Negro" },
    { key: 'martil', name: "Martil" },
    { key: 'mdiq', name: "M'diq" },
    { key: 'tamuda-bay', name: "Tamuda Bay" },
    { key: 'fnideq', name: "Fnideq" },
  ];

  // Build WhatsApp template text
  const getWhatsAppLink = (title: string, location: string) => {
    const phone = "212694101419";
    const text = `${t.propertyInterested} "${title}" (${getRegionName(location)})`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="properties" className="py-16 sm:py-24 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold px-3.5 py-1 bg-amber-500/10 rounded-full">
            VITRINE IMMOBILIÈRE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-wide mt-4 mb-4">
            {t.propertiesTitle}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {t.propertiesSubtitle}
          </p>
        </div>

        {/* Filter controls panel */}
        <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-center md:justify-between border-b border-neutral-800 pb-8 mb-12 gap-4">
          
          {/* Category Tabs: Apartment, Villa, Terrain */}
          <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-start' : 'justify-start'}`}>
            {propertyTypes.map((type) => (
              <button
                key={type.key}
                onClick={() => setSelectedType(type.key)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-extrabold rounded transition-colors cursor-pointer ${
                  selectedType === type.key
                    ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-850 border border-neutral-800'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          {/* Quick city pill tabs */}
          <div className={`flex flex-wrap gap-1.5 items-center`}>
            <span className="text-xs text-neutral-500 mr-2 ml-2 font-mono uppercase">{t.searchRegion}:</span>
            {cities.map((city) => (
              <button
                key={city.key}
                onClick={() => setSelectedRegion(city.key)}
                className={`px-3 py-1 text-xs rounded-full transition-colors cursor-pointer ${
                  selectedRegion === city.key
                    ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30 font-bold'
                    : 'bg-transparent text-neutral-400 hover:text-white hover:bg-neutral-900 border border-transparent'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>

        </div>

        {/* Listings Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop) => (
              <div 
                key={prop.id}
                className="bg-neutral-900/45 border border-neutral-850 hover:border-amber-500/35 rounded-xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-neutral-950/80 group flex flex-col"
              >
                {/* Media Image Holder */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={prop.image}
                    alt={prop.title[currentLang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Status Overlay */}
                  <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} flex gap-2`}>
                    <span className="px-3 py-1 bg-amber-500 font-mono text-xs text-neutral-950 font-bold uppercase rounded">
                      {prop.type === 'Appartement' ? t.propertyTypeAppartement : prop.type === 'Villa' ? t.propertyTypeVilla : t.propertyTypeStudio}
                    </span>
                    <span className="px-2.5 py-1 bg-black/85 backdrop-blur-sm border border-neutral-700 font-mono text-xs text-neutral-300 uppercase rounded">
                      {t.propertyStatusLocation}
                    </span>
                  </div>
                </div>

                {/* Listing Core Specs */}
                <div className={`p-6 flex flex-col flex-grow ${isRtl ? 'text-right' : 'text-left'}`}>
                  
                  {/* Location Tag */}
                  <div className={`flex items-center space-x-1.5 space-x-reverse text-xs text-amber-500/90 font-mono font-medium mb-3 ${isRtl ? 'justify-start' : 'justify-start'}`}>
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{getRegionName(prop.location)}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-serif font-extrabold text-white mb-2 leading-snug tracking-wide group-hover:text-amber-500 transition-colors">
                    {prop.title[currentLang]}
                  </h3>

                  {/* Blurb */}
                  <p className="text-xs text-neutral-450 leading-relaxed font-light mb-6 line-clamp-3">
                    {prop.description[currentLang]}
                  </p>

                  {/* Metrics Row: Beds, Baths, Area */}
                  <div className={`grid grid-cols-3 gap-2 border-t border-b border-neutral-850 py-3.5 mb-6 text-neutral-400 text-xs font-mono text-center`}>
                    
                    {/* Area m² */}
                    <div className="flex flex-col items-center border-r border-neutral-850">
                      <Square className="w-4 h-4 text-neutral-500 mb-1" />
                      <span className="text-white font-bold">{prop.area} {t.propertyArea}</span>
                    </div>

                    {/* Beds (Conditional representation if not plot of land) */}
                    <div className="flex flex-col items-center border-r border-neutral-850">
                      <BedDouble className="w-4 h-4 text-neutral-500 mb-1" />
                      <span className="text-white font-bold">
                        {prop.rooms ? `${prop.rooms} Rm` : "—"}
                      </span>
                    </div>

                    {/* Bathrooms (Conditional) */}
                    <div className="flex flex-col items-center">
                      <Bath className="w-4 h-4 text-neutral-500 mb-1" />
                      <span className="text-white font-bold">
                        {prop.bathrooms ? `${prop.bathrooms} Ba` : "—"}
                      </span>
                    </div>

                  </div>

                  {/* Pricing and Action WhatsApp direct link */}
                  <div className={`mt-auto pt-2 flex items-center justify-between gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500">PRODUIT PRESTIGE</span>
                      <span className="text-amber-500 font-serif font-bold text-sm tracking-wide">{t.propertyPriceOnDemand}</span>
                    </div>

                    <a
                      href={getWhatsAppLink(prop.title[currentLang], prop.location)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 space-x-reverse px-4 py-2.5 bg-neutral-900 hover:bg-emerald-600 border border-neutral-800 hover:border-emerald-500 hover:text-white rounded text-xs text-neutral-200 font-bold transition-all duration-300 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                      <span>{currentLang === 'AR' ? 'استفسار' : 'S\'informer'}</span>
                    </a>
                  </div>

                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-neutral-900 rounded-xl border border-neutral-850">
            <Home className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">Aucun bien trouvé</h3>
            <p className="text-xs text-neutral-450 max-w-sm mx-auto">
              Nous n'avons aucun bien correspondant à ces critères de recherche actuellement dans notre catalogue vitrine.
            </p>
            <button
              onClick={() => { setSelectedRegion('all'); setSelectedType('all'); }}
              className="mt-4 px-4 py-2 bg-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-wider rounded cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Catalog CTA warning disclaimer */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-xs text-neutral-500 leading-relaxed font-light">
            *Les biens immobiliers d'exception illustrés ci-dessus sont des représentations de produits gérés ou recherchés par Brahim Propiedades. Contactez-nous pour recevoir notre catalogue privé Off-Market actualisé chaque semaine.
          </p>
        </div>

      </div>
    </section>
  );
}
