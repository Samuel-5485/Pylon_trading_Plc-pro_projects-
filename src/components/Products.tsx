import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronUp, Loader2 } from "lucide-react";
import HumanMedicineDetails from "./HumanMedicineDetails";
import MedicalSuppliesDetails from "./MedicalSuppliesDetails";
import HygieneHealthcareDetails from "./HygieneHealthcareDetails";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isComingSoon, setIsComingSoon] = useState<string | null>(null);

  const products = [
    {
      id: "human",
      title: "HUMAN MEDICINE",
      description: "We Supply A Wide Range Of Medicines Used In Hospitals, Clinics, And Pharmacies Including...",
      image: "https://picsum.photos/seed/medicine/800/600",
    },
    {
      id: "vet",
      title: "VETERINARY MEDICINE",
      description: "Medicines Designed For Livestock And Animal Healthcare...",
      image: "https://picsum.photos/seed/veterinary/800/600",
    },
    {
      id: "supplies",
      title: "MEDICAL SUPPLIES",
      description: "Syringes, Surgical Gloves, Masks, IV Fluids, Bandages, And Diagnostic Supplies...",
      image: "https://picsum.photos/seed/supplies/800/600",
    },
    {
      id: "chemicals",
      title: "PHARMACEUTICAL CHEMICALS",
      description: "Quality Pharmaceutical Chemicals Used For Medical Production And Laboratory Applications...",
      image: "https://picsum.photos/seed/chemicals/800/600",
    },
    {
      id: "hygiene",
      title: "HYGIENE AND HEALTHCARE PRODUCTS",
      description: "Disinfectants, Sanitizers, Cleaning Chemicals, And Personal Protective Equipment...",
      image: "https://picsum.photos/seed/hygiene/800/600",
    },
    {
      id: "cta",
      title: "CALL TO ACTION",
      description: "Need Reliable Pharmaceutical Supply?",
      image: "https://picsum.photos/seed/contact/800/600",
      isCTA: true,
    },
  ];

  const handleViewProduct = (id: string) => {
    if (id === "human" || id === "supplies" || id === "hygiene") {
      setActiveCategory(id);
      // Scroll to section start
      document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsComingSoon(id);
      setTimeout(() => setIsComingSoon(null), 3000);
    }
  };

  const getSectionTitle = () => {
    if (activeCategory === "human") return "Human Medicine Specializations";
    if (activeCategory === "supplies") return "Medical Supplies Categories";
    if (activeCategory === "hygiene") return "Hygiene & Healthcare Categories";
    return "Our Main Products";
  };

  return (
    <section id="product" className="relative py-24 bg-white overflow-hidden min-h-[800px]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-[#003366] uppercase tracking-tight"
          >
            {getSectionTitle()}
          </motion.h2>
          <div className="w-24 h-1.5 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </div>

        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div 
              key="main-list"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {products.map((product, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group flex flex-col bg-white rounded-sm overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                  </div>

                  {/* Teal Header */}
                  <div className="bg-[#8ec5c5] py-3 px-6">
                    <h3 className="text-white font-bold text-center tracking-wider text-sm md:text-base uppercase">
                      {product.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow items-center text-center">
                    <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">
                      {product.description}
                    </p>
                    
                    <button 
                      onClick={() => handleViewProduct(product.id)}
                      className="flex items-center space-x-2 bg-[#5da9ff] hover:bg-[#4a90e2] text-white px-6 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all transform hover:scale-105 shadow-md cursor-pointer relative overflow-hidden"
                    >
                      {isComingSoon === product.id ? (
                        <motion.div 
                          initial={{ y: 20 }}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="flex items-center space-x-2"
                        >
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Coming Soon...</span>
                        </motion.div>
                      ) : (
                        <>
                          <span>View Product</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : activeCategory === "human" ? (
            <motion.div 
              key="human-details"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full"
            >
              <HumanMedicineDetails onBack={() => setActiveCategory(null)} />
            </motion.div>
          ) : activeCategory === "supplies" ? (
            <motion.div 
              key="supplies-details"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full"
            >
              <MedicalSuppliesDetails onBack={() => setActiveCategory(null)} />
            </motion.div>
          ) : (
            <motion.div 
              key="hygiene-details"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full"
            >
              <HygieneHealthcareDetails onBack={() => setActiveCategory(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 bg-cyan-500 text-white p-4 rounded-full shadow-2xl hover:bg-cyan-600 transition-all cursor-pointer group"
      >
        <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
      </motion.button>
    </section>
  );
}
