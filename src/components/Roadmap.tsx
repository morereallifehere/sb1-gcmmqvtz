import { CheckCircle, Clock } from 'lucide-react';

export default function Roadmap() {
  const quarters = [
    {
      quarter: 'Q1 2026',
      status: 'upcoming',
      milestones: [
        'Deploy LaunchHub Platform',
        'Release Partner Wall',
        'Token Generation Event (TGE)',
      ],
    },
    {
      quarter: 'Q2 2026',
      status: 'upcoming',
      milestones: [
        'Launch Universal Identity Layer',
        'Onboard Service Providers',
        'Beta Testing with Select Projects',
      ],
    },
    {
      quarter: 'Q3 2026',
      status: 'upcoming',
      milestones: [
        'Public API for Verification',
        'Integration with Major DeFi Protocols',
        'Community Governance Launch',
      ],
    },
    {
      quarter: 'Q4 2026',
      status: 'upcoming',
      milestones: [
        'Multi-chain Expansion (Solana)',
        'TON Network Integration',
        'Mobile App Beta Release',
      ],
    },
  ];

  return (
    <section id="roadmap" className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Roadmap to Trust
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Our journey to building the most trusted verification platform in Web3
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#007BA7] to-[#00a8e8] transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {quarters.map((quarter, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } items-center gap-8`}
              >
                <div className="w-full md:w-5/12"></div>

                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-gradient-to-br from-[#007BA7] to-[#005a7d] rounded-full border-4 border-white shadow-lg transform md:-translate-x-1/2 flex items-center justify-center z-10">
                  {quarter.status === 'completed' ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : (
                    <Clock className="w-4 h-4 text-white" />
                  )}
                </div>

                <div className="w-full md:w-5/12 ml-16 md:ml-0">
                  <div className="bg-white/80 backdrop-blur-sm border border-[#007BA7]/20 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-[#007BA7]">{quarter.quarter}</h3>
                      <span className="px-3 py-1 bg-blue-100 text-[#007BA7] rounded-full text-xs font-semibold uppercase">
                        {quarter.status}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {quarter.milestones.map((milestone, mIndex) => (
                        <li key={mIndex} className="flex items-start space-x-3">
                          <div className="w-1.5 h-1.5 bg-[#007BA7] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-700">{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
