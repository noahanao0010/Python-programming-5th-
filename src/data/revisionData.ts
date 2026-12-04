import type { ConceptDistinction } from '../types/syllabus';

export const CONCEPT_DISTINCTIONS: ConceptDistinction[] = [
  {
    id: 'dist-1',
    title: 'Iteration vs Recursion',
    moduleTag: 'Module I & III',
    leftHeading: 'Iteration',
    rightHeading: 'Recursion',
    rows: [
      { aspect: 'Mechanism', left: 'Repeats block using for / while loops', right: 'Function calls itself directly or indirectly' },
      { aspect: 'Stopping Rule', left: 'Stops when loop condition turns False', right: 'Stops when Base Case is satisfied' },
      { aspect: 'Memory Usage', left: 'Low — constant O(1) extra stack space', right: 'Higher — new stack frame per call O(n)' },
      { aspect: 'Failure Mode', left: 'Infinite loop if counter never updates', right: 'RecursionError (stack overflow) if base case missing' },
    ],
  },
  {
    id: 'dist-2',
    title: 'Interactive Mode vs Script Mode',
    moduleTag: 'Module II',
    leftHeading: 'Interactive Mode',
    rightHeading: 'Script Mode',
    rows: [
      { aspect: 'Interface', left: 'Runs one line at >>> prompt', right: 'Runs entire saved .py file' },
      { aspect: 'Output', left: 'Displays expression value automatically', right: 'Requires explicit print() calls' },
      { aspect: 'Persistence', left: 'Commands are lost on exit', right: 'Saved and reusable anytime' },
      { aspect: 'Best For', left: 'Quick experiments and syntax checks', right: 'Complete multi-line programs' },
    ],
  },
  {
    id: 'dist-3',
    title: 'Expression vs Statement',
    moduleTag: 'Module II',
    leftHeading: 'Expression',
    rightHeading: 'Statement',
    rows: [
      { aspect: 'Purpose', left: 'Evaluates to a single value', right: 'Performs an executable action' },
      { aspect: 'Examples', left: '2 + 3, x * 2, len("BCA")', right: 'x = 5, print(x), import math, if ...:' },
      { aspect: 'Interactive Display', left: 'Prints result automatically at >>>', right: 'Executes silently unless printing' },
    ],
  },
  {
    id: 'dist-4',
    title: 'Parameters vs Arguments',
    moduleTag: 'Module II',
    leftHeading: 'Parameters',
    rightHeading: 'Arguments',
    rows: [
      { aspect: 'Location', left: 'Inside function definition header def f(a, b):', right: 'Inside function call f(10, 20)' },
      { aspect: 'Role', left: 'Formal placeholder variable names', right: 'Actual values or expressions passed in' },
    ],
  },
  {
    id: 'dist-5',
    title: 'break vs continue vs pass',
    moduleTag: 'Module III',
    leftHeading: 'break / continue',
    rightHeading: 'pass',
    rows: [
      { aspect: 'break', left: 'Exits the enclosing loop immediately', right: 'Does not jump; acts as null placeholder' },
      { aspect: 'continue', left: 'Skips current iteration and jumps to next pass', right: 'Prevents syntax error in empty blocks' },
    ],
  },
  {
    id: 'dist-6',
    title: 'Local Scope vs Global Scope',
    moduleTag: 'Module III',
    leftHeading: 'Local Variable',
    rightHeading: 'Global Variable',
    rows: [
      { aspect: 'Declared', left: 'Inside a function body', right: 'Outside all functions (top-level module)' },
      { aspect: 'Lifetime', left: 'Exists only during function execution', right: 'Persists for entire program run' },
      { aspect: 'Modification', left: 'Directly editable inside its function', right: 'Needs global keyword to reassign inside function' },
    ],
  },
  {
    id: 'dist-7',
    title: 'Strings vs Lists (Immutability)',
    moduleTag: 'Module III & IV',
    leftHeading: 'String (str)',
    rightHeading: 'List (list)',
    rows: [
      { aspect: 'Mutability', left: 'Immutable (cannot modify s[0])', right: 'Mutable (can update lst[0] in place)' },
      { aspect: 'Syntax', left: 'Quotes: "Python"', right: 'Square brackets: [10, 20, 30]' },
      { aspect: 'Methods', left: 'Returns new string (upper, replace)', right: 'Mostly mutates in place (append, sort)' },
    ],
  },
  {
    id: 'dist-8',
    title: 'append() vs extend()',
    moduleTag: 'Module IV',
    leftHeading: 'lst.append(x)',
    rightHeading: 'lst.extend(iterable)',
    rows: [
      { aspect: 'Behavior', left: 'Adds x as ONE single element at end', right: 'Unpacks iterable and adds each item individually' },
      { aspect: 'Example [1, 2] + [3, 4]', left: 'a.append([3, 4]) -> [1, 2, [3, 4]]', right: 'a.extend([3, 4]) -> [1, 2, 3, 4]' },
      { aspect: 'Length Change', left: 'Increases len by exactly 1', right: 'Increases len by len(iterable)' },
    ],
  },
  {
    id: 'dist-9',
    title: 'Aliasing vs Cloning',
    moduleTag: 'Module IV',
    leftHeading: 'Aliasing (b = a)',
    rightHeading: 'Cloning (b = a[:])',
    rows: [
      { aspect: 'Memory Objects', left: 'Both names point to SAME list object', right: 'Creates a NEW independent list object' },
      { aspect: 'Identity Check', left: 'a is b -> True', right: 'a is b -> False (while a == b is True)' },
      { aspect: 'Mutation Effect', left: 'Changing b[0] also changes a[0]', right: 'Changing b[0] leaves a[0] unchanged' },
    ],
  },
  {
    id: 'dist-10',
    title: 'List vs Tuple vs Dictionary',
    moduleTag: 'Module IV',
    leftHeading: 'List [] & Tuple ()',
    rightHeading: 'Dictionary {}',
    rows: [
      { aspect: 'Access Method', left: 'By integer position index (0, 1, -1)', right: 'By unique immutable key (d["name"])' },
      { aspect: 'Mutability', left: 'List is mutable; Tuple is immutable', right: 'Mutable collection; keys must be immutable' },
      { aspect: 'Use Case', left: 'Ordered sequence or fixed record', right: 'Fast key-value lookup & frequency maps' },
    ],
  },
];

export const MARK_WRITING_BLUEPRINT = [
  {
    marks: '2 Marks',
    targetLength: '2–3 crisp sentences',
    structure: [
      'Start with the exact formal university definition.',
      'Give one clean 1-line Python syntax or output example.',
    ],
  },
  {
    marks: '3 Marks',
    targetLength: 'Short paragraph + syntax/points',
    structure: [
      'Formal definition in line 1.',
      '2–3 key properties or rules in bullet points.',
      'Short verified Python example with expected output.',
    ],
  },
  {
    marks: '5 Marks',
    targetLength: 'Structured half-to-one page',
    structure: [
      'Definition + simple explanation.',
      'Diagram, flowchart, or comparison table where relevant.',
      'Complete 4–6 line Python program with exact output.',
    ],
  },
  {
    marks: '10 Marks',
    targetLength: 'Full essay + diagrams + trace',
    structure: [
      '1. Introduction & Formal Definition.',
      '2. Classification / Rules / Comparison Table.',
      '3. Neat Flowchart, Memory, or Call-Stack Diagram.',
      '4. Complete Python Program + Dry-Run Trace Table + Output.',
    ],
  },
];
