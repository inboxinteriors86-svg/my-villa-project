export default function ContentSection({ activeItem }: { activeItem: string }) {
  const content: any = {
    "Home": { 
        title: "Transforming Houses Into Timeless Homes.", 
        desc: "We design beautiful, functional and timeless interiors that reflect your style.",
        button: "EXPLORE THE SPACE →"
    },
    "Living Room": { 
        title: "Living Room", 
        desc: "A perfect blend of comfort and sophistication. Designed for relaxation, conversations and creating beautiful memories.",
        button: "VIEW GALLERY →"
    },
    "Kitchen": { 
        title: "Kitchen", 
        desc: "Modern culinary spaces where performance meets design elegance.",
        button: "VIEW GALLERY →"
    }
  };

  const data = content[activeItem] || content["Home"];

  return (
    // Mobile ke liye 'px-10' aur laptop ke liye 'md:pl-96'
    <section className="fixed inset-0 w-full h-screen flex flex-col justify-center pl-0 md:pl-96 px-10 md:px-16 text-white pt-20 md:pt-0 overflow-hidden">
      
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-[1.1] whitespace-pre-line">
          {data.title}
        </h1>
        <p className="text-neutral-300 mb-8 text-sm md:text-base leading-relaxed">
          {data.desc}
        </p>
        
        <button className="border border-white/30 px-8 py-3 text-xs md:text-sm hover:bg-white hover:text-black transition uppercase tracking-widest">
          {data.button}
        </button>
      </div>

    </section>
  );
}