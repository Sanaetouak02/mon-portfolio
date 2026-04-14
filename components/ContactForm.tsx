'use client';
import { motion } from 'framer-motion';

export default function ContactForm() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto p-8 md:p-12 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl"
    >
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-slate-400 ml-2">Votre Nom</label>
          <input type="text" className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition" placeholder="Nom complet" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-slate-400 ml-2">Votre Email</label>
          <input type="email" className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition" placeholder="email@exemple.com" />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-sm text-slate-400 ml-2">Votre Idée / Projet</label>
          <textarea rows={4} className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition" placeholder="Décrivez votre projet en quelques mots..."></textarea>
        </div>
        <button className="md:col-span-2 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black rounded-2xl hover:opacity-90 transition shadow-lg shadow-purple-500/20">
          ENVOYER L'IDÉE 🚀
        </button>
      </form>
    </motion.div>
  );
}