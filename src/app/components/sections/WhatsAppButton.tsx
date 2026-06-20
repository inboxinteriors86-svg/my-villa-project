"use client";

export default function WhatsAppButton() {
  const phoneNumber = "918690695237"; 
  const message = "Hello! I would like to discuss my project.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      // bottom-6 ko change karke bottom-10 kar diya hai
      className="fixed bottom-20 right-9 z-[99999] shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center cursor-pointer"
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
        alt="WhatsApp" 
        className="w-14 h-14" 
      />
    </a>
  );
}