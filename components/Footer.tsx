export default function Footer() {
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900 text-center">
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} — Conçu avec Next.js & Passion en Algérie.
      </p>
    </footer>
  );
}