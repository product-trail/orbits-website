import { Navbar, Hero } from './components/Header';
import { Benefits } from './components/Features';
import { HowItWorks, JiraPositioning, TeamVisibility } from './components/Workflow';
import { Onboarding } from './components/Personas';
import { Fomo, FAQ, FinalCta, Footer } from './components/CTASections';
import { InteractiveGrid } from './components/InteractiveGrid';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900 overflow-x-hidden relative">
      {/* Global Interactive Hover Grid Lines across the entire website */}
      <InteractiveGrid gridSize={48} spotlightRadius={380} />

      <Navbar />

      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <JiraPositioning />
        <TeamVisibility />
        <Onboarding />
        <Fomo />
        <FAQ />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
