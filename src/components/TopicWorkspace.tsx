import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Download,
  RefreshCw,
} from 'lucide-react';
import type { StudyProgress, SyllabusModule, Topic } from '../types/syllabus';
import { normalizePythonOutput } from '../utils/studyProgress';
import { DiagramVisualizer } from './DiagramVisualizer';
import { PythonLab } from './PythonLab';
import { VoicePlayer } from './VoicePlayer';

interface TopicWorkspaceProps {
  topic: Topic;
  moduleInfo: SyllabusModule;
  allTopics: Topic[];
  progress: StudyProgress;
  onBackToModules: () => void;
  onSelectTopic: (topicId: string) => void;
  onToggleComplete: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onToggleRevised: (topicId: string) => void;
}

type TopicSectionTab = 'visual' | 'lab' | 'exam' | 'practice';

export function TopicWorkspace({
  topic,
  moduleInfo,
  allTopics,
  progress,
  onBackToModules,
  onSelectTopic,
  onToggleComplete,
  onToggleBookmark,
  onToggleRevised,
}: TopicWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<TopicSectionTab>('visual');
  const [markTier, setMarkTier] = useState<'2' | '3' | '5' | '10'>('5');
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [predictedText, setPredictedText] = useState('');
  const [predictionChecked, setPredictionChecked] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setMcqSelected({});
    setPredictedText('');
    setPredictionChecked(false);
    setShowSolution(false);
  }, [topic.id]);

  const currentIndex = allTopics.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex >= 0 && currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;

  const isCompleted = progress.completedIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedIds.includes(topic.id);
  const isRevised = progress.revisedIds.includes(topic.id);

  const predictionMatches =
    predictionChecked &&
    normalizePythonOutput(predictedText) === normalizePythonOutput(topic.outputPrediction.expectedOutput);

  const handleDownloadTopicNotes = () => {
    const content = [
      `# ${moduleInfo.number} — ${topic.title}`,
      `Exam Weight: ${topic.examWeight}`,
      '',
      `## Simple Explanation`,
      topic.simpleExplanation,
      '',
      `## University Exam Definition`,
      topic.examDefinition,
      '',
      `## Python Code & Expected Output`,
      '```python',
      topic.pythonLab.code,
      '```',
      `Expected Output:\n${topic.pythonLab.expectedOutput}`,
      '',
      `## 2-Mark Answer`,
      topic.examAnswers.twoMark,
      '',
      `## 5-Mark Points`,
      ...topic.examAnswers.fiveMark.map((p) => `- ${p}`),
      '',
      `## Quick Revision`,
      ...topic.quickRevision.map((p) => `- ${p}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.id}-${topic.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Topic Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToModules}
            className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {moduleInfo.number}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTopicNotes}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Notes</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleRevised(topic.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isRevised
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{isRevised ? 'Revised' : 'Mark Revised'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isBookmarked
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(topic.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isCompleted
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-blue-700 text-white hover:bg-blue-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 tabular-nums">
            {moduleInfo.number} · Topic {String(topic.order).padStart(2, '0')} · {topic.examWeight} · {topic.readTimeMin} min study
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            {topic.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">{topic.subtitle}</p>
        </div>

        {/* Workspace Section Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
          {(
            [
              { id: 'visual', label: 'Visual Notes & Concept' },
              { id: 'lab', label: 'Topic Code Lab' },
              { id: 'exam', label: 'Exam Answers & Revision' },
              { id: 'practice', label: 'Practice & Voice' },
            ] as Array<{ id: TopicSectionTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Visual Notes & Concept */}
      {activeTab === 'visual' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="text-xs font-semibold text-blue-700">Simple Explanation</div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {topic.simpleExplanation}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-700">University Examination Definition</div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {topic.examDefinition}
              </p>
            </div>
          </div>

          {/* Interactive SVG Diagram / Flowchart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <DiagramVisualizer diagram={topic.diagram} />
          </div>

          {/* Real-Life & Programming Example */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-600">Real-Life Analogy</div>
              <p className="text-sm text-slate-700 leading-relaxed">{topic.realLifeExample}</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="text-xs font-semibold text-slate-600">
                Programming Example: {topic.programmingExample.title}
              </div>
              {topic.programmingExample.pseudocode && (
                <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs whitespace-pre-wrap">
                  {topic.programmingExample.pseudocode}
                </pre>
              )}
              {topic.programmingExample.traceTable && (
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        {topic.programmingExample.traceTable.headers.map((h) => (
                          <th key={h} className="px-3 py-2 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {topic.programmingExample.traceTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 text-slate-700">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <VoicePlayer
            title={topic.title}
            english={topic.voiceScript.english}
            hinglish={topic.voiceScript.hinglish}
          />
        </div>
      )}

      {/* Tab 2: Python Lab */}
      {activeTab === 'lab' && (
        <div className="space-y-6">
          <PythonLab
            initialCode={topic.pythonLab.code}
            expectedOutput={topic.pythonLab.expectedOutput}
            explanation={topic.pythonLab.explanation}
            title={`${topic.title} — Python Lab`}
          />

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Coding Practice Exercise</h3>
                <p className="text-sm text-slate-600 mt-0.5">{topic.codingExercise.prompt}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {showSolution ? 'Hide Solution' : 'Show Solution'}
              </button>
            </div>

            {showSolution && (
              <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs whitespace-pre-wrap">
                {topic.codingExercise.solutionCode}
              </pre>
            )}

            <PythonLab
              initialCode={topic.codingExercise.starterCode}
              expectedOutput={topic.codingExercise.expectedOutput}
              title="Exercise Sandbox"
            />
          </div>
        </div>
      )}

      {/* Tab 3: Exam Answers & Quick Revision */}
      {activeTab === 'exam' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  University Examination Answers
                </h2>
                <p className="text-xs text-slate-500">
                  Switch mark weight to see exact structured points to write in your exam paper.
                </p>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                {(['2', '3', '5', '10'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMarkTier(m)}
                    className={`min-h-[36px] px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      markTier === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m} Marks
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="text-xs font-semibold text-blue-700">{markTier}-Mark Model Answer</div>
              {markTier === '2' && (
                <p className="text-sm text-slate-800 leading-relaxed">{topic.examAnswers.twoMark}</p>
              )}
              {markTier === '3' && (
                <p className="text-sm text-slate-800 leading-relaxed">{topic.examAnswers.threeMark}</p>
              )}
              {markTier === '5' && (
                <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
                  {topic.examAnswers.fiveMark.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              )}
              {markTier === '10' && (
                <ol className="space-y-2 text-sm text-slate-800 list-decimal pl-5">
                  {topic.examAnswers.tenMark.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">{item}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">Quick Revision Checklist</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {topic.quickRevision.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 4: Practice & Voice */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          {/* MCQs */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Topic Check (MCQs)</h2>
            <div className="space-y-5">
              {topic.mcqs.map((q, qIdx) => {
                const chosen = mcqSelected[q.id];
                const answered = chosen !== undefined;
                return (
                  <div key={q.id} className="space-y-2.5">
                    <p className="text-sm font-semibold text-slate-900">
                      Q{qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        const isCorrect = q.correctIndex === oIdx;
                        let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                        if (answered) {
                          if (isCorrect) style = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                          else if (isPicked) style = 'border-red-500 bg-red-50 text-red-900';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setMcqSelected((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                        <strong className={chosen === q.correctIndex ? 'text-emerald-700' : 'text-red-700'}>
                          {chosen === q.correctIndex ? 'Correct: ' : 'Review: '}
                        </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Output Prediction */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">Output Prediction Drill</h2>
            <p className="text-sm text-slate-600">{topic.outputPrediction.prompt}</p>
            <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs whitespace-pre-wrap">
              {topic.outputPrediction.code}
            </pre>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
              <textarea
                rows={2}
                value={predictedText}
                onChange={(e) => {
                  setPredictedText(e.target.value);
                  setPredictionChecked(false);
                }}
                placeholder="Type exact expected output..."
                aria-label="Predicted output"
                className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900"
              />
              <button
                type="button"
                onClick={() => setPredictionChecked(true)}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 cursor-pointer"
              >
                Check Output
              </button>
            </div>
            {predictionChecked && (
              <div
                className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                  predictionMatches
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                <div className="font-semibold">
                  {predictionMatches ? 'Exact Match!' : 'Expected Output:'}
                </div>
                <pre className="font-mono mt-1 whitespace-pre-wrap">
                  {topic.outputPrediction.expectedOutput}
                </pre>
                <div className="mt-1">{topic.outputPrediction.hint}</div>
              </div>
            )}
          </div>

          <VoicePlayer
            title={topic.title}
            english={topic.voiceScript.english}
            hinglish={topic.voiceScript.hinglish}
          />
        </div>
      )}

      {/* Prev / Next Topic Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id)}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: {prevTopic.title}</span>
          </button>
        ) : (
          <div />
        )}
        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic.id)}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Next: {nextTopic.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
