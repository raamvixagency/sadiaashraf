
import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../constants';

interface HeroProps {
  isDarkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ isDarkMode }) => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const p = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 15 + 10}s`,
    }));
    setParticles(p);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-1000 bg-white dark:bg-[#050505]">
      
      {/* High-Definition Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" 
          alt="Premium Web Engineering Workspace"
          className="w-full h-full object-cover animate-kenburns transition-opacity duration-1000 opacity-60 dark:opacity-30 brightness-105 dark:brightness-100"
        />
        
        <div className="absolute inset-0 z-1 animate-pulse opacity-20 dark:opacity-10 bg-[radial-gradient(circle_at_30%_50%,_#2dd4bf_0%,_transparent_60%)] mix-blend-overlay pointer-events-none"></div>
        
        {/* Advanced Framing Overlays */}
        <div className="absolute inset-0 transition-colors duration-1000 bg-[radial-gradient(circle_at_center,_transparent_10%,_white_100%)] dark:bg-[radial-gradient(circle_at_center,_transparent_10%,_#050505_100%)]"></div>
        <div className="absolute inset-0 transition-colors duration-1000 bg-gradient-to-r from-white/95 via-white/30 to-transparent dark:from-[#050505] dark:via-transparent dark:to-transparent"></div>
        <div className="absolute inset-0 transition-colors duration-1000 bg-gradient-to-b from-transparent via-transparent to-white dark:to-[#050505]"></div>
      </div>

      {/* Interactive Micro-Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: p.left,
              top: p.top,
              background: isDarkMode ? 'rgba(45, 212, 191, 0.8)' : 'rgba(13, 148, 136, 0.6)',
              boxShadow: isDarkMode ? '0 0 15px rgba(45, 212, 191, 1)' : '0 0 10px rgba(13, 148, 136, 0.8)',
              animation: `float-particle ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Master Content Layer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* Elite Tier Status Badge */}
          <div className="inline-flex items-center gap-3 sm:gap-4 py-2.5 sm:py-3 px-6 sm:px-8 mb-8 sm:mb-12 rounded-[1.2rem] bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl border-2 border-slate-100 dark:border-white/10 shadow-xl text-[9px] sm:text-[11px] font-black tracking-[0.3em] sm:tracking-[0.45em] uppercase text-accent text-reveal-stagger" style={{ animationDelay: '0.1s' }}>
            <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-accent"></span>
            </span>
            Engineering Modern Digital Systems
          </div>

          {/* Epic Title Block */}
          <div className="max-w-[1300px] mb-8 sm:mb-12">
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10.5rem] font-black tracking-tighter leading-[0.85] sm:leading-[0.82] text-slate-900 dark:text-white filter drop-shadow-xl">
              <span className="block text-reveal-stagger opacity-0" style={{ animationDelay: '0.3s' }}>
                Developing <span className="text-accent underline decoration-accent/20 decoration-4 sm:decoration-8 underline-offset-4 sm:underline-offset-8">Elite</span>
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-teal-600 to-slate-900 dark:via-teal-100 dark:to-white animate-glow text-reveal-stagger opacity-0" style={{ animationDelay: '0.5s' }}>
                Web Systems.
              </span>
            </h1>
          </div>

          {/* Narrative / Contextual Text */}
          <div className="max-w-3xl mb-12 sm:mb-16 p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] bg-white/60 dark:bg-black/40 backdrop-blur-3xl border border-white/80 dark:border-white/10 lg:bg-transparent lg:backdrop-blur-none lg:border-none shadow-xl lg:shadow-none transition-all duration-700">
            <p className="text-lg sm:text-2xl md:text-3xl text-slate-800 dark:text-slate-200 leading-relaxed font-bold text-reveal-stagger opacity-0" style={{ animationDelay: '0.7s' }}>
              I am <span className="text-slate-900 dark:text-white font-black underline decoration-accent/60 decoration-4 underline-offset-4 transition-all hover:decoration-slate-900 dark:hover:decoration-white">{PERSONAL_INFO.name}</span>. Senior WordPress Architect building high-performance, conversion-optimized ecosystems for global clients.
            </p>
          </div>

          {/* Navigation Action Cluster */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 w-full sm:w-auto text-reveal-stagger opacity-0" style={{ animationDelay: '0.9s' }}>
            <a 
              href="#projects" 
              className="group relative w-full sm:w-[240px] md:w-[280px] flex items-center justify-center h-16 sm:h-20 bg-accent text-black rounded-[1.2rem] sm:rounded-[1.6rem] font-black text-[12px] sm:text-[14px] uppercase tracking-[0.25em] sm:tracking-[0.35em] transition-all hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black hover:shadow-2xl hover:-translate-y-1.5 active:scale-95 overflow-hidden shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Work 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-300 to-white opacity-0 group-hover:opacity-40 transition-opacity"></div>
            </a>
            
            <a 
              href="#contact" 
              className="w-full sm:w-[240px] md:w-[280px] flex items-center justify-center h-16 sm:h-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-3xl border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-[1.2rem] sm:rounded-[1.6rem] font-black text-[12px] sm:text-[14px] uppercase tracking-[0.25em] sm:tracking-[0.35em] hover:bg-white dark:hover:bg-slate-800 hover:border-accent dark:hover:border-accent/60 hover:-translate-y-1.5 transition-all group shadow-xl"
            >
              Start Project
            </a>
          </div>
        </div>
      </div>

      {/* Minimalist Branding Scroll Indicator - Hidden on small mobile to reduce clutter */}
      <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 hidden xs:flex flex-col items-center gap-3 sm:gap-5 opacity-40 hover:opacity-100 transition-opacity duration-500 group cursor-pointer animate-bounce">
         <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] sm:tracking-[0.6em] text-slate-400 group-hover:text-accent transition-colors">Scroll</span>
         <div className="w-[1.5px] h-12 sm:h-20 bg-gradient-to-b from-accent to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
