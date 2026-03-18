import { motion } from "motion/react";
import { Award, ShieldCheck, Handshake, Users, Star, CheckCircle2 } from "lucide-react";

export default function About() {
  const coreValues = [
    { icon: Award, label: "Quality", color: "text-blue-600", bg: "bg-blue-50" },
    { icon: ShieldCheck, label: "Integrity", color: "text-indigo-600", bg: "bg-indigo-50" },
    { icon: CheckCircle2, label: "Reliability", color: "text-emerald-600", bg: "bg-emerald-50" },
    { icon: Users, label: "Professionalism", color: "text-slate-600", bg: "bg-slate-50" },
    { icon: Handshake, label: "Customer", color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden bg-white">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
          <path d="M10 10 H90 V90 H10 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="2" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-[#003366] uppercase tracking-tight"
          >
            About Us
          </motion.h2>
          <div className="w-24 h-1.5 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed font-medium">
                Pylon Trading PLC Is A Trusted Pharmaceutical Wholesale Company Dedicated To Supplying High-Quality Medicines, Medical Supplies, And Healthcare Products To Pharmacies, Hospitals, Clinics, And Healthcare Institutions Across Ethiopia.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our Mission Is To Ensure Reliable Access To Safe And Affordable Healthcare Products Through Efficient Distribution And Strong Partnerships With Reputable Manufacturers.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#003366] mb-2 uppercase tracking-wide">Company Overview</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Pylon Trading PLC Is A Pharmaceutical Wholesale Company Committed To Strengthening Healthcare Supply Chains By Providing Safe, Effective, And Affordable Medicines And Medical Products. We Work Closely With Reputable Pharmaceutical Manufacturers And Suppliers To Ensure That All Products Meet The Required Quality And Regulatory Standards.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#003366] mb-2 uppercase tracking-wide">Our Mission</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To Supply High-Quality Pharmaceutical And Healthcare Products That Improve Access To Essential Medicines And Support The Healthcare System.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#003366] mb-2 uppercase tracking-wide">Our Vision</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To Become One Of The Leading Pharmaceutical Distributors In Ethiopia Known For Reliability, Quality, And Professionalism.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Images with Hover Swap Effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] md:h-[500px] group"
          >
            {/* Background Image (moves to front on hover) */}
            <motion.div 
              className="absolute top-8 right-8 w-4/5 h-4/5 z-0 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              whileHover={{ 
                zIndex: 20,
                scale: 1.05,
                x: -40,
                y: -40,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional Pharmacy Team" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Foreground Image (moves to back on hover) */}
            <motion.div 
              className="absolute top-0 left-0 w-4/5 h-4/5 z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white"
              whileHover={{ 
                zIndex: 0,
                scale: 0.95,
                x: 40,
                y: 40,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=1000" 
                alt="Expert Pharmacist Team" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>

        {/* Core Values Section */}
        <div className="pt-12 border-t border-gray-100">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#003366] text-center mb-16 uppercase tracking-wider"
          >
            Our Core Values
          </motion.h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {coreValues.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-20 h-20 ${value.bg} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-sm border border-gray-50`}>
                  <value.icon className={`w-10 h-10 ${value.color}`} />
                </div>
                <span className="font-bold text-gray-800 tracking-wide uppercase text-xs md:text-sm">
                  {value.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
