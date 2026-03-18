import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Syringe, Shield, Activity, Droplet, Bandage, Microscope } from "lucide-react";

interface SubProduct {
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
}

const subProducts: SubProduct[] = [
  {
    title: "Syringes and needles",
    description: "High-precision single-use syringes and needles for safe and accurate injections.",
    image: "https://picsum.photos/seed/syringe/800/600",
    icon: Syringe,
  },
  {
    title: "Surgical gloves",
    description: "Sterile and non-sterile gloves providing superior protection and tactile sensitivity.",
    image: "https://picsum.photos/seed/gloves/800/600",
    icon: Shield,
  },
  {
    title: "Face masks",
    description: "High-filtration surgical and protective masks for healthcare professionals and patients.",
    image: "https://picsum.photos/seed/mask/800/600",
    icon: Activity,
  },
  {
    title: "IV fluids",
    description: "Essential intravenous solutions for hydration, electrolyte balance, and medication delivery.",
    image: "https://picsum.photos/seed/iv/800/600",
    icon: Droplet,
  },
  {
    title: "Bandages and dressings",
    description: "Comprehensive range of wound care products including sterile dressings and elastic bandages.",
    image: "https://picsum.photos/seed/bandage/800/600",
    icon: Bandage,
  },
  {
    title: "Diagnostic supplies",
    description: "Reliable diagnostic tools and laboratory consumables for accurate clinical testing.",
    image: "https://picsum.photos/seed/diagnostic/800/600",
    icon: Microscope,
  },
];

interface MedicalSuppliesDetailsProps {
  onBack: () => void;
}

export default function MedicalSuppliesDetails({ onBack }: MedicalSuppliesDetailsProps) {
  return (
    <div className="w-full">
      <div className="mb-12 flex items-center">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-bold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Categories</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {subProducts.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative group h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            {/* Background Image */}
            <img 
              src={item.image} 
              alt={item.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/90 via-[#003366]/40 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
              <div className="mb-4 w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-2 tracking-tight uppercase">{item.title}</h4>
              <p className="text-sm text-blue-50/80 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.description}
              </p>
              
              <div className="mt-4 h-1 w-0 bg-cyan-400 group-hover:w-full transition-all duration-500 rounded-full" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
