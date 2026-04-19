"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { useState } from "react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

// Reusable Accordion Component
function Accordion({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-parchment/20 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="font-display text-2xl group-hover:text-gold transition-colors duration-300">{title}</span>
        <span className={`transform transition-transform duration-500 font-sans text-gold ${isOpen ? 'rotate-180' : ''}`}>
          ↓
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2 text-parchment/80 font-serif leading-relaxed text-lg">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Light version for FAQ
function AccordionLight({ title, children }: { title: string, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-forest/20 py-8">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-start text-left focus:outline-none group gap-4"
      >
        <span className="font-display text-2xl text-forest group-hover:text-gold transition-colors duration-300">{title}</span>
        <span className={`transform transition-transform duration-500 font-sans text-forest mt-1 ${isOpen ? 'rotate-180' : ''}`}>
          +
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2 text-charcoal/80 font-serif leading-relaxed text-lg pr-12">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  return (
    <div className="flex flex-col w-full bg-forest text-parchment">
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-16 container mx-auto">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-5xl"
        >
          <motion.div variants={fadeIn} className="text-gold font-sans tracking-[0.2em] text-sm uppercase mb-6 flex items-center gap-4">
            <div className="w-8 h-px bg-gold"></div>
            Intelligent Nourishment
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight">
            Structuring your <br/>natural form.
          </motion.h1>
          <motion.p variants={fadeIn} className="font-serif text-lg md:text-2xl mt-8 opacity-80 max-w-2xl leading-relaxed">
            We don't provide diet plans. We build highly curated nutritional allies designed specifically for your unique ancestral makeup and cellular information.
          </motion.p>
        </motion.div>
      </section>

      {/* NEW: Expanded Services with Accordions */}
      <section className="px-6 md:px-16 container mx-auto pb-16 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Service 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-parchment/5 p-8 md:p-14 border border-parchment/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 md:p-10 font-display text-7xl md:text-8xl text-parchment/5 select-none pointer-events-none group-hover:text-gold/10 transition-colors duration-1000">01</div>
            
            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl mb-6 pr-12">The Singular Ecosystem</h3>
              <p className="font-serif text-base md:text-lg opacity-80 mb-8 md:mb-12 min-h-[80px]">
                A 3-month comprehensive journey to restore instinct and cellular alignment. High-touch, deeply personalized clinical care.
              </p>
              
              <div className="mb-12">
                <Accordion title="Deliverables & Diagnostics" defaultOpen>
                  <ul className="list-disc pl-5 space-y-3 mt-2 marker:text-gold">
                    <li>Comprehensive Gut Microbiome Profiling</li>
                    <li>Ayurvedic Dosha & Prakriti Assessment</li>
                    <li>Custom Herbal & Botanical Formula Creation</li>
                    <li>Daily Menu Scaffolding (Not strict plans)</li>
                  </ul>
                </Accordion>
                <Accordion title="Support Structure">
                  <ul className="list-disc pl-5 space-y-3 mt-2 marker:text-gold">
                    <li>Bi-weekly 60-minute Clinical Consultations</li>
                    <li>Direct messaging access to your nutritionist</li>
                    <li>Adjustments based on real-time biofeedback</li>
                  </ul>
                </Accordion>
                <Accordion title="Investment">
                  <p className="mt-2">Starting at $2,500 for the 12-week protocol. Limited to 10 active clients per quarter to ensure uncompromising quality of care.</p>
                </Accordion>
              </div>

              <a href="/contact" className="inline-flex items-center gap-4 font-sans uppercase text-sm tracking-widest text-gold hover:opacity-70 transition-opacity">
                <span>Inquire for Availability</span>
                <span className="text-xl">→</span>
              </a>
            </div>
          </motion.div>

          {/* Service 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="bg-parchment/5 p-8 md:p-14 border border-parchment/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 md:p-10 font-display text-7xl md:text-8xl text-parchment/5 select-none pointer-events-none group-hover:text-gold/10 transition-colors duration-1000">02</div>
            
            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl mb-6 pr-12">Clinical Precision Deep Dive</h3>
              <p className="font-serif text-base md:text-lg opacity-80 mb-8 md:mb-12 min-h-[80px]">
                A singular masterclass consultation evaluating your biological markers, ending in a prescriptive intelligent outline.
              </p>
              
              <div className="mb-12">
                <Accordion title="Deliverables & Diagnostics" defaultOpen>
                  <ul className="list-disc pl-5 space-y-3 mt-2 marker:text-gold">
                    <li>90-minute Intensive Strategy Session</li>
                    <li>Complete medical history & blood panel review</li>
                    <li>Identification of hormonal / metabolic roadblocks</li>
                    <li>A 30-page bespoke roadmap document delivered post-session</li>
                  </ul>
                </Accordion>
                <Accordion title="Who is this for?">
                  <p className="mt-2">Highly self-directed individuals who do not need ongoing accountability but require a precise, expert blueprint to execute on their own.</p>
                </Accordion>
                <Accordion title="Investment">
                  <p className="mt-2">Singular fee of $850. Includes the session and comprehensive blueprint creation.</p>
                </Accordion>
              </div>

              <a href="/contact" className="inline-flex items-center gap-4 font-sans uppercase text-sm tracking-widest text-gold hover:opacity-70 transition-opacity">
                <span>Book a Session</span>
                <span className="text-xl">→</span>
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* NEW: High-Value Nutritional FAQ */}
      <section className="bg-parchment text-charcoal py-16 md:py-32 px-6 lg:px-16 rounded-t-[2rem] md:rounded-t-[3rem]">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn} className="font-sans text-forest tracking-[0.2em] text-sm uppercase mb-4">
              Clinical Insights
            </motion.div>
            <motion.h2 variants={fadeIn} className="font-display text-4xl md:text-6xl text-forest">
              Frequent Inquiries
            </motion.h2>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn}>
              <AccordionLight title="Why do I feel bloated after eating healthy raw salads?">
                In Ayurveda, raw vegetables are cold, rough, and difficult to break down—they require immense "Agni" (digestive fire). If your metabolism is already stressed or compromised, eating large raw salads is like throwing wet wood on a weak fire. It ferments, causing gas and bloat. Steaming or sautéing in healthy fats pre-digests the plant matrix, making the nutrients actually bioavailable to your cells.
              </AccordionLight>
            </motion.div>

            <motion.div variants={fadeIn}>
              <AccordionLight title="What exactly is metabolic flexibility?">
                Metabolic flexibility is your body's ability to seamlessly switch between burning glucose (carbs) and oxidizing fatty acids (fats) for fuel based on demand and availability. Modern diets lock people into rigid sugar-burning modes, resulting in crashes, cravings, and brain fog when food isn't immediately available. Restoring this flexibility is central to our protocol.
              </AccordionLight>
            </motion.div>

            <motion.div variants={fadeIn}>
              <AccordionLight title="Do I have to give up coffee or alcohol?">
                We don't deal in puritanical restriction; we deal in physiological reality. Coffee on an empty, cortisol-flooded stomach at 7 AM destroys hormonal balance. Coffee after a protein-rich breakfast can be a metabolic enhancer. It is entirely about context, dosage, and your specific liver capacity. We curate, we don't just cut.
              </AccordionLight>
            </motion.div>

            <motion.div variants={fadeIn}>
              <AccordionLight title="How long before I notice a shift in my body?">
                Superficial water weight fluctuates in days, but rebuilding cellular communication takes time. Generally, clients report significant improvements in sleep depth, mental clarity, and digestive ease within 14 days as inflammation drops. True metabolic and aesthetic shifts compound remarkably between weeks 6 and 12.
              </AccordionLight>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
