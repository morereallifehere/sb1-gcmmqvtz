import { Wallet } from 'lucide-react';

export default function Header() {
  const navItems = ['Identity', 'Marketplace', 'Partners', '$CER Token', 'Roadmap'];

  const scrollToSection = (item: string) => {
    const sectionId = item.toLowerCase().replace(/\s+/g, '-').replace('$', '');
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#007BA7] to-[#005a7d] flex items-center justify-center">
              <span className="text-white font-bold text-sm sm:text-lg">C</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold text-slate-800">
              Cerulean <span className="text-[#007BA7]">Labs</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-slate-600 hover:text-[#007BA7] transition-colors font-medium"
              >
                {item}
              </button>
            ))}
          </nav>

          <button className="flex items-center space-x-2 bg-gradient-to-r from-[#007BA7] to-[#005a7d] text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
            <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base font-medium">Connect Wallet</span>
          </button>
        </div>
      </div>
    </header>
  );
}
