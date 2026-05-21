import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

import hostImg from "@/assets/host.png";
import ctaImg from "@/assets/cta.png";

export function Explore() {
  const destinations = [
    { name: "Lulu Mall", distance: "500m", desc: "Asia's largest shopping destination" },
    { name: "Edappally Metro", distance: "600m", desc: "Direct connectivity to the entire city" },
    { name: "Kerala Museum", distance: "3.5km", desc: "A journey through Kerala's rich cultural heritage" },
    { name: "Fort Kochi", distance: "12km", desc: "Colonial history meets contemporary art" },
    { name: "Marine Drive", distance: "8km", desc: "The iconic promenade along Kochi's waterfront" },
    { name: "Cochin Airport", distance: "18km", desc: "Major hub for domestic and international flights" },
  ];

  return (
    <section id="explore-kochi" className="py-24 bg-secondary relative overflow-hidden">
      {/* Ornamental SVG Background */}
      <div className="absolute top-0 right-0 opacity-5 pointer-events-none w-full h-full">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="pattern-kerala" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1"/>
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#pattern-kerala)"/>
         </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-foreground">Explore Kochi</h2>
          <p className="text-muted-foreground font-light italic">Everything the city offers, moments from your door</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-accent/30"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-serif text-xl text-foreground">{dest.name}</h3>
                <span className="bg-accent/10 text-accent text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider">{dest.distance}</span>
              </div>
              <p className="text-muted-foreground font-light text-sm">{dest.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Host() {
  return (
    <section className="py-24 bg-primary text-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-accent overflow-hidden p-2">
                <img src={hostImg} alt="Francis Xavier" className="w-full h-full object-cover rounded-full" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 right-0 bg-background text-foreground px-4 py-2 rounded-full shadow-lg border border-border">
                <p className="text-xs font-medium uppercase tracking-wider">Your host since 2019</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-2/3 space-y-6 text-center lg:text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-primary-foreground">Hosted by Francis Xavier</h2>
            <div className="space-y-6 text-secondary/80 font-light leading-relaxed text-lg italic max-w-2xl mx-auto lg:mx-0">
              <p>"Welcome to Palm Grove — my home and my heart's offering to every guest who walks through our garden gate."</p>
              <p>"I've spent years curating this space to reflect the very best of Kerala living — the stillness of our garden at dawn, the warmth of a shared meal, and the grounding practice of morning yoga under open skies."</p>
              <p>"I personally lead yoga sessions every morning, and I am always available to share my favourite places in Kochi."</p>
            </div>
            <div className="pt-4 flex justify-center lg:justify-start gap-4 text-accent text-sm uppercase tracking-widest font-medium">
              <span className="flex items-center gap-2">★ Rated 8.3 by Guests</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi) return;
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(autoplay);
  }, [emblaApi]);

  const testimonials = [
    { quote: "The greenery around the property is absolutely stunning. We felt like we were deep in the countryside despite being in the heart of Kochi. The morning yoga sessions with Francis were the highlight of our trip.", author: "Priya R.", city: "Bangalore" },
    { quote: "Best location we've ever stayed at in Kochi. The metro is literally a 5-minute walk and Lulu Mall is just next door. The room was clean, comfortable and the garden is so peaceful.", author: "Rahul & Anjali", city: "Delhi" },
    { quote: "Francis is an incredible host. He went above and beyond to make our family feel welcome. The property has a very authentic Kerala feel — not touristy at all, just genuine warmth.", author: "Thomas K.", city: "Abu Dhabi" },
    { quote: "If you want to experience the real soul of Kerala while staying in a modern, comfortable space — this is the place. The architecture, the garden, the yoga at sunrise — absolutely magical.", author: "Sarah M.", city: "London" }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">What Our Guests Say</h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto overflow-hidden relative cursor-grab active:cursor-grabbing" 
          ref={emblaRef}
        >
          <div className="flex">
            {testimonials.map((t, idx) => (
              <div key={idx} className="flex-[0_0_100%] min-w-0 px-4">
                <div className="text-center px-4 md:px-16">
                  <span className="text-6xl text-accent/50 font-serif leading-none block mb-6">"</span>
                  <p className="font-serif italic text-xl md:text-3xl text-foreground mb-8 leading-relaxed">
                    {t.quote}
                  </p>
                  <p className="font-medium text-foreground uppercase tracking-widest text-sm">
                    {t.author}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1 font-light">{t.city}</p>
                  <div className="text-accent flex justify-center gap-1 mt-4">
                    ★★★★★
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img src={ctaImg} alt="Dusk in Kerala" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-6"
        >
          Ready to Experience It?
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl text-primary-foreground mb-6 leading-tight"
        >
          Experience Calm in the Heart of the City
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-secondary/90 font-light text-lg mb-12 italic"
        >
          Traditional Kerala hospitality surrounded by lush greenery and connected to the vibrant spirit of Kochi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="https://wa.me/1234567890"
            className="flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm font-medium min-w-[240px] justify-center"
          >
            <MessageCircle size={20} />
            WhatsApp Inquiry
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-accent text-accent hover:bg-accent hover:text-primary transition-colors uppercase tracking-widest text-sm font-medium min-w-[240px] justify-center text-center"
          >
            Book Your Stay
          </a>
        </motion.div>
      </div>

      {/* Floating Leaves */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-20 opacity-20 pointer-events-none hidden md:block text-accent"
      >
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      </motion.div>
    </section>
  );
}
