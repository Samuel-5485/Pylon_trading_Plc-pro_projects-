import React, { useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import pylonLogo from "./pylon-logo.png";

export default function Hero() {
  const navItems = ["Home", "About", "Product", "Distribution", "News", "Contact"];
  const [isZooming, setIsZooming] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleHomeClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsZooming(true);
    await controls.start({
      scale: 1.1,
      filter: "blur(8px)",
      transition: { duration: 0.4, ease: "easeOut" }
    });
    await controls.start({
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: "easeInOut" }
    });
    setIsZooming(false);
  };

  return (
    <div 
      id="home" 
      ref={containerRef}
      className="relative h-screen min-h-[600px] w-full overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.05, opacity: 1 }}
        animate={controls}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000"
          alt="Professional Female Pharmacist"
          referrerPolicy="no-referrer"
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
      </motion.div>

      {/* Navigation Bar */}
      <header className="absolute top-0 left-0 w-full z-50 px-6 md:px-16 py-8">
        <div className="max-w-full mx-auto flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={(e) => handleHomeClick(e as any)}
            className="flex items-center space-x-4 cursor-pointer group"
          >
            <div className="transition-transform group-hover:scale-105">
              <img 
                src={pylonLogo} 
                alt="Pylon Trading PLC" 
                className="h-10 md:h-14 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">Pylon Trading Plc</h1>
          </div>

          {/* Nav Links Container (Desktop) */}
          <nav className="hidden lg:flex bg-white px-12 py-4 rounded-md shadow-xl">
            <ul className="flex items-center">
              {navItems.map((item, idx) => (
                <li key={idx} className="flex items-center">
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      if (item === "Home") {
                        handleHomeClick(e);
                      } else {
                        e.preventDefault();
                        const section = document.getElementById(item.toLowerCase());
                        section?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`text-[13px] font-bold transition-colors px-6 ${
                      item === "Home" ? "text-cyan-500" : "text-gray-500 hover:text-cyan-500"
                    }`}
                  >
                    {item}
                  </a>
                  {idx < navItems.length - 1 && (
                    <div className="h-4 w-[1px] bg-gray-200" />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white p-2 cursor-pointer z-[60]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <div className="w-8 h-6 flex flex-col justify-between items-center">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    backgroundColor: ["#ffffff", "#22d3ee", "#3b82f6", "#ffffff"],
                    rotate: isMobileMenuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                    y: isMobileMenuOpen ? (i === 0 ? 10 : i === 2 ? -10 : 0) : 0,
                    opacity: isMobileMenuOpen && i === 1 ? 0 : 1,
                    width: isMobileMenuOpen ? "100%" : "100%"
                  }}
                  transition={{
                    backgroundColor: {
                      repeat: Infinity,
                      duration: 3,
                      delay: i * 0.4,
                      ease: "easeInOut"
                    },
                    rotate: { duration: 0.3 },
                    y: { duration: 0.3 },
                    opacity: { duration: 0.2 }
                  }}
                  className="h-1 rounded-full w-full origin-center"
                />
              ))}
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl overflow-hidden z-50"
            >
              <ul className="flex flex-col p-6 space-y-4">
                {navItems.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        
                        if (item === "Home") {
                          handleHomeClick(e);
                        } else {
                          // Small timeout to allow menu to start closing
                          setTimeout(() => {
                            const sectionId = item.toLowerCase();
                            const section = document.getElementById(sectionId);
                            if (section) {
                              section.scrollIntoView({ behavior: "smooth" });
                            }
                          }, 100);
                        }
                      }}
                      className="block text-lg font-bold text-gray-800 hover:text-cyan-500 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white max-w-5xl leading-[1.1] tracking-tight mb-12 uppercase"
        >
          RELIABLE PHARMACEUTICAL <br /> WHOLESALE SUPPLIER <br /> IN ETHIOPIA
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button 
            onClick={() => document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-10 py-3 rounded-full font-bold text-sm flex items-center justify-center transition-all shadow-lg group cursor-pointer"
          >
            View Product
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-50 px-10 py-3 rounded-full font-bold text-sm flex items-center justify-center transition-all shadow-lg group cursor-pointer"
          >
            Contact Us
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            color: ["#ffffff", "#22d3ee", "#3b82f6", "#ffffff"]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2.5,
            ease: "easeInOut"
          }}
          className="cursor-pointer transition-colors"
          onClick={() => {
            const aboutSection = document.getElementById('about');
            aboutSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <ChevronDown className="w-12 h-12" />
        </motion.div>
      </motion.div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </div>
  );
}
