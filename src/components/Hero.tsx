import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  const scrollToMarketplace = () => {
    const element = document.getElementById('marketplace');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToIdentity = () => {
    const element = document.getElementById('identity');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 -z-10"></div>

      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#007BA7] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-[#007BA7]/20 rounded-full px-4 py-2 mb-8">
          <CheckCircle className="w-4 h-4 text-[#007BA7]" />
          <span className="text-sm text-slate-600 font-medium">Trusted by Web3 Builders</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          The Reputation Layer<br />for{' '}
          <span className="bg-gradient-to-r from-[#007BA7] to-[#00a8e8] bg-clip-text text-transparent">
            Web3 Projects
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          A unified ecosystem for Trust, Services, and Visibility.<br />
          We verify projects so builders can grow safely.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={scrollToMarketplace}
            className="group w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-[#007BA7] to-[#005a7d] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <span>Explore Marketplace</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={scrollToIdentity}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/60 backdrop-blur-sm border-2 border-[#007BA7] text-[#007BA7] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#007BA7] hover:text-white transition-all duration-300 hover:scale-105"
          >
            <span>Verify Project</span>
          </button>
        </div>
      </div>
    </section>
  );
}
