import { useState } from 'react';
import type { SyllabusModule } from '../types/syllabus';
import { PythonLab } from './PythonLab';

interface StandaloneLabViewProps {
  modules: SyllabusModule[];
}

export function StandaloneLabView({ modules }: StandaloneLabViewProps) {
  const allTopics = modules.flatMap((m) => m.topics);
  const [selectedTopicId, setSelectedTopicId] = useState(allTopics[0]?.id ?? 'm1-t1');
  const activeTopic = allTopics.find((t) => t.id === selectedTopicId) ?? allTopics[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Interactive Python Lab
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Load any syllabus topic template or write custom Python 3 programs and run them directly in your browser.
          </p>
        </div>

        <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
          <span>Load Syllabus Example:</span>
          <select
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
            className="min-h-[40px] max-w-xs rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900"
          >
            {modules.map((mod) => (
              <optgroup key={mod.id} label={`${mod.number}: ${mod.title}`}>
                {mod.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.order}. {t.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      {activeTopic && (
        <PythonLab
          initialCode={activeTopic.pythonLab.code}
          expectedOutput={activeTopic.pythonLab.expectedOutput}
          explanation={activeTopic.pythonLab.explanation}
          title={`${activeTopic.title} — Sandbox`}
        />
      )}
    </div>
  );
}
