"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence, Variants } from "framer-motion";
import { useRef, useState } from "react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const containerRef = useRef(null);
  const parallaxRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yParallax = useTransform(parallaxProgress, [0, 1], ["-20%", "20%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="flex flex-col w-full pb-24 overflow-hidden">
      {/* 1. Hero Section - Cinematic Entrance */}
      <section ref={containerRef} className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-forest">
        <motion.div style={{ y: yImage }} className="absolute inset-0 w-full h-full opacity-60">
          <Image 
            src="/images/hero.png"
            alt="Whole unprocessed ayurvedic ingredients resting on terracotta in golden hour light"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        
        {/* Gradients to blend image into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent flex to-forest/30 mix-blend-multiply" />
        
        <motion.div 
          style={{ opacity: opacityText }}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-6 flex flex-col items-center"
        >
          <motion.div variants={fadeIn} className="text-gold font-sans tracking-[0.2em] text-sm md:text-base uppercase mb-8">
            The Intersection of Wisdom & Precision
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-parchment leading-tight max-w-5xl">
            Science of nourishment.<br/>Art of wellness.
          </motion.h1>
          <motion.div variants={fadeIn} className="mt-16 group">
            <a href="/contact" className="relative overflow-hidden border border-gold text-gold transition-colors duration-500 px-8 py-4 font-sans uppercase tracking-widest text-sm inline-block group-hover:text-forest">
              <span className="relative z-10">Begin the journey</span>
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Philosophy Shift - Minimalist Typography */}
      <section className="bg-parchment text-forest py-32 px-6 lg:px-16 container mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2 variants={fadeIn} className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-12">
            Not a diet programme.<br/>A complete philosophy.
          </motion.h2>
          <motion.p variants={fadeIn} className="font-serif text-lg sm:text-xl md:text-3xl leading-relaxed opacity-90 mx-auto text-charcoal">
            Swasthistaa occupies the rarest intersection in global wellness — where 5,000 years of 
            Ayurvedic intelligence meets the precision of modern clinical science. We treat every client 
            as a singular ecosystem, designed to restore the body's oldest intelligence.
          </motion.p>
        </motion.div>
      </section>

      {/* NEW: 2.5 The Myth of Calorie Counting (Parallax & Insight) */}
      <section ref={parallaxRef} className="relative h-[80vh] flex items-center bg-forest overflow-hidden">
        <motion.div style={{ y: yParallax }} className="absolute inset-0 w-full h-[140%] -top-[20%] opacity-40">
          <Image 
            src="/images/home_parallax_botanicals.png"
            alt="Macro shot of Ayurvedic botanicals"
            fill
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-forest/40 mix-blend-multiply" />
        
        <div className="container mx-auto px-6 lg:px-16 relative z-10 flex justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
            className="max-w-2xl bg-parchment p-8 sm:p-12 md:p-16 shadow-2xl"
          >
            <div className="text-gold font-sans tracking-[0.2em] text-xs uppercase mb-4 md:mb-6">Nutritional Insight</div>
            <h3 className="font-display text-3xl md:text-5xl text-forest mb-4 md:mb-6 leading-tight">The Myth of the Master Count.</h3>
            <p className="font-serif text-base md:text-lg text-charcoal leading-relaxed mb-8">
              The modern obsession with calories is profoundly flawed. A calorie of fermented food interacts with your microbiome and cellular receptors entirely differently than a calorie of processed sugar. At Swasthistaa, we do not restrict points. We provide the precise, highest-quality information your specific dosha and cellular makeup need to begin healing themselves.
            </p>
            <a href="/about" className="font-sans uppercase text-sm tracking-widest border-b border-forest text-forest pb-1 hover:opacity-50 transition-opacity">
              Explore the Philosophy
            </a>
          </motion.div>
        </div>
      </section>

      {/* 3. The Four Pillars - Image & Text Interplay */}
      <section className="bg-parchment text-forest py-32 px-6 lg:px-16">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="relative aspect-square md:aspect-[4/5] w-full"
          >
            <Image 
              src="/images/philosophy.png"
              alt="Ayurvedic roots and sage arranged minimally"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border border-forest/20 m-6 pointer-events-none" />
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col space-y-16"
          >
            {[
              { num: "01", category: "Wisdom", title: "Vedic & Ayurvedic Intelligence", desc: "We reference Vedic wisdom not as mysticism, but as lived truth. Our ancestors had answers. We honour them." },
              { num: "02", category: "Science", title: "Evidence-based Precision", desc: "We use the language of nutritional science without the jargon. We interpret your cellular information intelligently." },
              { num: "03", category: "Intuition", title: "Listening to the Body's Language", desc: "Food is a moment of joy, not a regimented count. We help you rebuild long-lost intuition and digestive ease." }
            ].map((pillar, idx) => (
               <motion.div key={idx} variants={fadeIn} className="group cursor-default relative">
                 <div className="absolute -inset-6 bg-forest/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                 <div className="font-sans text-gold tracking-widest uppercase mb-2 flex items-center gap-4">
                   <span>{pillar.num}</span> 
                   <div className="h-px w-8 bg-gold/50 group-hover:w-16 transition-all duration-500" /> 
                   <span>{pillar.category}</span>
                 </div>
                 <h3 className="font-display text-2xl md:text-3xl mb-4 group-hover:text-gold transition-colors duration-500">{pillar.title}</h3>
                 <p className="font-serif text-base md:text-lg text-charcoal/80 leading-relaxed">{pillar.desc}</p>
               </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* NEW: 3.5 Who is this for? (Interactive Cards) */}
      <section className="bg-forest py-32 px-6 lg:px-16 text-parchment">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <div className="font-sans text-gold tracking-[0.2em] text-sm uppercase mb-4">Identification</div>
            <h2 className="font-display text-4xl md:text-5xl">Who is this for?</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "The Exhausted Achiever",
                desc: "High performers whose relentless drive has led to hormonal fatigue, poor sleep, and a disconnect from their somatic signals. You need restorative, not restrictive, intervention.",
                image: "/images/card_achiever.png"
              },
              {
                title: "The Frustrated Dieter",
                desc: "You have tried every macronutrient split and fad diet, yet your metabolism is stalled and your gut health is suffering. You are ready to step off the wheel and heal at the root.",
                image: "/images/card_dieter.png"
              },
              {
                title: "The Preventative Purist",
                desc: "Those who recognize that health is their ultimate asset. You are seeking clinical optimization aligned with nature's rhythm to secure profound longevity and radiant vitality.",
                image: "/images/card_purist.png"
              }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 1 }}
                className="group relative h-auto min-h-[24rem] overflow-hidden flex items-start flex-col p-8 md:p-10 border border-parchment/20 bg-parchment/5 hover:border-gold/50 transition-colors duration-500 cursor-pointer"
              >
                <div className="absolute inset-0 opacity-10 group-hover:opacity-40 transition-opacity duration-700">
                  <Image src={card.image} alt={card.title} fill className="object-cover" />
                </div>
                <div className="relative z-10 flex-col flex h-full justify-between">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl mb-6">{card.title}</h3>
                    <div className="h-px w-12 bg-gold mb-6 group-hover:w-full transition-all duration-700" />
                  </div>
                  <p className="font-serif text-parchment/80 transform group-hover:translate-y-0 lg:group-hover:-translate-y-4 transition-transform duration-500 leading-relaxed text-sm md:text-base">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Testimonials Layer */}
      <section className="bg-parchment py-32 px-6 container mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <motion.h4 variants={fadeIn} className="font-sans tracking-widest text-forest uppercase text-xs md:text-sm mb-12 md:mb-16">Client Transformations</motion.h4>
          <motion.blockquote variants={fadeIn} className="font-serif text-2xl md:text-4xl lg:text-5xl text-charcoal leading-snug">
            "We don't discount. We don't chase virality. We attract the client who is ready to invest in their own radical transformation."
          </motion.blockquote>
          <motion.div variants={fadeIn} className="w-px h-16 bg-forest/20 my-12" />
          <motion.p variants={fadeIn} className="font-sans text-sm uppercase tracking-widest text-forest">Swasthistaa Standard</motion.p>
        </motion.div>
      </section>
    </div>
  );
}
