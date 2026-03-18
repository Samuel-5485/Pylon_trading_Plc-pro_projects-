import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ShieldCheck, Share2, Monitor, Warehouse, Clock } from "lucide-react";

export default function DistributionLogistics() {
  const services = [
    {
      icon: ShieldCheck,
      title: "Reliable Supply To Pharmacies And Hospitals",
    },
    {
      icon: Share2,
      title: "Wholesale Distribution",
    },
    {
      icon: Monitor,
      title: "Inventory Management",
    },
    {
      icon: Warehouse,
      title: "Secure Storage Facilities",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Responsive items to show
  const getVisibleCount = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1024) return 2;
    }
    return 4;
  };

  const [visibleCount, setVisibleCount] = useState(4);

  // Update visible count on resize
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section id="distribution" className="relative py-24 bg-[#f1f5f9] overflow-hidden">
      {/* Pharmacy Background Content */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=2000"
          alt="Logistics Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-[#003366] mb-6">
            Distribution & Logistics
          </h2>
          <p className="text-gray-600 max-w-2xl leading-relaxed font-medium">
            Pylon Trading PLC operates an efficient distribution system designed to
            deliver medicines and healthcare products quickly and safely.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-12">
          <h3 className="text-xl font-bold text-[#003366]">Our distribution services include</h3>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="flex overflow-hidden gap-6 pb-12">
            <AnimatePresence mode="popLayout">
              {services.map((service, idx) => {
                // Calculate position relative to currentIndex
                const position = (idx - currentIndex + services.length) % services.length;
                
                // Only show visibleCount items
                if (position >= visibleCount) return null;

                return (
                  <motion.div
                    key={idx}
                    layout
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className={`flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] bg-white p-10 rounded-sm shadow-sm border-b-4 border-cyan-500 flex flex-col items-center text-center group hover:shadow-xl transition-all`}
                  >
                    <div className="mb-8 transition-transform group-hover:scale-110">
                      <service.icon className="w-12 h-12 text-gray-700 stroke-[1.5px]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#003366] leading-tight px-2">
                      {service.title}
                    </h4>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center space-x-8 mt-4">
            <button
              onClick={prevSlide}
              className="p-2 text-cyan-500 hover:text-cyan-600 transition-colors group"
            >
              <ChevronLeft className="w-10 h-10 transition-transform group-hover:-translate-x-1" />
            </button>
            <div className="w-12 h-0.5 bg-cyan-500 rounded-full" />
            <button
              onClick={nextSlide}
              className="p-2 text-cyan-500 hover:text-cyan-600 transition-colors group"
            >
              <ChevronRight className="w-10 h-10 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
