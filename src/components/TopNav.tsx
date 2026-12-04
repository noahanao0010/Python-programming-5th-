import { BookOpen, ClipboardCheck, Code2, Home, Layers } from 'lucide-react';

export type AppView = 'dashboard' | 'modules' | 'topic' | 'lab' | 'exam' | 'revision';

interface TopNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onStartSprint: () => void;
}

export function TopNav({ currentView, onNavigate, onStartSprint }: TopNavProps) {
  const navItems: Array<{ id: AppView; label: string; activeFor: AppView[] }> = [
    { id: 'dashboard', label: 'Dashboard', activeFor: ['dashboard'] },
    { id: 'modules', label: 'Modules', activeFor: ['modules', 'topic'] },
    { id: 'lab', label: 'Python Lab', activeFor: ['lab'] },
    { id: 'exam', label: 'Exam Quiz', activeFor: ['exam'] },
    { id: 'revision', label: 'Revision', activeFor: ['revision'] },
  ];

  const mobileTabs = [
    { id: 'dashboard' as AppView, label: 'Home', icon: Home, activeFor: ['dashboard'] },
    { id: 'modules' as AppView, label: 'Modules', icon: Layers, activeFor: ['modules', 'topic'] },
    { id: 'exam' as AppView, label: 'Practice', icon: ClipboardCheck, activeFor: ['exam', 'lab'] },
    { id: 'revision' as AppView, label: 'Revision', icon: BookOpen, activeFor: ['revision'] },
  ];

  return (
    <>
      {/* Desktop 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-12 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="font-display text-base md:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors cursor-pointer"
          >
            Python Learning Studio
          </button>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = item.activeFor.includes(currentView);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-blue-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-blue-700" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onStartSprint}
              className="min-h-[36px] md:min-h-[40px] px-3.5 md:px-4 py-1.5 md:py-2 rounded-lg bg-blue-700 text-white text-xs md:text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              5-Min Sprint
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Tab Bar (60px height; combined sticky <= 12.8% of 844px) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] border-t border-slate-200 bg-white/95 backdrop-blur-md grid grid-cols-4 items-center px-1"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.activeFor.includes(currentView);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors cursor-pointer ${
                isActive ? 'text-blue-700' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="text-[11px] font-medium mt-0.5 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

export function QuickLabShortcut({ onOpenLab }: { onOpenLab: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpenLab}
      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
    >
      <Code2 className="w-4 h-4 text-blue-700" />
      <span>Open Python Lab</span>
    </button>
  );
}
