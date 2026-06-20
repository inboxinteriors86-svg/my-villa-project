"use client";

export default function BathroomSection({ onOpenGallery }: any) {
  return (
    <section className="fixed inset-0 w-full h-full flex items-center pl-0 md:pl-80 px-8 md:px-16 text-white pt-20 md:pt-0">
      <div className="max-w-xl space-y-6 z-10">
        <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">Bathroom</h1>
        <p className="text-neutral-200 text-base md:text-lg leading-relaxed">
          An oasis of tranquility. Thoughtfully designed with premium materials to 
          offer a spa-like retreat within the comfort of your home.
        </p>
        
        <button 
          onClick={onOpenGallery}
          className="border border-white/40 px-8 py-3 text-sm hover:bg-white hover:text-black transition uppercase tracking-widest mt-4"
        >
          VIEW GALLERY →
        </button>
      </div>

      
    </section>
  );
}