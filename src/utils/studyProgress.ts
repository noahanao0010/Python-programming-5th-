import type { ModuleId, StudyProgress, SyllabusModule, Topic } from '../types/syllabus';

export const PROGRESS_STORAGE_KEY = 'python_learning_studio_progress_v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  completedIds: [],
  bookmarkedIds: [],
  revisedIds: [],
  quizScores: {},
};

export function loadProgress(storage?: Pick<Storage, 'getItem'>): StudyProgress {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return { ...DEFAULT_PROGRESS };
    const raw = store.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      revisedIds: Array.isArray(parsed.revisedIds) ? parsed.revisedIds : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: StudyProgress, storage?: Pick<Storage, 'setItem'>): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    store.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota or storage restriction errors
  }
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function getModuleCompletion(module: SyllabusModule, completedIds: string[]): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = module.topics.length;
  if (total === 0) return { completed: 0, total: 0, percent: 0 };
  const set = new Set(completedIds);
  const completed = module.topics.filter((t) => set.has(t.id)).length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}

export function getOverallCompletion(modules: SyllabusModule[], progress: StudyProgress): {
  completed: number;
  revised: number;
  bookmarked: number;
  total: number;
  percent: number;
} {
  const allTopics = modules.flatMap((m) => m.topics);
  const total = allTopics.length;
  const completedSet = new Set(progress.completedIds);
  const revisedSet = new Set(progress.revisedIds);
  const bookmarkedSet = new Set(progress.bookmarkedIds);
  const completed = allTopics.filter((t) => completedSet.has(t.id)).length;
  const revised = allTopics.filter((t) => revisedSet.has(t.id)).length;
  const bookmarked = allTopics.filter((t) => bookmarkedSet.has(t.id)).length;
  return {
    completed,
    revised,
    bookmarked,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export type TopicFilterMode = 'all' | 'pending' | 'completed' | 'bookmarked';

export function filterTopics(
  topics: Topic[],
  query: string,
  mode: TopicFilterMode,
  progress: StudyProgress
): Topic[] {
  const q = query.trim().toLowerCase();
  const completedSet = new Set(progress.completedIds);
  const bookmarkedSet = new Set(progress.bookmarkedIds);

  return topics.filter((topic) => {
    if (mode === 'completed' && !completedSet.has(topic.id)) return false;
    if (mode === 'pending' && completedSet.has(topic.id)) return false;
    if (mode === 'bookmarked' && !bookmarkedSet.has(topic.id)) return false;
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.subtitle.toLowerCase().includes(q) ||
      topic.simpleExplanation.toLowerCase().includes(q)
    );
  });
}

export function getNextUnfinishedTopic(modules: SyllabusModule[], completedIds: string[]): Topic | null {
  const completedSet = new Set(completedIds);
  for (const mod of modules) {
    for (const topic of mod.topics) {
      if (!completedSet.has(topic.id)) return topic;
    }
  }
  return modules[0]?.topics[0] ?? null;
}

export function normalizePythonOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export function buildRevisionMarkdown(modules: SyllabusModule[], selectedModuleId?: ModuleId | 'all'): string {
  const targetModules =
    selectedModuleId && selectedModuleId !== 'all'
      ? modules.filter((m) => m.id === selectedModuleId)
      : modules;

  const lines: string[] = [
    '# Python Learning Studio — BCA-IT Examination Revision Notes',
    '',
  ];

  for (const mod of targetModules) {
    lines.push(`## ${mod.number}: ${mod.title}`);
    lines.push('');
    for (const topic of mod.topics) {
      lines.push(`### ${topic.order}. ${topic.title} (${topic.examWeight})`);
      lines.push(`**Exam Definition:** ${topic.examDefinition}`);
      lines.push('');
      lines.push('**Quick Revision Points:**');
      for (const pt of topic.quickRevision) {
        lines.push(`- ${pt}`);
      }
      lines.push('');
      lines.push('**Python Lab Example:**');
      lines.push('```python');
      lines.push(topic.pythonLab.code.trim());
      lines.push('```');
      lines.push(`**Expected Output:** \`${topic.pythonLab.expectedOutput.replace(/\n/g, ' | ')}\``);
      lines.push('');
      lines.push(`**2-Mark Answer:** ${topic.examAnswers.twoMark}`);
      lines.push('');
    }
  }

  return lines.join('\n');
}
