'use client';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/constants';

export default function ProjetsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 px-6 selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* EN-TÊTE DE LA PAGE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-center md:text-left"
        >
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase">
            Projets <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Web & Logiciels</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl leading-relaxed">
            D&eacute;couvrez une collection compl&egrave;te de mes r&eacute;alisations, couvrant le d&eacute;veloppement Full-stack, 
            la gestion de bases de donn&eacute;es MySQL et la conception logicielle.
          </p>
        </motion.div>

        {/* LISTE DES PROJETS */}
        <div className="space-y-40">
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
            >
              {/* COLONNE GAUCHE : VISUEL & TECHNOS */}
              <div className="lg:sticky lg:top-32">
                <div className="relative group rounded-[2.5rem] overflow-hidden border border-white/10 bg-slate-900 aspect-video mb-8 shadow-2xl shadow-cyan-900/10">
                   <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center overflow-hidden">
                     <span className="text-white/5 font-black text-[12rem] absolute -bottom-10 -right-10 select-none">
                        0{index + 1}
                     </span>
                     <div className="relative z-10 text-center px-4">
                        <p className="text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-2">Environnement</p>
                        <p className="text-white font-bold text-xl md:text-2xl uppercase tracking-widest">{project.env}</p>
                     </div>
                   </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* COLONNE DROITE : DÉTAILS TECHNIQUES */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">{project.title}</h2>
                  <div className="p-6 bg-white/5 border-l-4 border-cyan-500 rounded-r-2xl">
                    <p className="text-slate-300 text-lg leading-relaxed italic">
                      &ldquo;{project.details}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Section Pages & Modules */}
                <div className="space-y-6">
                  <h3 className="text-purple-400 font-black tracking-widest text-xs uppercase flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-purple-500"></span>
                    Pages &amp; Fonctionnalit&eacute;s Cl&eacute;s
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.pages?.map((page, i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-400 bg-slate-900/50 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-all hover:bg-slate-900">
                        <span className="text-cyan-500 text-sm">&rsaquo;</span>
                        <span className="text-sm font-medium">{page}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bouton d'action */}
                <div className="pt-8">
                  <button className="group relative px-10 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:pr-14 active:scale-95">
                    <span className="relative z-10 uppercase text-xs tracking-widest">D&eacute;couvrir le Projet</span>
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
                      &rarr;
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SECTION FOOTER DE PAGE */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-48 py-20 border-t border-white/5 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-tighter">Un projet similaire en t&ecirc;te ?</h2>
          <p className="text-slate-500 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Que ce soit pour du PHP, Java, Python ou Next.js, je peux vous aider &agrave; concevoir 
            votre solution de A &agrave; Z avec MySQL.
          </p>
          <a 
            href="/contact" 
            className="inline-block px-12 py-5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black hover:shadow-2xl hover:shadow-cyan-500/20 transition-all hover:-translate-y-1 uppercase tracking-widest text-sm"
          >
            Discutons-en maintenant
          </a>
        </motion.div>

      </div>
    </main>
  );
}