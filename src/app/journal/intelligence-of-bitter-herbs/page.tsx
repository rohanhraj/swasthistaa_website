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
            <span>Nourish</span>
            <span className="w-1 h-1 rounded-full bg-forest"></span>
            <span>March 2026</span>
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-8">
            The Intelligence of Bitter Herbs
          </motion.h1>
          <motion.p variants={fadeIn} className="font-serif text-xl text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
            Restoring the liver's innate capacity to process, detoxify, and thrive in an age of abundant sweet palates.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured Parallax Image */}
      <section ref={containerRef} className="px-6 md:px-16 container mx-auto mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5 }}
          className="relative w-full aspect-[21/9] overflow-hidden"
        >
          <motion.div style={{ y: yImage }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
            <Image 
              src="/images/journal_bitter_herbs.png"
              alt="Crushed dark bitter herbs in a stone mortar"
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
            Modern convenience has robbed our palates of a vital flavor profile. We live in an era entirely dominated by sweet, salty, and umami. The victim? Our liver.
          </p>

          <p>
            In traditional Ayurvedic medicine, taste is not merely a sensation on the tongue; it is a physiological command sent to the central nervous system. When you taste something sweet, the body prepares to store energy. When you taste something sour, digestion accelerates. But when you taste something *bitter*, a profound, cleansing cascade begins within the body.
          </p>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">The Forgotten Flavor Profile</h2>
          <p>
            Ancestral diets were rich in wild, astringent, and bitter greens. The modern agricultural system selectively bred out bitterness to appeal to a sugar-addicted populous. Kale became sweeter, endives gave way to iceberg lettuce, and profoundly therapeutic roots like dandelion and burdock were classified as weeds.
          </p>
          <p>
            The biological consequence of removing bitterness from our diet is stagnant digestion. Bitter compounds interact with T2R receptors on our tongue, instantly signaling the vagus nerve. This connection tells the stomach to produce hydrochloric acid, the pancreas to release digestive enzymes, and critically, the liver to flush out heavy, stagnant bile.
          </p>

          <div className="my-16 border-l-2 border-gold pl-8 italic text-2xl text-forest/80 font-display">
            "We do not need harsh detoxes. We need the daily, steady intelligence of bitter botanicals."
          </div>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">The Role of Bile in Health</h2>
          <p>
            Bile is often misunderstood. It is not just a fluid that breaks down dietary fats; it is the primary avenue through which the liver expels accumulated toxins, excess hormones (like estrogen), and metabolic waste. When we do not consume bitter flavors, bile becomes thick, sluggish, and toxic—a condition Ayurveda refers to as stagnant *Pitta*.
          </p>
          <p>
            This stagnation manifests physically as chronic fatigue, hormonal imbalances, skin conditions like acne or eczema, and the inability to lose weight despite caloric restriction.
          </p>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">Reintegrating the Bitter Command</h2>
          <p>
            The solution is elegantly simply. We must deliberately reintroduce bitter profiles into our daily ecosystems.
          </p>
          <ul>
            <li><strong>Pre-meal Botanicals:</strong> Consuming a small tincture of gentian, dandelion root, or artichoke leaf 15 minutes before heavy meals primes the digestive cascade.</li>
            <li><strong>Astringent Greens:</strong> Integrating arugula, radicchio, and mustard greens into your daily salads, specifically dressed in acidic profiles like raw apple cider vinegar.</li>
            <li><strong>Thermal Teas:</strong> Replacing post-meal sweets with roasted dandelion or burdock root tea.</li>
          </ul>
          <p>
            At Swasthistaa, we understand that true luxury in wellness is not found in expensive supplements, but in reclaiming the lost intelligence of nature. Embrace the bitter, and watch the body thrive.
          </p>
        </div>
      </section>

    </div>
  );
}
