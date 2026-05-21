import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Activity, Building2, Users, MapPin, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";

import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";
import gallery7 from "@/assets/gallery-7.png";
import gallery8 from "@/assets/gallery-8.png";

import room1 from "@/assets/room-1.png";
import room2 from "@/assets/room-2.png";
import room3 from "@/assets/room-3.png";

export function Experiences() {
  const experiences = [
    { icon: <Leaf size={24} />, title: "Tropical Garden Living", desc: "Wake up surrounded by palm groves and tropical blooms in our lush private garden." },
    { icon: <Activity size={24} />, title: "Morning Yoga Sessions", desc: "Begin each day with guided yoga sessions led by your host, Francis Xavier." },
    { icon: <Building2 size={24} />, title: "Traditional Kerala Architecture", desc: "Sleep under the shelter of authentically crafted Kerala wooden architecture." },
    { icon: <Users size={24} />, title: "Peaceful Family Stay", desc: "Spacious, serene rooms designed for families seeking comfort and calm." },
    { icon: <MapPin size={24} />, title: "Prime City Connectivity", desc: "Metro station, Lulu Mall, and the city's best dining minutes from your door." },
    { icon: <Sparkles size={24} />, title: "Authentic Kerala Atmosphere", desc: "Live and breathe the real soul of Kerala — culture, cuisine, and warmth." }
  ];

  return (
    <section id="experiences" className="py-24 bg-primary text-secondary">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-primary-foreground">Signature Experiences</h2>
          <p className="text-secondary/80 font-light italic">Curated moments that make your stay unforgettable</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 border border-secondary/10 hover:border-accent/50 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-300 rounded-sm"
            >
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform origin-left">{exp.icon}</div>
              <h3 className="font-serif text-xl text-primary-foreground mb-3">{exp.title}</h3>
              <p className="text-secondary/70 font-light text-sm leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8];
  const [modalImage, setModalImage] = useState<number | null>(null);

  const openModal = (idx: number) => setModalImage(idx);
  const closeModal = () => setModalImage(null);
  const nextImage = (e: React.MouseEvent) => { e.stopPropagation(); setModalImage((prev) => (prev === null ? null : (prev + 1) % images.length)); };
  const prevImage = (e: React.MouseEvent) => { e.stopPropagation(); setModalImage((prev) => (prev === null ? null : (prev === 0 ? images.length - 1 : prev - 1))); };

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-foreground">A Visual Journey</h2>
          <p className="text-muted-foreground font-light italic">Glimpses of life at Palm Grove</p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="break-inside-avoid overflow-hidden rounded-lg cursor-pointer group relative"
              onClick={() => openModal(idx)}
            >
              <img src={img} alt={`Gallery image ${idx + 1}`} loading="lazy" className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <button onClick={closeModal} className="absolute top-6 right-6 text-secondary hover:text-accent p-2">
              <X size={32} />
            </button>
            <button onClick={prevImage} className="absolute left-6 text-secondary hover:text-accent p-2 hidden md:block">
              <ChevronLeft size={48} />
            </button>
            <button onClick={nextImage} className="absolute right-6 text-secondary hover:text-accent p-2 hidden md:block">
              <ChevronRight size={48} />
            </button>
            <motion.img
              key={modalImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={images[modalImage]}
              alt="Fullscreen gallery"
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Rooms() {
  const rooms = [
    {
      img: room1,
      name: "Double Room — Air Conditioned",
      occupancy: "Up to 2 guests",
      amenities: ["AC", "King Bed", "En-suite", "WiFi", "Daily Housekeeping"]
    },
    {
      img: room2,
      name: "Standard Double — Fan Cooled",
      occupancy: "Up to 2 guests",
      amenities: ["Ceiling Fan", "Double Bed", "En-suite", "WiFi", "Garden View"]
    },
    {
      img: room3,
      name: "Deluxe Triple Room",
      occupancy: "Up to 3 guests",
      amenities: ["AC", "Three Beds", "En-suite", "WiFi", "Extra Space"]
    }
  ];

  return (
    <section id="rooms" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-foreground">Your Private Sanctuary</h2>
          <p className="text-muted-foreground font-light italic">Each room is a carefully designed retreat</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl rounded-b-sm overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={room.img} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 text-xs font-medium uppercase tracking-wider">
                  {room.occupancy}
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl text-foreground mb-4">{room.name}</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {room.amenities.map(amenity => (
                    <span key={amenity} className="text-xs font-light px-3 py-1 border border-border/60 text-muted-foreground rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors uppercase tracking-widest text-xs font-medium">
                  Check Availability
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
