"use client";
import { motion } from "framer-motion";

export default function OurStoryPage({ onClose }: any) {
  const services = [
    { title: "Customized Designs", desc: "Tailored interiors as per your style", icon: "/icons/design.png" },
    { title: "3D Visualization", desc: "Realistic 3D views before execution", icon: "/icons/3d.png" },
    { title: "Premium Materials", desc: "Carefully selected high quality finishes", icon: "/icons/materials.png" },
    { title: "End to End Solutions", desc: "From concept to completion", icon: "/icons/solutions.png" },
    { title: "On Time Delivery", desc: "Committed to timely execution", icon: "/icons/delivery.png" },
  ];

  const goldenText = "text-[#d4af37]";

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#1a1a1a] overflow-y-auto p-10 md:p-20"
    >
      <button onClick={onClose} className="text-white mb-10 text-[10px] tracking-[0.2em] hover:text-neutral-400 transition uppercase">← BACK</button>

      <div className="max-w-7xl mx-auto text-white">
        <h1 className="text-5xl md:text-7xl font-serif mb-12">Our Story</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Gap kam kiya aur negative margin add kiya */}
          <div className="flex flex-col gap-4"> 
            <div className="space-y-6 text-neutral-300 leading-relaxed text-lg md:text-xl font-light max-w-3xl">
              <p>At Inbox Interiors, we believe every space should <span className={goldenText}>tell a story.</span></p>
              <p>Our journey started with a passion for transforming ordinary spaces into <span className={goldenText}>elegant, functional, and timeless interiors.</span></p>
              <p>We combine creativity, innovation, and attention to detail to design homes that reflect our clients' personalities and lifestyles.</p>
              <p>From concept to completion, we focus on delivering exceptional experiences and beautiful spaces that inspire everyday living.</p>
            </div>
            {/* Signature thoda upar shift ho gaya */}
            <img src="/inbox-signature.png" alt="Signature" className="h-40 w-auto object-contain self-start -mt-6" />
          </div>

          {/* Right Side: Grid */}
          <div className="-mt-32 bg-[#222] border-t border-l border-white/10 shadow-[20px_20px_60px_#141414,-20px_-20px_60px_#303030] rounded-3xl p-8 max-w-md">
            {services.map((item, index) => (
              <div key={index} className="flex items-center gap-6 border-b border-white/5 pb-5 mb-5 last:border-0 last:pb-0 last:mb-0">
                <div className="w-16 h-16 flex-shrink-0">
                  <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className={`text-base font-semibold uppercase tracking-wider ${goldenText} mb-0.5`}>{item.title}</h3>
                  <p className="text-xs text-neutral-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}