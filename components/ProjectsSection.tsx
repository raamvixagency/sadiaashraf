
import React from 'react';
import { PROJECTS } from '../constants';

const ProjectsSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 sm:mb-6 tracking-tighter uppercase">Global Portfolio</h2>
          <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto md:mx-0">Engineered solutions that combine aesthetic excellence with technical precision.</p>
        </div>
        <button className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-slate-900 dark:bg-slate-900 text-white font-black text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.3em] rounded-xl sm:rounded-2xl border border-white/10 hover:bg-accent hover:text-black hover:border-accent transition-all shadow-xl">
          Explore All Projects →
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
        {PROJECTS.map((project, idx) => (
          <div key={idx} className="group flex flex-col h-full rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-white/5 hover:border-accent/20 transition-all duration-700 hover:shadow-2xl">
            <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 dark:from-[#0a0a0a] via-transparent to-transparent opacity-60"></div>
            </div>
            <div className="p-8 sm:p-14 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 sm:px-5 py-1.5 sm:py-2 bg-accent/10 text-accent text-[8px] sm:text-[10px] font-black uppercase tracking-widest rounded-full border border-accent/20">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 sm:mb-6 tracking-tight leading-tight">{project.title}</h3>
              <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 mb-8 sm:mb-10 leading-relaxed font-medium flex-grow">
                {project.description}
              </p>
              <div className="pt-6 sm:pt-8 border-t border-slate-100 dark:border-white/5">
                <a href="#" className="inline-flex items-center text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-900 dark:text-white hover:text-accent transition-colors group/link">
                  View Case Study
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 ml-3 sm:ml-4 group-hover/link:translate-x-3 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
