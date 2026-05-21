import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin } from "lucide-react";
import { SiInstagram, SiFacebook, SiTripadvisor } from "react-icons/si";
import { Link } from "wouter";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "Rooms", "Gallery", "Experiences", "Explore Kochi", "Contact"];

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className={`font-serif text-2xl tracking-wide ${scrolled ? "text-primary" : "text-primary-foreground"}`}>
          Palm Grove
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className={`text-sm tracking-widest uppercase transition-colors hover:text-accent ${
                scrolled ? "text-foreground" : "text-primary-foreground/90"
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className={scrolled ? "text-primary" : "text-primary-foreground"} />
          ) : (
            <Menu className={scrolled ? "text-primary" : "text-primary-foreground"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background absolute top-full left-0 w-full shadow-lg"
          >
            <nav className="flex flex-col py-6 px-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground font-serif text-xl tracking-wide border-b border-border/50 pb-2"
                >
                  {link}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-secondary pt-20 pb-10 relative overflow-hidden" id="contact">
      {/* Decorative Divider */}
      <div className="absolute top-0 left-0 w-full flex justify-center opacity-20 transform -translate-y-1/2">
        <svg width="200" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 0C100 0 80 40 0 40C80 40 100 0 100 0ZM100 0C100 0 120 40 200 40C120 40 100 0 100 0Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div>
          <h3 className="font-serif text-3xl text-primary-foreground mb-2">Palm Grove</h3>
          <p className="uppercase tracking-widest text-xs text-accent mb-6">Service Villa</p>
          <p className="text-secondary/80 text-sm leading-relaxed font-light">
            A peaceful tropical Kerala retreat offering the warm intimacy of a family-hosted boutique stay, surrounded by lush palm groves in the heart of Kochi.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-xl text-primary-foreground mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm font-light text-secondary/80">
            {["Home", "Rooms", "Gallery", "Experiences", "Explore Kochi"].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(" ", "-")}`} className="hover:text-accent transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl text-primary-foreground mb-6">Contact</h4>
          <address className="not-italic text-sm font-light text-secondary/80 space-y-3">
            <p>123 Garden Lane, Edappally<br/>Kochi, Kerala 682024</p>
            <p>+91 98765 43210</p>
            <p><a href="#" className="text-accent hover:underline">WhatsApp Inquiry</a></p>
            <p>palmgrove@example.com</p>
          </address>
        </div>

        <div>
          <h4 className="font-serif text-xl text-primary-foreground mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="text-secondary/80 hover:text-accent transition-colors" aria-label="Instagram">
              <SiInstagram size={20} />
            </a>
            <a href="#" className="text-secondary/80 hover:text-accent transition-colors" aria-label="Facebook">
              <SiFacebook size={20} />
            </a>
            <a href="#" className="text-secondary/80 hover:text-accent transition-colors" aria-label="TripAdvisor">
              <SiTripadvisor size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 border-t border-secondary/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light text-secondary/60 relative z-10">
        <p>© 2025 Palm Grove Service Villa. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Crafted with love in Kerala</p>
      </div>

      {/* Illustrated Kerala Scene SVG at bottom */}
      <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
        <svg width="400" height="150" viewBox="0 0 400 150" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M50 150 Q70 100 60 50 Q100 60 120 150 Z" fill="currentColor"/>
           <path d="M350 150 L300 80 L380 60 Z" fill="currentColor"/>
           <rect x="0" y="140" width="400" height="10" fill="currentColor"/>
        </svg>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
