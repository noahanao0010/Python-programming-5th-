import { useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { ExamSimulator } from './components/ExamSimulator';
import { ModuleExplorer } from './components/ModuleExplorer';
import { RevisionHub } from './components/RevisionHub';
import { StandaloneLabView } from './components/StandaloneLabView';
import { TopNav, type AppView } from './components/TopNav';
import { TopicWorkspace } from './components/TopicWorkspace';
import { ALL_TOPICS, getModuleById, getTopicById, SYLLABUS_MODULES } from './data/syllabusIndex';
import type { ModuleId, StudyProgress } from './types/syllabus';
import {
  getNextUnfinishedTopic,
  loadProgress,
  saveProgress,
  toggleIdInList,
} from './utils/studyProgress';

export default function App() {
  const [view, setView] = useState<AppView>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId | 'all'>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('m1-t1');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Optional ?autostart=1 jumps directly into the next unfinished topic workspace
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const next = getNextUnfinishedTopic(SYLLABUS_MODULES, progress.completedIds);
      if (next) {
        setSelectedTopicId(next.id);
        setView('topic');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectModule = (moduleId: ModuleId) => {
    setSelectedModuleId(moduleId);
    setView('modules');
  };

  const handleSelectTopic = (topicId: string) => {
    const found = getTopicById(topicId);
    if (!found) return;
    setSelectedTopicId(found.id);
    setSelectedModuleId(found.moduleId);
    setView('topic');
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  };

  const handleStartSprint = () => {
    const next = getNextUnfinishedTopic(SYLLABUS_MODULES, progress.completedIds);
    if (next) {
      handleSelectTopic(next.id);
    } else {
      setView('revision');
    }
  };

  const handleToggleComplete = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedIds: toggleIdInList(prev.completedIds, topicId),
    }));
  };

  const handleToggleBookmark = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarkedIds: toggleIdInList(prev.bookmarkedIds, topicId),
    }));
  };

  const handleToggleRevised = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      revisedIds: toggleIdInList(prev.revisedIds, topicId),
    }));
  };

  const handleSaveQuizScore = (scope: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [scope]: { score, total, date: new Date().toISOString() },
      },
    }));
  };

  const activeTopic = getTopicById(selectedTopicId) ?? ALL_TOPICS[0];
  const activeModule = getModuleById(activeTopic.moduleId) ?? SYLLABUS_MODULES[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-12">
      <TopNav
        currentView={view}
        onNavigate={(nextView) => {
          setView(nextView);
          if (typeof window !== 'undefined') window.scrollTo(0, 0);
        }}
        onStartSprint={handleStartSprint}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {view === 'dashboard' && (
          <DashboardView
            modules={SYLLABUS_MODULES}
            progress={progress}
            onSelectModule={handleSelectModule}
            onSelectTopic={handleSelectTopic}
            onNavigateView={(next) => setView(next)}
          />
        )}

        {view === 'modules' && (
          <ModuleExplorer
            modules={SYLLABUS_MODULES}
            selectedModuleId={selectedModuleId}
            progress={progress}
            onSelectModuleId={setSelectedModuleId}
            onSelectTopic={handleSelectTopic}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {view === 'topic' && (
          <TopicWorkspace
            topic={activeTopic}
            moduleInfo={activeModule}
            allTopics={ALL_TOPICS}
            progress={progress}
            onBackToModules={() => setView('modules')}
            onSelectTopic={handleSelectTopic}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onToggleRevised={handleToggleRevised}
          />
        )}

        {view === 'lab' && <StandaloneLabView modules={SYLLABUS_MODULES} />}

        {view === 'exam' && (
          <ExamSimulator
            modules={SYLLABUS_MODULES}
            onOpenTopic={handleSelectTopic}
            onSaveQuizScore={handleSaveQuizScore}
          />
        )}

        {view === 'revision' && (
          <RevisionHub
            modules={SYLLABUS_MODULES}
            progress={progress}
            onSelectTopic={handleSelectTopic}
            onToggleComplete={handleToggleComplete}
          />
        )}
      </main>
    </div>
  );
}
