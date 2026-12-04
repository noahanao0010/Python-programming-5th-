import { ArrowRight, Bookmark, CheckCircle2, ClipboardCheck, Code2, Play } from 'lucide-react';
import type { ModuleId, StudyProgress, SyllabusModule, Topic } from '../types/syllabus';
import { getModuleCompletion, getNextUnfinishedTopic, getOverallCompletion } from '../utils/studyProgress';

interface DashboardViewProps {
  modules: SyllabusModule[];
  progress: StudyProgress;
  onSelectModule: (moduleId: ModuleId) => void;
  onSelectTopic: (topicId: string) => void;
  onNavigateView: (view: 'lab' | 'exam' | 'revision' | 'modules') => void;
}

export function DashboardView({
  modules,
  progress,
  onSelectModule,
  onSelectTopic,
  onNavigateView,
}: DashboardViewProps) {
  const overall = getOverallCompletion(modules, progress);
  const nextTopic = getNextUnfinishedTopic(modules, progress.completedIds);
  const allTopics: Topic[] = modules.flatMap((m) => m.topics);
  const bookmarkedTopics = allTopics.filter((t) => progress.bookmarkedIds.includes(t.id));

  return (
    <div className="space-y-8">
      {/* Focused Hero Workspace Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-medium text-slate-500">
              BCA-IT University Examination Preparation · 4 Modules · 43 Syllabus Topics
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Master Every Python Syllabus Topic in 5 Minutes Before Your Exam
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Study visual flowcharts and memory diagrams, edit and run real Python programs in-browser,
              revise structured 2, 3, 5, and 10-mark answers, and test yourself with the Exam Simulator.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.id)}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Continue: {nextTopic.title}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigateView('exam')}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4 text-blue-700" />
                <span>Open Exam Simulator</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('lab')}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-slate-700" />
                <span>Python Playground</span>
              </button>
            </div>
          </div>

          {/* Readiness Metrics Panel */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-slate-600">Syllabus Readiness</span>
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums" data-testid="overall-percent">
                {overall.percent}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{ width: `${overall.percent}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-200 text-center">
              <div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums" data-testid="completed-count">
                  {overall.completed}/{overall.total}
                </div>
                <div className="text-xs text-slate-500">Completed</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums" data-testid="revised-count">
                  {overall.revised}
                </div>
                <div className="text-xs text-slate-500">Revised</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums" data-testid="bookmarked-count">
                  {overall.bookmarked}
                </div>
                <div className="text-xs text-slate-500">Bookmarked</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Syllabus Modules Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Syllabus Modules</h2>
            <p className="text-sm text-slate-600">Select any module to study topics with diagrams, live code, and exam answers.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView('modules')}
            className="text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
          >
            Browse All 43 Topics
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod) => {
            const stat = getModuleCompletion(mod, progress.completedIds);
            return (
              <div
                key={mod.id}
                className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{mod.number}</span>
                    <span className="tabular-nums">
                      {mod.topicCountLabel} · {stat.completed}/{stat.total} done
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{mod.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 tabular-nums">{stat.percent}% mastered</span>
                    <button
                      type="button"
                      onClick={() => onSelectModule(mod.id)}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Open {mod.number}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarked Difficult Topics & Final Revision Shortcut */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">Bookmarked for Revision</h2>
            <span className="text-xs text-slate-500 tabular-nums">{bookmarkedTopics.length} saved</span>
          </div>
          {bookmarkedTopics.length === 0 ? (
            <p className="text-sm text-slate-600 py-4">
              Bookmark tricky topics like Recursion, Operator Precedence, or Aliasing while studying to review them here before your exam.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {bookmarkedTopics.slice(0, 5).map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-medium text-slate-900">{topic.title}</div>
                    <div className="text-xs text-slate-500">
                      {topic.examWeight} · {topic.readTimeMin} min read
                    </div>
                  </div>
                  <Bookmark className="w-4 h-4 text-amber-600 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">Final Revision & Downloadable Pack</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Review all 10 high-yield exam distinctions (Iteration vs Recursion, Aliasing vs Cloning, List vs Tuple, append vs extend),
              the 2/3/5/10-mark answer writing blueprint, and export complete revision notes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('revision')}
              className="min-h-[42px] px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Open Revision Hub</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
