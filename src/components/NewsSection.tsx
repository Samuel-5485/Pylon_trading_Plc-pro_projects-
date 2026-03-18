import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Megaphone, X, Calendar, CheckCircle, Info, Users, Activity, ArrowRight, Send, Phone, Mail, User, MessageSquare } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  hasIcon?: boolean;
  category: 'Industry News' | 'Company Announcements' | 'New Product Arrivals' | 'Healthcare Supply Updates';
  details: {
    releaseDate?: string;
    quality?: string;
    usage?: string;
    target?: 'Human' | 'Animal' | 'Both';
    benefits?: string[];
    fullStory: string;
    highlights?: string[];
  };
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "New Product Arrivals: Advanced Derma-Care",
    category: "New Product Arrivals",
    date: "17 MARCH 2026",
    excerpt: "We are excited to announce the arrival of our latest range of specialized dermatological products and high-efficacy supplements designed for optimal wellness.",
    image: "https://picsum.photos/seed/medicine-bottles-pharmacy/1200/800",
    details: {
      releaseDate: "March 15, 2026",
      quality: "ISO 9001 Certified, Clinical Grade, Paraben-Free",
      usage: "Apply twice daily to affected areas or as directed by a healthcare professional.",
      target: "Human",
      benefits: ["Deep hydration", "Rapid absorption", "Hypoallergenic formula", "Long-lasting protection"],
      fullStory: "Our new Advanced Derma-Care line represents a breakthrough in skin health. Developed over three years in collaboration with leading dermatologists, these products utilize nano-encapsulation technology to deliver active ingredients deeper into the epidermal layers. Each batch undergoes rigorous triple-testing for purity and potency, ensuring that our customers receive only the highest quality pharmaceutical-grade care.",
      highlights: ["Dermatologist Tested", "Cruelty-Free", "Eco-Friendly Packaging"]
    }
  },
  {
    id: 2,
    title: "Healthcare Supply Chain Optimization",
    category: "Healthcare Supply Updates",
    date: "15 MARCH 2026",
    excerpt: "Our inventory management system has been upgraded to ensure critical healthcare supplies are always available for our community's urgent needs.",
    image: "https://picsum.photos/seed/pharmacist-care/1200/800",
    details: {
      releaseDate: "March 10, 2026",
      quality: "Real-time AI Monitoring, Temperature Controlled Logistics",
      usage: "Available for B2B wholesale and direct hospital supply.",
      target: "Both",
      fullStory: "In response to increasing global demand, Pylon Trading has implemented a state-of-the-art AI-driven supply chain management system. This upgrade allows us to predict shortages before they happen and optimize our logistics routes across Ethiopia. We have also expanded our cold-chain storage capacity by 40%, ensuring that temperature-sensitive vaccines and medicines maintain 100% efficacy from our warehouse to the patient.",
      highlights: ["24/7 Monitoring", "Cold-Chain Certified", "Nationwide Reach"]
    }
  },
  {
    id: 3,
    title: "Industry Breakthrough: Personalized Medicine",
    category: "Industry News",
    date: "10 MARCH 2026",
    excerpt: "Recent breakthroughs in personalized medicine are reshaping how we approach patient care, focusing on tailored treatments for better health outcomes.",
    image: "https://picsum.photos/seed/medical-lab-research/1200/800",
    details: {
      quality: "Global Research Standard",
      usage: "Informational update on pharmaceutical trends.",
      target: "Human",
      fullStory: "The pharmaceutical landscape is shifting from a 'one-size-fits-all' approach to highly personalized treatment plans. Recent studies show that genetic profiling can improve medication efficacy by up to 60% while significantly reducing side effects. Pylon Trading is actively monitoring these trends to bring the necessary diagnostic tools and specialized medications to the local market, positioning Ethiopia at the forefront of this medical revolution.",
      highlights: ["Genetic Research", "Future Trends", "Patient-Centric"]
    }
  },
  {
    id: 4,
    title: "Strategic Partnership with BioHealth Int.",
    category: "Company Announcements",
    date: "05 MARCH 2026",
    excerpt: "We are proud to announce our new partnership with leading research institutions to bring innovative pharmaceutical solutions directly to our patients.",
    image: "https://picsum.photos/seed/pharmacy-store-modern/1200/800",
    hasIcon: true,
    details: {
      releaseDate: "March 01, 2026",
      quality: "International Partnership Standard",
      usage: "Corporate expansion and resource sharing.",
      target: "Both",
      fullStory: "Pylon Trading Plc is thrilled to announce a long-term strategic partnership with BioHealth International. This collaboration will grant us exclusive distribution rights for several life-saving medications in the East African region. Beyond distribution, the partnership includes a knowledge-transfer program where our local pharmacists will receive advanced training in modern pharmaceutical management and clinical consultation.",
      highlights: ["Exclusive Rights", "Training Programs", "Regional Growth"]
    }
  },
  {
    id: 5,
    title: "New Veterinary Vaccine Arrival",
    category: "New Product Arrivals",
    date: "01 MARCH 2026",
    excerpt: "Our veterinary department has received a new shipment of high-potency vaccines for livestock protection.",
    image: "https://picsum.photos/seed/veterinary-vaccine/1200/800",
    details: {
      releaseDate: "February 28, 2026",
      quality: "Veterinary Grade, Cold-Chain Maintained",
      usage: "Subcutaneous injection by qualified veterinary staff.",
      target: "Animal",
      benefits: ["Broad immunity", "Single dose efficacy", "Safe for young livestock"],
      fullStory: "We are expanding our veterinary portfolio with the introduction of the Bovine-Shield 4.0 vaccine. This product is specifically formulated to combat the most common respiratory infections found in regional livestock. It has been tested in diverse climates and shows exceptional stability. Pylon Trading continues to support the agricultural backbone of Ethiopia by providing world-class animal health solutions.",
      highlights: ["Livestock Protection", "High Stability", "Regional Formula"]
    }
  },
];

