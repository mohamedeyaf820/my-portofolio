import React from 'react';

export const Blog: React.FC = () => (
  <section id="blog" className="py-24 px-6 max-w-5xl mx-auto relative">
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
      Réflexions
    </div>
    <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Articles & <span className="gradient-text">Réflexions</span></h2>
    <p className="text-slate-400 mb-14 max-w-xl">Notes sur le développement, la data science et la construction de produits numériques.</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { title: "Construire MushafPlus : PWA Coran en React", date: "Août 2026", tags: ["React", "PWA"], desc: "Comment j'ai conçu une application de lecture du Coran avec double riwaya, 54 récitateurs et mode hors-ligne complet." },
        { title: "Mémoire de thèse : Data Science au Sénégal", date: "Juin 2025", tags: ["Python", "ML"], desc: "Notebooks et méthodologie du mémoire de thèse sur l'application du machine learning aux données locales." },
        { title: "Quran-Senegql : Éduquer par le numérique", date: "Mars 2025", tags: ["Éducation", "React"], desc: "Le développement d'une plateforme d'apprentissage du Coran interactive pour le Sénégal : défis et apprentissages." },
      ].map(article => (
        <a key={article.title} href="#" className="glass rounded-[2.5rem] p-8 border-white/5 hover:border-blue-500/30 transition-all group block">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] text-slate-500 font-medium">{article.date}</span>
            <span className="w-1 h-1 rounded-full bg-slate-700" />
            <div className="flex gap-1.5">
              {article.tags.map(t => <span key={t} className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 text-[9px] font-bold uppercase tracking-widest">{t}</span>)}
            </div>
          </div>
          <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{article.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{article.desc}</p>
        </a>
      ))}
    </div>
  </section>
);
