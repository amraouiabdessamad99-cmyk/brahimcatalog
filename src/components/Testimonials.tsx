import React from 'react';
import { Quote, Star, UserCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface TestimonialsProps {
  currentLang: Language;
}

export default function Testimonials({ currentLang }: TestimonialsProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const reviews = [
    {
      name: "Youssef & Sofia Belkacem",
      role: { FR: "MRE (Belgique)", AR: "مغاربة العالم (بلجيكا)", ES: "Diáspora belga", EN: "Diaspora (Belgium)" },
      property: "Villa de Prestige - Cabo Negro",
      stars: 5,
      comment: {
        FR: "Vivre à l'étranger rend l'achat complexe, mais Brahim a géré l'intégralité du processus de vérification légale et d'accompagnement notarial. Une confiance absolue !",
        AR: "شراء عقار من الخارج أمر معقد، لكن السي إبراهيم تكلف بكل شيء من التحقق القانوني وتجهيز الملف مع المحافظة والموثق. صادق وموثوق ومحترف جداً!",
        ES: "Comprar desde el extranjero es complicado, pero Brahim se encargó de toda la auditoría legal frente al catastro y la notaría. ¡Confianza absoluta, muy recomendable!",
        EN: "Living abroad makes property acquisition stressful, but Brahim managed the entire legal audit, physical property checks, and notary process flawlessly. Absolute trust!"
      }
    },
    {
      name: "Alejandro Gómez Sanz",
      role: { FR: "Investisseur (Madrid)", AR: "مستثمر (مدريد)", ES: "Inversor (Madrid)", EN: "Investor (Madrid)" },
      property: "Appartement de standing - M'diq",
      stars: 5,
      comment: {
        FR: "Brahim a une connaissance millimétrée du marché du Nord. Il m'a déniché un appartement off-market à fort rendement locatif à Rincón (M'diq). Servicio impecable.",
        AR: "إبراهيم يملك معرفة رهيبة بسوق العقارات في الشمال. لقد وجد لي شقة حصرية خارج السوق بعائد كراء ممتار في المضيق (رينكون). خدمة ممتازة حقاً.",
        ES: "Brahim tiene un conocimiento milimétrico de la costa norte. Me encontró un apartamento fuera del mercado con excelente rentabilidad en M'diq. Servicio impecable.",
        EN: "Brahim possesses unparalleled local market insights in Northern Morocco communes. He secured a highly profitable off-market executive flat in M'diq (Rincón). Flawless service."
      }
    },
    {
      name: "Fatima-Zahra Mansouri",
      role: { FR: "Propriétaire Vendeuse (Martil)", AR: "مُلحّة عقار (مرتيل)", ES: "Vendedora (Martil)", EN: "Seller (Martil)" },
      property: "Appartement Corniche - Martil",
      stars: 5,
      comment: {
        FR: "J'ai confié la vente de mon appartement sur la corniche de Martil à Brahim. Il l'a vendu en moins d'un mois à un acheteur qualifié sérieux sans négociation déraisonnable.",
        AR: "كلفت السي إبراهيم ببيع شقتي المطلة على البحر بكورنيش مرتيل. تم البيع في أقل من شهر لزبون محترم وبثمن ممتاز دون تماطل أو مفاوضات غير عقلانية. شكراً جزبلاً!",
        ES: "Confié la venta de mi piso frente al mar en Martil a Brahim. Se vendió en menos de un mes a un comprador solvente calificado y por un gran valor negociado.",
        EN: "I entrusted the selling of my frontline beachfront flat in Martil to Brahim. He secured a qualified, serious home buyer within weeks, bypassing low-ball offer loops."
      }
    },
    {
      name: "Elizabeth & John Thornton",
      role: { FR: "Retraités (Royaume-Uni)", AR: "متقاعدون (بريطانيا)", ES: "Jubilados (Reino Unido)", EN: "Retirees (UK)" },
      property: "Villa Balnéaire - Tamuda Bay",
      stars: 5,
      comment: {
        FR: "Brahim est extrêmement professionnel et d'une politesse rare. Sa parfaite maîtrise du français et de l'anglais a rendu toutes nos transactions fluides et sécurisées.",
        AR: "السيد إبراهيم محترف ولبق للغاية في تعامله. تمكنه الرائع من الفرنسية والإنجليزية جعل كل المعاملات العقارية لفيلا أحلامنا في تمودة باي سلسة وآمنة تماماً.",
        ES: "Brahim es sumamente profesional y respetuoso. Su dominio perfecto de idiomas hizo la compra de nuestro chalet de vacaciones en Tamuda Bay algo fluido y feliz.",
        EN: "Brahim is incredibly professional, responsive, and polite. His excellent command of multiple languages made our holiday home transaction in Tamuda Bay safe and transparent."
      }
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-neutral-900 border-t border-b border-amber-500/5 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold px-3 py-1 bg-amber-500/10 rounded-full">
            SATISFACTION CLIENT
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-wide mt-4 mb-3">
            {t.testimonialsTitle}
          </h2>
          <p className="text-neutral-405 text-sm sm:text-base leading-relaxed">
            {t.testimonialsSubtitle}
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, index) => (
            <div 
              key={index}
              className="relative bg-neutral-950/70 p-8 rounded-xl border border-neutral-850/80 hover:border-amber-500/20 transition-all duration-350"
            >
              
              {/* Floating quotes watermark */}
              <div className={`absolute top-6 ${isRtl ? 'left-6' : 'right-6'} text-amber-500/15 pointer-events-none`}>
                <Quote className="w-10 h-10 rotate-180" />
              </div>

              {/* Star Rating row */}
              <div className={`flex items-center space-x-1 space-x-reverse mb-4`}>
                {[...Array(rev.stars)].map((_, starI) => (
                  <Star key={starI} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>

              {/* Translation-specific testimonial comment text */}
              <p className={`text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 italic ${isRtl ? 'text-right' : 'text-left'}`}>
                "{rev.comment[currentLang]}"
              </p>

              {/* Profile Bio Row */}
              <div className={`flex items-center gap-4 border-t border-neutral-850 pt-4 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-neutral-950 font-bold font-mono text-sm shadow">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">
                    {rev.name}
                  </h4>
                  <p className="text-neutral-450 text-[11px] uppercase tracking-wider font-medium mt-0.5">
                    {rev.role[currentLang]} • <span className="text-amber-500/80">{rev.property}</span>
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
