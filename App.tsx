
import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import Services from './components/Services';
import { GitHubLive } from './components/GitHubLive';
import { Blog } from './components/Blog';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Dynamic Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled ? 'py-4 glass border-b border-white/10' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm">MF</div>
            <span className={isScrolled ? 'opacity-100' : 'opacity-100'}>Mohamed<span className="text-blue-500">.</span></span>
          </div>
          
          <div className="hidden lg:flex gap-10 text-sm font-bold uppercase tracking-widest text-slate-400">
            <a href="#about" className="hover:text-blue-400 transition-all">Profil</a>
            <a href="#services" className="hover:text-blue-400 transition-all">Services</a>
            <a href="#projects" className="hover:text-blue-400 transition-all">Travaux</a>
            <a href="#skills" className="hover:text-blue-400 transition-all">Expertise</a>
            <a href="#contact" className="hover:text-blue-400 transition-all">Contact</a>
          </div>

          <a href="#contact" className="px-6 py-2.5 bg-white text-black text-sm font-black rounded-full hover:bg-blue-600 hover:text-white transition-all">
            Parlons-en
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <section id="github-live" className="py-24 px-6 max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3" />
                En direct
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">GitHub en <span className="gradient-text">temps réel</span></h2>
              <p className="text-slate-400 leading-relaxed">
                Mes derniers dépôts publics, récupérés via l'API GitHub. Stars, langages et activité à jour.
              </p>
              <a href="https://github.com/mohamedeyaf820" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 rounded-full font-black text-sm hover:bg-white/5 transition-all">
                Voir mon profil complet
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="lg:col-span-2">
              <GitHubLive />
            </div>
          </div>
        </section>
        <Education />
        <Services />
        <Projects />
        <Skills />
        <Testimonials />
        <Blog />
        <Contact />
      </main>

      <Footer />
      <ChatAssistant />
    </div>
  );
};

export default App;
