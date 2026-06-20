export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full p-6 md:pl-96 flex flex-col md:flex-row justify-between items-center text-xs md:text-xs text-neutral-400 uppercase tracking-widest z-40 pointer-events-none gap-4 md:gap-0">
      
      {/* Copyright */}
      <div className="pointer-events-auto font-medium">© 2026 INBOX INTERIORS</div>
      
      {/* Links Container */}
      <div className="flex gap-6 pointer-events-auto font-medium">
        <a href="/terms" className="hover:text-white transition">Terms & Conditions</a>
        <a href="/privacy" className="hover:text-white transition">Privacy Policy</a>
        
        {/* Instagram Link */}
        <a 
          href="https://www.instagram.com/inbox_interiors_?igsh=cGZnMHYzdmdqZ2Z4" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition"
        >
          Instagram
        </a>
        
        <a 
          href="https://wa.me/918690695237" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}