"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Footer from "./components/sections/Footer";
import GalleryPage from "./components/sections/GalleryPage";
import OurStoryPage from "./components/sections/OurStoryPage";
import ContactFormPage from "./components/sections/ContactFormPage";
import ContentSection from "./components/sections/ContentSection";
import LivingRoomSection from "./components/sections/LivingRoomSection";
import KitchenSection from "./components/sections/KitchenSection";
import DiningAreaSection from "./components/sections/DiningAreaSection";
import MasterBedroomSection from "./components/sections/MasterBedroomSection";
import WalkInClosetSection from "./components/sections/WalkInClosetSection";
import BathroomSection from "./components/sections/BathroomSection";
import OutdoorAreaSection from "./components/sections/OutdoorAreaSection";
import AboutUsSection from "./components/sections/AboutUsSection";
import ProcessSection from "./components/sections/ProcessSection";
import ContactSection from "./components/sections/ContactSection";

export default function Home() {
  const [activeItem, setActiveItem] = useState("Home");
  const [showGallery, setShowGallery] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [showForm, setShowForm] = useState(false); // Ye state zaroori hai
  
  // bgColor yahan define kiya
  const bgColor = activeItem === "Home" ? "transparent" : "#707450";

  const images: any = {
    "Home": "/villa.png",
    "Living Room": "/living-room.png",
    "Kitchen": "/kitchen-interior.png",
    "Dining Area": "/dining-area.png",
    "Master Bedroom": "/master-bedroom.png",
    "Walk-in Closet": "/walk-in-closet.png",
    "Bathroom": "/bathroom.png",
    "Outdoor Area": "/outdoor-area.png",
    "About Us": "/about-us.png",
    "Our Process": "/process.png",
    "Contact Us": "/contact.png",
  };

  const galleryData: any = {
    "Living Room": ["/Gallery/living/lr-1.jpeg", "/Gallery/living/lr-2.jpeg", "/Gallery/living/lr-3.jpeg", "/Gallery/living/lr-4.jpeg", "/Gallery/living/lr-5.png"],
    "Kitchen": ["/Gallery/kitchen/kt1.jpeg", "/Gallery/kitchen/kt2.jpeg", "/Gallery/kitchen/kt3.jpeg", "/Gallery/kitchen/kt4.jpeg", "/Gallery/kitchen/kt5.jpeg"],
    "Dining Area": ["/Gallery/dining/d1.jpeg", "/Gallery/dining/d2.jpeg", "/Gallery/dining/d3.jpeg", "/Gallery/dining/d4.jpeg", "/Gallery/dining/d5.jpeg"],
    "Master Bedroom": ["/Gallery/bedroom/mb1.jpeg", "/Gallery/bedroom/mb2.jpeg", "/Gallery/bedroom/mb3.jpeg", "/Gallery/bedroom/mb4.jpeg", "/Gallery/bedroom/mb5.jpeg"],
    "Walk-in Closet": ["/Gallery/closet/c1.jpeg", "/Gallery/closet/c2.jpeg", "/Gallery/closet/c3.jpeg", "/Gallery/closet/c4.jpeg", "/Gallery/closet/c5.jpeg"],
    "Bathroom": ["/Gallery/bathroom/b1.jpeg", "/Gallery/bathroom/b2.jpeg", "/Gallery/bathroom/b3.jpeg", "/Gallery/bathroom/b4.jpeg", "/Gallery/bathroom/b5.jpeg"],
    "Outdoor Area": ["/Gallery/outdoor/o1.jpeg", "/Gallery/outdoor/o2.jpeg", "/Gallery/outdoor/o3.jpeg", "/Gallery/outdoor/o4.jpeg", "/Gallery/outdoor/o5.jpeg"],
  };
  
  return (
    <main className="transition-colors duration-1000 min-h-screen" style={{ backgroundColor: bgColor }}>
      
      {/* 1. OVERLAYS */}
      <AnimatePresence mode="wait">
        {showGallery && <GalleryPage title={activeItem} images={galleryData[activeItem] || []} onClose={() => setShowGallery(false)} />}
        {showStory && <OurStoryPage onClose={() => setShowStory(false)} />}
        {showForm && <ContactFormPage onClose={() => setShowForm(false)} />}
      </AnimatePresence>

      {/* 2. MAIN CONTENT */}
      <div className={showGallery || showStory || showForm ? "hidden" : "block"}>
        <img src={images[activeItem] || "/villa.png"} className="fixed inset-0 w-full h-full object-cover z-0" />
        <Sidebar onItemChange={(item: string) => { setActiveItem(item); setShowGallery(false); setShowStory(false); setShowForm(false); }} />
        <Footer />
        
        <AnimatePresence mode="wait">
          <motion.div key={activeItem} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10 w-full min-h-screen flex items-center pt-20 md:pt-0 px-6 md:px-0">
            {activeItem === "Home" && <ContentSection activeItem={activeItem} />}
            {activeItem === "Living Room" && <LivingRoomSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Kitchen" && <KitchenSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Dining Area" && <DiningAreaSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Master Bedroom" && <MasterBedroomSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Walk-in Closet" && <WalkInClosetSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Bathroom" && <BathroomSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "Outdoor Area" && <OutdoorAreaSection onOpenGallery={() => setShowGallery(true)} />}
            {activeItem === "About Us" && <AboutUsSection onOpenStory={() => setShowStory(true)} />}
            {activeItem === "Our Process" && <ProcessSection />}
            {/* Prop pass kar diya */}
            {activeItem === "Contact Us" && <ContactSection setShowForm={setShowForm} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}