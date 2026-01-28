
import React from 'react';
import { EXPERIENCE } from '../constants';

const ExperienceSection: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter uppercase">The Journey</h2>
        <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
      </div>

      <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-0">
        {EXPERIENCE.map((exp, idx) => (
          <div key={idx} className="mb-20 relative pl-10 md:pl-16">
            {/* Timeline Indicator */}
            <div className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent border-4 border-white dark:border-[#0a0a0a] shadow-xl shadow-accent/20"></div>
            
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-8 gap-4">
              <div>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-1">{exp.role}</h3>
                <p className="text-xl font-bold text-accent uppercase tracking-widest">{exp.company}</p>
              </div>
              <div className="flex flex-col md:items-end">
                <span className="inline-block px-5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase tracking-[0.3em] mb-3">
                  {exp.period}
                </span>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{exp.location}</p>
              </div>
            </div>
            
            <ul className="grid gap-5 bg-slate-50 dark:bg-slate-900/30 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-sm dark:shadow-none">
              {exp.details.map((detail, dIdx) => (
                <li key={dIdx} className="flex items-start gap-5 group">
                  <div className="mt-2 w-2 h-2 rounded-full bg-accent/60 group-hover:scale-150 transition-transform shrink-0"></div>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium text-base md:text-lg">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
