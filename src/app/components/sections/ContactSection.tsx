"use client";

// setShowForm ko prop ki tarah accept kiya
export default function ContactSection({ setShowForm }: { setShowForm: (val: boolean) => void }) {
  return (
    <section className="fixed inset-0 w-full h-full flex items-center pl-0 md:pl-80 px-8 md:px-16 text-white pt-20 md:pt-0">
      <div className="max-w-xl space-y-8 z-10">
        <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">Contact Us</h1>
        
        <p className="text-neutral-200 text-base md:text-lg leading-relaxed">
          Ready to transform your vision into reality? Let’s connect and discuss 
          your next project. We are here to bring your dream space to life.
        </p>
        
        <div className="space-y-2 text-xs md:text-sm tracking-widest uppercase text-neutral-300">
          <p>inboxinteriors86@gmail.com</p>
          <p>+91 86906 95237</p>
        </div>

        {/* Button ab direct state update karega */}
        <button 
          className="border border-white/40 px-8 py-4 text-sm hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest rounded-none mt-4"
          onClick={() => setShowForm(true)}
        >
          Let's Discuss Your Project →
        </button>
      </div>

    </section>
  );
}