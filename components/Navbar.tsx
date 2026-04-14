'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/10 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <div className="text-2xl font-black text-white italic">PORTFOLIO.</div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
  <Link href="/" className="hover:text-white transition">ACCUEIL</Link>
  
  {/* On change le lien ici : de #projets vers /projets */}
  <Link href="/projets" className="hover:text-white transition">PROJETS</Link>
  
  <Link href="/contact" className="px-5 py-2 border border-white/20 rounded-full hover:bg-white hover:text-black transition duration-300">
    CONTACT
  </Link>
</div>
      </div>
    </nav>
  );
}