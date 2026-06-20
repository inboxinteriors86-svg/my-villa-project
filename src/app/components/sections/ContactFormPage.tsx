"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { createPortal } from "react-dom";

export default function ContactFormPage({ onClose }: any) {
  const [mounted, setMounted] = useState(false);
  
  // State for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Property Type ");
  const [services, setServices] = useState("Services Required ");
  
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const toggleDropdown = (name: string) => setOpenDropdown(openDropdown === name ? null : name);

  const handleWhatsAppSubmit = (e: any) => {
    e.preventDefault();
    
    // WhatsApp message construction
    const message = `Hello, I'm ${name}.%0A%0AProject Details:%0AEmail: ${email}%0APhone: ${phone}%0ALocation: ${location}%0AProperty: ${propertyType}%0AService: ${services}%0ADescription: ${description}`;

    // Redirect to WhatsApp
    window.open(`https://wa.me/918690695237?text=${message}`, '_blank');

    // Reset Form Data
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setDescription("");
    setPropertyType("Property Type ");
    setServices("Services Required ");
  };

  const content = (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-[#1a1a1a]/95 overflow-y-auto p-4 md:p-10 flex justify-center items-start"
    >
      <div className="max-w-5xl w-full bg-[#222] border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative my-8">
        <button onClick={onClose} className="text-white text-[10px] tracking-[0.2em] uppercase hover:text-amber-500 transition flex items-center gap-2 mb-8">
          ← Back
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleWhatsAppSubmit}>
            <h2 className="md:col-span-2 text-2xl font-serif text-[#d4af37] mb-4">Tell Us About Your Project</h2>
            
            <input required type="text" placeholder="Full Name " value={name} onChange={(e) => setName(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-lg text-white w-full outline-none focus:border-[#d4af37]" />
            <input required type="email" placeholder="Email Address " value={email} onChange={(e) => setEmail(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-lg text-white w-full outline-none focus:border-[#d4af37]" />
            <input required type="tel" placeholder="Phone Number " value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-lg text-white w-full outline-none focus:border-[#d4af37]" />
            <input required type="text" placeholder="Project Location " value={location} onChange={(e) => setLocation(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-lg text-white w-full outline-none focus:border-[#d4af37]" />
            
            <div className="relative">
              <div onClick={() => toggleDropdown("property")} className="bg-white/5 border border-white/10 p-3 rounded-lg text-neutral-400 cursor-pointer flex justify-between items-center">{propertyType} <span>▼</span></div>
              {openDropdown === "property" && (
                <div className="absolute z-20 w-full bg-[#333] mt-1 rounded-lg border border-white/10 max-h-40 overflow-y-auto">
                  {["Residential", "Commercial", "Hospitality", "Retail", "Healthcare", "Other"].map(opt => (
                    <div key={opt} onClick={() => { setPropertyType(opt); setOpenDropdown(null); }} className="p-3 hover:bg-[#d4af37] text-white cursor-pointer">{opt}</div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <div onClick={() => toggleDropdown("services")} className="bg-white/5 border border-white/10 p-3 rounded-lg text-neutral-400 cursor-pointer flex justify-between items-center">{services} <span>▼</span></div>
              {openDropdown === "services" && (
                <div className="absolute z-20 w-full bg-[#333] mt-1 rounded-lg border border-white/10 max-h-40 overflow-y-auto">
                  {["Interior Design", "2D Floor Plan", "3D Visualization", "360° Walkthrough", "AR View", "Mood Board Creation"].map(opt => (
                    <div key={opt} onClick={() => { setServices(opt); setOpenDropdown(null); }} className="p-3 hover:bg-[#d4af37] text-white cursor-pointer">{opt}</div>
                  ))}
                </div>
              )}
            </div>
            
            <textarea required placeholder="Project Description " value={description} onChange={(e) => setDescription(e.target.value)} className="md:col-span-2 bg-white/5 border border-white/10 p-3 rounded-lg text-white w-full outline-none focus:border-[#d4af37] h-24"></textarea>
            
            <button type="submit" className="md:col-span-2 bg-[#d4af37] text-black font-semibold py-3 rounded-lg hover:bg-[#c5a059] transition">
                Book Consultation →
            </button>
          </form>

          {/* Right side info */}
          <div className="flex flex-col justify-center h-full"> 
            <div className="space-y-8">
              <h3 className="text-3xl font-serif text-[#d4af37] font-medium">Get In Touch</h3>
              <div className="space-y-6 text-base text-neutral-300 font-medium">
                <div className="flex items-start gap-4">
                  <MapPin className="text-[#d4af37] w-6 h-6 shrink-0" /> 
                  <p className="leading-relaxed">Link Road, Gayatri Nagar 2, Bapu Nagar, Beawar, Rajasthan 305901</p>
                </div>
                <a href="tel:+918690695237" className="flex items-center gap-4 hover:text-white transition cursor-pointer">
                  <Phone className="text-[#d4af37] w-6 h-6 shrink-0" /> 
                  <p>+91 86906 95237</p>
                </a>
                <a href="mailto:inboxinteriors86@gmail.com" className="flex items-center gap-4 hover:text-white transition cursor-pointer">
                  <Mail className="text-[#d4af37] w-6 h-6 shrink-0" /> 
                  <p>inboxinteriors86@gmail.com</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return mounted ? createPortal(content, document.body) : null;
}