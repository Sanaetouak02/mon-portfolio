'use client';
import { motion } from 'framer-motion';
import { PROJECTS } from '../../constants';

export default function ProjetsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de la page */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center md:text-left"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            MES <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-glow">RÉALISATIONS</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Une sélection de mes travaux récents, allant du développement d'applications web complexes à la cybersécurité.
          </p>
        </motion.div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-slate-900/40 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-purple-500/30 transition-all duration-500"
            >
              {/* Overlay de lumière au survol */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="p-8 md:p-12 relative z-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 text-slate-300 rounded-full border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex items-center gap-4">
                  <a 
                    href={project.link} 
                    className="inline-flex items-center gap-2 text-white font-bold text-sm tracking-widest group/link"
                  >
                    DÉCOUVRIR LE PROJET 
                    <span className="group-hover/link:translate-x-2 transition-transform">→</span>
                  </a>
                </div>
              </div>

              {/* Petit badge décoratif en haut à droite */}
              <div className="absolute top-6 right-8 text-slate-800 font-black text-6xl select-none opacity-20">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA de fin de page */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 rounded-[3rem] bg-white/5 border border-white/10 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Vous avez un projet similaire ?</h2>
          <p className="text-slate-400 mb-8 text-lg">Je suis toujours prêt à relever de nouveaux défis techniques.</p>
          <a 
            href="/contact" 
            className="px-8 py-4 bg-white text-black rounded-full font-black hover:bg-purple-400 transition-all"
          >
            PARLONS-EN ENSEMBLE
          </a>
        </motion.div>
      </div>
    </main>
  );
}