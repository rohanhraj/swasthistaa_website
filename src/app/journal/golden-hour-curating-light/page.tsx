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
            <span>Radiate</span>
            <span className="w-1 h-1 rounded-full bg-forest"></span>
            <span>February 2026</span>
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-8">
            Golden Hour: Curating Light
          </motion.h1>
          <motion.p variants={fadeIn} className="font-serif text-xl text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
            Your circadian rhythm is the original clock. How to eat in alignment with the sun's trajectory.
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
              src="/images/journal_golden_hour.png"
              alt="Tea cup in golden hour light"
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
            Light is not merely illumination. Light is a powerful, deeply penetrative macronutrient. It dictates reality for every single cell in your body.
          </p>

          <p>
            When we discuss nutrition, we almost exclusively talk about what goes onto the plate. We calculate carbohydrates, proteins, and fats. Yet, we ignore the most fundamental biological rhythm programming how our bodies utilize those nutrients: the circadian clock. 
          </p>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">The Master Clock</h2>
          <p>
            Deep within the hypothalamus lies the suprachiasmatic nucleus (SCN). This is the brain's master clock. It is directly wired to the optic nerve. When blue light—like the light emitted by the midday sun—enters the eye, the SCN signals the body that it is time for action. Cortisol rises, metabolism accelerates, and insulin sensitivity peaks.
          </p>
          <p>
            Conversely, as the sun sets and light shifts to the warm, red, and amber hues of golden hour, the SCN receives a different signal. The body prepares for cellular repair. Melatonin—the master sleep and antioxidant hormone—begins to rise. Critically, during this phase, insulin sensitivity plummets. 
          </p>

          <div className="my-16 border-l-2 border-gold pl-8 italic text-2xl text-forest/80 font-display">
            "Eating a heavy meal at 9 PM under artificial LED lights is biological confusion. You are giving your body fuel while simultaneously telling it to shut down."
          </div>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">The Danger of Biological Confusion</h2>
          <p>
            Modern life allows us to override nature's signals. We work, eat, and stare at screens long after the sun has set. When we consume heavy, carbohydrate-rich meals late at night, our bodies are unprepared to process them efficiently. 
          </p>
          <p>
            Because insulin sensitivity is low, the pancreas must pump out exponentially more insulin to force glucose into the cells. This chronic late-night insulin spiking is a primary driver of modern metabolic syndrome, weight gain, and disrupted sleep architecture. You may be asleep, but your body is spending the night digesting, not repairing.
          </p>

          <h2 className="font-display text-4xl text-forest mt-16 mb-8">Aligning with the Light</h2>
          <p>
            To restore effortless health, we must curate our light environment and align our eating patterns with the sun.
          </p>
          <ul>
            <li><strong>The Midday Fire (Pitta):</strong> Ayurveda teaches that our digestive fire (*Agni*) is strongest when the sun is highest. Make lunch your largest, most complex meal of the day. Your body is hormonally primed to handle it.</li>
            <li><strong>The Sunset Fast:</strong> Attempt to finish your last meal of the day before the sun fully sets, or at least 3-4 hours before sleep. The evening meal should be warm, easily digestible, and lighter on complex carbohydrates.</li>
            <li><strong>Morning Light Exposure:</strong> Before looking at a screen, expose your unprotected eyes to natural morning sunlight within 30 minutes of waking. This anchors the SCN, sets a firm timer for evening melatonin release, and optimizes metabolic health for the day.</li>
          </ul>
          <p>
            Nutrition is entirely contextual. By honoring your circadian biology, you stop fighting your own physiology and step into the slipstream of optimal wellness.
          </p>
        </div>
      </section>

    </div>
  );
}
