
import React from 'react';
import { PERSONAL_INFO, EDUCATION, CERTIFICATIONS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 lg:items-center mb-24 sm:mb-32">
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-3 sm:gap-4 mb-6">
            <span className="h-[2px] w-8 sm:w-12 bg-accent"></span>
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-accent">Biography</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tighter uppercase mb-6 sm:mb-10">
            Precision-Driven <br />
            <span className="text-accent">Web Architect.</span>
          </h2>
          <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8 sm:mb-12">
            {PERSONAL_INFO.summary}
          </p>
          
          {/* Stats Bar - Adaptive Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 sm:py-10 border-y border-slate-100 dark:border-white/5">
            {PERSONAL_INFO.stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-1">{stat.value}</p>
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 relative mt-8 lg:mt-0">
          <div className="aspect-square rounded-[2.5rem] sm:rounded-[4rem] bg-slate-100 dark:bg-slate-900 overflow-hidden relative group shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" 
              alt="Sadia Ashraf Workspace" 
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 dark:from-black/80 to-transparent flex items-end p-8 sm:p-12">
               <div>
                  <p className="text-white font-black text-xl sm:text-2xl uppercase tracking-tighter mb-1 sm:mb-2">Based in Okara</p>
                  <p className="text-accent text-[10px] sm:text-xs font-bold uppercase tracking-widest">Global Outreach Support</p>
               </div>
            </div>
          </div>
          {/* Floating badge - Responsive Sizing */}
          <div className="absolute -bottom-6 -right-4 sm:-bottom-10 sm:-right-6">
            <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-accent flex flex-col items-center justify-center text-black text-center p-3 sm:p-4 shadow-2xl animate-bounce-slow">
              <p className="text-2xl sm:text-3xl font-black mb-0.5 sm:mb-1">4+</p>
              <p className="text-[8px] sm:text-[10px] font-black uppercase leading-tight tracking-widest">Academic <br /> Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Split Details Section */}
      <div className="grid lg:grid-cols-2 gap-16 sm:gap-24 items-start">
        {/* Education Timeline */}
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-8 sm:mb-12 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            Academic Foundation
          </h3>
          <div className="space-y-10 sm:space-y-12">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="group relative pl-8 sm:pl-10 border-l-2 border-slate-100 dark:border-slate-800 hover:border-accent transition-colors">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-[#0a0a0a] border-2 border-slate-200 dark:border-slate-700 group-hover:border-accent transition-all group-hover:scale-125"></div>
                <div className="mb-2">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-accent mb-1 sm:mb-2 block">{edu.period}</span>
                  <h4 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-1 group-hover:text-accent transition-colors">{edu.degree}</h4>
                  <p className="text-[11px] sm:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications and Core Philosophy */}
        <div className="space-y-16 sm:space-y-20">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-8 sm:mb-12 flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Verified Expertise
            </h3>
            <div className="grid gap-4 sm:gap-6">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 flex items-center justify-between group hover:shadow-xl hover:border-accent/20 transition-all cursor-default">
                  <div className="pr-4">
                    <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-400 mb-1">{cert.issuer}</p>
                    <h4 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200 leading-tight">{cert.name}</h4>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 dark:bg-accent p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] text-white dark:text-black shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-10 group-hover:rotate-12 transition-transform">
               <svg className="w-24 h-24 sm:w-32 sm:h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M11.647 22.911c.153.01.307.015.461.015 5.508 0 10-4.491 10-10 0-5.508-4.492-10-10-10s-10 4.492-10 10c0 .447.03.887.087 1.317.077.586.602.994 1.188.916.585-.077.994-.602.917-1.188-.041-.314-.063-.634-.063-.959 0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8c-.113 0-.225-.004-.336-.011-.59-.036-1.101.408-1.137 1-.036.589.408 1.101.998 1.137z"/></svg>
            </div>
            <h3 className="text-lg sm:text-xl font-black mb-6 sm:mb-8 uppercase tracking-[0.2em]">Our Code of Ethics</h3>
            <ul className="space-y-4 sm:space-y-6 font-bold text-slate-300 dark:text-slate-900 text-sm sm:text-base">
              <li className="flex items-start gap-3 sm:gap-4">
                <span className="text-accent dark:text-white mt-1">✓</span>
                <span>User Experience (UX) first, always.</span>
              </li>
              <li className="flex items-start gap-3 sm:gap-4">
                <span className="text-accent dark:text-white mt-1">✓</span>
                <span>Security is never an after-thought.</span>
              </li>
              <li className="flex items-start gap-3 sm:gap-4">
                <span className="text-accent dark:text-white mt-1">✓</span>
                <span>Scalability baked into the core foundation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
