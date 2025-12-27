import { Send, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-slate-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#007BA7] to-[#005a7d] flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-2xl font-bold text-slate-900">
                Cerulean <span className="text-[#007BA7]">Labs</span>
              </span>
            </div>
            <p className="text-slate-600">
              Building the reputation layer for Web3. Trusted verification for legitimate builders.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#identity" className="text-slate-600 hover:text-[#007BA7] transition-colors">
                  Identity Layer
                </a>
              </li>
              <li>
                <a href="#marketplace" className="text-slate-600 hover:text-[#007BA7] transition-colors">
                  Marketplace
                </a>
              </li>
              <li>
                <a href="#partners" className="text-slate-600 hover:text-[#007BA7] transition-colors">
                  Partner Wall
                </a>
              </li>
              <li>
                <a href="#cer-token" className="text-slate-600 hover:text-[#007BA7] transition-colors">
                  $CER Token
                </a>
              </li>
              <li>
                <a href="#roadmap" className="text-slate-600 hover:text-[#007BA7] transition-colors">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Connect With Us</h3>
            <div className="space-y-3">
              <a
                href="https://t.me/ceruleanlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-slate-600 hover:text-[#007BA7] transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-[#007BA7] transition-colors">
                  <Send className="w-5 h-5 group-hover:text-white" />
                </div>
                <span>Telegram</span>
              </a>

              <a
                href="https://twitter.com/ceruleanlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-slate-600 hover:text-[#007BA7] transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-[#007BA7] transition-colors">
                  <Twitter className="w-5 h-5 group-hover:text-white" />
                </div>
                <span>Twitter</span>
              </a>

              <a
                href="mailto:theoriginalceruleanlabs@gmail.com"
                className="flex items-center space-x-3 text-slate-600 hover:text-[#007BA7] transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-[#007BA7] transition-colors">
                  <Mail className="w-5 h-5 group-hover:text-white" />
                </div>
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-slate-400">
            © 2025 Cerulean Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
