
import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-8">
        <div className="max-w-2xl text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-accent">Tech Stack & Mastery</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-[0.9]">
            The Technical <br className="hidden sm:block" />
            <span className="text-accent">Powerhouse.</span>
          </h2>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-sm text-base sm:text-xl border-l-2 border-slate-200 dark:border-white/10 pl-6 sm:pl-8 text-left">
          Architecting performance-first digital ecosystems using a refined, modern industrial toolkit.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <div 
            key={idx} 
            className="group relative p-8 sm:p-14 rounded-[2rem] sm:rounded-[3.5rem] bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-white/5 shadow-xl dark:shadow-none hover:border-accent/40 transition-all duration-700 overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-accent/5 rounded-full blur-[60px] sm:blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors"></div>

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-6 sm:gap-0 mb-8 sm:mb-10">
                <div className="space-y-2 sm:space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-accent transition-colors">
                    {cat.category}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xs">
                    {cat.description}
                  </p>
                </div>
                <div className="flex flex-col items-start sm:items-end">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white opacity-20 group-hover:opacity-100 group-hover:text-accent transition-all leading-none">
                    {cat.proficiency}%
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-400 mt-1">Proficiency</span>
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full mb-8 sm:mb-12 overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-1000 delay-300 group-hover:shadow-[0_0_15px_rgba(45,212,191,0.5)]"
                  style={{ width: `${cat.proficiency}%` }}
                ></div>
              </div>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-2 sm:gap-4">
                {cat.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl bg-slate-50 dark:bg-black/40 text-slate-600 dark:text-slate-300 font-bold text-[9px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] border border-slate-200/50 dark:border-white/5 hover:border-accent hover:text-accent hover:bg-white dark:hover:bg-accent/5 transition-all cursor-default group/skill shadow-sm"
                  >
                    <span className="opacity-40 mr-1 sm:mr-2 group-hover/skill:opacity-100 transition-opacity">/</span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Quote / Note */}
      <div className="mt-16 sm:mt-20 flex justify-center">
        <div className="px-6 py-4 sm:px-10 sm:py-6 rounded-2xl sm:rounded-3xl bg-accent/5 border border-accent/10 backdrop-blur-sm max-w-3xl text-center">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-xs sm:text-base italic">
            "Software is a combination of artistry and precision. My tech stack is curated to deliver both in equal measure."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
