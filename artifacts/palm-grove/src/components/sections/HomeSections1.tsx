import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MapPin, Train, ShoppingBag, Leaf, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero.png";
import aboutImg from "@/assets/about.png";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
        <img src={heroImg} alt="Palm Grove Villa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-accent uppercase tracking-[0.3em] text-xs md:text-sm font-medium mb-6"
        >
          Traditional Kerala Hospitality
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6 leading-tight"
        >
          Palm Grove
          <span className="block text-3xl md:text-5xl mt-2 italic font-light text-secondary/90">Service Villa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-secondary/90 font-light text-lg md:text-xl mb-12 max-w-2xl mx-auto italic"
        >
          A peaceful Kerala retreat in the heart of Kochi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#rooms"
            className="px-8 py-4 bg-accent text-primary-foreground hover:bg-accent/90 transition-colors uppercase tracking-widest text-sm font-medium min-w-[200px]"
          >
            Book Your Stay
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-colors uppercase tracking-widest text-sm font-medium min-w-[200px]"
          >
            Explore The Villa
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-primary-foreground/60 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary-foreground/60" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}

export function TrustBar() {
  const items = [
    { icon: <Star size={18} />, text: "Rated 8.3 by Guests" },
    { icon: <MapPin size={18} />, text: "Edappally, Kochi" },
    { icon: <Train size={18} />, text: "600m from Metro" },
    { icon: <ShoppingBag size={18} />, text: "500m from Lulu Mall" },
    { icon: <Leaf size={18} />, text: "Morning Yoga Sessions" },
  ];

  return (
    <section className="bg-secondary py-6 border-b border-border/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4 text-sm font-medium text-foreground/80"
        >
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-accent">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 space-y-6"
          >
            <p className="text-accent uppercase tracking-[0.2em] text-xs font-medium">Our Story</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">Rooted in Kerala Hospitality</h2>
            <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
              <p>
                Surrounded by lush greenery and inspired by traditional Kerala charm, Palm Grove Service Villa offers a peaceful stay experience while remaining connected to the vibrant energy of Kochi.
              </p>
              <p>
                Every detail of the villa has been thoughtfully curated to honour traditional Kerala craftsmanship — from the wooden lattice windows to the courtyard garden where mornings begin with yoga and birdsong.
              </p>
            </div>
            <div className="pt-4">
              <a href="#experiences" className="text-foreground hover:text-accent font-medium border-b border-foreground hover:border-accent pb-1 transition-all inline-flex items-center gap-2">
                Discover the experience <span className="text-accent">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm">
              <img src={aboutImg} alt="Courtyard garden" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Nilavilakku SVG Decor */}
            <div className="absolute -bottom-8 -left-8 w-24 h-32 text-accent opacity-80 bg-background p-4 hidden md:block">
              <svg viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0 L55 20 L50 40 L45 20 Z" fill="currentColor"/>
                <path d="M30 40 L70 40 L60 100 L40 100 Z" fill="currentColor"/>
                <path d="M20 100 L80 100 L50 150 Z" fill="currentColor"/>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
