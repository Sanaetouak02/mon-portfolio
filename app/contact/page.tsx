'use client';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">PARLONS <span className="text-cyan-400">PROJET.</span></h1>
          <p className="text-slate-400 text-lg">Une idée ? Un besoin en développement ? Envoyez-moi un message.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Infos de contact */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-purple-400 font-bold mb-2 italic tracking-widest uppercase text-xs">Email</h3>
              <p className="text-white font-medium">votre.email@exemple.com</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-cyan-400 font-bold mb-2 italic tracking-widest uppercase text-xs">Localisation</h3>
              <p className="text-white font-medium">Blida / Alger, Algérie</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-pink-400 font-bold mb-2 italic tracking-widest uppercase text-xs">Réseaux</h3>
              <div className="flex gap-4 mt-2">
                <span className="text-white hover:text-purple-400 cursor-pointer">LinkedIn</span>
                <span className="text-white hover:text-purple-400 cursor-pointer">GitHub</span>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-2">
            <form className="grid grid-cols-1 gap-6 bg-white/5 p-8 md:p-12 rounded-[2.5rem] border border-white/10 backdrop-blur-xl">
              <input type="text" placeholder="Votre Nom" className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition" />
              <input type="email" placeholder="Votre Email" className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition" />
              <textarea rows={5} placeholder="Décrivez votre idée..." className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 outline-none transition"></textarea>
              <button className="py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-black rounded-2xl hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition">
                ENVOYER L'IDÉE 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}