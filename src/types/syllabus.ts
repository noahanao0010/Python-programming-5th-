export type ModuleId = 'mod1' | 'mod2' | 'mod3' | 'mod4';

export interface FlowchartNode {
  id: string;
  shape: 'oval' | 'parallelogram' | 'rect' | 'diamond';
  label: string;
  x: number; // percentage 0..100 or SVG coordinate 0..600
  y: number; // SVG coordinate 0..380
}

export interface FlowchartEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FlowchartStep {
  nodeId: string;
  explanation: string;
  vars: Record<string, string>;
}

export type DiagramConfig =
  | {
      kind: 'flowchart';
      title: string;
      nodes: FlowchartNode[];
      edges: FlowchartEdge[];
      steps: FlowchartStep[];
    }
  | {
      kind: 'memory';
      title: string;
      stages: Array<{
        label: string;
        description: string;
        pointers: Array<{ name: string; targetId: string }>;
        objects: Array<{ id: string; type: string; value: string; highlight?: boolean }>;
      }>;
    }
  | {
      kind: 'slice';
      title: string;
      label: string;
      items: string[];
      defaultStart: number;
      defaultStop: number;
      defaultStep: number;
      isMutable: boolean;
    }
  | {
      kind: 'stack';
      title: string;
      steps: Array<{
        stepTitle: string;
        description: string;
        stack: Array<{
          fn: string;
          locals: string;
          status: 'active' | 'waiting' | 'returning';
          returnVal?: string;
        }>;
      }>;
    }
  | {
      kind: 'pipeline';
      title: string;
      stages: Array<{
        heading: string;
        detail: string;
        code?: string;
      }>;
    };

export interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OutputPrediction {
  id: string;
  prompt: string;
  code: string;
  expectedOutput: string;
  hint: string;
}

export interface CodingExercise {
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  solutionCode: string;
}

export interface Topic {
  id: string;
  moduleId: ModuleId;
  order: number;
  title: string;
  subtitle: string;
  readTimeMin: number;
  examWeight: string;
  simpleExplanation: string;
  examDefinition: string;
  diagram: DiagramConfig;
  realLifeExample: string;
  programmingExample: {
    title: string;
    pseudocode?: string;
    traceTable?: {
      headers: string[];
      rows: string[][];
    };
  };
  pythonLab: {
    code: string;
    expectedOutput: string;
    explanation: string;
  };
  examAnswers: {
    twoMark: string;
    threeMark: string;
    fiveMark: string[];
    tenMark: string[];
  };
  quickRevision: string[];
  mcqs: MCQQuestion[];
  outputPrediction: OutputPrediction;
  codingExercise: CodingExercise;
  voiceScript: {
    english: string;
    hinglish: string;
  };
}

export interface SyllabusModule {
  id: ModuleId;
  number: string;
  title: string;
  description: string;
  topicCountLabel: string;
  topics: Topic[];
}

export interface StudyProgress {
  completedIds: string[];
  bookmarkedIds: string[];
  revisedIds: string[];
  quizScores: Record<string, { score: number; total: number; date: string }>;
}

export interface ConceptDistinction {
  id: string;
  title: string;
  moduleTag: string;
  leftHeading: string;
  rightHeading: string;
  rows: Array<{ aspect: string; left: string; right: string }>;
}
