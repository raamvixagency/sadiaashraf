
import React, { useState } from 'react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.firstName || !formState.email || !formState.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitted(true);
      setFormState({ firstName: '', lastName: '', email: '', message: '' });
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-white/5 rounded-[2.5rem] sm:rounded-[4rem] p-6 sm:p-16 lg:p-24 relative overflow-hidden shadow-2xl backdrop-blur-md">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-accent/5 rounded-full blur-[80px] sm:blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-accent/5 rounded-full blur-[80px] sm:blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-3 mb-6 sm:mb-8 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-accent">Get In Touch</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-6 sm:mb-10 leading-[1] tracking-tighter uppercase">
              Let's Scale Your <br className="hidden sm:block" />
              <span className="text-accent">Digital Footprint.</span>
            </h2>
            
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-medium mb-10 sm:mb-12 max-w-lg mx-auto lg:mx-0">
              Ready to take your online presence to the next level? I specialize in high-performance WordPress systems that drive results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-8 text-left">
              <div className="flex items-center gap-4 sm:gap-6 group">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-black transition-all shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-400 mb-0.5 sm:mb-1">Direct Communication</p>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-base sm:text-xl font-black text-slate-800 dark:text-white hover:text-accent transition-colors block truncate">{PERSONAL_INFO.email}</a>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-6 group">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-black transition-all shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-400 mb-0.5 sm:mb-1">Regional HQ</p>
                  <p className="text-base sm:text-xl font-black text-slate-800 dark:text-white uppercase">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            {submitted ? (
              <div className="bg-white dark:bg-black/60 p-8 sm:p-14 rounded-[2rem] sm:rounded-[3rem] border border-accent/20 flex flex-col items-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 sm:h-12 sm:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white uppercase">Inquiry Received!</h3>
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">Thank you for reaching out. I'll review your requirements and get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3.5 sm:px-10 sm:py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest rounded-xl sm:rounded-2xl hover:bg-accent hover:text-black transition-all text-xs"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="space-y-4 sm:space-y-6 bg-white dark:bg-black/40 p-8 sm:p-14 rounded-[2rem] sm:rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-2xl" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">First Name *</label>
                    <input 
                        type="text" 
                        name="firstName"
                        value={formState.firstName}
                        onChange={handleInputChange}
                        placeholder="e.g. John" 
                        className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all font-bold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Last Name</label>
                    <input 
                        type="text" 
                        name="lastName"
                        value={formState.lastName}
                        onChange={handleInputChange}
                        placeholder="e.g. Doe" 
                        className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all font-bold"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Professional Email *</label>
                  <input 
                      type="email" 
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com" 
                      className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Message *</label>
                  <textarea 
                      name="message"
                      rows={4} 
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or goals..." 
                      className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none font-bold"
                  ></textarea>
                </div>
                
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-4 rounded-xl text-xs sm:text-sm font-bold animate-pulse">
                    {error}
                  </div>
                )}

                <button 
                  disabled={isSubmitting}
                  className={`w-full py-5 sm:py-6 bg-accent text-black font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] rounded-xl sm:rounded-2xl hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all transform hover:-translate-y-1 shadow-2xl shadow-accent/20 active:scale-95 flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? 'Processing...' : 'Initiate Project'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
