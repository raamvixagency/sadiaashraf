
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StrategicSection from './components/StrategicSection';
import About from './components/About';
import Skills from './components/Skills';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 selection:bg-accent selection:text-black transition-colors duration-500 overflow-x-hidden">
      <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      
      <main className="relative">
        {/* Core Sections Linked to Navbar */}
        <section id="home">
          <Hero isDarkMode={isDarkMode} />
        </section>

        {/* Transitional Content (no direct nav link, but part of the flow) */}
        <div className="reveal">
          <StrategicSection />
        </div>
        
        <section id="about" className="py-32 bg-white dark:bg-[#0a0a0a] reveal">
          <About />
        </section>
        
        <section id="skills" className="py-32 bg-slate-50 dark:bg-slate-900/10 reveal border-t border-slate-100 dark:border-white/5">
          <Skills />
        </section>
        
        <section id="experience" className="py-32 bg-white dark:bg-[#0a0a0a] reveal border-t border-slate-100 dark:border-white/5">
          <ExperienceSection />
        </section>
        
        <section id="projects" className="py-32 bg-slate-50 dark:bg-slate-900/10 reveal border-t border-slate-100 dark:border-white/5">
          <ProjectsSection />
        </section>
        
        <section id="contact" className="py-32 bg-white dark:bg-[#0a0a0a] reveal border-t border-slate-100 dark:border-white/5">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
