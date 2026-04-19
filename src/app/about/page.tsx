"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div className="flex flex-col w-full pb-24 bg-parchment">
      {/* Hero section specifically for About */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-6 md:px-16 container mx-auto">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl"
        >
          <motion.div variants={fadeIn} className="text-forest font-sans tracking-[0.2em] text-sm uppercase mb-6">
            The Intimate Warmth
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl text-forest leading-tight">
            Restoring your body's<br/>oldest intelligence.
          </motion.h1>
        </motion.div>
      </section>

      {/* The Visual Story & Copy */}
      <section ref={containerRef} className="px-6 md:px-16 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="md:col-span-6 lg:col-span-5 relative w-full aspect-[3/4] overflow-hidden"
          >
            <motion.div style={{ y: yImage }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
              <Image 
                src="/images/about.png"
                alt="Hands holding a handmade ceramic mug, representing intimate warmth and clinical care"
                fill
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 border border-forest/10 m-4 pointer-events-none z-10" />
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="md:col-span-6 lg:col-start-7 flex flex-col space-y-10 py-12"
          >
            <motion.h2 variants={fadeIn} className="font-display text-3xl md:text-4xl text-forest leading-tight">
              Calm Authority Meets Ancient Intelligence
            </motion.h2>
            
            <motion.p variants={fadeIn} className="font-serif text-xl md:text-2xl leading-relaxed text-charcoal">
              Swasthistaa isn't just about what you consume. It's about how you absorb the world. 
              We speak as one person to another — an intimate, unapologetic premium ally in your transformation.
            </motion.p>

            <motion.p variants={fadeIn} className="font-sans text-base leading-relaxed text-charcoal/80">
              For a decade, we have honed the craft of blending Vedic wisdom with clinical precision. We don't preach restriction; we rebuild instinct. Food shouldn't feel like a transaction—it should feel like a moment of joy, providing your body with precise cellular information to truly thrive.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* NEW: Core Tenets Animation */}
      <section className="mt-16 md:mt-32 bg-forest text-parchment py-16 md:py-32">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeIn} className="font-sans text-gold tracking-[0.2em] text-sm uppercase mb-16 text-center">
              Our Core Tenets
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
              {[
                { title: "Bio-Individuality", text: "There is no universal protocol. Your gut microbiome, your hormonal cascade, and your Ayurvedic doshas dictate a specific, entirely unique set of requirements." },
                { title: "The Gut-Brain Axis", text: "Digestive fire (Agni) dictates mental clarity. We treat anxiety, fog, and fatigue by directly addressing the inflammation and dysbiosis within the intestinal walls." },
                { title: "Circadian Alignment", text: "Light is a nutrient. Eating in alignment with the sun's trajectory profoundly influences insulin sensitivity and melatonin secretion." },
                { title: "Instinct over Restriction", text: "Rigid diets create physiological stress. We replace raw willpower with education, restoring your innate ability to crave what heals you." }
              ].map((tenet, idx) => (
                <motion.div key={idx} variants={fadeIn} className="group flex flex-col items-start">
                  <div className="h-px w-full bg-forest-light/20 mb-8 overflow-hidden">
                    <motion.div 
                      initial={{ x: "-100%" }}
                      whileInView={{ x: 0 }}
                      transition={{ duration: 1, delay: 0.5 + (idx * 0.2) }}
                      className="h-full w-full bg-gold" 
                    />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl mb-4 text-parchment group-hover:text-gold transition-colors duration-300">{tenet.title}</h3>
                  <p className="font-serif text-parchment/70 leading-relaxed text-base md:text-lg">{tenet.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW: Dynamic Founder's Letter */}
      <section className="py-16 md:py-32 container mx-auto px-6 md:px-16 flex justify-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-3xl relative"
        >
          <div className="absolute -left-4 md:-left-12 -top-8 md:-top-12 text-7xl md:text-9xl text-forest/5 font-display rotate-12 select-none">"</div>
          <motion.p variants={fadeIn} className="font-serif text-xl sm:text-2xl md:text-4xl text-charcoal leading-snug text-center mb-12 relative z-10">
            "I built Swasthistaa because I saw brilliant, driven people slowly deteriorating under the weight of conflicting nutritional dogma. They didn't need another app counting their macros. They needed authoritative grace. They needed to remember how to eat."
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-forest/20 flex items-center justify-center mb-4">
              <span className="font-display text-forest text-xl">S</span>
            </div>
            <div className="font-sans uppercase tracking-[0.2em] text-forest text-xs">The Founder</div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
