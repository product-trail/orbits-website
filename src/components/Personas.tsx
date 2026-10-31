import { ScrollHeader, ScrollOffering } from './Shared';

export function Onboarding() {
  const steps = [
    {
      title: "Choose your role",
      desc: "PM, Project Lead, or Founder."
    },
    {
      title: "Name workspace",
      desc: "Create a hub for your team."
    },
    {
      title: "Invite team",
      desc: "Add collaborators and stakeholders."
    },
    {
      title: "Import work",
      desc: "Start fresh or import spreadsheets."
    },
    {
      title: "Start shipping",
      desc: "One clear home for your work."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-7xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Start in minutes. Not another implementation <span className="text-[#6366F1]">project.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            No lengthy rollouts or consultants. Start organizing your work in minutes.
          </p>
        </ScrollHeader>
        
        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 relative hover:bg-white hover:border-indigo-400 hover:shadow-md transition-all group overflow-hidden">
                <div className="text-4xl font-extrabold text-slate-200 group-hover:text-indigo-100 transition-colors mb-4 absolute top-3 right-4 select-none">
                  {i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 relative z-10">{step.title}</h3>
                <p className="text-sm text-slate-600 relative z-10 leading-relaxed font-normal">{step.desc}</p>
              </div>
            ))}
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}
