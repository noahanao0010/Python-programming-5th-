import type { Topic } from '../types/syllabus';

export const module1Topics: Topic[] = [
  {
    id: 'm1-t1',
    moduleId: 'mod1',
    order: 1,
    title: 'Algorithms',
    subtitle: 'Step-by-step finite instructions to solve a problem',
    readTimeMin: 4,
    examWeight: '2 / 5 Marks',
    simpleExplanation:
      'An algorithm is a clear, finite sequence of step-by-step instructions designed to take input, perform processing, and produce the required output.',
    examDefinition:
      'An algorithm is a finite set of well-defined, unambiguous instructions that takes zero or more inputs, executes in a finite amount of time, and produces at least one required output to solve a computational problem.',
    diagram: {
      kind: 'flowchart',
      title: 'Add Two Numbers — Algorithm Flow',
      nodes: [
        { id: 'n1', shape: 'oval', label: 'START', x: 300, y: 38 },
        { id: 'n2', shape: 'parallelogram', label: 'Read A, B', x: 300, y: 112 },
        { id: 'n3', shape: 'rect', label: 'SUM = A + B', x: 300, y: 188 },
        { id: 'n4', shape: 'parallelogram', label: 'Print SUM', x: 300, y: 264 },
        { id: 'n5', shape: 'oval', label: 'STOP', x: 300, y: 338 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3' },
        { from: 'n3', to: 'n4' },
        { from: 'n4', to: 'n5' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Begin execution at the START terminal.', vars: {} },
        { nodeId: 'n2', explanation: 'Accept two inputs: A = 10 and B = 20.', vars: { A: '10', B: '20' } },
        { nodeId: 'n3', explanation: 'Compute SUM = A + B and store 30.', vars: { A: '10', B: '20', SUM: '30' } },
        { nodeId: 'n4', explanation: 'Display SUM = 30 as output.', vars: { A: '10', B: '20', SUM: '30' } },
        { nodeId: 'n5', explanation: 'Terminate in finite steps at STOP.', vars: { A: '10', B: '20', SUM: '30' } },
      ],
    },
    realLifeExample: 'A cooking recipe: gather ingredients (input), follow numbered steps in order (process), and serve the dish (output).',
    programmingExample: {
      title: 'Algorithm to Add Two Numbers',
      pseudocode: '1. START\n2. READ a, b\n3. total = a + b\n4. PRINT total\n5. STOP',
    },
    pythonLab: {
      code: 'a = 10\nb = 20\ntotal = a + b\nprint("Sum:", total)',
      expectedOutput: 'Sum: 30',
      explanation: 'Assigns values 10 and 20, computes their sum, and prints the output.',
    },
    examAnswers: {
      twoMark: 'An algorithm is a finite sequence of unambiguous instructions that takes input, processes it, and produces output to solve a specific problem.',
      threeMark: 'An algorithm is a step-by-step problem-solving procedure characterized by five key properties: Input, Output, Definiteness, Finiteness, and Effectiveness.',
      fiveMark: [
        'Definition: Finite, well-defined sequence of instructions converting input into desired output.',
        'Input: Accepts zero or more externally supplied values.',
        'Output: Produces at least one meaningful result.',
        'Definiteness: Every step is clear and unambiguous.',
        'Finiteness & Effectiveness: Must terminate after finite steps and each step must be basic enough to execute.',
      ],
      tenMark: [
        'Introduction & Definition: Formal definition of an algorithm as the logical blueprint before writing code.',
        'Five Essential Characteristics: Input, Output, Definiteness, Finiteness, Effectiveness explained with brief examples.',
        'Example Problem (Sum of Two Numbers): Write numbered steps + flowchart + Python implementation.',
        'Qualities of a Good Algorithm: Correctness, low time complexity, low space complexity, readability, and maintainability.',
      ],
    },
    quickRevision: [
      'Five properties: Input, Output, Definiteness, Finiteness, Effectiveness.',
      'Algorithms are language-independent; programs are language-specific.',
      'Must always terminate in a finite number of steps.',
    ],
    mcqs: [
      {
        id: 'm1-t1-q1',
        question: 'Which property ensures an algorithm always terminates after a limited number of steps?',
        options: ['Definiteness', 'Finiteness', 'Effectiveness', 'Modularity'],
        correctIndex: 1,
        explanation: 'Finiteness guarantees the algorithm completes and stops after a finite number of steps.',
      },
      {
        id: 'm1-t1-q2',
        question: 'How many outputs must a valid algorithm produce at minimum?',
        options: ['Zero', 'At least one', 'Exactly two', 'Unlimited'],
        correctIndex: 1,
        explanation: 'Every algorithm must produce at least one output solving the given problem.',
      },
    ],
    outputPrediction: {
      id: 'm1-t1-op',
      prompt: 'Predict the output of this 3-step algorithm:',
      code: 'x = 15\ny = 5\nprint(x - y)',
      expectedOutput: '10',
      hint: 'Subtract y (5) from x (15).',
    },
    codingExercise: {
      prompt: 'Write a Python program to multiply 6 and 7 and print the product.',
      starterCode: 'a = 6\nb = 7\n# Compute product and print it\n',
      expectedOutput: '42',
      solutionCode: 'a = 6\nb = 7\nproduct = a * b\nprint(product)',
    },
    voiceScript: {
      english: 'An algorithm is simply a step-by-step recipe to solve a problem. For a university exam, remember its five key properties: Input, Output, Definiteness, Finiteness, and Effectiveness.',
      hinglish: 'Algorithm matlab kisi bhi problem ko solve karne ke liye clear step-by-step instructions. Exam mein 5 properties zaroor likhna: Input, Output, Definiteness, Finiteness, aur Effectiveness.',
    },
  },
  {
    id: 'm1-t2',
    moduleId: 'mod1',
    order: 2,
    title: 'Building Blocks of Algorithms',
    subtitle: 'Sequence, selection, and iteration structures',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Every algorithm is built from just three fundamental control structures: Sequence (step-by-step), Selection (decision making), and Iteration (repeating steps).',
    examDefinition:
      'The building blocks of algorithms are the three canonical control structures—Sequence, Selection, and Iteration—which together with Statements and State suffice to express any computable procedure.',
    diagram: {
      kind: 'flowchart',
      title: 'Selection & Iteration Building Blocks',
      nodes: [
        { id: 'n1', shape: 'oval', label: 'Start List Loop', x: 300, y: 38 },
        { id: 'n2', shape: 'diamond', label: 'More items?', x: 300, y: 118 },
        { id: 'n3', shape: 'diamond', label: 'n % 2 == 0?', x: 180, y: 215 },
        { id: 'n4', shape: 'parallelogram', label: 'Print n (Even)', x: 180, y: 312 },
        { id: 'n5', shape: 'oval', label: 'STOP', x: 455, y: 118 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3', label: 'Yes' },
        { from: 'n2', to: 'n5', label: 'No' },
        { from: 'n3', to: 'n4', label: 'True' },
        { from: 'n4', to: 'n2', label: 'Next' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Sequence: initialize nums = [1, 2, 3, 4].', vars: { nums: '[1,2,3,4]' } },
        { nodeId: 'n2', explanation: 'Iteration: pick first item n = 1.', vars: { n: '1' } },
        { nodeId: 'n3', explanation: 'Selection: 1 % 2 == 0 is False, skip print.', vars: { n: '1', even: 'False' } },
        { nodeId: 'n2', explanation: 'Iteration: move to next item n = 2.', vars: { n: '2' } },
        { nodeId: 'n3', explanation: 'Selection: 2 % 2 == 0 is True.', vars: { n: '2', even: 'True' } },
        { nodeId: 'n4', explanation: 'Print "2 is even" and loop back.', vars: { n: '2', printed: '2 is even' } },
        { nodeId: 'n5', explanation: 'All items checked; algorithm stops.', vars: { done: 'True' } },
      ],
    },
    realLifeExample: 'Morning routine: wake up and brush teeth (Sequence), take an umbrella if raining (Selection), stir tea until sugar dissolves (Iteration).',
    programmingExample: {
      title: 'Filter Even Numbers Using All 3 Blocks',
      pseudocode: 'FOR each n in nums:\n  IF n mod 2 == 0:\n    PRINT n',
    },
    pythonLab: {
      code: 'nums = [1, 2, 3, 4]\nfor n in nums:\n    if n % 2 == 0:\n        print(n, "is even")',
      expectedOutput: '2 is even\n4 is even',
      explanation: 'Combines Sequence (assignment), Iteration (for loop), and Selection (if check).',
    },
    examAnswers: {
      twoMark: 'The three core building blocks of algorithms are Sequence (linear execution), Selection (conditional branching), and Iteration (repeated execution).',
      threeMark: 'Algorithms rely on Statements, State, and Control Flow structured into Sequence (one after another), Selection (if/else choice), and Iteration (while/for loop).',
      fiveMark: [
        'Sequence: Instructions execute strictly in top-to-bottom order.',
        'Selection: Evaluates a boolean condition to choose between alternative paths.',
        'Iteration: Repeats a block of statements while a condition holds true.',
        'Combined Example: Traversing a list to print only even numbers demonstrates all three blocks.',
      ],
      tenMark: [
        'Overview: Structured programming theorem states every algorithm uses Sequence, Selection, and Iteration.',
        'Sequence: Definition, flowchart (stacked rectangles), and Python example.',
        'Selection: Single-way (if), two-way (if-else), multi-way (if-elif-else) with diamond flowchart.',
        'Iteration: Entry-controlled loops (while, for) with loopback arrow diagram and trace.',
        'State & Functions: How variables track state and functions modularize building blocks.',
      ],
    },
    quickRevision: [
      'Sequence = line-by-line order.',
      'Selection = decision branching (if / if-else).',
      'Iteration = repetition (for / while).',
    ],
    mcqs: [
      {
        id: 'm1-t2-q1',
        question: 'Which building block chooses between two paths using a condition?',
        options: ['Sequence', 'Selection', 'Iteration', 'Compilation'],
        correctIndex: 1,
        explanation: 'Selection uses a condition (True/False) to select which branch executes.',
      },
      {
        id: 'm1-t2-q2',
        question: 'A loop that repeats statements until a condition becomes false is called:',
        options: ['Selection', 'Sequence', 'Iteration', 'Declaration'],
        correctIndex: 2,
        explanation: 'Iteration repeats a block of statements multiple times.',
      },
    ],
    outputPrediction: {
      id: 'm1-t2-op',
      prompt: 'Predict the output:',
      code: 'for x in [3, 6, 9]:\n    if x > 5:\n        print(x)',
      expectedOutput: '6\n9',
      hint: 'Only values strictly greater than 5 are printed.',
    },
    codingExercise: {
      prompt: 'Loop over [2, 5, 8] and print only numbers greater than 4.',
      starterCode: 'vals = [2, 5, 8]\n# Write loop and condition\n',
      expectedOutput: '5\n8',
      solutionCode: 'vals = [2, 5, 8]\nfor v in vals:\n    if v > 4:\n        print(v)',
    },
    voiceScript: {
      english: 'Every algorithm, no matter how complex, is made from three simple building blocks: Sequence, Selection, and Iteration. Sequence runs step by step, Selection makes choices, and Iteration repeats actions.',
      hinglish: 'Har algorithm sirf teen building blocks se banta hai: Sequence matlab line-by-line, Selection matlab if-else decision, aur Iteration matlab loop mein repeat karna.',
    },
  },
  {
    id: 'm1-t3',
    moduleId: 'mod1',
    order: 3,
    title: 'Statements and State',
    subtitle: 'How single instructions transform program memory over time',
    readTimeMin: 4,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'A statement is a single instruction that performs an action. State is the complete snapshot of all variable values at a given moment during execution.',
    examDefinition:
      'A statement is an executable unit of an algorithm or program, while state is the set of current values held by all variables in memory at a specific point in execution.',
    diagram: {
      kind: 'memory',
      title: 'State Transitions Across Statements',
      stages: [
        {
          label: 'Step 1: balance = 100',
          description: 'Initial state created when variable balance is assigned 100.',
          pointers: [{ name: 'balance', targetId: 'obj1' }],
          objects: [{ id: 'obj1', type: 'int', value: '100', highlight: true }],
        },
        {
          label: 'Step 2: balance = balance - 30',
          description: 'Statement updates state: balance now refers to 70.',
          pointers: [{ name: 'balance', targetId: 'obj2' }],
          objects: [{ id: 'obj2', type: 'int', value: '70', highlight: true }],
        },
        {
          label: 'Step 3: status = "OK"',
          description: 'State expands to hold both balance (70) and status ("OK").',
          pointers: [
            { name: 'balance', targetId: 'obj2' },
            { name: 'status', targetId: 'obj3' },
          ],
          objects: [
            { id: 'obj2', type: 'int', value: '70' },
            { id: 'obj3', type: 'str', value: '"OK"', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'A bank passbook: each transaction is a statement, and the current balance after that line is the account state.',
    programmingExample: {
      title: 'Tracing Variable State',
      traceTable: {
        headers: ['Statement', 'balance before', 'balance after'],
        rows: [
          ['balance = 100', 'undefined', '100'],
          ['balance = balance - 30', '100', '70'],
          ['print(balance)', '70', '70'],
        ],
      },
    },
    pythonLab: {
      code: 'balance = 100\nbalance = balance - 30\nprint(balance)',
      expectedOutput: '70',
      explanation: 'Each assignment statement updates the program state.',
    },
    examAnswers: {
      twoMark: 'A statement is a single executable instruction, whereas state is the snapshot of all variable values at a specific point in time.',
      threeMark: 'Statements drive computation by reading and modifying state. Assignment statements create state transitions by binding new values to variables.',
      fiveMark: [
        'Statement: Basic unit of execution (assignment, conditional, loop, print).',
        'State: Memory snapshot of all variables and their values at a step.',
        'State Transition: Executing an assignment changes state from S_i to S_{i+1}.',
        'Dry-run trace table demonstrating how state evolves line by line.',
      ],
      tenMark: [
        'Definition of Statements and State in imperative algorithmic programming.',
        'Categories of Statements: Assignment, Input/Output, Control-flow statements.',
        'State Space & Trace Tables: How dry runs track state changes across loops and assignments.',
        'Worked Python Example with complete step-by-step state table.',
      ],
    },
    quickRevision: [
      'Statement = executable instruction.',
      'State = snapshot of variable values at an instant.',
      'Assignment changes state.',
    ],
    mcqs: [
      {
        id: 'm1-t3-q1',
        question: 'What is "state" in an algorithm?',
        options: [
          'The programming language used',
          'Snapshot of variable values at a specific point',
          'Syntax error in code',
          'Name of the file',
        ],
        correctIndex: 1,
        explanation: 'State captures the values stored in variables at a particular step of execution.',
      },
    ],
    outputPrediction: {
      id: 'm1-t3-op',
      prompt: 'What is the final state of x printed here?',
      code: 'x = 5\nx = x + 3\nx = x * 2\nprint(x)',
      expectedOutput: '16',
      hint: '5 + 3 = 8, then 8 * 2 = 16.',
    },
    codingExercise: {
      prompt: 'Start with score = 50, add 25, then print score.',
      starterCode: 'score = 50\n# Update score and print\n',
      expectedOutput: '75',
      solutionCode: 'score = 50\nscore = score + 25\nprint(score)',
    },
    voiceScript: {
      english: 'Think of a statement as a single step or instruction, and state as a photograph of all your variables at that moment. Every assignment statement changes the program state.',
      hinglish: 'Statement ek single instruction hoti hai, aur State matlab us time par saare variables ki current value. Jab bhi aap x = x + 1 likhte hain, program ki state badal jaati hai.',
    },
  },
  {
    id: 'm1-t4',
    moduleId: 'mod1',
    order: 4,
    title: 'Control Flow and Functions',
    subtitle: 'Directing execution order and modularizing tasks',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'Control flow is the order in which instructions run. Functions package a group of instructions into a named reusable block that control flow can jump to and return from.',
    examDefinition:
      'Control flow refers to the order in which individual statements or function calls are executed, while a function is a named, self-contained sub-algorithm that performs a specific task and returns control to the caller.',
    diagram: {
      kind: 'stack',
      title: 'Function Call & Return Control Flow',
      steps: [
        {
          stepTitle: '1. Main module starts',
          description: 'Python skips the def body and prepares to execute greet().',
          stack: [{ fn: '<module>', locals: 'greet = <function>', status: 'active' }],
        },
        {
          stepTitle: '2. Call greet()',
          description: 'Control jumps into greet() and prints the greeting.',
          stack: [
            { fn: '<module>', locals: 'waiting at line 3', status: 'waiting' },
            { fn: 'greet()', locals: 'prints "Hello BCA!"', status: 'active' },
          ],
        },
        {
          stepTitle: '3. Return to caller',
          description: 'greet() finishes and control returns to main flow.',
          stack: [{ fn: '<module>', locals: 'resumes line 4', status: 'active', returnVal: 'None' }],
        },
      ],
    },
    realLifeExample: 'Calling a specialist friend to calculate GST while preparing a bill, then continuing the bill once they give the answer.',
    programmingExample: {
      title: 'Reusable Greeting Function',
      pseudocode: 'DEFINE greet():\n  PRINT "Hello BCA!"\nCALL greet()',
    },
    pythonLab: {
      code: 'def greet():\n    print("Hello BCA!")\n\ngreet()\nprint("Done")',
      expectedOutput: 'Hello BCA!\nDone',
      explanation: 'Calling greet() transfers control to its body, then returns to print Done.',
    },
    examAnswers: {
      twoMark: 'Control flow is the execution order of statements; a function is a named reusable block of statements that executes when called.',
      threeMark: 'Functions improve modularity, avoid code duplication, and simplify debugging by dividing large algorithms into smaller sub-problems.',
      fiveMark: [
        'Control Flow Types: Sequential, Conditional (branching), Iterative (looping), and Procedural (function call/return).',
        'Function Benefits: Code reuse, modular design, easier testing, and clearer abstraction.',
        'Call-Return Mechanism: Caller suspends, callee runs, control resumes right after the call site.',
      ],
      tenMark: [
        'Control Flow Overview: How sequential, branching, looping, and function calls control execution.',
        'Modular Decomposition: Breaking complex problems into smaller functions.',
        'Function Definition vs Function Call with flow diagram.',
        'Python demonstration showing multiple calls and return flow.',
      ],
    },
    quickRevision: [
      'Control flow = order of statement execution.',
      'def defines a function; fn() invokes it.',
      'Functions reduce duplication and improve modularity.',
    ],
    mcqs: [
      {
        id: 'm1-t4-q1',
        question: 'When is the code inside a Python function body executed?',
        options: ['Immediately at def', 'Only when the function is called', 'Never', 'Before import statements'],
        correctIndex: 1,
        explanation: 'Defining a function only registers it; its body executes only upon calling it.',
      },
    ],
    outputPrediction: {
      id: 'm1-t4-op',
      prompt: 'Predict the execution order:',
      code: 'def welcome():\n    print("Inside")\nprint("Start")\nwelcome()\nprint("End")',
      expectedOutput: 'Start\nInside\nEnd',
      hint: 'Definition is skipped until welcome() is called.',
    },
    codingExercise: {
      prompt: 'Define a function show() that prints "Ready" and call it twice.',
      starterCode: '# Define show() and call it twice\n',
      expectedOutput: 'Ready\nReady',
      solutionCode: 'def show():\n    print("Ready")\nshow()\nshow()',
    },
    voiceScript: {
      english: 'Control flow decides which line runs next. When we call a function, control jumps into that function, finishes its task, and comes right back.',
      hinglish: 'Control flow batata hai kaunsi line kab chalegi. Function ek reusable block hota hai—jab call karte hain toh control andar jaata hai aur kaam khatam karke wapas aata hai.',
    },
  },
  {
    id: 'm1-t5',
    moduleId: 'mod1',
    order: 5,
    title: 'Algorithm Notation',
    subtitle: 'Natural language, pseudocode, and flowcharts compared',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Algorithm notation refers to the standard ways of writing algorithms before coding: Natural Language, Pseudocode, and Flowcharts.',
    examDefinition:
      'Algorithm notation comprises formal and semi-formal representation methods—Natural Language, Pseudocode, Flowcharts, and Programming Languages—used to express algorithmic logic clearly.',
    diagram: {
      kind: 'pipeline',
      title: 'From Problem to Program — Notation Pipeline',
      stages: [
        { heading: '1. Natural Language', detail: 'Plain English steps. Easy to write, but can be verbose or ambiguous.', code: 'Take a and b, swap using temp.' },
        { heading: '2. Pseudocode', detail: 'Structured English with keywords like READ, SET, IF, PRINT.', code: 'temp = a; a = b; b = temp' },
        { heading: '3. Flowchart', detail: 'Graphical boxes and arrows showing exact decision paths.' },
        { heading: '4. Python Code', detail: 'Executable syntax checked by the Python interpreter.', code: 'a, b = 5, 9\ntemp = a\na = b\nb = temp' },
      ],
    },
    realLifeExample: 'Architects sketch rough ideas (natural language), draw floor plans (pseudocode/flowchart), and then construct the building (code).',
    programmingExample: {
      title: 'Swap Two Numbers Using Temporary Variable',
      pseudocode: 'READ a, b\ntemp = a\na = b\nb = temp\nPRINT a, b',
    },
    pythonLab: {
      code: 'a, b = 5, 9\ntemp = a\na = b\nb = temp\nprint(a, b)',
      expectedOutput: '9 5',
      explanation: 'Temporary variable temp preserves the original value of a during swap.',
    },
    examAnswers: {
      twoMark: 'Algorithm notation is the method of expressing an algorithm using Natural Language, Pseudocode, or Flowcharts before writing actual code.',
      threeMark: 'Natural language is easy for beginners but ambiguous; pseudocode is structured and language-independent; flowcharts provide visual clarity.',
      fiveMark: [
        'Natural Language: Plain prose; readable by non-programmers but prone to ambiguity.',
        'Pseudocode: Combines plain English with structured programming constructs (IF, WHILE, FOR).',
        'Flowchart: Visual diagram using standardized geometric shapes.',
        'Comparison: Pseudocode is compact and fast to edit; flowcharts excel at visualizing branching.',
      ],
      tenMark: [
        'Introduction: Why standard notations are needed before coding.',
        'Detailed explanation of Natural Language, Pseudocode, and Flowcharts with pros & cons.',
        'Comparison Table across readability, ambiguity, ease of modification, and translation to Python.',
        'Worked Example (Swapping two numbers) written in all three notations plus Python.',
      ],
    },
    quickRevision: [
      '3 Notations: Natural Language, Pseudocode, Flowchart.',
      'Pseudocode = structured, language-independent.',
      'Natural language can be ambiguous.',
    ],
    mcqs: [
      {
        id: 'm1-t5-q1',
        question: 'Which algorithm notation is easiest to convert directly into Python code?',
        options: ['Poetry', 'Pseudocode', 'Essay prose', 'Audio notes'],
        correctIndex: 1,
        explanation: 'Pseudocode mirrors control structures (IF, WHILE, FOR) so it maps directly to code.',
      },
    ],
    outputPrediction: {
      id: 'm1-t5-op',
      prompt: 'Predict the swapped output:',
      code: 'x = 12\ny = 34\nt = x\nx = y\ny = t\nprint(x, y)',
      expectedOutput: '34 12',
      hint: 'x gets y and y gets the original x saved in t.',
    },
    codingExercise: {
      prompt: 'Swap p = 1 and q = 2 using a temporary variable temp and print p, q.',
      starterCode: 'p = 1\nq = 2\n# Swap using temp and print\n',
      expectedOutput: '2 1',
      solutionCode: 'p = 1\nq = 2\ntemp = p\np = q\nq = temp\nprint(p, q)',
    },
    voiceScript: {
      english: 'Before writing Python code, we express algorithms using Natural Language, Pseudocode, or Flowcharts. Pseudocode is the best bridge because it is structured yet independent of any single programming language.',
      hinglish: 'Code likhne se pehle algorithm likhne ke teen tarike hain: Natural Language, Pseudocode, aur Flowchart. Pseudocode sabse handy hota hai kyunki uska structure code se milta-julta hai.',
    },
  },
  {
    id: 'm1-t6',
    moduleId: 'mod1',
    order: 6,
    title: 'Pseudocode and Flowcharts',
    subtitle: 'Standard flowchart symbols and structured pseudocode',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Pseudocode uses English with programming keywords like IF and WHILE. A flowchart uses standard geometric shapes connected by arrows to show control flow.',
    examDefinition:
      'Pseudocode is an informal, high-level textual description of an algorithm, whereas a flowchart is a diagrammatic representation using standardized symbols connected by directional flowlines.',
    diagram: {
      kind: 'flowchart',
      title: 'Largest of Two Numbers — Standard Symbols',
      nodes: [
        { id: 'n1', shape: 'oval', label: 'START (Oval)', x: 300, y: 36 },
        { id: 'n2', shape: 'parallelogram', label: 'Input A, B', x: 300, y: 108 },
        { id: 'n3', shape: 'diamond', label: 'A > B ?', x: 300, y: 186 },
        { id: 'n4', shape: 'parallelogram', label: 'Print A', x: 150, y: 268 },
        { id: 'n5', shape: 'parallelogram', label: 'Print B', x: 450, y: 268 },
        { id: 'n6', shape: 'oval', label: 'STOP', x: 300, y: 340 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3' },
        { from: 'n3', to: 'n4', label: 'Yes' },
        { from: 'n3', to: 'n5', label: 'No' },
        { from: 'n4', to: 'n6' },
        { from: 'n5', to: 'n6' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Oval symbol indicates START.', vars: {} },
        { nodeId: 'n2', explanation: 'Parallelogram reads inputs A = 12, B = 25.', vars: { A: '12', B: '25' } },
        { nodeId: 'n3', explanation: 'Diamond tests condition 12 > 25 (False).', vars: { A: '12', B: '25', 'A>B': 'False' } },
        { nodeId: 'n5', explanation: 'Follows No branch and prints B (25).', vars: { output: '25' } },
        { nodeId: 'n6', explanation: 'Oval symbol indicates STOP.', vars: { output: '25' } },
      ],
    },
    realLifeExample: 'A customer support decision tree diagram showing "Is warranty valid? -> Yes / No" paths.',
    programmingExample: {
      title: 'Largest of Two Numbers',
      pseudocode: 'READ a, b\nIF a > b THEN\n  PRINT a\nELSE\n  PRINT b\nENDIF',
    },
    pythonLab: {
      code: 'a, b = 12, 25\nif a > b:\n    print(a)\nelse:\n    print(b)',
      expectedOutput: '25',
      explanation: 'Compares a and b and prints whichever is greater.',
    },
    examAnswers: {
      twoMark: 'A flowchart is a graphical diagram of an algorithm using Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), and Diamond (Decision).',
      threeMark: 'Pseudocode uses structured keywords (IF, ELSE, WHILE, PRINT) without strict language syntax; flowcharts visualize the same logic with symbols and arrows.',
      fiveMark: [
        'Oval: Start / Stop terminal.',
        'Parallelogram: Input / Output operations.',
        'Rectangle: Processing / calculation steps.',
        'Diamond: Conditional decision with Yes/No branches.',
        'Flowlines (Arrows): Show execution direction.',
      ],
      tenMark: [
        'Definitions of Pseudocode and Flowchart.',
        'Table of all 5 standard Flowchart Symbols with shapes and purposes.',
        'Rules for writing good Pseudocode (indentation, clear keywords, single task per line).',
        'Complete worked example: Largest of two or three numbers with pseudocode, flowchart, and Python code.',
      ],
    },
    quickRevision: [
      'Oval = Start/Stop | Parallelogram = Input/Output.',
      'Rectangle = Process | Diamond = Decision.',
      'Always label Diamond outgoing arrows Yes/No or True/False.',
    ],
    mcqs: [
      {
        id: 'm1-t6-q1',
        question: 'Which flowchart symbol is used for Input and Output?',
        options: ['Rectangle', 'Diamond', 'Parallelogram', 'Circle'],
        correctIndex: 2,
        explanation: 'A parallelogram represents input (READ) and output (PRINT) operations.',
      },
      {
        id: 'm1-t6-q2',
        question: 'Which symbol represents a decision condition in a flowchart?',
        options: ['Oval', 'Diamond', 'Rectangle', 'Arrow'],
        correctIndex: 1,
        explanation: 'A diamond represents a condition with True/False branches.',
      },
    ],
    outputPrediction: {
      id: 'm1-t6-op',
      prompt: 'Predict the output:',
      code: 'a, b = 40, 18\nif a > b:\n    print(a)\nelse:\n    print(b)',
      expectedOutput: '40',
      hint: '40 > 18 is True.',
    },
    codingExercise: {
      prompt: 'Given x = 9 and y = 14, print the smaller number using if-else.',
      starterCode: 'x = 9\ny = 14\n# Print smaller number\n',
      expectedOutput: '9',
      solutionCode: 'x = 9\ny = 14\nif x < y:\n    print(x)\nelse:\n    print(y)',
    },
    voiceScript: {
      english: 'In university exams, drawing neat flowchart symbols scores easy marks: Oval for Start and Stop, Parallelogram for Input and Output, Rectangle for Process, and Diamond for Decisions.',
      hinglish: 'Exam mein flowchart ke 4 main symbols yaad rakho: Oval Start-Stop ke liye, Parallelogram Input-Output ke liye, Rectangle calculation ke liye, aur Diamond decision ke liye.',
    },
  },
  {
    id: 'm1-t7',
    moduleId: 'mod1',
    order: 7,
    title: 'Algorithmic Problem Solving',
    subtitle: 'Understand, plan, design, dry-run, and test solutions',
    readTimeMin: 5,
    examWeight: '10 Marks',
    simpleExplanation:
      'Algorithmic problem solving is a disciplined 5-step approach: Understand the problem, Devise a plan, Design the algorithm, Dry-run/verify, and Implement & test.',
    examDefinition:
      'Algorithmic problem solving is the systematic methodology of analyzing a computational problem, selecting an appropriate strategy, designing a finite algorithm, verifying correctness, and coding it.',
    diagram: {
      kind: 'pipeline',
      title: '5-Stage Problem Solving Cycle',
      stages: [
        { heading: '1. Understand Problem', detail: 'Identify exact inputs, required outputs, and constraints.' },
        { heading: '2. Select Strategy', detail: 'Choose linear scan, divide-and-conquer, or greedy approach.' },
        { heading: '3. Design Algorithm', detail: 'Write pseudocode/flowchart (e.g., initialize smallest = nums[0]).' },
        { heading: '4. Dry Run & Trace', detail: 'Test manually with sample inputs like [14, 6, 22, 3, 9].' },
        { heading: '5. Code & Verify', detail: 'Translate to Python and test edge cases.', code: 'smallest = min_in_list(nums)' },
      ],
    },
    realLifeExample: 'Finding the cheapest phone in a store by holding the first price in mind and updating it whenever you spot a lower price.',
    programmingExample: {
      title: 'Find Minimum in a List (Dry Run)',
      traceTable: {
        headers: ['n', 'n < smallest?', 'smallest'],
        rows: [
          ['init', '-', '14'],
          ['14', '14 < 14 (False)', '14'],
          ['6', '6 < 14 (True)', '6'],
          ['22', '22 < 6 (False)', '6'],
          ['3', '3 < 6 (True)', '3'],
          ['9', '9 < 3 (False)', '3'],
        ],
      },
    },
    pythonLab: {
      code: 'nums = [14, 6, 22, 3, 9]\nsmallest = nums[0]\nfor n in nums:\n    if n < smallest:\n        smallest = n\nprint("Min:", smallest)',
      expectedOutput: 'Min: 3',
      explanation: 'Initializes smallest to first element and updates whenever a smaller value is found.',
    },
    examAnswers: {
      twoMark: 'Algorithmic problem solving is the systematic process of understanding a problem, designing an algorithm, verifying it via dry run, and implementing it in code.',
      threeMark: 'The key phases are: Problem definition, Strategy selection, Algorithm design, Trace/verification, and Implementation/testing.',
      fiveMark: [
        '1. Understand inputs, outputs, and edge cases.',
        '2. Formulate a plan or strategy.',
        '3. Write pseudocode and flowchart.',
        '4. Perform a dry run using a trace table.',
        '5. Implement in Python and test with boundary cases.',
      ],
      tenMark: [
        'Full 5-Phase Problem Solving Framework explained in detail.',
        'Classic University Case Study: Find Minimum in a List OR Guessing a Number / Binary Search.',
        'Pseudocode + Flowchart + Trace Table for nums = [14, 6, 22, 3, 9].',
        'Python Program and Output.',
      ],
    },
    quickRevision: [
      'Always initialize min/max with nums[0], not 0.',
      'Dry run with a trace table before finalizing.',
      'Classic exam problems: Minimum in a list, Card insertion, Guessing a number.',
    ],
    mcqs: [
      {
        id: 'm1-t7-q1',
        question: 'When finding the minimum value in a list, why initialize smallest = nums[0] instead of 0?',
        options: [
          '0 is slower',
          'If all numbers in the list are positive, 0 would falsely remain minimum',
          'Python forbids 0',
          'nums[0] sorts the list',
        ],
        correctIndex: 1,
        explanation: 'Initializing to 0 fails when all list values are positive (e.g., [14, 6, 22]).',
      },
    ],
    outputPrediction: {
      id: 'm1-t7-op',
      prompt: 'What does this maximum-finder print?',
      code: 'arr = [4, 19, 7, 12]\nbig = arr[0]\nfor x in arr:\n    if x > big:\n        big = x\nprint(big)',
      expectedOutput: '19',
      hint: 'Tracks the largest number seen while scanning left to right.',
    },
    codingExercise: {
      prompt: 'Find and print the minimum value in [25, 11, 40, 8, 17] using a loop.',
      starterCode: 'nums = [25, 11, 40, 8, 17]\nsmallest = nums[0]\n# Loop and print smallest\n',
      expectedOutput: '8',
      solutionCode: 'nums = [25, 11, 40, 8, 17]\nsmallest = nums[0]\nfor n in nums:\n    if n < smallest:\n        smallest = n\nprint(smallest)',
    },
    voiceScript: {
      english: 'Algorithmic problem solving has five phases: understand the problem, pick a strategy, design the algorithm, dry run it with a trace table, and write the Python code. Classic 10-mark examples include finding the minimum in a list.',
      hinglish: 'Algorithmic problem solving ke 5 steps hain: problem samjho, plan banao, algorithm likho, trace table se dry-run karo, aur Python mein code karo. Minimum in list ek famous 10-mark question hai.',
    },
  },
  {
    id: 'm1-t8',
    moduleId: 'mod1',
    order: 8,
    title: 'Iteration and Recursion',
    subtitle: 'Comparing loop-based repetition with self-calling functions',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Iteration repeats steps using loops (for/while). Recursion solves a problem by having a function call itself on a smaller sub-problem until reaching a base case.',
    examDefinition:
      'Iteration is the explicit repetition of a block of code using loop constructs, whereas recursion is a problem-solving technique in which a function invokes itself directly or indirectly until a terminating base condition is satisfied.',
    diagram: {
      kind: 'stack',
      title: 'Recursive Call Stack for fact(4)',
      steps: [
        {
          stepTitle: '1. fact(4) calls fact(3)',
          description: '4 > 1, so fact(4) waits on the stack for fact(3).',
          stack: [
            { fn: 'fact(4)', locals: 'n = 4', status: 'waiting' },
            { fn: 'fact(3)', locals: 'n = 3', status: 'active' },
          ],
        },
        {
          stepTitle: '2. Reaches base case fact(1)',
          description: 'Calls unwind downwards until n <= 1 returns 1.',
          stack: [
            { fn: 'fact(4)', locals: 'n = 4', status: 'waiting' },
            { fn: 'fact(3)', locals: 'n = 3', status: 'waiting' },
            { fn: 'fact(2)', locals: 'n = 2', status: 'waiting' },
            { fn: 'fact(1)', locals: 'n = 1 (Base Case)', status: 'returning', returnVal: '1' },
          ],
        },
        {
          stepTitle: '3. Unwind & multiply',
          description: '1 -> 2*1=2 -> 3*2=6 -> 4*6=24 returned.',
          stack: [{ fn: 'fact(4)', locals: '4 * 6', status: 'returning', returnVal: '24' }],
        },
      ],
    },
    realLifeExample: 'Iteration is climbing stairs step by step; recursion is opening nested Russian dolls until you reach the smallest solid doll (base case).',
    programmingExample: {
      title: 'Factorial: Recursive vs Iterative',
      pseudocode: 'FUNCTION fact(n):\n  IF n <= 1 RETURN 1\n  RETURN n * fact(n - 1)',
    },
    pythonLab: {
      code: 'def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\n\nprint(fact(4))',
      expectedOutput: '24',
      explanation: 'Recursively multiplies 4 * 3 * 2 * 1 and stops at base case n <= 1.',
    },
    examAnswers: {
      twoMark: 'Iteration uses loops (for/while) to repeat code; recursion occurs when a function calls itself until a base case is met.',
      threeMark: 'Recursion requires a base case to terminate and uses call-stack memory per call, whereas iteration updates loop variables in constant memory.',
      fiveMark: [
        'Mechanism: Iteration uses loop conditions; recursion uses function self-calls.',
        'Termination: Iteration stops when loop condition turns False; recursion stops at base case.',
        'Memory: Iteration uses O(1) extra space; recursion uses O(n) stack frames.',
        'Readability: Recursion is shorter for factorial, Fibonacci, and tree traversal.',
      ],
      tenMark: [
        'Definitions of Iteration and Recursion.',
        'Detailed 5-point comparison table (Syntax, Termination, Memory, Speed, Infinite Risk).',
        'Factorial implemented using both Iteration (for loop) and Recursion.',
        'Call-stack trace diagram showing unwinding for fact(4) = 24.',
      ],
    },
    quickRevision: [
      'Recursion MUST have a base case to prevent infinite recursion.',
      'Iteration uses less memory than recursion.',
      'fact(4) = 4 * 3 * 2 * 1 = 24.',
    ],
    mcqs: [
      {
        id: 'm1-t8-q1',
        question: 'What happens if a recursive function lacks a base case?',
        options: ['It runs faster', 'It hits infinite recursion / RecursionError', 'It converts to a for loop', 'It returns 0'],
        correctIndex: 1,
        explanation: 'Without a base case, recursive calls never stop and exhaust the call stack.',
      },
    ],
    outputPrediction: {
      id: 'm1-t8-op',
      prompt: 'Predict the output of fact(5):',
      code: 'def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nprint(fact(5))',
      expectedOutput: '120',
      hint: '5 * 4 * 3 * 2 * 1 = 120.',
    },
    codingExercise: {
      prompt: 'Write an iterative loop to compute and print factorial of 5 (120).',
      starterCode: 'res = 1\n# Loop from 1 to 5 and multiply into res\nprint(res)',
      expectedOutput: '120',
      solutionCode: 'res = 1\nfor i in range(1, 6):\n    res = res * i\nprint(res)',
    },
    voiceScript: {
      english: 'Iteration repeats using for or while loops. Recursion happens when a function calls itself until a base case stops it. In exams, always include a comparison table and factorial example.',
      hinglish: 'Iteration matlab for ya while loop chalana. Recursion matlab function ka khud ko call karna jab tak base case na aa jaye. Exam mein difference table aur factorial example zaroor likhna.',
    },
  },
];
