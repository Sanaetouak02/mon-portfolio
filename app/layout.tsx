import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-slate-950 font-sans">
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}