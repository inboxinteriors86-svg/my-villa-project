export default function TermsPage() {
  return (
    <div className="bg-[#1a1a1a] min-h-screen text-white p-10 md:p-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-serif mb-6 border-b border-white/10 pb-6">Terms & Conditions</h1>
                
        <div className="space-y-8 text-neutral-300 text-sm leading-relaxed">
          <p>Welcome to Inbox Interiors. By accessing and using our website, you agree to the following Terms & Conditions.</p>
          
          <section>
            <h2 className="text-white text-lg font-medium mb-2">Services</h2>
            <p>Inbox Interiors provides interior design, space planning, 3D visualization, renovation consultation, furniture planning, and related design services.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Website Usage</h2>
            <p>You agree to:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Use the website for lawful purposes only.</li>
              <li>Not attempt to damage, hack, or disrupt website functionality.</li>
              <li>Not copy or reproduce website content without permission.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Intellectual Property</h2>
            <p>All website content including designs, logos, images, text, graphics, and project portfolios are the property of Inbox Interiors and are protected by applicable copyright laws.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Project Estimates</h2>
            <p>Any quotations, cost estimates, or timelines provided through the website are indicative and subject to site inspection, project scope, material selection, and final agreement.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Limitation of Liability</h2>
            <p>Inbox Interiors shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of this website.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Third-Party Services</h2>
            <p>We may use third-party tools or services. We are not responsible for their performance or policies.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Modifications</h2>
            <p>We reserve the right to modify these Terms & Conditions at any time without prior notice.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Governing Law</h2>
            <p>These Terms shall be governed by and interpreted in accordance with the laws of India.</p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-2">Contact Information</h2>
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