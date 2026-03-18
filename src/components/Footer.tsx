import { motion } from "motion/react";
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import pylonLogo from "./pylon-logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Brand and Contact */}
          <div className="space-y-8">
            <div className="flex flex-col space-y-4">
              <div className="bg-white p-8 rounded-3xl w-fit shadow-2xl border border-slate-100">
                <img 
                  src={pylonLogo} 
                  alt="Pylon PLC logo with classical columns" 
                  className="h-40 md:h-56 w-auto object-contain"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = "https://picsum.photos/seed/pylon-logo/400/200";
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200/80">Contact Information</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3 text-sm text-blue-50">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Addis Ababa, Ethiopia</span>
                </li>
                <li className="flex items-center space-x-3 text-sm text-blue-50">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Info@yourinfo.com</span>
                </li>
                <li className="flex items-center space-x-3 text-sm text-blue-50">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span>(+487) 384 9452</span>
                </li>
              </ul>
            </div>

            <div className="flex space-x-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Youtube, label: "YouTube" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#003366] hover:bg-blue-100 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links (Plain Text) */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Customer May Contact Us For</h3>
            <ul className="space-y-4 text-sm text-blue-100/90">
              <li>Product Inquiries</li>
              <li>Wholesale Orders</li>
              <li>Partnership Opportunities</li>
            </ul>
          </div>

          {/* Column 3: Office Hours */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Office Hours</h3>
            <div className="border-b border-blue-400/30 pb-4">
              <div className="flex justify-between text-sm text-blue-100/90">
                <span>Monday - Friday</span>
                <span className="font-medium">8:00 Am - 5:30 Pm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-blue-400/20 text-center text-xs text-blue-300/60">
          <p>© {new Date().getFullYear()} Pylon Trading PLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
