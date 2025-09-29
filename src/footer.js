'use client';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6 sm:px-12 lg:px-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4 text-[#B91C1C]">Coach Brand</h3>
          <p className="text-white text-sm">
            Helping SME leaders scale smarter & exit stronger. Clarity, value, and freedom — all in one roadmap.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white">
            <li><a href="#services" className="hover:text-[#B91C1C]">Services</a></li>
            <li><a href="#how" className="hover:text-[#B91C1C]">How I Work</a></li>
            <li><a href="#faq" className="hover:text-[#B91C1C]">FAQs</a></li>
            <li><a href="#contact" className="hover:text-[#B91C1C]">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>
          <ul className="space-y-2 text-sm text-white">
            <li>Email: <a href="mailto:coach@example.com" className="hover:text-[#B91C1C]">coach@example.com</a></li>
            <li>Phone: <a href="tel:+123456789" className="hover:text-[#B91C1C]">+1 234 567 89</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Follow Me</h4>
          <div className="flex flex-wrap gap-4 text-sm text-white">
            <a href="#" className="hover:text-[#B91C1C]">LinkedIn</a>
            <a href="#" className="hover:text-[#B91C1C]">Instagram</a>
            <a href="#" className="hover:text-[#B91C1C]">Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#B91C1C] mt-10 pt-6 text-center text-sm text-white">
        © {new Date().getFullYear()} Coach Brand. All rights reserved.
      </div>
    </footer>
  );
}
