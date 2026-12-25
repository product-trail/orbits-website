import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo, Button, ScrollOffering, APP_URL, trackCtaClick } from './Shared';
import { ProductAppMockup } from './ProductAppMockup';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed z-50 transition-all duration-300 ease-out bg-white ${
          isScrolled
            ? 'top-3 left-1/2 -translate-x-1/2 w-[90%] rounded-2xl border border-slate-200/70 shadow-[0_8px_30px_rgba(15,23,42,0.12)]'
            : 'top-0 left-1/2 -translate-x-1/2 w-full rounded-none border-b border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo className="h-10 sm:h-12 md:h-[52px] w-auto" />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#platform" className="hover:text-slate-900 transition-colors">Platform</a>
            <a href="#benefits" className="hover:text-slate-900 transition-colors">Benefits</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#for-teams" className="hover:text-slate-900 transition-colors">For Teams</a>
            <a href="#faq" className="hover:text-slate-900 transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button
              href={APP_URL}
              variant="primary"
              onClick={() => trackCtaClick('cta_click_nav_top', { cta_label: 'Try Orbits Free', cta_position: 'top_nav' })}
            >
              Try Orbits Free
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-600 hover:text-slate-900 p-1 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className={`md:hidden border-t border-slate-200 bg-white p-6 flex flex-col gap-4 shadow-xl ${isScrolled ? 'rounded-b-2xl' : ''}`}>
            <a href="#platform" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-slate-900 py-2 font-medium">Platform</a>
            <a href="#benefits" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-slate-900 py-2 font-medium">Benefits</a>
            <a href="#how-it-works" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-slate-900 py-2 font-medium">How It Works</a>
            <a href="#for-teams" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-slate-900 py-2 font-medium">For Teams</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-slate-900 py-2 font-medium">FAQ</a>
            <div className="pt-4 mt-2 border-t border-slate-200">
              <Button
                className="w-full"
                variant="primary"
                href={APP_URL}
                onClick={() => {
                  trackCtaClick('cta_click_nav_top', { cta_label: 'Try Orbits Free', cta_position: 'top_nav' });
                  setIsOpen(false);
                }}
              >
                Try Orbits Free
              </Button>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer to offset the now-fixed navbar so page content isn't hidden beneath it */}
      <div className="h-[72px] sm:h-[80px] md:h-[84px]" aria-hidden="true" />
    </>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24 lg:pt-14 lg:pb-28 bg-gradient-to-b from-white via-indigo-50/20 to-white border-b border-slate-100">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] right-[10%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[130px]"></div>
        <div className="absolute top-[15%] left-[-5%] w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[140px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Centered Hero Content */}
        <div className="max-w-5xl mx-auto text-center space-y-7">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-extrabold leading-[1.1] tracking-tight text-slate-950">
            <span>Where product work comes </span>
            <span className="text-[#6366F1]">together.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            A simple workspace to align roadmaps, ideas, and execution in one place.
          </p>

          <div className="flex justify-center pt-2">
            <Button
              variant="primary"
              className="px-8 py-4 text-base sm:text-lg shadow-md hover:shadow-lg transition-all"
              href={APP_URL}
              onClick={() => trackCtaClick('cta_click_hero_center', { cta_label: 'Try Orbits Free', cta_position: 'hero_center' })}
            >
              Try Orbits Free
            </Button>
          </div>
        </div>

        {/* Large Platform Showcase Browser Mockup */}
        <ScrollOffering delay={0.15}>
          <div id="platform" className="mt-16 md:mt-24 relative">
            {/* Decorative ambient backdrop */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50 -z-10"></div>
            
            <ProductAppMockup 
              initialTab="Roadmap"
              badge="Interactive Workspace Preview" 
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
