import { Coins, Zap, Eye, Gift } from 'lucide-react';

export default function Token() {
  const utilities = [
    {
      icon: Zap,
      title: 'Service Payments',
      description: 'Pay for marketplace services with discounted rates when using $CER tokens',
    },
    {
      icon: Eye,
      title: 'Partner Wall Access',
      description: 'Gain visibility and investor trust by holding $CER and passing verification',
    },
    {
      icon: Gift,
      title: 'Community Rewards',
      description: 'Earn rewards for contributing to the ecosystem and maintaining reputation',
    },
  ];

  return (
    <section id="cer-token" className="py-20 px-4 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#007BA7] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#007BA7] to-[#00a8e8] text-white px-6 py-2 rounded-full mb-6">
            <Coins className="w-5 h-5" />
            <span className="font-bold text-lg">$CER TOKEN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Powering the Ecosystem
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            The $CER token is the fuel that drives trust, access, and rewards across the Cerulean platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white/80 backdrop-blur-sm border border-[#007BA7]/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Token Utility</h3>
            <div className="space-y-6">
              {utilities.map((utility, index) => {
                const Icon = utility.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#007BA7] to-[#005a7d] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{utility.title}</h4>
                      <p className="text-slate-600 text-sm">{utility.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#007BA7] to-[#005a7d] rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">Tokenomics</h3>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-sm text-blue-100 mb-2">Total Supply</p>
                <p className="text-3xl font-bold">1,000,000,000 CER</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-sm text-blue-100 mb-2">Blockchain</p>
                <p className="text-2xl font-bold">BNB Chain (BEP-20)</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-sm text-blue-100 mb-2">Token Type</p>
                <p className="text-2xl font-bold">Utility & Governance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
