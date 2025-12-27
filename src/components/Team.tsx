import { User } from 'lucide-react';

export default function Team() {
  const teamMembers = [
    {
      name: 'Ruby',
      role: 'CEO & Founder',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      name: 'Ella',
      role: 'Head of Socials',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Daniels',
      role: 'Head of Strategy',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Ten',
      role: 'Outreach Manager',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Meet the Team
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Experienced professionals dedicated to building trust in Web3
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <div className={`w-24 h-24 mx-auto mb-4 bg-gradient-to-br ${member.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <User className="w-12 h-12 text-white" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">{member.name}</h3>
              <p className="text-[#007BA7] font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
