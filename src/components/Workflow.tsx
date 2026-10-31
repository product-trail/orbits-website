import { CheckCircle2, Compass, Users, Target, Check } from 'lucide-react';
import { ScrollHeader, ScrollOffering } from './Shared';
import { ProductAppMockup } from './ProductAppMockup';

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "IDEA",
      desc: "Capture customer insights and high-value opportunities."
    },
    {
      num: "02",
      title: "INITIATIVE",
      desc: "Define impact, ownership, and measurable goals."
    },
    {
      num: "03",
      title: "ROADMAP",
      desc: "Prioritize initiatives across team schedules."
    },
    {
      num: "04",
      title: "EXECUTION",
      desc: "Break work down into PRDs, specs, and milestones."
    },
    {
      num: "05",
      title: "OUTCOME",
      desc: "Track delivery, unblock the team, and ship."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-6xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            From an idea to something the team can actually <span className="text-[#6366F1]">ship.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            From early hypothesis to shipped product delivery.
          </p>
        </ScrollHeader>
        
        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          {/* Step-by-step horizontal grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4 mb-16">
            {steps.map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 relative hover:bg-white hover:border-indigo-400 hover:shadow-md transition-all group">
                <div className="text-xs font-bold text-indigo-600 tracking-wider mb-2 font-mono">{step.num}</div>
                <h3 className="text-sm font-bold text-slate-900 tracking-wide uppercase mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Platform Roadmap Board Showcase */}
          <div className="mt-8">
            <ProductAppMockup 
              initialTab="Roadmap" 
              badge="Quarterly Roadmap & Initiatives" 
            />
            <p className="text-xs text-slate-400 mt-3 text-center italic">
              *Illustrative preview.
            </p>
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}

export function JiraPositioning() {
  const pillars = [
    {
      title: "Strategic Roadmaps",
      desc: "Connect vision, quarterly objectives, and outcomes in one view teams trust.",
      icon: Compass,
      highlights: ['Quarterly milestone planning', 'Multi-team timelines', 'Outcome and OKR tracking']
    },
    {
      title: "Everyday Project Work",
      desc: "Organize PRDs, specs, and decisions without developer ticket noise.",
      icon: Target,
      highlights: ['PRD & spec documentation', 'Prioritization scoring', 'Scope and dependency tracking']
    },
    {
      title: "Team Alignment & Standups",
      desc: "Keep teams aligned on what is shipping, what is blocked, and what comes next.",
      icon: Users,
      highlights: ['Automated standup summaries', 'Live workload capacity', 'Blocker resolution alerts']
    }
  ];

  return (
    <section className="py-24 bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-6xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Bring all your product and project work into <span className="text-[#6366F1]">focus.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            A dedicated home for roadmaps, daily initiatives, and team alignment without ticket overhead.
          </p>
        </ScrollHeader>
        
        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pillars.map((pillar, i) => (
              <div key={i} className="bg-white border border-slate-200/90 rounded-2xl p-8 shadow-xs hover:border-indigo-400 hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <pillar.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {pillar.desc}
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {pillar.highlights.map((h, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <Check size={14} className="text-blue-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}

export function TeamVisibility() {
  return (
    <section id="for-teams" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-7xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Know what your team is working on without another status <span className="text-[#6366F1]">meeting.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Get an instant pulse of team momentum without chasing updates.
          </p>
        </ScrollHeader>

        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          {/* Top text & 6 cards section */}
          <div className="max-w-4xl mx-auto mb-10">
            {/* The 6 text cards */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-6">
              {[
                'Active initiatives', 
                'Critical blockers', 
                'Workload capacity', 
                'Direct project ownership', 
                'Completed milestones', 
                'Standup summaries'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 bg-slate-50 border border-slate-200/90 rounded-xl p-3.5 text-sm text-slate-800 font-medium shadow-xs hover:border-blue-300 transition-colors">
                  <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-sm text-blue-950 text-center">
              <span className="font-semibold">Zero status nagging:</span> Cards update naturally as teams write specs and track deliverables.
            </div>
          </div>

          {/* Real Platform Team Dashboard Live Mockup placed BELOW the 6 text cards */}
          <div className="w-full max-w-5xl mx-auto mt-8">
            <ProductAppMockup 
              initialTab="Standup" 
              badge="Live Team Standup"
              compact={false}
            />
            <p className="text-xs text-slate-400 mt-3 text-center italic">
              *Illustrative preview.
            </p>
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}
