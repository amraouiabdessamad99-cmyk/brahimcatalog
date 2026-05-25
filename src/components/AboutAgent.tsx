import React from 'react';
import { Award, ShieldCheck, MessageCircle, CheckCircle2, Star } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

const agentImage = "https://i.ibb.co/dwtgg0SL/Chat-GPT-Image-25-mai-2026-20-03-34-1.png";

interface AboutAgentProps {
  currentLang: Language;
  onNavigateToContact: () => void;
}

export default function AboutAgent({ currentLang, onNavigateToContact }: AboutAgentProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  return (
    <section id="about" className="py-16 sm:py-20 bg-neutral-900 border-t border-b border-amber-500/5 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Left Column: Visual Portrait & Gold Accents */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-500/20 group">
              
              <img
                src={agentImage}
                alt="Brahim Real Estate Specialist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Bottom tag block representing Brahim as owner */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-neutral-950 via-neutral-950/85 to-transparent p-6 flex flex-col items-center text-center">
                <h4 className="font-serif font-extrabold text-xl text-amber-500 tracking-wide">
                  {currentLang === 'AR' ? 'إبراهيم رباطي' : 'Brahim Ribati'}
                </h4>
                <p className="text-xs text-neutral-300 uppercase tracking-widest mt-1">
                  Fondateur & Expert Immobilier
                </p>
                <div className="flex items-center space-x-1 space-x-reverse mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>

              {/* Decorative Background Glows */}
              <div className="absolute -inset-1 rounded-2xl border border-amber-500/30 blur-md pointer-events-none -z-10"></div>
            </div>
            
            {/* Float Badge Experience */}
            <div className={`absolute bottom-4 ${isRtl ? 'left-4' : 'right-4'} bg-neutral-950 border border-amber-500/30 px-5 py-3 rounded-lg shadow-2xl flex items-center space-x-3 space-x-reverse`}>
              <div className="p-2 rounded-full bg-amber-500/10 text-amber-500">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl font-bold font-mono text-white">15+</div>
                <div className="text-[10px] text-neutral-400 uppercase tracking-wider">{t.aboutExperience}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio details, statistics, and trust anchors */}
          <div className={`lg:col-span-7 ${isRtl ? 'text-right' : 'text-left'}`}>
            
            <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold">
              {t.aboutSubtitle}
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-wide mt-2 mb-6">
              {t.aboutTitle}
            </h2>

            <p className="text-neutral-300 leading-relaxed text-base sm:text-lg mb-6">
              {t.aboutText1}
            </p>

            <p className="text-neutral-400 leading-relaxed text-sm sm:text-base mb-8">
              {t.aboutText2}
            </p>

            {/* Quick trust bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className={`flex items-start space-x-3 space-x-reverse ${isRtl ? 'justify-start' : 'justify-start'}`}>
                <CheckCircle2 className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-neutral-350 font-medium">Connaissance parfaite de la réglementation locale</span>
              </div>
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircle2 className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-neutral-350 font-medium">Collaboration étroite avec les meilleurs notaires</span>
              </div>
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircle2 className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-neutral-350 font-medium">Estimation neutre, objective et réaliste</span>
              </div>
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircle2 className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-neutral-350 font-medium font-mono">Disponibilité immédiate sur WhatsApp</span>
              </div>
            </div>

            {/* Stats row with nice clean layout */}
            <div className="grid grid-cols-3 gap-4 border-t border-neutral-800 pt-8 mb-8 text-center sm:text-left sm:flex sm:space-x-12 sm:space-x-reverse">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-amber-500 font-mono">150+</span>
                <span className="text-xs text-neutral-400 uppercase tracking-wider mt-1">{t.aboutClosedDeals}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-amber-500 font-mono">100%</span>
                <span className="text-xs text-neutral-400 uppercase tracking-wider mt-1">{t.aboutHappyClients}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-amber-500 font-mono">24h/7</span>
                <span className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Disponibilité</span>
              </div>
            </div>

            {/* Friendly Invitation & Pricing Highlight */}
            <div className="mb-8 p-6 rounded-2xl bg-neutral-950/80 border border-amber-500/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-amber-500 flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    {t.welcomeConsultationTitle}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                    {t.welcomeConsultationText}
                  </p>
                </div>
                
                <div className="border-t border-neutral-800/80 pt-4 mt-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                        {t.welcomeConsultationPricingTitle}
                      </h4>
                      <p className="text-xs text-neutral-350 mt-1 max-w-lg">
                        {t.welcomeConsultationPricingText}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-neutral-950 px-4 py-2.5 rounded-xl font-mono text-center flex flex-col justify-center items-center shrink-0 shadow-lg shadow-amber-500/10 min-w-[140px]">
                      <span className="text-[10px] uppercase font-bold tracking-widest leading-none opacity-80">{currentLang === 'AR' ? 'ابتداءً من' : 'À partir de / From'}</span>
                      <span className="text-lg font-extrabold mt-0.5 leading-none">200 DH</span>
                      <span className="text-[10px] font-bold tracking-wider leading-none mt-0.5">{currentLang === 'AR' ? 'لليوم الواحد' : '/ Jour / Day'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action triggering contact click */}
            <div className={`flex items-center gap-4 ${isRtl ? 'justify-start' : ''}`}>
              <button
                onClick={onNavigateToContact}
                className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 hover:bg-amber-650 text-neutral-950 font-bold text-sm tracking-wider uppercase rounded-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-amber-500/10"
              >
                {t.aboutContactMe}
              </button>
              
              <a
                href="https://wa.me/212694101419?text=Bonjour+Brahim%2C+je+souhaite+planifier+un+rdv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-2 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors cursor-pointer"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
