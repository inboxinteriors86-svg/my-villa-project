"use client";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

export default function OurProcessPage({ onClose }: any) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const steps = [
    { title: "Consultation", desc: "Understanding your needs, style, and budget.", img: "/steps/consultation.jpeg" },
    { title: "Space Analysis", desc: "Measuring and planning the layout.", img: "/steps/planning.jpeg" },
    { title: "Concept Design", desc: "Creating mood boards and concepts.", img: "/steps/concept.jpeg" },
    { title: "3D Visualization", desc: "Realistic 3D renders for clarity.", img: "/steps/3d.jpeg" },
    { title: "Material Selection", desc: "Choosing the finest finishes.", img: "/steps/material.jpeg" },
    { title: "Execution", desc: "Expert execution with quality checks.", img: "/steps/execution.jpeg" },
    { title: "Styling", desc: "Adding the final beautiful touches.", img: "/steps/styling.jpeg" },
    { title: "Final Handover", desc: "Delivering your dream space.", img: "/steps/handover.jpeg" },
  ];

  const content = (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[99999] bg-[#0f0f0f] p-6 md:p-12 flex flex-col overflow-y-auto"
    >
      {/* Fixed Header Layout */}
      <div className="w-full max-w-7xl mx-auto mb-8">
        <button 
          onClick={onClose} 
          className="text-white text-[10px] tracking-[0.2em] uppercase hover:text-amber-500 transition mb-6 block"
        >
          ← Back
        </button>
        
        <div className="text-center">
          <p className="text-[#d4af37] uppercase tracking-[0.3em] text-xs mb-2 font-medium">Our Process</p>
          <h1 className="text-3xl md:text-4xl font-serif text-white">From Concept to Creation</h1>
        </div>
      </div>
      
      {/* Grid container */}
      <div className="flex-none max-w-7xl mx-auto w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-4 hover:bg-white/10 transition-all duration-500 hover:border-[#d4af37]/50 flex flex-col"
            >
              <div className="w-full aspect-video overflow-hidden rounded-[16px] mb-4">
                <img 
                  src={step.img} 
                  alt={step.title} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              
              <div className="px-2 pb-2">
                <span className="text-[#d4af37] font-serif text-2xl opacity-70 block mb-1">0{index + 1}</span>
                <h3 className="text-white font-semibold uppercase text-xs mb-1 tracking-widest">{step.title}</h3>
                <p className="text-neutral-400 text-[10px] leading-relaxed line-clamp-2">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return mounted ? createPortal(content, document.body) : null;
}