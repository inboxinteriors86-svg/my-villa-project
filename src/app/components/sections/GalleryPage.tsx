"use client";
import { motion } from "framer-motion";

export default function GalleryPage({ title, images, onClose }: any) {
  
  // Ye event dispatcher tumhare pehle wale logic ke saath perfect match karega
  const handleEnquire = () => {
    window.dispatchEvent(new Event("open-modal"));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#1a1a1a] overflow-y-auto p-6 md:p-20"
    >
      <button 
        onClick={onClose} 
        className="text-white mb-10 text-xs tracking-widest hover:text-neutral-400 transition uppercase"
      >
        ← BACK
      </button>
      
      <h1 className="text-4xl text-white mb-12 font-serif uppercase tracking-widest">{title}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {images.map((img: string, i: number) => (
          <div key={i} className="space-y-4 w-full max-w-[350px]">
            <img 
              src={img} 
              alt={`Project ${i + 1}`} 
              className="w-full h-[250px] object-cover rounded-sm" 
            />
            
            <button 
              onClick={handleEnquire}
              className="w-full border border-white/20 py-3 text-white text-[9px] uppercase tracking-[0.2em] rounded-full hover:bg-white hover:text-black transition"
            >
              Enquire
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}