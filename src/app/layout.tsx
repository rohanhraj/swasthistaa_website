import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swasthistaa | Science of Nourishment. Art of Wellness.",
  description: "A complete philosophy of nourishment combining 5,000 years of Ayurvedic intelligence with modern nutritional precision. Not a diet programme, but a holistic journey.",
  keywords: ["Ayurvedic wellness consulting", "holistic nourishment plan", "nutritionist", "Swasthistaa"],
  openGraph: {
    title: "Swasthistaa | Art of Wellness",
    description: "Treat every client as a singular ecosystem. Restore the body's oldest intelligence.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${montserrat.variable}`}>
      <body className="antialiased font-serif bg-parchment text-charcoal flex flex-col min-h-screen">
        {/* Navigation placeholder */}
        <nav className="w-full h-24 border-b border-forest/10 flex items-center justify-between px-8 md:px-16 container mx-auto">
          <div className="font-display font-bold text-2xl text-forest tracking-wider uppercase">Swasthistaa</div>
          <div className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase">
            <a href="/" className="hover:text-forest transition-colors">Home</a>
            <a href="/about" className="hover:text-forest transition-colors">Philosophy</a>
            <a href="/services" className="hover:text-forest transition-colors">Nourishment</a>
            <a href="/journal" className="hover:text-forest transition-colors">Journal</a>
            <a href="/contact" className="hover:text-forest transition-colors">Consult</a>
          </div>
        </nav>
        
        <main className="flex-1">
          {children}
        </main>

        <footer className="w-full bg-forest text-parchment py-12 px-8 md:px-16 mt-32">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="font-display font-bold text-3xl mb-4">SWASTHISTAA</div>
              <p className="font-serif text-xl italic opacity-80 max-w-sm">"The body that is nourished with wisdom does not age — it deepens."</p>
            </div>
            <div className="flex flex-col md:items-end justify-center font-sans space-y-2 opacity-80 text-sm">
              <a href="/contact">hello@swasthistaa.com</a>
              <span>@swasthistaa</span>
              <span className="mt-8 text-xs opacity-50">&copy; 2026 Swasthistaa. All rights reserved.</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
