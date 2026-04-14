'use client';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    year: "2026 - Présent",
    title: "Développeur Full-Stack Freelance",
    location: "Algérie",
    desc: "Conception de solutions web pour PME et gestion d'agences publicitaires."
  },
  {
    year: "2025",
    title: "Projet Fin d'Études - CERIST",
    location: "Alger",
    desc: "Implémentation d'attaques par canaux cachés (SCA) basées sur le Deep Learning (Transformers/Bi-LSTM)."
  },
  {
    year: "2024 - 2025",
    title: "Master en Informatique",
    location: "Université Blida 1",
    desc: "Spécialisation en Intelligence Artificielle et Sécurité des Systèmes."
  }
];

export default function Timeline() {
  return (
    <section className="py-24 px-6 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-black text-white mb-16 text-center italic">PARCOURS.</h2>
        
        <div className="relative border-l border-white/10 ml-4 md:ml-0">
          {EXPERIENCES.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="mb-12 ml-8 relative"
            >
              {/* Le point sur la ligne */}
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-purple-500 border-4 border-slate-950" />
              
              <span className="text-purple-400 font-bold text-sm tracking-widest">{exp.year}</span>
              <h3 className="text-2xl font-bold text-white mt-1">{exp.title}</h3>
              <p className="text-cyan-400 text-sm mb-3 font-medium">{exp.location}</p>
              <p className="text-slate-400 leading-relaxed max-w-xl">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}