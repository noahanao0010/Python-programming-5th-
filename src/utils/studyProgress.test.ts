import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRevisionMarkdown,
  filterTopics,
  getModuleCompletion,
  getOverallCompletion,
  normalizePythonOutput,
  toggleIdInList,
} from './studyProgress';
import type { StudyProgress, SyllabusModule } from '../types/syllabus';

const mockModules: SyllabusModule[] = [
  {
    id: 'mod1',
    number: 'Module I',
    title: 'Algorithmic Problem Solving',
    description: 'Core algorithms',
    topicCountLabel: '2 topics',
    topics: [
      {
        id: 'm1-t1',
        moduleId: 'mod1',
        order: 1,
        title: 'Algorithms',
        subtitle: 'Step-by-step instructions',
        readTimeMin: 4,
        examWeight: '2 / 5 Marks',
        simpleExplanation: 'Steps to solve a problem.',
        examDefinition: 'Finite set of well-defined instructions.',
        diagram: { kind: 'pipeline', title: 'Flow', stages: [{ heading: 'Input', detail: 'Data' }] },
        realLifeExample: 'Making tea',
        programmingExample: { title: 'Sum' },
        pythonLab: { code: 'print(1 + 2)', expectedOutput: '3', explanation: 'Adds 1 and 2' },
        examAnswers: {
          twoMark: 'Finite sequence of steps.',
          threeMark: 'Properties: input, output, finiteness.',
          fiveMark: ['Point 1', 'Point 2'],
          tenMark: ['Full answer'],
        },
        quickRevision: ['Finite steps'],
        mcqs: [],
        outputPrediction: { id: 'o1', prompt: 'Predict', code: 'print(3)', expectedOutput: '3', hint: 'Prints 3' },
        codingExercise: { prompt: 'Print 3', starterCode: 'print(3)', expectedOutput: '3', solutionCode: 'print(3)' },
        voiceScript: { english: 'Algorithms.', hinglish: 'Algorithm matlab steps.' },
      },
      {
        id: 'm1-t2',
        moduleId: 'mod1',
        order: 2,
        title: 'Flowcharts',
        subtitle: 'Visual blocks',
        readTimeMin: 5,
        examWeight: '5 / 10 Marks',
        simpleExplanation: 'Visual algorithm diagram.',
        examDefinition: 'Graphical representation of an algorithm.',
        diagram: { kind: 'pipeline', title: 'Shapes', stages: [{ heading: 'Oval', detail: 'Start' }] },
        realLifeExample: 'Metro route map',
        programmingExample: { title: 'Even/Odd' },
        pythonLab: { code: 'print(4)', expectedOutput: '4', explanation: 'Prints 4' },
        examAnswers: {
          twoMark: 'Diagram of algorithm.',
          threeMark: 'Uses oval, diamond, rectangle.',
          fiveMark: ['Point 1'],
          tenMark: ['Full answer'],
        },
        quickRevision: ['Diamond = decision'],
        mcqs: [],
        outputPrediction: { id: 'o2', prompt: 'Predict', code: 'print(4)', expectedOutput: '4', hint: 'Prints 4' },
        codingExercise: { prompt: 'Print 4', starterCode: 'print(4)', expectedOutput: '4', solutionCode: 'print(4)' },
        voiceScript: { english: 'Flowcharts.', hinglish: 'Flowchart visual diagram hai.' },
      },
    ],
  },
];

test('toggleIdInList adds and removes cleanly', () => {
  assert.deepEqual(toggleIdInList([], 'm1-t1'), ['m1-t1']);
  assert.deepEqual(toggleIdInList(['m1-t1', 'm1-t2'], 'm1-t1'), ['m1-t2']);
});

test('completion metrics and filtering work accurately', () => {
  const progress: StudyProgress = {
    completedIds: ['m1-t1'],
    bookmarkedIds: ['m1-t2'],
    revisedIds: [],
    quizScores: {},
  };
  assert.deepEqual(getModuleCompletion(mockModules[0], progress.completedIds), {
    completed: 1,
    total: 2,
    percent: 50,
  });
  assert.deepEqual(getOverallCompletion(mockModules, progress), {
    completed: 1,
    revised: 0,
    bookmarked: 1,
    total: 2,
    percent: 50,
  });
  assert.equal(filterTopics(mockModules[0].topics, 'flow', 'all', progress).length, 1);
  assert.equal(filterTopics(mockModules[0].topics, '', 'bookmarked', progress)[0].id, 'm1-t2');
});

test('normalizePythonOutput and buildRevisionMarkdown', () => {
  assert.equal(normalizePythonOutput('10  \r\n20\n\n'), '10\n20');
  const md = buildRevisionMarkdown(mockModules, 'all');
  assert.ok(md.includes('## Module I: Algorithmic Problem Solving'));
  assert.ok(md.includes('### 1. Algorithms'));
});
