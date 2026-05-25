import React, { useState } from 'react';
import { MessageCircle, Phone, Instagram, Send, MapPin, Clock, Mail, CheckCircle, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface ContactFormProps {
  currentLang: Language;
}

export default function ContactForm({ currentLang }: ContactFormProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newMessage = {
      id: 'm_' + Math.random().toString(36).substring(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      timestamp: new Date().toISOString(),
      read: false
    };

    try {
      const existingRaw = localStorage.getItem('brahim_contact_messages');
      // Use fallback default array if none is stored
      const defaultData = [
        {
          id: 'm1',
          name: 'Karim Benchakroun',
          email: 'k.benchakroun@gmail.com',
          phone: '+212661884422',
          message: 'Salam alaykom Brahim, cheft l\'appartement en première ligne à Cabo Negro. Bghit nji nchoufo gheda ila kan momkin m3a l3asri. Shokran!',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          read: false
        },
        {
          id: 'm2',
          name: 'Youssef El Amrani',
          email: 'youssef-amrani@hotmail.fr',
          phone: '+33612345678',
          message: 'Bonjour, je réside à Paris et cherche à investir dans une belle villa avec piscine vers Tamuda Bay pour passer nos vacances d\'été. Budget environ 4 à 5 millions de DH. Appelez-moi sur WhatsApp s\'il vous plaît.',
          timestamp: new Date(Date.now() - 15000000).toISOString(),
          read: true
        }
      ];
      const list = existingRaw ? JSON.parse(existingRaw) : defaultData;
      localStorage.setItem('brahim_contact_messages', JSON.stringify([newMessage, ...list]));
    } catch (err) {
      console.error('Error saving message in localStorage:', err);
    }
    
    // Simulate real high-end backend record tracking API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Auto dismiss success badge after 8 seconds
      setTimeout(() => setSubmitted(false), 8000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-neutral-950 text-white relative">
      
      {/* Visual glowing overlay grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold px-3 py-1 bg-amber-500/10 rounded-full">
            PRENDRE CONTACT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-wide mt-4 mb-3">
            {t.contactTitle}
          </h2>
          <p className="text-neutral-450 text-sm sm:text-base leading-relaxed">
            {t.contactSubtitle}
          </p>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Left Block (Lg: col-span-5) - Brand contact details & Instant links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-neutral-900/60 p-8 sm:p-10 rounded-xl border border-neutral-850">
            
            <div className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
              
              <div className="flex items-center space-x-2 space-x-reverse justify-start mb-6">
                <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </div>
                <span className="font-serif text-lg font-bold text-white tracking-wider">Brahim Propiedades</span>
              </div>

              {/* Physical Office Address info */}
              <div className={`flex items-start space-x-4 space-x-reverse ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded bg-neutral-850 text-amber-500 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Bureaux d'accueil</h5>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-1">
                    Avenue Mohammed V, Wilaya, M'diq (Maroc) <br />
                    Résidence Sofia, Marina Route de Cabo Negro
                  </p>
                </div>
              </div>

              {/* Standard mobile numbers */}
              <div className={`flex items-start space-x-4 space-x-reverse ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded bg-neutral-850 text-amber-500 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Appel Direct & Mobile</h5>
                  <p className="text-xs text-neutral-400 mt-1 font-mono">
                    +212 (0) 6 94 10 14 19 <br />
                    +212 (0) 7 76 30 58 90
                  </p>
                </div>
              </div>

              {/* Email Address */}
              <div className={`flex items-start space-x-4 space-x-reverse ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded bg-neutral-850 text-amber-500 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Courriel Électronique</h5>
                  <p className="text-xs text-neutral-400 mt-1 font-mono">
                    brahim.propiedades@hotmail.com
                  </p>
                </div>
              </div>

              {/* Availability Hours */}
              <div className={`flex items-start space-x-4 space-x-reverse ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded bg-neutral-855 text-amber-500 flex-shrink-0">
                  <Clock className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-emerald-400 font-mono">{t.contactWorkingHours}</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Réception physique sur rendez-vous / Assistance technique en continu.
                  </p>
                </div>
              </div>

            </div>

            {/* Social handles with custom designs */}
            <div className={`border-t border-neutral-800 pt-8 ${isRtl ? 'text-right' : 'text-left'}`}>
              <span className="text-xs text-neutral-500 uppercase font-mono tracking-widest">{t.contactFollowUs}</span>
              
              <div className={`mt-4 flex items-center gap-3 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                
                {/* Insta */}
                <a
                  href="https://www.instagram.com/brahim.propiedades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-neutral-850 border border-neutral-800 hover:border-amber-500/50 hover:text-amber-500 text-neutral-300 text-xs rounded transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4 text-amber-500" />
                  <span className="font-mono">Instagram</span>
                </a>

                {/* TikTok button */}
                <a
                  href="https://www.tiktok.com/@brahim.propiedades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-neutral-850 border border-neutral-800 hover:border-amber-500/50 hover:text-amber-500 text-neutral-300 text-xs rounded transition-colors cursor-pointer"
                >
                  {/* custom vector logo */}
                  <svg className="w-4 h-4 text-neutral-300 group-hover:text-amber-500 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.2-.42-.43-.61-.67-.02 2.44-.01 4.88-.01 7.32-.03 2.51-.83 5.12-2.6 6.88-1.77 1.78-4.46 2.51-6.94 2.18-2.52-.33-4.9-1.92-5.91-4.28-1.02-2.37-.8-5.27.61-7.44 1.34-2.07 3.7-3.32 6.18-3.23.01 3.93 0 3.93 0 3.93-1.12-.05-2.29.35-3.04 1.18-.75.83-.93 2.08-.55 3.12.38 1.04 1.4 1.76 2.51 1.83 1.11.08 2.22-.44 2.72-1.43.34-.67.38-1.45.37-2.2-.01-4.04-.01-8.08-.01-12.12-.01-.32-.08-.66.08-.96.15-.31.42-.51.72-.64.12-.05.25-.06.38-.07z" />
                  </svg>
                  <span className="font-mono">TikTok</span>
                </a>

                {/* Direct WhatsApp Call icon button */}
                <a
                  href="https://wa.me/212694101419"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 p-3 bg-emerald-600/10 border border-emerald-500/20 hover:bg-emerald-600/25 text-emerald-450 text-xs rounded font-bold transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>

              </div>
            </div>

          </div>

          {/* Right Block (Lg: col-span-7) - Interactive Form capture */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-850 p-8 sm:p-10 rounded-xl relative overflow-hidden">
            
            <form onSubmit={handleFormSubmit} className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
              
              {/* Submission success alert feedback */}
              {submitted && (
                <div className={`p-4 bg-emerald-500/15 border border-emerald-500/35 rounded-lg text-emerald-300 text-sm flex items-start space-x-3 space-x-reverse ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>{t.contactSuccess}</span>
                </div>
              )}

              {/* Name Field */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-450 font-bold">
                  {t.contactName}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-850 border border-neutral-800 focus:border-amber-500 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none transition-colors"
                />
              </div>

              {/* Email + Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Email Field */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-widest text-neutral-450 font-bold">
                    {t.contactEmail}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-850 border border-neutral-800 focus:border-amber-500 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone Field */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-widest text-neutral-450 font-bold">
                    {t.contactPhone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+212 ..."
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-850 border border-neutral-800 focus:border-amber-500 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none transition-colors font-mono"
                  />
                </div>

              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-455 font-bold">
                  {t.contactMessage}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-850 border border-neutral-800 focus:border-amber-500 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-655 hover:to-amber-700 disabled:opacity-50 text-neutral-950 font-extrabold text-xs uppercase tracking-widest rounded transition-all flex items-center justify-center space-x-2 space-x-reverse cursor-pointer font-serif"
              >
                <span>{loading ? '...' : t.contactSend}</span>
                <Send className="w-3.5 h-3.5" />
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
