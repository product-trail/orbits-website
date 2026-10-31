import { ScrollHeader, ScrollOffering } from './Shared';

export function Benefits() {
  const benefits = [
    {
      title: "LESS MANUAL TRACKING",
      desc: "Stop juggling disjointed spreadsheets and checklist apps just to track work."
    },
    {
      title: "FASTER DECISIONS",
      desc: "View roadmap priorities, project owners, blockers, and milestones in one dashboard."
    },
    {
      title: "LESS STATUS CHASING",
      desc: "See team progress at any moment without disrupting work for status updates."
    },
    {
      title: "BETTER STRATEGIC FOCUS",
      desc: "Keep user problems, roadmap initiatives, and shipped outcomes tightly connected."
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-200/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-6xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Spend less time managing work. Spend more time <span className="text-[#6366F1]">building.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Reclaim hours lost to status meetings and administrative overhead every week.
          </p>
        </ScrollHeader>
        
        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white border border-slate-200/90 rounded-2xl p-8 md:p-10 shadow-xs hover:border-indigo-400 hover:shadow-md transition-all">
                <h3 className="text-xs font-bold tracking-widest text-indigo-600 uppercase mb-3">{b.title}</h3>
                <p className="text-base md:text-lg text-slate-900 font-semibold leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}
