"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    pillar: "Wisdom",
    title: "Understanding Your Unique Ecosystem",
    excerpt: "Why the modern concept of calories fails to capture the profound complexity of cellular information and ancestral coding. We treat the body as a soil-rich landscape, not an engine.",
    date: "April 2026",
    slug: "understanding-your-ecosystem",
    image: "/images/journal_ecosystem.png"
  },
  {
    pillar: "Nourish",
    title: "The Intelligence of Bitter Herbs",
    excerpt: "Exploring how astringent and bitter profiles restore the liver's innate capacity to process, detoxify, and thrive in an age of abundant sweet and salty palates.",
    date: "March 2026",
    slug: "intelligence-of-bitter-herbs",
    image: "/images/journal_bitter_herbs.png"
  },
  {
    pillar: "Radiate",
    title: "Golden Hour: Curating Light",
    excerpt: "Your circadian rhythm is the original clock. How to eat in alignment with the sun's trajectory to secure lasting hormonal balance and insulin sensitivity.",
    date: "February 2026",
    slug: "golden-hour-curating-light",
    image: "/images/journal_golden_hour.png"
  }
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

export default function Journal() {
  return (
    <div className="flex flex-col w-full pb-16 md:pb-32 bg-parchment text-forest">
      <section className="pt-32 md:pt-40 pb-12 md:pb-16 px-6 md:px-16 container mx-auto border-b border-forest/10">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="text-forest font-sans tracking-[0.2em] text-sm uppercase mb-6 flex items-center gap-4">
            <div className="w-8 h-px bg-forest"></div>
            Insights & Editorials
          </motion.div>
          <motion.h1 variants={fadeIn} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-9xl leading-tight max-w-4xl tracking-tight">
            The Journal
          </motion.h1>
          <motion.p variants={fadeIn} className="font-serif text-lg md:text-2xl mt-6 md:mt-8 opacity-80 max-w-2xl leading-relaxed">
            Thought leadership bridging 5,000-year-old Ayurvedic principles with the cutting edge of nutritional biochemistry.
          </motion.p>
        </motion.div>
      </section>

      <section className="px-6 md:px-16 container mx-auto mt-16 md:mt-24">
        <div className="flex flex-col gap-20 md:gap-32">
          {articles.map((article, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <Link href={`/journal/${article.slug}`}>
                <article 
                  className={`flex flex-col gap-12 lg:gap-24 group cursor-pointer ${
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center`}
                >
                  <div className="w-full lg:w-3/5 aspect-[4/3] overflow-hidden relative border border-forest/5 shadow-2xl">
                    <Image 
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transform group-hover:scale-[1.03] transition-transform duration-[2s] ease-out"
                    />
                    {/* Large interactive gold wash effect */}
                    <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/20 mix-blend-color transition-colors duration-1000 z-10" />
                    <div className="absolute inset-0 border-[0.5rem] border-transparent group-hover:border-parchment/30 transition-all duration-700 z-20" />
                  </div>

                  <div className="w-full lg:w-2/5 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6 font-sans text-xs uppercase tracking-widest text-gold text-opacity-80">
                      <span>{article.pillar}</span>
                      <span className="w-1 h-1 rounded-full bg-forest/20"></span>
                      <span>{article.date}</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl lg:leading-tight mb-6 md:mb-8 text-forest group-hover:text-gold transition-colors duration-500">
                      {article.title}
                    </h2>
                    <p className="font-serif text-charcoal/70 leading-relaxed text-lg md:text-xl lg:text-2xl mb-8 md:mb-12">
                      {article.excerpt}
                    </p>
                    
                    <div className="inline-flex items-center gap-6 font-sans uppercase text-sm tracking-[0.2em] text-forest group-hover:text-gold transition-colors duration-300">
                      <span className="border-b border-transparent group-hover:border-gold pb-1 transition-all">Read Article</span>
                      <span className="transform group-hover:translate-x-4 transition-transform duration-500 text-2xl">→</span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
