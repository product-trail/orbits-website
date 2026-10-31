import { useState } from 'react';
import { 
  Home, 
  CheckSquare, 
  Layers, 
  SlidersHorizontal, 
  Lightbulb, 
  CalendarRange, 
  Users, 
  Flame, 
  Search, 
  Bell, 
  Plus, 
  ChevronDown, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles, 
  Filter, 
  ArrowUpRight,
  UserCheck
} from 'lucide-react';

export type MockupView = 
  | 'Home'
  | 'My Work'
  | 'Product Backlog'
  | 'Task Prioritization'
  | 'Ideas'
  | 'Roadmap'
  | 'Team'
  | 'Standup';

interface ProductAppMockupProps {
  initialTab?: MockupView;
  title?: string;
  badge?: string;
  compact?: boolean;
}

export function ProductAppMockup({ 
  initialTab = 'Roadmap',
  title = "Orbits Product & Project Workspace",
  badge = "Live Platform Preview",
  compact = false
}: ProductAppMockupProps) {
  const [activeTab, setActiveTab] = useState<MockupView>(initialTab);

  // The EXACT 8 left menu items required:
  // Home, My Work, Product Backlog, Task Prioritization, Ideas, Roadmap, Team, Standup
  const menuItems: { name: MockupView; icon: typeof Home; count?: number; dot?: boolean }[] = [
    { name: 'Home', icon: Home },
    { name: 'My Work', icon: CheckSquare, count: 4 },
    { name: 'Product Backlog', icon: Layers, count: 28 },
    { name: 'Task Prioritization', icon: SlidersHorizontal },
    { name: 'Ideas', icon: Lightbulb, count: 12 },
    { name: 'Roadmap', icon: CalendarRange },
    { name: 'Team', icon: Users },
    { name: 'Standup', icon: Flame, dot: true }
  ];

  return (
    <div className="w-full bg-[#0B1120] text-slate-100 rounded-2xl border border-slate-700/80 shadow-[0_25px_70px_rgba(15,23,42,0.35)] overflow-hidden font-sans select-none transition-all">
      {/* Top Browser Bar / Chrome */}
      <div className="bg-[#080D1A] border-b border-slate-800/90 px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-3 text-[11px] font-mono text-slate-400 hidden sm:inline-block">app.myorbits.in/workspace</span>
        </div>

        {/* Browser simulated address pill */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-700/60 px-3 py-1 rounded-md text-xs text-slate-300 max-w-sm sm:max-w-md w-full justify-center">
          <span className="text-slate-500 text-[10px]">https://</span>
          <span className="font-semibold text-white">app.myorbits.in</span>
          <span className="text-slate-400">/{activeTab.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 font-medium">
            {badge}
          </span>
        </div>
      </div>

      {/* Main SaaS App Shell: Left Sidebar + Workspace Content */}
      <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] min-h-[500px] md:min-h-[580px] bg-[#0B1120]">
        {/* EXACT LEFT MENU SIDEBAR */}
        <aside className="bg-[#080D1A] border-b md:border-b-0 md:border-r border-slate-800/90 p-3 sm:p-3.5 flex flex-col justify-between">
          <div>
            {/* Logo & Brand Header: Strictly Orbits with the prominent uploaded logo */}
            <div className="flex items-center gap-2 px-2.5 py-2 mb-3 md:mb-4 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="h-8 md:h-9 px-2.5 py-1 rounded-lg bg-white border border-slate-300/40 flex items-center justify-center shrink-0 shadow-xs">
                <img 
                  src="/assets/aistudio/Orbits_Gradient_Tech_Logo_ef511853.png" 
                  alt="Orbits Logo" 
                  className="h-6 md:h-7 w-auto object-contain select-none" 
                />
              </div>
              <div className="min-w-0 flex-1 flex items-center justify-between pl-1">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 uppercase font-mono font-bold">PRO</span>
                <ChevronDown size={13} className="text-slate-500 shrink-0" />
              </div>
            </div>

            {/* Navigation Section Label */}
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2 hidden md:block">
              Workspace
            </div>

            {/* Menu items: Horizontal swipeable tabs on mobile, full vertical nav on desktop */}
            <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none no-scrollbar">
              {menuItems.map((item) => {
                const isActive = activeTab === item.name;
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    className={`shrink-0 md:shrink md:w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isActive 
                        ? 'bg-blue-600 text-white font-semibold shadow-[0_0_16px_rgba(37,99,235,0.4)]' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 bg-slate-900/50 md:bg-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <IconComponent size={15} className={isActive ? 'text-white' : 'text-slate-400'} />
                      <span>{item.name}</span>
                    </div>

                    {item.count !== undefined && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                        isActive ? 'bg-blue-700/80 text-blue-100' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {item.count}
                      </span>
                    )}

                    {item.dot && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]"></span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User profile footer in sidebar: visible on desktop, hidden on mobile */}
          <div className="hidden md:flex pt-4 mt-4 border-t border-slate-800/80 px-2 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-xs">
                AR
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-200 leading-none">Alex Reed</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Lead PM & Projects</div>
              </div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
          </div>
        </aside>

        {/* WORKSPACE APP CONTENT */}
        <main className="p-4 sm:p-6 bg-[#0E1626] overflow-x-auto flex flex-col justify-between">
          <div>
            {/* Top Workspace Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-800/90">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">{activeTab}</h3>
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
                    Q1 - Q2 Cycle
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  One aligned view across strategy, initiatives, and everyday deliverables.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 rounded-lg text-xs text-slate-400">
                  <Search size={14} />
                  <span>Quick search...</span>
                  <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 font-mono">⌘K</span>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer">
                  <Plus size={14} />
                  <span>Add Initiative</span>
                </button>
              </div>
            </div>

            {/* Tab-Specific Content Views */}
            {(activeTab === 'Roadmap' || activeTab === 'Home') && (
              <RoadmapView compact={compact} />
            )}

            {activeTab === 'Product Backlog' && (
              <ProductBacklogView />
            )}

            {activeTab === 'Task Prioritization' && (
              <PrioritizationView />
            )}

            {activeTab === 'Ideas' && (
              <IdeasView />
            )}

            {activeTab === 'My Work' && (
              <MyWorkView />
            )}

            {(activeTab === 'Team' || activeTab === 'Standup') && (
              <TeamStandupView isStandup={activeTab === 'Standup'} />
            )}
          </div>

          {/* Quick interactive hint bar */}
          <div className="mt-6 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] text-slate-400 gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span>All 8 left menus: <strong>Home, My Work, Product Backlog, Task Prioritization, Ideas, Roadmap, Team, Standup</strong></span>
            </div>
            <div className="text-slate-500 text-[10px]">
              Click any menu on the left to switch view
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ----------------- SUB-VIEWS -----------------

function RoadmapView({ compact }: { compact?: boolean }) {
  const quarters = [
    { name: 'Q1 (Current)', active: true, badge: 'In Flight' },
    { name: 'Q2 (Next)', active: false, badge: 'Planning' },
    { name: 'Q3 (Future)', active: false, badge: 'Discovery' }
  ];

  const initiatives = [
    {
      title: 'Self-Serve Workspace & Team Invite Flow',
      pillar: 'Growth & Onboarding',
      owner: 'Alex Reed',
      progress: 88,
      status: 'Shipping Q1',
      priority: 'High',
      tagColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    },
    {
      title: 'Automated Team Standups & Workload Dials',
      pillar: 'Visibility & Execution',
      owner: 'Sarah Chen',
      progress: 65,
      status: 'In Progress',
      priority: 'Critical',
      tagColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      title: 'Task Prioritization Matrix & Impact Scoring',
      pillar: 'Product Strategy',
      owner: 'David Miller',
      progress: 42,
      status: 'Design Specs',
      priority: 'Medium',
      tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    },
    {
      title: 'Interactive Roadmap Timeline & Dependencies',
      pillar: 'Core Platform',
      owner: 'Marcus Vance',
      progress: 94,
      status: 'Final QA',
      priority: 'High',
      tagColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    }
  ];

  return (
    <div className="space-y-4">
      {/* KPI Metric Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-3">
          <div className="text-[11px] font-semibold text-slate-400">Active Initiatives</div>
          <div className="text-xl font-bold text-white mt-1">18 In Flight</div>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
            <CheckCircle2 size={11} /> 94% on track
          </div>
        </div>
        <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-3">
          <div className="text-[11px] font-semibold text-slate-400">Quarterly Milestones</div>
          <div className="text-xl font-bold text-white mt-1">12 Shipped</div>
          <div className="text-[10px] text-blue-400 mt-1">4 launching this week</div>
        </div>
        <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-3">
          <div className="text-[11px] font-semibold text-slate-400">Team Allocation</div>
          <div className="text-xl font-bold text-white mt-1">82% Capacity</div>
          <div className="text-[10px] text-slate-400 mt-1">0 Overloaded members</div>
        </div>
        <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-3">
          <div className="text-[11px] font-semibold text-slate-400">Blockers Cleared</div>
          <div className="text-xl font-bold text-white mt-1">7 Resolved</div>
          <div className="text-[10px] text-emerald-400 mt-1">No critical blockers</div>
        </div>
      </div>

      {/* Interactive Quarter Timeline Swimlane */}
      <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2 font-semibold text-slate-200">
            <CalendarRange size={14} className="text-blue-400" />
            <span>Quarterly Strategic Tracks</span>
          </div>
          <div className="flex items-center gap-2">
            {quarters.map((q) => (
              <span
                key={q.name}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  q.active 
                    ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50' 
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {q.name}
              </span>
            ))}
          </div>
        </div>

        {/* Initiative Cards list */}
        <div className="space-y-2.5">
          {initiatives.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#162137] hover:bg-[#1A2742] border border-slate-700/60 rounded-xl p-3 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${item.tagColor}`}>
                    {item.pillar}
                  </span>
                  <span className="text-xs font-bold text-white truncate">{item.title}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                  <span>Owner: <strong className="text-slate-300 font-medium">{item.owner}</strong></span>
                  <span>•</span>
                  <span>Priority: <span className="text-amber-400 font-medium">{item.priority}</span></span>
                </div>
              </div>

              {/* Progress and status */}
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-28 sm:w-36 space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" 
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>

                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 whitespace-nowrap">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductBacklogView() {
  const backlogItems = [
    { id: 'ORB-101', name: 'Multi-workspace role-based permissions (Admins, PMs, Leads)', estimate: '8 pts', priority: 'High', status: 'Refined' },
    { id: 'ORB-102', name: 'Real-time collaborative PRD document editing & cursor presence', estimate: '13 pts', priority: 'Critical', status: 'Ready for Dev' },
    { id: 'ORB-103', name: 'Custom prioritization formula builder (RICE, WSJF, Value/Effort)', estimate: '5 pts', priority: 'High', status: 'In Review' },
    { id: 'ORB-104', name: 'Slack & Teams automated daily standup digest webhook', estimate: '3 pts', priority: 'Medium', status: 'Backlog' },
    { id: 'ORB-105', name: 'Quarterly roadmap PDF/PNG presentation exporter for leadership', estimate: '5 pts', priority: 'Low', status: 'Backlog' }
  ];

  return (
    <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <Layers size={14} className="text-blue-400" />
          <span>Product Backlog Items (28 Ready)</span>
        </div>
        <div className="text-slate-400 text-[11px]">Ranked by RICE Impact Score</div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[500px] divide-y divide-slate-800/80">
          {backlogItems.map(item => (
            <div key={item.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono text-blue-400 font-semibold text-[11px]">{item.id}</span>
                <span className="text-slate-200 font-medium">{item.name}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">{item.estimate}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">{item.priority}</span>
                <span className="text-[10px] text-emerald-400 font-medium">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PrioritizationView() {
  const matrix = [
    { initiative: 'Checkout Conversion Optimization', reach: 9.2, impact: 9.0, confidence: '85%', effort: '2w', score: 35.1 },
    { initiative: 'Workspace Member Onboarding Checklist', reach: 8.5, impact: 8.0, confidence: '90%', effort: '1w', score: 61.2 },
    { initiative: 'Quarterly OKR Alignment Dashboard', reach: 7.0, impact: 8.5, confidence: '75%', effort: '3w', score: 14.8 },
    { initiative: 'API Rate Limiting & Developer Portal', reach: 6.0, impact: 7.0, confidence: '80%', effort: '2w', score: 16.8 }
  ];

  return (
    <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <SlidersHorizontal size={14} className="text-blue-400" />
          <span>Task Prioritization Matrix (RICE Scoring)</span>
        </div>
        <div className="text-slate-400 text-[11px]">Auto-sorted by Weighted Value</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px] text-left text-xs">
          <thead>
            <tr className="text-slate-500 text-[10px] uppercase border-b border-slate-800 font-mono">
              <th className="pb-2">Initiative / Feature</th>
              <th className="pb-2 text-center">Reach</th>
              <th className="pb-2 text-center">Impact</th>
              <th className="pb-2 text-center">Confidence</th>
              <th className="pb-2 text-center">Effort</th>
              <th className="pb-2 text-right">RICE Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {matrix.map((row, i) => (
              <tr key={i} className="hover:bg-slate-800/40">
                <td className="py-2.5 font-medium text-slate-200">{row.initiative}</td>
                <td className="py-2.5 text-center text-slate-400 font-mono">{row.reach}</td>
                <td className="py-2.5 text-center text-slate-400 font-mono">{row.impact}</td>
                <td className="py-2.5 text-center text-slate-400 font-mono">{row.confidence}</td>
                <td className="py-2.5 text-center text-slate-400 font-mono">{row.effort}</td>
                <td className="py-2.5 text-right font-bold text-blue-400 font-mono">{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function IdeasView() {
  const ideas = [
    { title: 'AI-assisted PRD drafting with customer feedback snippets', votes: 34, author: 'Elena R.', status: 'Validated' },
    { title: 'Interactive Milestone Gantt export for investor updates', votes: 27, author: 'Alex R.', status: 'Under Review' },
    { title: 'Direct Linear / GitHub status sync without ticket clutter', votes: 41, author: 'David M.', status: 'Planned for Q2' },
    { title: 'Voice memos to structured product initiative specs', votes: 19, author: 'Sarah C.', status: 'Exploration' }
  ];

  return (
    <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <Lightbulb size={14} className="text-amber-400" />
          <span>Idea Funnel & Discovery Board (12 Active)</span>
        </div>
        <button className="text-blue-400 text-[11px] font-semibold hover:underline">+ Submit Idea</button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {ideas.map((idea, i) => (
          <div key={i} className="bg-[#162137] border border-slate-700/60 rounded-lg p-3 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                <span>By {idea.author}</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-medium">{idea.status}</span>
              </div>
              <h4 className="text-xs font-semibold text-white leading-snug">{idea.title}</h4>
            </div>
            <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 font-mono text-emerald-400 font-semibold">
                ▲ {idea.votes} upvotes
              </span>
              <span className="text-[10px] text-slate-500">Promote to Backlog →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyWorkView() {
  const myTasks = [
    { title: 'Finalize PRD: Self-serve Workspace Onboarding', project: 'Growth Initiative', due: 'Today', status: 'In Review' },
    { title: 'Resolve blocker on Stripe Webhook test payloads', project: 'Core Platform', due: 'Tomorrow', status: 'Blocked' },
    { title: 'Review Q2 Task Prioritization with Founders', project: 'Strategy', due: 'Friday', status: 'Scheduled' },
    { title: 'Sync standup updates with Marcus and Sarah', project: 'Team Alignment', due: 'Everyday', status: 'Done' }
  ];

  return (
    <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <CheckSquare size={14} className="text-blue-400" />
          <span>My Assigned Product & Project Tasks (4 Open)</span>
        </div>
      </div>

      <div className="space-y-2">
        {myTasks.map((task, i) => (
          <div key={i} className="bg-[#162137] border border-slate-700/60 rounded-lg p-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded border border-slate-500 flex items-center justify-center">
                {task.status === 'Done' && <CheckCircle2 size={12} className="text-emerald-400" />}
              </div>
              <div>
                <div className="font-semibold text-white">{task.title}</div>
                <div className="text-[10px] text-slate-400">{task.project} • Due {task.due}</div>
              </div>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
              task.status === 'Blocked' 
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                : task.status === 'Done'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-blue-500/20 text-blue-300'
            }`}>
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamStandupView({ isStandup }: { isStandup?: boolean }) {
  const members = [
    {
      name: 'Sarah Chen',
      role: 'Senior PM',
      capacity: '85%',
      today: 'Writing PRD for Self-Serve Workspace invite system',
      blocker: 'None',
      shipped: 'Shipped user interview synthesis report'
    },
    {
      name: 'David Miller',
      role: 'Project Manager',
      capacity: '70%',
      today: 'Mapping cross-functional dependencies for Q2 launch',
      blocker: 'Awaiting design sign-off on checkout modal',
      shipped: 'Closed sprint retrospective and updated roadmap'
    },
    {
      name: 'Elena Rostova',
      role: 'Product Architect',
      capacity: '90%',
      today: 'Evaluating high-throughput events architecture',
      blocker: 'None',
      shipped: 'Benchmark test suite completed'
    }
  ];

  return (
    <div className="bg-[#121B2F] border border-slate-800 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          {isStandup ? <Flame size={14} className="text-amber-400" /> : <Users size={14} className="text-blue-400" />}
          <span>{isStandup ? 'Live Daily Standup (Zero Meeting Overhead)' : 'Team Capacity & Active Ownership'}</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Updated 12m ago</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {members.map((m, i) => (
          <div key={i} className="bg-[#162137] border border-slate-700/60 rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">{m.name}</div>
                <div className="text-[10px] text-slate-400">{m.role}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">
                {m.capacity} Load
              </span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Today:</span>
                <span className="text-slate-200 leading-tight">{m.today}</span>
              </div>

              {m.blocker !== 'None' ? (
                <div className="bg-rose-500/10 p-2 rounded-lg border border-rose-500/30">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block mb-0.5">Blocker:</span>
                  <span className="text-rose-200 leading-tight">{m.blocker}</span>
                </div>
              ) : (
                <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-0.5">Blocker:</span>
                  <span className="text-emerald-300 leading-tight">No active blockers</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