const NewsModal: React.FC<{ item: NewsItem; onClose: () => void; onNavigate: (item: NewsItem) => void; onContactClick: () => void }> = ({ item, onClose, onNavigate, onContactClick }) => {
  const relatedItems = newsData.filter(n => n.category === item.category && n.id !== item.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-8 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        key={item.id}
        initial={{ scale: 0.95, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 40, opacity: 0 }}
        className="bg-white w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] overflow-y-auto rounded-none md:rounded-3xl shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="fixed md:absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-all z-[110] border border-white/20 group"
        >
          <X className="w-6 h-6 text-white md:text-gray-800 group-hover:rotate-90 transition-transform" />
        </button>

        <div className="flex flex-col">
          {/* Hero Header */}
          <div className="relative h-[40vh] md:h-[500px] w-full">
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="bg-blue-600 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-xl mb-6 inline-block">
                  {item.category}
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[0.9] tracking-tighter max-w-3xl">
                  {item.title}
                </h2>
              </motion.div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Details & Story */}
            <div className="lg:col-span-2 space-y-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {item.details.releaseDate && (
                  <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                    <Calendar className="w-6 h-6 text-blue-600 mb-3" />
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Released</p>
                    <p className="text-sm font-black text-gray-900">{item.details.releaseDate}</p>
                  </div>
                )}
                {item.details.quality && (
                  <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
                    <CheckCircle className="w-6 h-6 text-emerald-600 mb-3" />
                    <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Quality</p>
                    <p className="text-sm font-black text-gray-900">Certified</p>
                  </div>
                )}
                {item.details.target && (
                  <div className="p-6 bg-purple-50/50 rounded-2xl border border-purple-100/50">
                    <Users className="w-6 h-6 text-purple-600 mb-3" />
                    <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest mb-1">Target</p>
                    <p className="text-sm font-black text-gray-900">{item.details.target}</p>
                  </div>
                )}
                {item.details.usage && (
                  <div className="p-6 bg-orange-50/50 rounded-2xl border border-orange-100/50">
                    <Info className="w-6 h-6 text-orange-600 mb-3" />
                    <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest mb-1">Usage</p>
                    <p className="text-sm font-black text-gray-900">Guide</p>
                  </div>
                )}
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="text-2xl font-black text-gray-900 mb-6 flex items-center">
                  <Activity className="w-6 h-6 mr-3 text-blue-600" />
                  Full Story & Technical Insights
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg font-medium">
                  {item.details.fullStory}
                </p>
              </div>

              {item.details.benefits && (
                <div className="bg-gray-900 p-8 md:p-10 rounded-3xl text-white">
                  <h4 className="text-xs font-black uppercase tracking-[0.4em] mb-8 text-blue-400">Key Advantages</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {item.details.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-sm font-bold tracking-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Sidebar Info */}
            <div className="space-y-8">
              <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 text-gray-400">Quick Specs</h4>
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Standard</p>
                    <p className="text-sm font-bold text-gray-900">{item.details.quality || "International Standard"}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Application</p>
                    <p className="text-sm font-bold text-gray-900">{item.details.usage || "Professional Consultation"}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Availability</p>
                    <p className="text-sm font-bold text-gray-900">Nationwide Distribution</p>
                  </div>
                </div>
              </div>

              {relatedItems.length > 0 && (
                <div className="space-y-6">
                  <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Related Updates</h4>
                  <div className="space-y-4">
                    {relatedItems.map((related) => (
                      <div 
                        key={related.id}
                        className="flex items-center space-x-4 p-4 hover:bg-blue-50 rounded-2xl transition-colors cursor-pointer group"
                        onClick={() => onNavigate(related)}
                      >
                        <img src={related.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                        <div>
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{related.category}</p>
                          <p className="text-xs font-bold text-gray-900 line-clamp-1 group-hover:text-blue-700">{related.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-8 bg-blue-600 rounded-3xl text-white text-center space-y-4">
                <p className="text-xs font-black uppercase tracking-widest opacity-80">Need more info?</p>
                <h5 className="text-xl font-black">Contact our medical experts today.</h5>
                <button 
                  onClick={onContactClick}
                  className="w-full py-3 bg-white text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const NewsCard: React.FC<{ item: NewsItem; onReadMore: () => void }> = ({ item, onReadMore }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col bg-white p-4 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group"
    >
      <div className="relative overflow-hidden rounded-lg mb-6">
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="w-full h-[300px] object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
            {item.category}
          </span>
        </div>
        {item.hasIcon && (
          <div className="absolute bottom-4 right-4 bg-blue-600 p-3 rounded-full shadow-lg transform group-hover:rotate-12 transition-transform">
            <Megaphone className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
      
      <div className="space-y-3 mb-6 px-2">
        <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-blue-600 transition-colors duration-300">
          {item.title}
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-[2px] bg-blue-600" />
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
            {item.date}
          </p>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
          {item.excerpt}
        </p>
      </div>

      <div className="mt-auto px-2 pb-2">
        <button 
          onClick={onReadMore}
          className="w-full py-3 bg-gray-50 text-gray-900 text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all duration-300 rounded-lg flex items-center justify-center group/btn"
        >
          Read More
          <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

const ContactFormModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', thought: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="p-8 md:p-10">
          {!isSubmitted ? (
            <>
              <div className="mb-8">
                <h3 className="text-3xl font-black text-gray-900 tracking-tighter mb-2">GET IN TOUCH</h3>
                <p className="text-sm text-gray-500 font-medium">Our medical experts are ready to assist you.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                    <User className="w-3 h-3 mr-2" /> Full Name *
                  </label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                      <Mail className="w-3 h-3 mr-2" /> Email (Optional)
                    </label>
                    <input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                      <Phone className="w-3 h-3 mr-2" /> Phone Number *
                    </label>
                    <input 
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+251 ..."
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                    <MessageSquare className="w-3 h-3 mr-2" /> Your Thought *
                  </label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.thought}
                    onChange={(e) => setFormData({ ...formData, thought: e.target.value })}
                    placeholder="How can we help you today?"
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  />
                </div>

                <button 
                  disabled={isSending}
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center disabled:opacity-50"
                >
                  {isSending ? (
                    <span className="flex items-center"><Activity className="w-4 h-4 mr-2 animate-spin" /> Sending...</span>
                  ) : (
                    <span className="flex items-center">Send Message <Send className="w-4 h-4 ml-2" /></span>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-gray-900">SUCCESSFULLY SENT!</h3>
                <p className="text-gray-500 font-medium leading-relaxed">
                  You have successfully sent. <br />
                  Our supporter will reach out to you, stay tuned.
                </p>
              </div>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-gray-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function NewsSection() {
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <section id="news" className="py-32 bg-[#fafcff] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] -mr-64 -mt-64 opacity-50" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] -ml-64 -mb-64 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-[2px] bg-blue-600" />
              <p className="text-blue-600 font-black text-sm uppercase tracking-[0.3em]">
                News and Updates
              </p>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[0.9]"
            >
              OUR LATEST <br /> <span className="text-blue-600">INSIGHTS.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-xs text-sm font-medium leading-relaxed"
          >
            Stay informed with the latest breakthroughs, company milestones, and healthcare supply chain innovations in Ethiopia.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {newsData.map((item) => (
            <NewsCard 
              key={item.id} 
              item={item} 
              onReadMore={() => setSelectedItem(item)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <NewsModal 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
            onNavigate={(item) => setSelectedItem(item)}
            onContactClick={() => setIsContactOpen(true)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isContactOpen && (
          <ContactFormModal onClose={() => setIsContactOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}
