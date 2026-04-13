import { Dashboard } from './Dashboard';
import './index.css';

export default function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      {/* ── Mock Sidebar (user has their own) ── */}
      <aside className="w-[250px] shrink-0 bg-[#4c1d95] text-white flex flex-col">
        <div className="p-6 pb-4 border-b border-white/10">
          <h2 className="text-lg font-semibold tracking-tight">Asset Manager</h2>
          <p className="text-xs text-purple-300 mt-0.5">Enterprise Dashboard</p>
        </div>
        <nav className="flex flex-col gap-1 p-4 text-sm">
          <a href="#" className="px-3 py-2.5 rounded-lg bg-white/15 font-medium">Dashboard</a>
          <a href="#" className="px-3 py-2.5 rounded-lg text-purple-200 hover:bg-white/5 transition-colors">Functional Objects</a>
          <a href="#" className="px-3 py-2.5 rounded-lg text-purple-200 hover:bg-white/5 transition-colors">Serial Objects</a>
          <a href="#" className="px-3 py-2.5 rounded-lg text-purple-200 hover:bg-white/5 transition-colors">Tools & Equipment</a>
          <a href="#" className="px-3 py-2.5 rounded-lg text-purple-200 hover:bg-white/5 transition-colors">PM Actions</a>
          <a href="#" className="px-3 py-2.5 rounded-lg text-purple-200 hover:bg-white/5 transition-colors">Reports</a>
        </nav>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* ── Mock Navbar (user has their own) ── */}
        <header className="h-16 shrink-0 bg-[#5b21b6] text-white flex items-center px-6 gap-4">
          <h1 className="text-sm font-medium">Asset & Process Overview</h1>
          <div className="flex-1" />
          <div className="flex items-center gap-5 text-sm text-purple-200">
            <span className="hidden sm:inline">Today, 13 April 2026</span>
            <div className="w-8 h-8 rounded-full bg-purple-400/30 flex items-center justify-center text-xs font-bold text-white">AA</div>
          </div>
        </header>

        {/* ── Dashboard Content ── */}
        <Dashboard />
      </div>
    </div>
  );
}
