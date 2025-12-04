import { Mail, Phone, Facebook, Instagram, Youtube, Twitter, Linkedin, Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-emerald-400" />
              <span className="text-2xl font-bold">Rajratan Group</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Guardians of Nature since 1973. Pioneering sustainable manufacturing and waste management solutions across India.
            </p>
            <p className="text-sm text-emerald-400 font-semibold">
              7R Philosophy: Research, Renovate, Recharge, Reduce, Reuse, Recycle, Recover
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#timeline" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  Our Journey
                </a>
              </li>
              <li>
                <a href="#companies" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  Group Companies
                </a>
              </li>
              <li>
                <a href="#personnel" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  Leadership
                </a>
              </li>
              <li>
                <a href="#events" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#newsroom" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  Newsroom
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://rajratan.in/About-Rajratan-Industries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  About Rajratan
                </a>
              </li>
              <li>
                <a
                  href="https://pacproducts.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  PAC® Products
                </a>
              </li>
              <li>
                <a
                  href="https://rajratan.in/Concept-Tools"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  7R Philosophy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <a
                href="tel:+919302611493"
                className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 9302611493
              </a>
              <a
                href="mailto:divyanshivyas.rajratan@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                divyanshivyas.rajratan@gmail.com
              </a>
            </div>

            <h4 className="text-sm font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/rajratanindia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/rajratanindia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@RajratanIndia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/Rajratangroup"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/rajratan-group"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Rajratan Group. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              <span className="text-emerald-400 font-semibold">PAC®</span> (Plastic Aluminium Composite) is a registered trademark of Rajratan Group
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
