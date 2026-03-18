import { motion } from "motion/react";
import { Package, ShieldCheck, Tag, Truck, Headphones } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    {
      icon: Package,
      title: "Reliable Pharmaceutical Supply",
      description: "Consistent and dependable supply of pharmaceutical products.",
    },
    {
      icon: ShieldCheck,
      title: "High-Quality Approved Medicines",
      description: "All medicines meet approved quality and regulatory standards.",
    },
    {
      icon: Tag,
      title: "Competitive Wholesale Pricing",
      description: "Affordable wholesale prices for pharmacies and healthcare institutions.",
    },
    {
      icon: Truck,
      title: "Fast And Dependable Distribution",
      description: "Efficient logistics ensuring quick delivery of essential medicines.",
    },
    {
      icon: Headphones,
      title: "Professional Customer Service",
      description: "Dedicated customer support and reliable partnerships.",
    },
  ];

  return (
    <section className="relative py-24 bg-[#f8fafc] overflow-hidden">
      {/* Background Decorative Content */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=2000"
          alt="Pharmaceutical Warehouse"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#003366] uppercase tracking-tight">
            Why Choose Pylon Trading PLC?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {reasons.slice(0, 3).map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mb-6 p-4 bg-cyan-50 rounded-full">
                <reason.icon className="w-10 h-10 text-cyan-500" />
              </div>
              <h3 className="text-xl font-bold text-[#003366] mb-4 leading-tight">
                {reason.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="hidden lg:block" /> {/* Spacer */}
          {reasons.slice(3, 5).map((reason, idx) => (
            <motion.div
              key={idx + 3}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx + 3) * 0.1 }}
              className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mb-6 p-4 bg-cyan-50 rounded-full">
                <reason.icon className="w-10 h-10 text-cyan-500" />
              </div>
              <h3 className="text-xl font-bold text-[#003366] mb-4 leading-tight">
                {reason.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
