"use client";
import { useState } from "react";
import OurProcessPage from "./OurProcessPage";

export default function ProcessSection() {
  const [showProcess, setShowProcess] = useState(false);

  return (
    <>
      {/* Agar showProcess true hai, toh ye section hidden ho jayega (sidebar bhi gayab) */}
      <section className={`${showProcess ? 'hidden' : 'flex'} fixed inset-0 w-full h-full items-center pl-0 md:pl-80 px-8 md:px-16 text-white pt-20 md:pt-0`}>
        <div className="max-w-xl space-y-6 z-10">
          <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">Our Process</h1>
          <p className="text-neutral-200 text-base md:text-lg leading-relaxed">
            We believe in a structured approach—Consultation, Concept Development, 
            Procurement, and final Execution. Every phase is meticulously managed 
            to ensure your space reflects true sophistication.
          </p>
          
          <button 
            onClick={() => setShowProcess(true)}
            className="border border-white/40 px-8 py-3 text-sm hover:bg-white hover:text-black transition uppercase tracking-widest mt-4"
          >
            VIEW STEPS →
          </button>
        </div>


      </section>

      {/* Jab showProcess true hoga, ye OurProcessPage poori screen cover karega */}
      {showProcess && <OurProcessPage onClose={() => setShowProcess(false)} />}
    </>
  );
}