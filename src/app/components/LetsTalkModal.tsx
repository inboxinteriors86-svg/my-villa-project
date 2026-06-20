"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

export default function LetsTalkModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedType, setSelectedType] = useState("Project Type ");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const projectTypes = [
    "Residential Interior", "Luxury Villa", "Apartment", "Commercial Interior", 
    "Office Space", "Hospitality Project", "Apartment Interior", "Penthouse Interior", 
    "Farmhouse Design", "Office Interior", "Commercial Space", "Restaurant / Café", 
    "Retail Store / Showroom", "Renovation Project", "Interior Design", "Custom Project"
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hello, I'm ${name}.%0A%0AProject Inquiry:%0AEmail: ${email}%0APhone: ${phone}%0ALocation: ${location}%0AProject Type: ${selectedType}`;

    window.open(`https://wa.me/918690695237?text=${message}`, '_blank');

    // Reset Data
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setSelectedType("Project Type ");
    onClose(); // Modal band ho jayega
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[99999] bg-black/70 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[100000] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md bg-[#222] border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-visible">
              <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white">
                <X size={20} />
              </button>

              <h2 className="text-2xl font-serif text-[#d4af37] mb-6">Let's Create Your Dream Space</h2>
              
              <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
                <input required type="text" placeholder="Full Name " value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-[#d4af37]" />
                <input required type="email" placeholder="Email Address " value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-[#d4af37]" />
                <input required type="tel" placeholder="Phone Number " value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-[#d4af37]" />
                
                <div className="relative" ref={dropdownRef}>
                  <div 
                    onClick={() => setOpenDropdown(!openDropdown)}
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-neutral-400 flex justify-between items-center cursor-pointer hover:border-[#d4af37]"
                  >
                    <span className="truncate">{selectedType}</span>
                    <ChevronDown size={18} className={`transition-transform ${openDropdown ? 'rotate-180' : ''}`} />
                  </div>
                  
                  <AnimatePresence>
                    {openDropdown && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="absolute z-[100001] w-full bg-[#333] mt-2 rounded-xl border border-white/10 max-h-60 overflow-y-auto shadow-2xl"
                      >
                        {projectTypes.map((type) => (
                          <div key={type} onClick={() => { setSelectedType(type); setOpenDropdown(false); }} className="p-4 text-white hover:bg-[#d4af37] cursor-pointer transition">
                            {type}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <input required type="text" placeholder="Project Location " value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-[#d4af37]" />
                
                <button type="submit" className="w-full bg-[#d4af37] text-black font-semibold py-4 rounded-xl hover:bg-[#c5a059] transition mt-2">
                  Book Consultation
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}