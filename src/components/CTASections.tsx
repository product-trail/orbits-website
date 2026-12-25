import { useState } from 'react';
import { Button, Logo, ScrollHeader, ScrollOffering, APP_URL, trackCtaClick } from './Shared';
import { ChevronDown } from 'lucide-react';

export function Fomo() {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-7xl mx-auto text-center mb-8">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Your spreadsheet was never meant to run your product <span className="text-[#6366F1]">team.</span>
          </h2>
        </ScrollHeader>

        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            When initiatives live across scattered sheets, docs, and chat, teams spend more time managing status than delivering outcomes.<br/><br/>
            <span className="text-slate-900 font-semibold">Orbits is built to change that.</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              className="px-8 py-4 text-base sm:text-lg shadow-md hover:shadow-lg"
              href={APP_URL}
              onClick={() => trackCtaClick('cta_click_midpage_fomo', { cta_label: 'Try Orbits Free', cta_position: 'midpage_fomo' })}
            >
              Try Orbits Free
            </Button>
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}

export function FAQ() {
  const [activeTab, setActiveTab] = useState('General');

  const faqs = [
    {
      category: 'General',
      q: "What is Orbits?",
      a: "Orbits is a unified workspace for roadmaps, ideas, project milestones, and everyday execution in one place."
    },
    {
      category: 'General',
      q: "Who is Orbits built for?",
      a: "Product Managers, Project Managers, Startup Founders, and team leads who need focus without ticket overhead."
    },
    {
      category: 'General',
      q: "Can Project Managers use Orbits?",
      a: "Yes. Map milestones, track dependencies, clear blockers, and see team capacity without complex setups."
    },
    {
      category: 'General',
      q: "Can Startup Founders use Orbits?",
      a: "Yes. It gives founders a clean, fast way to track priorities and ship without bureaucratic tooling."
    },
    {
      category: 'Workflow',
      q: "What type of work can I manage in Orbits?",
      a: "Strategic roadmaps, ideas, PRDs, specifications, dependencies, and daily standups."
    },
    {
      category: 'Workflow',
      q: "Can ideas be connected to roadmaps?",
      a: "Yes. Ideas can be scored and promoted directly into scheduled roadmap initiatives."
    },
    {
      category: 'Workflow',
      q: "Can leads see their team's real-time work?",
      a: "Yes. See live ownership, blockers, and recent deliverables without scheduling status check-ins."
    },
    {
      category: 'Workflow',
      q: "How does Orbits help with standups?",
      a: "It highlights what shipped and what is in flight, keeping standups brief and focused."
    },
    {
      category: 'Setup & Migration',
      q: "How does Orbits fit with existing developer tools?",
      a: "Orbits handles high-level strategy, roadmaps, and cross-team planning alongside dev trackers."
    },
    {
      category: 'Setup & Migration',
      q: "Can I import my existing spreadsheets?",
      a: "Yes. Import your existing roadmap and backlog sheets in a few clicks."
    },
    {
      category: 'Setup & Migration',
      q: "How long does it take to get started?",
      a: "Under 5 minutes. No consultants or special setup required."
    }
  ];

  const categories = ['General', 'Workflow', 'Setup & Migration'];
  const filteredFaqs = faqs.filter(f => f.category === activeTab);

  return (
    <section id="faq" className="py-24 bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-4xl mx-auto px-6">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Frequently Asked <span className="text-[#6366F1]">Questions</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto">
            Everything you need to know about getting started with Orbits.
          </p>
        </ScrollHeader>
        
        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === cat 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-xs'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion Questions */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {filteredFaqs.map((faq, i) => (
              <details key={i} className="group bg-white border border-slate-200/90 rounded-2xl shadow-xs transition-all open:border-blue-300 open:shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-slate-900 list-none hover:text-blue-600 transition-colors">
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <span className="transition duration-200 group-open:rotate-180 text-slate-400 shrink-0 ml-4">
                    <ChevronDown size={20} />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 leading-relaxed font-normal text-sm sm:text-base">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50/40 via-slate-50/30 to-white border-b border-slate-200 text-center relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Animated Section Header: Revealed first on scroll */}
        <ScrollHeader className="max-w-5xl mx-auto text-center mb-10">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
            Bring your product and project work into <span className="text-[#6366F1]">orbits.</span>
          </h2>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto">
            Ideas, roadmaps, and execution. One simple place to keep work moving forward.
          </p>
        </ScrollHeader>

        {/* Animated Offering: Revealed second on scroll */}
        <ScrollOffering>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              variant="primary"
              className="px-8 py-4 text-base sm:text-lg w-full sm:w-auto shadow-md"
              href={APP_URL}
              onClick={() => trackCtaClick('cta_click_footer_try', { cta_label: 'Try Orbits Free', cta_position: 'footer' })}
            >
              Try Orbits Free
            </Button>
            <Button
              variant="secondary"
              className="px-8 py-4 text-base sm:text-lg w-full sm:w-auto shadow-xs"
              href={APP_URL}
              onClick={() => trackCtaClick('cta_click_footer_join', { cta_label: 'Join Early Access', cta_position: 'footer' })}
            >
              Join Early Access
            </Button>
          </div>
        </ScrollOffering>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 bg-white text-center border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center mb-5">
          <Logo className="h-12 sm:h-14 md:h-16 w-auto" />
        </div>
        <p className="text-slate-500 text-sm">
          Where product and project work comes together.
        </p>
        <div className="mt-8 text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Orbits. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
