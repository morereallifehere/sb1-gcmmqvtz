import { AlertTriangle, SearchX, TrendingDown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: AlertTriangle,
      title: 'Fragile Trust',
      description: 'Anyone can claim false experience or partnerships. The Web3 space lacks accountability, making it hard to separate legitimate projects from bad actors.',
    },
    {
      icon: SearchX,
      title: 'Scattered Data',
      description: 'Proofs and audits are hard to find, scattered across different platforms. Critical verification information is buried and inaccessible when it matters most.',
    },
    {
      icon: TrendingDown,
      title: 'Builder Struggle',
      description: 'Legitimate builders struggle to stand out from scammers and copycats. Good projects get lost in a sea of questionable ventures.',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            The Problem with Web3 Trust
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            The current ecosystem is plagued by verification challenges
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{problem.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{problem.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
