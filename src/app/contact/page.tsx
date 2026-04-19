"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } }
};

export default function Contact() {
  return (
    <div className="flex flex-col w-full pb-16 md:pb-32 bg-parchment text-forest relative">
      
      {/* Floating WhatsApp CTA */}
      <a 
        href="https://wa.me/9141150551" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-forest text-parchment px-6 py-4 font-sans tracking-widest text-xs uppercase shadow-2xl hover:bg-gold hover:text-forest transition-colors duration-300"
      >
        Chat on WhatsApp
      </a>

      {/* Hero section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-6 md:px-16 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="max-w-2xl"
          >
            <motion.div variants={fadeIn} className="text-forest font-sans tracking-[0.2em] text-sm uppercase mb-6">
              Consultation Inquiry
            </motion.div>
            <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl leading-tight text-forest">
              Begin the <br/>restoration.
            </motion.h1>
            <motion.p variants={fadeIn} className="font-serif text-lg md:text-xl mt-8 opacity-80 text-charcoal">
              We accept a limited number of clients per quarter to ensure clinical precision and profound attention.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="hidden md:block relative w-full aspect-square md:aspect-[4/3] overflow-hidden border border-forest/10"
          >
            <Image 
              src="/images/contact_hero.png"
              alt="Zen balancing stones representing restoration"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Form & Info Section */}
      <section className="px-6 md:px-16 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full bg-white p-6 sm:p-10 md:p-16 shadow-sm border border-forest/5"
          >
            <form className="flex flex-col space-y-8" action="/api/contact">
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="font-sans text-xs uppercase tracking-widest text-forest">Full Name</label>
                <input id="name" type="text" className="border-b border-forest/20 bg-transparent py-2 px-1 outline-none focus:border-forest transition-colors font-serif text-charcoal text-lg" required />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="font-sans text-xs uppercase tracking-widest text-forest">Email Address</label>
                <input id="email" type="email" className="border-b border-forest/20 bg-transparent py-2 px-1 outline-none focus:border-forest transition-colors font-serif text-charcoal text-lg" required />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="goal" className="font-sans text-xs uppercase tracking-widest text-forest">Wellness Intent (Briefly summarize your goal)</label>
                <textarea id="goal" rows={4} className="border-b border-forest/20 bg-transparent py-2 px-1 outline-none focus:border-forest transition-colors font-serif text-charcoal text-lg resize-none" required />
              </div>

              <button type="submit" className="bg-forest text-parchment font-sans uppercase tracking-widest text-sm py-5 mt-4 hover:bg-gold hover:text-forest transition-colors duration-500">
                Submit Inquiry
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col justify-center space-y-12 py-10 lg:pl-12"
          >
            <div>
              <h3 className="font-display text-3xl text-forest mb-4">The Process</h3>
              <p className="font-serif text-charcoal/70 leading-relaxed text-lg mb-8">
                Due to the highly individualized nature of our clinical care, we map out a stringent onboarding process to ensure mutual alignment before beginning any protocol.
              </p>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="font-display text-2xl text-gold/60">01</span>
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-widest text-forest mb-1">Inquiry Assessment</h4>
                    <p className="font-serif text-charcoal/60 text-base">We review your submission to ensure our clinical capability aligns exactly with your intent.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-display text-2xl text-gold/60">02</span>
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-widest text-forest mb-1">Discovery Call</h4>
                    <p className="font-serif text-charcoal/60 text-base">A brief 15-minute consultation to discuss baseline metrics and logistical readiness.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-display text-2xl text-gold/60">03</span>
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-widest text-forest mb-1">Diagnostic Deep Dive</h4>
                    <p className="font-serif text-charcoal/60 text-base">The official beginning. Comprehensive blood work review, dosha assessment, and structural planning.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="pt-8 border-t border-forest/10">
              <h4 className="font-sans text-xs uppercase tracking-widest text-forest mb-4">Direct Contact</h4>
              <p className="font-serif text-charcoal/80 text-lg">
                karan@swasthistaa.com<br/>
                <span className="text-sm mt-2 block text-charcoal/60">Average response time: 24-48 business hours.</span>
              </p>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
