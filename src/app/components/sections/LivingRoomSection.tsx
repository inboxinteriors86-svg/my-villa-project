"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/client"; // Apna sanity client path check kar lena

export default function LivingRoomSection({ onOpenGallery }: any) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Sanity se data fetch karna
    client.fetch(`*[_type == "livingRoom"][0]`).then((res) => setData(res));
  }, []);

  return (
    <section className="fixed inset-0 w-full h-full flex items-center pl-0 md:pl-96 px-10 md:px-16 text-white pt-20 md:pt-0">
      <div className="max-w-xl space-y-6 z-10">
        {/* Dynamic Title */}
        <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">
          {data?.title || "Living Room"}
        </h1>
        
        {/* Dynamic Description */}
        <p className="text-neutral-200 text-base md:text-lg leading-relaxed">
          {data?.description || "A perfect blend of comfort and sophistication. Designed for relaxation, conversations and creating beautiful memories."}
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