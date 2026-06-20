"use client";
import { motion } from 'framer-motion';
import { useState } from 'react';
import LetsTalkModal from './LetsTalkModal'; // Path check kar lena (agar same folder mein hai)

export default function Sidebar({ onColorChange, onItemChange }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal ke liye state
  const menuItems = ["Home", "Living Room", "Kitchen", "Dining Area", "Master Bedroom", "Walk-in Closet", "Bathroom", "Outdoor Area", "About Us", "Our Process", "Contact Us"];

  return (
    <>
      {/* Modal Include kiya */}
      <LetsTalkModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full p-6 z-[60] flex justify-between items-center">
        <button className="text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
        <img src="/logo.png" alt="Logo" className="w-20" />
      </div>

      {/* Sidebar Navigation */}
      <motion.nav 
        className={`fixed left-0 top-0 h-screen w-72 p-6 z-50 flex flex-col justify-between 
                    bg-black/10 backdrop-blur-md border-r border-white/10 transition-transform duration-300
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="mt-4">
          <div className="flex justify-center mb-12">
             <img src="/logo.png" alt="Logo" className="w-32" />
          </div>
          <ul className="space-y-4">
            {menuItems.map((item, i) => (
              <li key={i} onClick={() => { onItemChange(item); setIsOpen(false); }} className="text-neutral-300 hover:text-white cursor-pointer text-sm uppercase tracking-widest pl-4">
                {String(i + 1).padStart(2, '0')} &nbsp; {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="shrink-0 space-y-6">
          {/* UPDATED BUTTON: Click karne par modal open hoga */}
          <motion.button 
            onClick={() => setIsModalOpen(true)}
            whileTap={{ scale: 0.95 }}
            className="border border-white/30 text-white text-[11px] px-6 py-3 w-full rounded-full hover:bg-white hover:text-black transition-all font-light tracking-widest uppercase"
          >
            LET'S TALK →
          </motion.button>
          
          <div className="flex items-center gap-3 text-white text-xs">
            <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center">N</div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}