"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

export default function BlogPost() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div className="flex flex-col w-full bg-parchment text-forest">
      
      {/* Blog Navigator */}
      <div className="pt-24 px-6 md:px-16 container mx-auto">
        <Link href="/journal" className="font-sans uppercase text-xs tracking-widest text-gold hover:text-forest transition-colors">
          ← Back to Journal
        </Link>
      </div>

      {/* Hero Header */}
      <section className="pt-16 pb-16 px-6 md:px-16 container mx-auto max-w-4xl text-center">
        <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } }}>
          <motion.div variants={fadeIn} className="flex justify-center items-center gap-4 mb-8 font-sans text-xs uppercase tracking-widest text-gold">
            <span>Wisdom</span>
            <span className="w-1 h-1 rounded-full bg-forest"></span>
            <span>April 2026</span>
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-3xl md:text-5xl lg:text-7xl leading-tight mb-6 md:mb-8">
            Understanding Your Unique Ecosystem: Why Calories Fail Us
          </motion.h1>
          <motion.p variants={fadeIn} className="font-serif text-xl text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
            We treat the body as a soil-rich landscape, not a combustion engine.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured Parallax Image */}
      <section ref={containerRef} className="px-6 md:px-16 container mx-auto mb-20">
        <motion.div 
          className="relative w-full aspect-square md:aspect-[21/9] overflow-hidden"
        >
          <motion.div style={{ y: yImage }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
            <Image 
              src="/images/journal_ecosystem.png"
              alt="Ecosystem still life"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Editorial Content */}
      <section className="container mx-auto px-6 md:px-16 pb-32 flex justify-center">
        <div className="max-w-3xl prose prose-lg md:prose-xl prose-stone font-serif text-charcoal">
          <p className="lead text-2xl mb-12 text-forest italic">
            For almost a century, the architectural blueprint of nutrition has been built on a single, fundamentally flawed equation: Calories In versus Calories Out.
          </p>

          <p>
            It is an elegant theory for a machine. It assumes that a closed system burns fuel at a predictable rate, regardless of the fuel's origin. But you are not a combustion engine. You are an intricate, highly responsive biological ecosystem. And in an ecosystem, the *quality* of information dictates survivability.
          </p>

          <h2 className="font-display text-3xl md:text-4xl text-forest mt-12 md:mt-16 mb-6 md:mb-8">The Fallacy of the Calorie</h2>
          <p>
            Imagine handing a master builder a pile of rotted wood and expecting a sturdy house merely because you provided the "correct weight" of materials. This is exactly what we do when we consume 500 calories of highly processed, seed-oil-laden food and compare it to 500 calories of grass-fed protein and bitter greens.
          </p>
          <p>
            The physical weight of the energy might be equal, but the *hormonal information* is completely antagonistic. Processed carbohydrates spike insulin, signaling the body's fat cells to open, store, and lock. The biological machinery goes into an artificial winter protocol. On the contrary, nutrient-dense natural foods signal satiety, upregulate metabolic heat, and trigger cellular repair.
          </p>

          <div className="my-12 md:my-16 border-l-2 border-gold pl-6 md:pl-8 italic text-xl md:text-2xl text-forest/80 font-display">
            "We do not count molecules. We curate the messages we send to our cells."
          </div>

          <h2 className="font-display text-3xl md:text-4xl text-forest mt-12 md:mt-16 mb-6 md:mb-8">Ayurvedic Wisdom Meets the Microbiome</h2>
          <p>
            Modern clinical science is just now catching up to what Ayurveda mapped thousands of years ago. Ayurveda categorizes human physiology into *Doshas*—Vata, Pitta, and Kapha. In Western terms, we might call this metabolic typing, genetic predisposition, and microbiome variation.
          </p>
          <p>
            We now know that two individuals can eat the exact same meal and extract entirely different amounts of caloric energy from it. Why? Because the gut microbiome—the trillions of bacteria residing in our colon—acts as a secondary digestive organ. Firmicutes bacteria, for instance, are incredibly efficient at extracting extra calories from carbohydrates. If your gut is dysbiotic, you are playing a rigged game against your own biology.
          </p>

          <h2 className="font-display text-3xl md:text-4xl text-forest mt-12 md:mt-16 mb-6 md:mb-8">Restoring the Landscape</h2>
          <p>
            To heal metabolism, we must stop restricting and start *rebuilding*. We must introduce foods that heal the intestinal lining, balance the microbiome, and lower systemic inflammation. This involves fermented foods, specific prebiotic fibers, and aligning our consumption with our circadian rhythms.
          </p>
          <p>
            At Swasthistaa, we don't put you on a diet. We analyze your unique soil and plant the correct seeds. The result is not just a change in aesthetics, but a profound return to natural intuition.
          </p>
        </div>
      </section>

    </div>
  );
}
