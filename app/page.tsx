
'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Timeline from '../components/Timeline';

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      
      {/* SECTION HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full filter blur-[120px] animate-pulse delay-700"></div>

        <div className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-slate-300 text-xs font-bold tracking-widest uppercase mb-8 inline-block">
              Développeur Full-Stack & Expert SCA
            </span>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-tight">
              DESIGN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400">
                DIGITAL
              </span>
            </h1>
            <p className="mt-8 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Basé en Algérie, je transforme vos idées en solutions web modernes et sécurisées.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/projets" className="px-10 py-4 bg-white text-black rounded-full font-black hover:bg-slate-200 transition-all shadow-lg shadow-white/10 text-center">
                VOIR MES PROJETS
              </Link>
              <Link href="/contact" className="px-10 py-4 bg-slate-900 border border-white/10 rounded-full font-black hover:bg-slate-800 transition-all text-center">
                ME CONTACTER
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION COMPÉTENCES */}
      <section className="py-24 px-6 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Frontend", tools: "Next.js, React, Tailwind", color: "from-blue-500" },
            { name: "Backend", tools: "Python, Laravel, SQL", color: "from-purple-500" },
            { name: "IA & Sécurité", tools: "Deep Learning, SCA, CERIST", color: "from-cyan-500" },
            { name: "DevOps", tools: "Git, Vercel, Docker", color: "from-pink-500" }
          ].map((skill, i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${skill.color} to-transparent mb-6 opacity-60`}></div>
              <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
              <p className="text-slate-500 text-sm">{skill.tools}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TIMELINE DE PARCOURS */}
      <Timeline />

    </main>
  );
}