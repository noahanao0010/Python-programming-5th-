import type { SyllabusModule, Topic } from '../types/syllabus';
import { module1Topics } from './module1';
import { module2Topics } from './module2';
import { module3Topics } from './module3';
import { module4Topics } from './module4';

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'mod1',
    number: 'Module I',
    title: 'Algorithmic Problem Solving',
    description: 'Algorithms, building blocks, state, notation, flowcharts, problem-solving methodology, and iteration vs recursion.',
    topicCountLabel: '8 topics',
    topics: module1Topics,
  },
  {
    id: 'mod2',
    number: 'Module II',
    title: 'Data, Expressions, Statements',
    description: 'Interpreter modes, data types, variables, expressions, tuple assignment, operator precedence, modules, and functions.',
    topicCountLabel: '10 topics',
    topics: module2Topics,
  },
  {
    id: 'mod3',
    number: 'Module III',
    title: 'Control Flow, Functions',
    description: 'Boolean logic, conditionals, loops, break/continue/pass, return values, LEGB scope, recursion, strings, and arrays.',
    topicCountLabel: '15 topics',
    topics: module3Topics,
  },
  {
    id: 'mod4',
    number: 'Module IV',
    title: 'Lists, Tuples, Dictionaries',
    description: 'List operations, methods, loops, mutability & aliasing, cloning, tuple packing/unpacking, dictionaries, and comprehensions.',
    topicCountLabel: '10 topics',
    topics: module4Topics,
  },
];

export const ALL_TOPICS: Topic[] = SYLLABUS_MODULES.flatMap((m) => m.topics);

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getModuleById(moduleId: string): SyllabusModule | undefined {
  return SYLLABUS_MODULES.find((m) => m.id === moduleId);
}
