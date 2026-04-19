"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Philosophy" },
  { href: "/services", label: "Nourishment" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Consult" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-24 border-b border-forest/10 flex items-center justify-between px-6 md:px-16 container mx-auto relative z-50">
      <Link href="/" onClick={() => setIsOpen(false)} className="font-display font-bold text-2xl text-forest tracking-wider uppercase z-50 relative">
        Swasthistaa
      </Link>
      
      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase z-50 relative">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-forest transition-colors">
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile Hamburger Toggle */}
      <button 
        className="md:hidden flex flex-col gap-2 z-50 relative p-2 outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        <motion.div animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 10 : 0 }} transition={{ duration: 0.3 }} className="w-8 h-0.5 bg-forest" />
        <motion.div animate={{ opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.3 }} className="w-8 h-0.5 bg-forest" />
        <motion.div animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -10 : 0 }} transition={{ duration: 0.3 }} className="w-8 h-0.5 bg-forest" />
      </button>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full h-screen bg-parchment flex flex-col pt-32 px-8 z-40 md:hidden"
          >
            <div className="flex flex-col gap-8 font-display text-5xl text-forest mt-8">
              {links.map((link, i) => (
                <motion.div 
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                >
                  <Link href={link.href} onClick={() => setIsOpen(false)} className="hover:text-gold transition-colors block">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="mt-auto pb-16 pt-8 border-t border-forest/10 w-full"
            >
               <h4 className="font-sans text-xs uppercase tracking-widest text-forest/70 mb-4">Direct Contact</h4>
               <p className="font-serif text-forest text-lg">karan@swasthistaa.com</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
