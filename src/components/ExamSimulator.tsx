import { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import type { ModuleId, SyllabusModule, Topic } from '../types/syllabus';

interface ExamSimulatorProps {
  modules: SyllabusModule[];
  onOpenTopic: (topicId: string) => void;
  onSaveQuizScore: (scope: string, score: number, total: number) => void;
}

type ExamMode = 'objective' | 'subjective';

interface QuizItem {
  topicId: string;
  topicTitle: string;
  moduleNumber: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function ExamSimulator({ modules, onOpenTopic, onSaveQuizScore }: ExamSimulatorProps) {
  const [mode, setMode] = useState<ExamMode>('objective');
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markFilter, setMarkFilter] = useState<'2' | '5' | '10'>('5');
  const [revealedSubjective, setRevealedSubjective] = useState<Record<string, boolean>>({});

  const targetTopics: Topic[] = useMemo(() => {
    const list =
      moduleFilter === 'all'
        ? modules.flatMap((m) => m.topics)
        : modules.find((m) => m.id === moduleFilter)?.topics ?? [];
    return list;
  }, [modules, moduleFilter]);

  const quizPool: QuizItem[] = useMemo(() => {
    const modLookup = new Map(modules.map((m) => [m.id, m.number]));
    const items: QuizItem[] = [];
    for (const topic of targetTopics) {
      for (const q of topic.mcqs) {
        items.push({
          topicId: topic.id,
          topicTitle: topic.title,
          moduleNumber: modLookup.get(topic.moduleId) ?? '',
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        });
      }
    }
    return items.slice(0, questionCount);
  }, [modules, targetTopics, questionCount]);

  const score = quizPool.reduce(
    (acc, item, idx) => (answers[idx] === item.correctIndex ? acc + 1 : acc),
    0
  );

  const handleStartQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setStarted(true);
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    onSaveQuizScore(moduleFilter, score, quizPool.length);
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            University Exam Simulator
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Practice module-wise MCQ quizzes or generate 2, 5, and 10-mark university question papers.
          </p>
        </div>

        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('objective')}
            className={`min-h-[38px] px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              mode === 'objective' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            MCQ Mock Test
          </button>
          <button
            type="button"
            onClick={() => setMode('subjective')}
            className={`min-h-[38px] px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              mode === 'subjective' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2 / 5 / 10-Mark Paper
          </button>
        </div>
      </div>

      {/* Scope Controls */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
            <span>Syllabus Scope:</span>
            <select
              value={moduleFilter}
              onChange={(e) => {
                setModuleFilter(e.target.value as ModuleId | 'all');
                setStarted(false);
                setSubmitted(false);
              }}
              className="min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-900"
            >
              <option value="all">Full Syllabus (All 4 Modules)</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.number}: {m.title}
                </option>
              ))}
            </select>
          </label>

          {mode === 'objective' ? (
            <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
              <span>Questions:</span>
              <select
                value={questionCount}
                onChange={(e) => {
                  setQuestionCount(Number(e.target.value));
                  setStarted(false);
                  setSubmitted(false);
                }}
                className="min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-900"
              >
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
                <option value={15}>15 Questions</option>
                <option value={25}>25 Questions</option>
              </select>
            </label>
          ) : (
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              {(['2', '5', '10'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setMarkFilter(tier)}
                  className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    markFilter === tier ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {tier}-Mark Questions
                </button>
              ))}
            </div>
          )}
        </div>

        {mode === 'objective' && (
          <button
            type="button"
            onClick={handleStartQuiz}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {started ? <RotateCcw className="w-3.5 h-3.5" /> : <ClipboardCheck className="w-4 h-4" />}
            <span>{started ? 'Restart Quiz' : 'Start Mock Quiz'}</span>
          </button>
        )}
      </div>

      {/* Mode 1: Objective Quiz */}
      {mode === 'objective' && !started && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900">Ready to Test Your Preparation?</h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            This mock test draws exam-style questions across {moduleFilter === 'all' ? 'all 4 modules' : 'your selected module'} with instant grading and topic links.
          </p>
          <button
            type="button"
            onClick={handleStartQuiz}
            className="min-h-[44px] px-6 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
          >
            Begin {quizPool.length}-Question Test
          </button>
        </div>
      )}

      {mode === 'objective' && started && (
        <div className="space-y-4">
          {submitted && (
            <div
              data-testid="exam-score-banner"
              className="rounded-xl border border-blue-200 bg-blue-50 p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs font-semibold text-blue-700">Mock Test Completed</div>
                <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                  Score: {score} / {quizPool.length} ({Math.round((score / Math.max(1, quizPool.length)) * 100)}%)
                </div>
              </div>
              <button
                type="button"
                onClick={handleStartQuiz}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 cursor-pointer"
              >
                Retake Quiz
              </button>
            </div>
          )}

          {quizPool.map((item, idx) => {
            const chosen = answers[idx];
            return (
              <div key={idx} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Question {idx + 1} · {item.moduleNumber} · {item.topicTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenTopic(item.topicId)}
                    className="text-blue-700 hover:underline font-medium cursor-pointer"
                  >
                    Review Topic
                  </button>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-900">{item.question}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx;
                    const isCorrect = item.correctIndex === oIdx;
                    let cls = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                    if (!submitted && isPicked) {
                      cls = 'border-blue-700 bg-blue-50 text-blue-900';
                    } else if (submitted) {
                      if (isCorrect) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                      else if (isPicked) cls = 'border-red-500 bg-red-50 text-red-900';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [idx]: oIdx }))}
                        className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 flex items-start gap-2">
                    {chosen === item.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="min-h-[44px] px-6 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
              >
                Submit & Grade Test
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Subjective 2/5/10-Mark Exam Paper */}
      {mode === 'subjective' && (
        <div className="space-y-4">
          {targetTopics.slice(0, 10).map((topic, idx) => {
            const isOpen = Boolean(revealedSubjective[topic.id]);
            const modNum = modules.find((m) => m.id === topic.moduleId)?.number ?? '';
            return (
              <div key={topic.id} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-slate-500">
                    Q{idx + 1} · {modNum} · {markFilter} Marks
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSubjective((prev) => ({ ...prev, [topic.id]: !prev[topic.id] }))
                    }
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    {isOpen ? 'Hide Model Answer' : 'Show Model Answer'}
                  </button>
                </div>

                <h3 className="text-base font-semibold text-slate-900">
                  {markFilter === '2' && `Define ${topic.title}.`}
                  {markFilter === '5' && `Explain ${topic.title} with syntax and a Python example.`}
                  {markFilter === '10' &&
                    `Discuss ${topic.title} in detail with diagrams/tables and a worked Python program.`}
                </h3>

                {isOpen && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 text-sm text-slate-800">
                    {markFilter === '2' && <p>{topic.examAnswers.twoMark}</p>}
                    {markFilter === '5' && (
                      <ul className="list-disc pl-5 space-y-1">
                        {topic.examAnswers.fiveMark.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    )}
                    {markFilter === '10' && (
                      <ol className="list-decimal pl-5 space-y-1">
                        {topic.examAnswers.tenMark.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ol>
                    )}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic.id)}
                        className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                      >
                        Open full visual lesson & Python Lab
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
