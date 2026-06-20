"use client";

export default function AboutUsSection({ onOpenStory }: any) {
  return (
    <section className="fixed inset-0 w-full h-full flex items-center pl-0 md:pl-80 px-8 md:px-16 text-white pt-20 md:pt-0">
      <div className="max-w-xl space-y-8 z-10">
        <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">About Us</h1>
        
        <p className="text-neutral-200 text-base md:text-lg leading-relaxed">
          Inhaus Interiors is a passionate team of designers and creators dedicated to 
          delivering spaces that are stylish, functional and timeless.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 py-4">
          {[
            { label: "6+ Years", desc: "Experience" },
            { label: "150+", desc: "Projects" },
            { label: "98%", desc: "Satisfaction" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl">
              <div className="text-xl md:text-2xl font-serif font-bold">{stat.label}</div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">{stat.desc}</div>
            </div>
          ))}
        </div>
        
        {/* Button updated with onClick */}
        <button 
          onClick={onOpenStory}
          className="border border-white/40 px-8 py-3 text-sm hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest rounded-none"
        >
          OUR STORY →
        </button>
      </div>

      
    </section>
  );
}