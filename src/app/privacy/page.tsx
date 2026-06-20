export default function PrivacyPage() {
  return (
    <div className="bg-[#1a1a1a] min-h-screen text-white p-10 md:p-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-serif mb-6 border-b border-white/10 pb-6">Privacy Policy</h1>
        
        <div className="space-y-8 text-neutral-300 text-sm leading-relaxed">
          <p>At Inbox Interiors, we respect your privacy and are committed to protecting your personal information.</p>
          
          <section>
            <h2 className="text-white text-lg font-medium mb-2">Information We Collect</h2>
            <p>We may collect the following information when you contact us or submit a form through our website:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Name</li>
              <li>Phone Number</li>
              <li>Email Address</li>
              <li>Project Location</li>
              <li>Project Requirements</li>
              <li>Any other information voluntarily provided by you</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-white text-lg font-medium mb-2">How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Respond to inquiries and project requests</li>
              <li>Provide quotations and design consultations</li>
              <li>Improve our services and customer experience</li>
              <li>Communicate project updates and promotional offers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Information Sharing</h2>
            <p>We do not sell, rent, or trade your personal information to third parties. Information may only be shared when required by law or for project-related services.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Data Security</h2>
            <p>We take reasonable measures to protect your personal information from unauthorized access, misuse, or disclosure.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Cookies</h2>
            <p>Our website may use cookies to improve user experience and analyze website traffic.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for their privacy practices.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Changes to This Policy</h2>
            <p>We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Contact Us</h2>
            <p>Inbox Interiors</p>
            <p>Email: <a href="mailto:inboxinteriors86@gmail.com" className="text-[#d4af37] underline">inboxinteriors86@gmail.com</a></p>
            <p>Phone: <a href="tel:+918690695237" className="text-[#d4af37] underline">+91 86906 95237</a></p>
          </section>
        </div>

        <a href="/" className="inline-block mt-12 border border-white/20 px-8 py-3 uppercase tracking-widest text-xs hover:bg-white hover:text-black transition">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}