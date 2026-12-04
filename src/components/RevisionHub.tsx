import { useState } from 'react';
import { Bookmark, CheckCircle2, Download } from 'lucide-react';
import { CONCEPT_DISTINCTIONS, MARK_WRITING_BLUEPRINT } from '../data/revisionData';
import type { ModuleId, StudyProgress, SyllabusModule } from '../types/syllabus';
import { buildRevisionMarkdown } from '../utils/studyProgress';

interface RevisionHubProps {
  modules: SyllabusModule[];
  progress: StudyProgress;
  onSelectTopic: (topicId: string) => void;
  onToggleComplete: (topicId: string) => void;
}

export function RevisionHub({
  modules,
  progress,
  onSelectTopic,
  onToggleComplete,
}: RevisionHubProps) {
  const [downloadScope, setDownloadScope] = useState<ModuleId | 'all'>('all');
  const allTopics = modules.flatMap((m) => m.topics);
  const bookmarkedTopics = allTopics.filter((t) => progress.bookmarkedIds.includes(t.id));

  const handleDownloadNotes = () => {
    const markdown = buildRevisionMarkdown(modules, downloadScope);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      downloadScope === 'all'
        ? 'python-learning-studio-all-4-modules.md'
        : `python-learning-studio-${downloadScope}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header + Download Revision Notes */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Final Revision Hub
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Last-minute exam distinctions, mark-wise writing guide, bookmarked topics, and downloadable notes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select revision pack module"
            value={downloadScope}
            onChange={(e) => setDownloadScope(e.target.value as ModuleId | 'all')}
            className="min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800"
          >
            <option value="all">All 4 Modules (43 Topics)</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}: {m.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleDownloadNotes}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-blue-700 text-white text-xs sm:text-sm font-medium hover:bg-blue-800 inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Notes (.md)</span>
          </button>
        </div>
      </section>

      {/* Bookmarked Queue */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Bookmarked Difficult Topics</h2>
          <span className="text-xs text-slate-500 tabular-nums">{bookmarkedTopics.length} bookmarked</span>
        </div>
        {bookmarkedTopics.length === 0 ? (
          <p className="text-sm text-slate-600">
            No topics bookmarked yet. Click Bookmark on any topic to pin it here for rapid pre-exam review.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {bookmarkedTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(topic.id)}
                className="text-left rounded-lg border border-slate-200 p-3.5 hover:border-blue-600 transition-colors flex items-start justify-between gap-2 cursor-pointer"
              >
                <div>
                  <div className="text-xs text-slate-500">{topic.examWeight}</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">{topic.title}</div>
                </div>
                <Bookmark className="w-4 h-4 text-amber-600 shrink-0" fill="currentColor" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 2 / 3 / 5 / 10-Mark Exam Answer Blueprint */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900">
          2 / 3 / 5 / 10-Mark Exam Writing Blueprint
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MARK_WRITING_BLUEPRINT.map((tier) => (
            <div key={tier.marks} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-base font-bold text-blue-700">{tier.marks}</span>
                <span className="text-xs text-slate-500">{tier.targetLength}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                {tier.structure.map((s, idx) => (
                  <li key={idx} className="leading-relaxed">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 10 High-Yield Concept Distinctions */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            10 Must-Know University Exam Distinctions
          </h2>
          <p className="text-sm text-slate-600">
            Side-by-side comparison tables for common "Differentiate between..." exam questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CONCEPT_DISTINCTIONS.map((dist) => (
            <div key={dist.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">{dist.title}</h3>
                <span className="text-xs text-slate-500">{dist.moduleTag}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-600 bg-white">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Aspect</th>
                      <th className="px-3 py-2 font-semibold text-blue-700">{dist.leftHeading}</th>
                      <th className="px-3 py-2 font-semibold text-slate-900">{dist.rightHeading}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dist.rows.map((r, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 font-medium text-slate-700">{r.aspect}</td>
                        <td className="px-3 py-2 text-slate-700">{r.left}</td>
                        <td className="px-3 py-2 text-slate-700">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete 43-Topic Syllabus Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Complete 43-Topic Exam Checklist
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {allTopics.map((topic) => {
            const done = progress.completedIds.includes(topic.id);
            return (
              <div
                key={topic.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2"
              >
                <button
                  type="button"
                  onClick={() => onToggleComplete(topic.id)}
                  aria-label={`Toggle completion for ${topic.title}`}
                  className="inline-flex items-center gap-2 text-left min-w-0 cursor-pointer"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${done ? 'text-emerald-700' : 'text-slate-300'}`}
                  />
                  <span className={`text-xs sm:text-sm truncate ${done ? 'text-slate-900 font-medium' : 'text-slate-700'}`}>
                    {topic.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="text-xs font-medium text-blue-700 hover:underline shrink-0 cursor-pointer"
                >
                  Open
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
