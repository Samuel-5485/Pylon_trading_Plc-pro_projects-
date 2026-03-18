import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Pill, ShieldAlert, Activity, Heart, Droplets, Thermometer, Sparkles } from "lucide-react";

interface SubProduct {
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
}

const subProducts: SubProduct[] = [
  {
    title: "Antibiotics",
    description: "Broad-spectrum and targeted antibiotics for bacterial infections, ensuring effective treatment and recovery.",
    image: "https://picsum.photos/seed/antibiotics/800/600",
    icon: Pill,
  },
  {
    title: "Antimalarial drugs",
    description: "Essential treatments for malaria prevention and cure, critical for public health in tropical regions.",
    image: "https://picsum.photos/seed/malaria/800/600",
    icon: ShieldAlert,
  },
  {
    title: "Pain relief medicines",
    description: "Analgesics and anti-inflammatory drugs for managing acute and chronic pain conditions.",
    image: "https://picsum.photos/seed/pain/800/600",
    icon: Thermometer,
  },
  {
    title: "Diabetes medicines",
    description: "Insulin and oral hypoglycemic agents to help manage blood sugar levels and prevent complications.",
    image: "https://picsum.photos/seed/diabetes/800/600",
    icon: Activity,
  },
  {
    title: "Cardiovascular medicines",
    description: "Medications for hypertension, cholesterol management, and overall heart health support.",
    image: "https://picsum.photos/seed/heart/800/600",
    icon: Heart,
  },
  {
    title: "Gastrointestinal medicines",
    description: "Treatments for digestive disorders, acid reflux, and maintaining gut health.",
    image: "https://picsum.photos/seed/stomach/800/600",
    icon: Droplets,
  },
  {
    title: "Vitamins and supplements",
    description: "High-quality nutritional supplements and vitamins to support immunity and general well-being.",
    image: "https://picsum.photos/seed/vitamins/800/600",
    icon: Sparkles,
  },
];

interface HumanMedicineDetailsProps {
  onBack: () => void;
}

export default function HumanMedicineDetails({ onBack }: HumanMedicineDetailsProps) {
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
