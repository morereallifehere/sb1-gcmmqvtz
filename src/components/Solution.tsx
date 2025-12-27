import { ShieldCheck, ShoppingBag, Users } from 'lucide-react';

export default function Solution() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Cerulean Identity',
      subtitle: 'Universal Verification Layer',
      description: 'Every project receives a unique profile with verified audits, team credentials, and partnership proofs. One source of truth for all verification needs.',
      gradient: 'from-[#007BA7] to-[#005a7d]',
    },
    {
      icon: ShoppingBag,
      title: 'Service Marketplace',
      subtitle: 'Trusted Talent Hub',
      description: 'A curated marketplace where verified developers, designers, and auditors offer their services. No scams, just trusted professionals vetted by the community.',
      gradient: 'from-[#00a8e8] to-[#007BA7]',
    },
    {
      icon: Users,
      title: 'Partner Wall',
      subtitle: 'Public Trust Showcase',
      description: 'Projects holding $CER tokens that pass verification gain visibility on our public Partner Wall. Build investor trust and showcase your legitimacy.',
      gradient: 'from-[#005a7d] to-[#003d50]',
    },
  ];

  return (
    <section id="identity" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            The Solution: 3 Pillars of Trust
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            A comprehensive ecosystem built on verification, quality, and transparency
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                id={index === 1 ? 'marketplace' : index === 2 ? 'partners' : undefined}
                className="group relative bg-white/60 backdrop-blur-sm border border-[#007BA7]/20 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}></div>

                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${pillar.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{pillar.title}</h3>
                  <p className="text-[#007BA7] font-semibold mb-4">{pillar.subtitle}</p>
                  <p className="text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${pillar.gradient}`}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
