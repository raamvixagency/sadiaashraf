
import React from 'react';

const StrategicSection: React.FC = () => {
  const tickerItems = [
    "WordPress Development", "Elementor Pro", "SEO Strategy", "Speed Optimization", 
    "WooCommerce", "Custom Themes", "Rank Math", "UX Design", "Responsive Web",
    "Plugin Integration", "Digital Marketing", "API Connections"
  ];

  return (
    <div className="relative bg-white dark:bg-[#0a0a0a] overflow-hidden py-24 sm:py-32 border-t border-slate-100 dark:border-white/5 transition-colors duration-500">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="pattern-hex" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M25 0L50 14.4V43.2L25 57.6L0 43.2V14.4L25 0Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-900 dark:text-white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern-hex)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Left Content */}
          <div className="text-left">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <span className="text-accent text-xl font-bold">*</span>
              <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-slate-400">Welcome to Creative Pixel Solutions</p>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tighter mb-6 sm:mb-8 uppercase">
              Empowering Digital <br className="hidden sm:block" />
              Growth with Tailored <br className="hidden sm:block" />
              <span className="text-accent">WordPress Solutions</span>
            </h2>
            
            <p className="text-slate-500 dark:text-slate-400 text-base sm:text-xl font-medium max-w-lg mb-8 sm:mb-12 leading-relaxed">
              We create smart, scalable WordPress solutions that simplify operations and drive results for your business.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-2">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center bg-slate-900 dark:bg-white text-white dark:text-black px-8 sm:px-10 h-14 sm:h-16 rounded-full font-black text-[10px] sm:text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all group w-full sm:w-auto"
              >
                Book A Free Consultation
              </a>
              <div className="w-12 h-12 rounded-full bg-accent hidden sm:flex items-center justify-center text-black shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-[-45deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Imagery */}
          <div className="relative flex justify-center lg:justify-end items-center mt-8 lg:mt-0">
            <div className="flex gap-3 sm:gap-4 items-center">
              <div className="w-36 h-56 sm:w-48 sm:h-72 md:w-64 md:h-96 rounded-full border border-slate-200 dark:border-white/10 overflow-hidden transform hover:scale-105 transition-transform duration-700 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" alt="Strategy Team" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="w-36 h-56 sm:w-48 sm:h-72 md:w-64 md:h-96 rounded-full border border-slate-200 dark:border-white/10 overflow-hidden mt-12 sm:mt-20 transform hover:scale-105 transition-transform duration-700 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop" alt="Innovation Team" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </div>

            {/* Circular Badge - Repositioned for mobile */}
            <div className="absolute -bottom-10 right-0 sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:md:translate-x-[-150%] sm:md:translate-y-[-20%]">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-accent/90 backdrop-blur-md p-1 flex items-center justify-center relative animate-spin-slow shadow-2xl">
                 <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="font-black text-[7px] sm:text-[9px] uppercase tracking-[0.2em] fill-black">
                    <textPath xlinkHref="#circlePath">Trusted Experts in Digital Innovation &amp; Growth • </textPath>
                  </text>
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-black rounded-full flex items-center justify-center text-accent">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 rotate-[-45deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slanted Tickers - Improved responsiveness */}
      <div className="mt-32 sm:mt-40 relative h-48 sm:h-64 flex flex-col justify-center pointer-events-none overflow-hidden select-none">
        <div className="absolute w-[120%] -left-[10%] py-4 sm:py-8 bg-accent ticker-slant z-20 shadow-2xl border-y border-black/5">
          <div className="animate-marquee">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <div key={i} className="flex items-center mx-6 sm:mx-10 text-black whitespace-nowrap">
                <span className="text-xl sm:text-3xl font-black uppercase tracking-tight">{item}</span>
                <span className="mx-4 sm:mx-8 text-xl sm:text-2xl font-bold opacity-30 text-black">*</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute w-[120%] -left-[10%] py-4 sm:py-8 bg-slate-900 dark:bg-black border-y border-accent ticker-slant-reverse z-10 shadow-2xl overflow-hidden">
          <div className="animate-marquee-reverse">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <div key={i} className="flex items-center mx-6 sm:mx-10 text-accent whitespace-nowrap">
                <span className="text-xl sm:text-3xl font-black uppercase tracking-tight">{item}</span>
                <span className="mx-4 sm:mx-8 text-xl sm:text-2xl font-bold opacity-30 text-accent">*</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicSection;
