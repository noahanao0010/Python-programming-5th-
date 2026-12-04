import { useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Search } from 'lucide-react';
import type { ModuleId, StudyProgress, SyllabusModule } from '../types/syllabus';
import { filterTopics, getModuleCompletion, type TopicFilterMode } from '../utils/studyProgress';

interface ModuleExplorerProps {
  modules: SyllabusModule[];
  selectedModuleId: ModuleId | 'all';
  progress: StudyProgress;
  onSelectModuleId: (id: ModuleId | 'all') => void;
  onSelectTopic: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
}

export function ModuleExplorer({
  modules,
  selectedModuleId,
  progress,
  onSelectModuleId,
  onSelectTopic,
  onToggleBookmark,
}: ModuleExplorerProps) {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<TopicFilterMode>('all');

  const visibleModules =
    selectedModuleId === 'all' ? modules : modules.filter((m) => m.id === selectedModuleId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Syllabus Modules & Topics
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            All 43 university examination topics organized module by module.
          </p>
        </div>

        {/* Module Segmented Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200">
          <button
            type="button"
            onClick={() => onSelectModuleId('all')}
            className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              selectedModuleId === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Modules
          </button>
          {modules.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectModuleId(m.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                selectedModuleId === m.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.number}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Status Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any topic (e.g., recursion, slicing, aliasing, precedence)..."
            aria-label="Search topics"
            className="w-full min-h-[40px] pl-9 pr-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'pending', label: 'Pending' },
              { id: 'completed', label: 'Completed' },
              { id: 'bookmarked', label: 'Bookmarked' },
            ] as Array<{ id: TopicFilterMode; label: string }>
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setFilterMode(mode.id)}
              className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                filterMode === mode.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Module Topic Lists */}
      <div className="space-y-6">
        {visibleModules.map((mod) => {
          const filtered = filterTopics(mod.topics, query, filterMode, progress);
          const stat = getModuleCompletion(mod, progress.completedIds);

          return (
            <section
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-blue-700">{mod.number}</div>
                  <h2 className="font-display text-lg font-bold text-slate-900">{mod.title}</h2>
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  {stat.completed} of {stat.total} completed ({stat.percent}%)
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="p-6 text-sm text-slate-500">
                  No topics match your current search or filter in {mod.number}.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filtered.map((topic) => {
                    const isDone = progress.completedIds.includes(topic.id);
                    const isBookmarked = progress.bookmarkedIds.includes(topic.id);

                    return (
                      <div
                        key={topic.id}
                        className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectTopic(topic.id)}
                          className="flex-1 text-left min-w-0 cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                            <span>Topic {String(topic.order).padStart(2, '0')}</span>
                            <span aria-hidden="true">·</span>
                            <span>{topic.examWeight}</span>
                            <span aria-hidden="true">·</span>
                            <span>{topic.readTimeMin} min</span>
                            {isDone && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Completed
                                </span>
                              </>
                            )}
                          </div>
                          <div className="text-base font-semibold text-slate-900 mt-0.5 truncate">
                            {topic.title}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                            {topic.subtitle}
                          </div>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label={isBookmarked ? `Remove bookmark for ${topic.title}` : `Bookmark ${topic.title}`}
                            onClick={() => onToggleBookmark(topic.id)}
                            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                              isBookmarked
                                ? 'border-amber-300 bg-amber-50 text-amber-700'
                                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectTopic(topic.id)}
                            className="min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                          >
                            <span>Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
