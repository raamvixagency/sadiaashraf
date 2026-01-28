
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white pt-24 pb-12 border-t border-slate-200 dark:border-white/5 transition-colors duration-500 overflow-hidden">
      
      {/* Professional Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Architectural Foundation"
          className="w-full h-full object-cover opacity-[0.1] dark:opacity-[0.2] grayscale"
        />
        {/* Gradients to blend with the page flow and ensure contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white/90 dark:from-[#0a0a0a] dark:via-[#0a0a0a]/95 dark:to-[#0a0a0a]/90"></div>
        
        {/* Accent Glows for 'Attractive' feel */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none"></div>
      </div>

      <div className="relative z-10">
        {/* Top Contact Bar */}
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-10 border-b border-slate-200 dark:border-white/10">
            {/* Phone */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-black transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Call Anytime</p>
                <p className="text-xl font-black text-slate-900 dark:text-white">+92 3XX XXXXXXX</p>
              </div>
            </div>
            {/* Email */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-black transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Send Email</p>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xl font-black text-slate-900 dark:text-white hover:text-accent transition-colors">{PERSONAL_INFO.email}</a>
              </div>
            </div>
            {/* Address */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-black transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Location</p>
                <p className="text-xl font-black text-slate-900 dark:text-white uppercase">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Body */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <div className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              S<span className="text-accent">.</span>Ashraf
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Architecting premium WordPress ecosystems with a focus on high-performance metrics and conversion-driven design.
            </p>
            <div className="flex gap-4">
              {['whatsapp', 'facebook', 'instagram'].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-11 h-11 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:bg-accent hover:text-black hover:border-accent transition-all shadow-xl"
                >
                  <span className="capitalize text-[10px] font-black">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white">Expertise</h4>
            <ul className="space-y-4">
              {[
                'WordPress Architecture',
                'Performance Optimization',
                'SEO Dominance',
                'E-commerce Growth',
                'Custom Theme Engineering'
              ].map((service, i) => (
                <li key={i} className="flex items-center gap-3 group cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-150 transition-transform"></span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white">Our Strategic Base</h4>
            <div className="w-full h-48 rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109154.91890333!2d73.4357422!3d30.811354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922967676767677%3A0x76767676767676!2sOkara%2C%20Pakistan!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s" 
                className="w-full h-full border-0" 
                loading="lazy" 
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-white/10 pt-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              © 2025 <span className="text-accent">{PERSONAL_INFO.name.toUpperCase()}</span> — ALL RIGHTS RESERVED / SOLUTIONS BY <span className="text-slate-900 dark:text-white">S.ASHRAF</span>
            </p>
            
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 rounded-2xl bg-accent text-black flex items-center justify-center hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all shadow-2xl active:scale-90"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
