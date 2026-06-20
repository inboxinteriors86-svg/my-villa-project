"use client";
import { useState, useEffect } from "react";
import LetsTalkModal from "./LetsTalkModal";

export default function ModalWrapper({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Ye function signal sunega
    const handleOpenModal = () => setIsModalOpen(true);
    
    // "open-modal" naam ka event listener attach kiya
    window.addEventListener("open-modal", handleOpenModal);
    
    return () => window.removeEventListener("open-modal", handleOpenModal);
  }, []);

  return (
    <>
      {children}
      <LetsTalkModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}