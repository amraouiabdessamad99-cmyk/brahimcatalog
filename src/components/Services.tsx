import React from 'react';
import { Search, Landmark, Compass, Award, FileText, BarChart3, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface ServicesProps {
  currentLang: Language;
}

export default function Services({ currentLang }: ServicesProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const services = [
    {
      icon: Compass,
      title: t.serviceAchatTitle,
      desc: t.serviceAchatDesc,
      bullets: {
        FR: ["Analyse du budget et recherche active", "Négociation professionnelle", "Mise en relation avec notaires fiables"],
        AR: ["دراسة الميزانية والبحث النشط عن العقار", "التفاوض الاحترافي لتخفيض السعر", "ربط الصلة بأفضل الموثقين المعتمدين"],
        ES: ["Definición de presupuesto y búsqueda activa", "Negociación experta de precio", "Coordinación con notarías homologadas"],
        EN: ["Budget analysis and active search", "Expert price negotiation", "Liaising with verified local notary services"]
      }
    },
    {
      icon: Award,
      title: t.serviceVenteTitle,
      desc: t.serviceVenteDesc,
      bullets: {
        FR: ["Photos professionnelles HD", "Marketing ciblé (Maroc & Europe)", "Filtre rigoureux des acheteurs"],
        AR: ["جلسة تصوير احترافية عالية الجودة للعقار", "تسويق مستهدف (في المغرب وأوروبا)", "تصفية المشترين الجادين والتحقق منهم"],
        ES: ["Reportaje fotográfico profesional", "Marketing de difusión europea y local", "Filtración rigurosa de compradores solventes"],
        EN: ["Professional high-definition photography", "Targeted marketing in Morocco & Europe", "Strict vetting of home buyers and funds"]
      }
    },
    {
      icon: Search,
      title: t.serviceRechercheTitle,
      desc: t.serviceRechercheDesc,
      bullets: {
        FR: ["Accès au réseau off-market", "Chasse exclusive de villas et appartements", "Visites vidéos guidées à distance"],
        AR: ["الوصول لفرص عقارية صامتة غير معلنة", "البحث الحصري عن شقق وفيلات متميزة", "تغطيات بالفيديو وزيارات افتراضية عن بعد"],
        ES: ["Acceso a listados privados (Off-Market)", "Búsqueda bajo demanda de chalets de lujo", "Video-visitas guiadas para inversores externos"],
        EN: ["Direct access to exclusive off-market listings", "Bespoke tracking of plots & villas", "Guided video tours for long-distance buyers"]
      }
    },
    {
      icon: BarChart3,
      title: t.serviceEstimationTitle,
      desc: t.serviceEstimationDesc,
      bullets: {
        FR: ["Analyse comparative du marché", "Prise en compte de la vue et quartier", "Rapport détaillé objectif"],
        AR: ["تحليل مقارن دقيق للأسعار السائدة", "مراعاة الإطلالة، الشارع والموقع والامتيازات", "تقرير تثمين مكتوب وواقعي"],
        ES: ["Estudio comparativo detallado de mercado", "Valoración según vistas, calidades y zona", "Informe de tasación real y fundamentado"],
        EN: ["Comparative analysis of daily regional transactions", "Pricing based on views, locality & features", "Detailed objective valuation report"]
      }
    },
    {
      icon: Landmark,
      title: t.serviceConseilTitle,
      desc: t.serviceConseilDesc,
      bullets: {
        FR: ["Sélection de projets neufs rentables", "Achat stratégique sur plan au Nord", "Optimisation du rendement locatif"],
        AR: ["اختيار مشاريع جديدة ذات عوائد ممتازة", "الشراء الاستراتيجي لفرص على التصميم", "تثمين الاستثمار وإدارته بكفاءة"],
        ES: ["Selección de promociones de obra nueva", "Inversión inteligente sobre plano", "Maximización de la rentabilidad por alquiler"],
        EN: ["Curation of highly profitable new builds", "Strategic pre-construction and off-plan purchase", "Maximizing yearly summer rental yields"]
      }
    },
    {
      icon: FileText,
      title: t.serviceAdminTitle,
      desc: t.serviceAdminDesc,
      bullets: {
        FR: ["Vérification de la Melkia ou Titre foncier", "Liaison avec la Conservation Foncière", "Clarté fiscale totale"],
        AR: ["التحقق من الرسوم العقارية وسجل الملكية", "متابعة الملفات مع الوكالة العقارية (المحافظة)", "توضيح الالتزامات الضريبية والرسوم بالكامل"],
        ES: ["Auditoría legal de escrituras y cargas", "Trámites directos ante el catastro marroquí", "Asesoramiento sobre fiscalidad inmobiliaria"],
        EN: ["Rigorous check of deed files & land registry", "Liaising with the Moroccan cadastre office", "Total clarity on local taxes & registration fees"]
      }
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-neutral-950 text-white relative">
      
      {/* Absolute gold soft blur background spotlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold px-3 py-1 bg-amber-500/10 rounded-full">
            EFFICACITÉ & SÉCURITÉ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-wide mt-4 mb-4">
            {t.servicesTitle}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* Services Grid with beautiful golden border animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, index) => {
            const IconComponent = srv.icon;
            return (
              <div 
                key={index} 
                className={`relative bg-neutral-900 border border-neutral-800/80 p-8 rounded-xl transition-all duration-300 hover:border-amber-500/40 hover:-translate-y-1 group hover:shadow-xl hover:shadow-neutral-950/50 flex flex-col ${isRtl ? 'text-right' : 'text-left'}`}
              >
                {/* Floating link decorative icon */}
                <div className={`absolute top-6 ${isRtl ? 'left-6' : 'right-6'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <ArrowUpRight className="w-4 h-4 text-amber-500" />
                </div>

                {/* Service Icon with glow backdrop */}
                <div className={`flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-500/5 text-amber-500 mb-6 border border-amber-500/20 ${isRtl ? 'self-end' : 'self-start'}`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif font-bold text-white mb-3 tracking-wide">
                  {srv.title}
                </h3>

                {/* Short Paragraph Description */}
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  {srv.desc}
                </p>

                {/* Bullets Sub-points for luxury feel */}
                <ul className="space-y-2 mt-auto border-t border-neutral-800 pt-4">
                  {srv.bullets[currentLang].map((bullet, bIdx) => (
                    <li key={bIdx} className={`flex items-start text-xs text-neutral-300 ${isRtl ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                      <span className="text-amber-500 mr-2 ml-2 font-mono">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            );
          })}
        </div>

        {/* Dynamic Trust Quote banner */}
        <div className="mt-16 bg-gradient-to-r from-neutral-900 via-amber-500/5 to-neutral-900 p-8 rounded-xl border border-amber-500/10 text-center max-w-4xl mx-auto">
          <p className="text-amber-400 font-serif italic text-base sm:text-lg mb-2">
            "En matière d'immobilier au Nord du Maroc, la confiance réciproque est le fondement de toute grande transaction."
          </p>
          <span className="text-xs text-neutral-400 tracking-widest uppercase font-mono">- Brahim Propiedades</span>
        </div>

      </div>
    </section>
  );
}
