import type { Topic } from '../types/syllabus';

export const module3Topics: Topic[] = [
  {
    id: 'm3-t1',
    moduleId: 'mod3',
    order: 1,
    title: 'Boolean Values and Operators',
    subtitle: 'True, False, relational comparisons, and and/or/not logic',
    readTimeMin: 4,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'Boolean values are True and False. Relational operators (<, >, ==, !=) compare values, and logical operators (and, or, not) combine conditions.',
    examDefinition:
      'A Boolean expression evaluates to one of two truth values, True or False, constructed using relational operators and logical connectives (and, or, not).',
    diagram: {
      kind: 'pipeline',
      title: 'Boolean Evaluation Order: not -> and -> or',
      stages: [
        { heading: '1. Relational', detail: '10 > 5 gives True; 3 > 1 gives True.', code: '(10 > 5) and (3 > 1)' },
        { heading: '2. not', detail: 'Negates boolean: not True becomes False.', code: 'not (5 == 5) -> False' },
        { heading: '3. and / or', detail: 'and needs both True; or needs at least one True.', code: 'True and False -> False' },
      ],
    },
    realLifeExample: 'To enter an exam hall you need Hall Ticket AND ID Card (both True). For a discount you need Student ID OR Senior Card (either True).',
    programmingExample: {
      title: 'Relational and Logical Expressions',
      pseudocode: 'PRINT 10 > 5 and 3 > 1\nPRINT not (5 == 5)',
    },
    pythonLab: {
      code: 'print(10 > 5 and 3 > 1)\nprint(10 < 5 or 3 > 1)\nprint(not (5 == 5))',
      expectedOutput: 'True\nTrue\nFalse',
      explanation: 'Demonstrates and, or, and not boolean operators.',
    },
    examAnswers: {
      twoMark: 'Boolean values are True and False. Logical operators are and (both true), or (either true), and not (negation).',
      threeMark: 'Relational operators (==, !=, <, >, <=, >=) compare operands and return bool. Precedence among logical operators is not > and > or.',
      fiveMark: [
        'Boolean Type: True and False (capitalized in Python).',
        'Relational Operators: ==, !=, <, <=, >, >=.',
        'Truth Tables for and, or, not.',
        'Short-circuit Evaluation: and stops on first False; or stops on first True.',
      ],
      tenMark: [
        'Boolean Logic Foundation in Python.',
        'Complete Truth Tables for and, or, not.',
        'Relational vs Logical Operators with chained comparison examples (10 < x < 20).',
        'Truthiness of non-boolean values (0, "", [] are False; non-zero/non-empty are True).',
      ],
    },
    quickRevision: [
      '== checks equality; = assigns a variable.',
      'not runs before and, which runs before or.',
      '0, None, "", [] evaluate to False in conditions.',
    ],
    mcqs: [
      {
        id: 'm3-t1-q1',
        question: 'What is the result of (4 > 2) and not (5 == 5)?',
        options: ['True', 'False', 'None', 'Error'],
        correctIndex: 1,
        explanation: '4 > 2 is True, not (5 == 5) is False, so True and False is False.',
      },
    ],
    outputPrediction: {
      id: 'm3-t1-op',
      prompt: 'Predict the output:',
      code: 'a = 8\nprint(a > 5 and a < 10)\nprint(a == 10 or a != 8)',
      expectedOutput: 'True\nFalse',
      hint: '8 is between 5 and 10; neither a==10 nor a!=8 is true.',
    },
    codingExercise: {
      prompt: 'Check if x = 15 is between 10 and 20 using and, and print the boolean result.',
      starterCode: 'x = 15\n# Print boolean check\n',
      expectedOutput: 'True',
      solutionCode: 'x = 15\nprint(x >= 10 and x <= 20)',
    },
    voiceScript: {
      english: 'Boolean logic powers every decision in Python. Remember double equals checks equality, single equals assigns values, and logical precedence goes not, then and, then or.',
      hinglish: 'Boolean values sirf True aur False hoti hain. Double equal == comparison karta hai, single = assignment. Precedence order yaad rakho: pehle not, phir and, phir or.',
    },
  },
  {
    id: 'm3-t2',
    moduleId: 'mod3',
    order: 2,
    title: 'if Condition',
    subtitle: 'Single-branch conditional execution',
    readTimeMin: 3,
    examWeight: '2 Marks',
    simpleExplanation:
      'The if statement runs an indented block of code only when its condition evaluates to True; otherwise it skips the block.',
    examDefinition:
      'The if statement is a single-alternative selection structure that evaluates a boolean condition and executes its indented suite only if the condition is True.',
    diagram: {
      kind: 'flowchart',
      title: 'Single-Way if Statement',
      nodes: [
        { id: 'n1', shape: 'oval', label: 'Start', x: 300, y: 40 },
        { id: 'n2', shape: 'rect', label: 'age = 20', x: 300, y: 112 },
        { id: 'n3', shape: 'diamond', label: 'age >= 18?', x: 300, y: 196 },
        { id: 'n4', shape: 'parallelogram', label: 'Print Eligible', x: 160, y: 280 },
        { id: 'n5', shape: 'oval', label: 'Continue / Stop', x: 300, y: 344 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3' },
        { from: 'n3', to: 'n4', label: 'True' },
        { from: 'n3', to: 'n5', label: 'False' },
        { from: 'n4', to: 'n5' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Begin program.', vars: {} },
        { nodeId: 'n2', explanation: 'Set age = 20.', vars: { age: '20' } },
        { nodeId: 'n3', explanation: '20 >= 18 is True.', vars: { age: '20', cond: 'True' } },
        { nodeId: 'n4', explanation: 'Execute indented if block.', vars: { output: 'Eligible to vote' } },
        { nodeId: 'n5', explanation: 'Exit if block and continue.', vars: { output: 'Eligible to vote' } },
      ],
    },
    realLifeExample: 'If your phone battery drops below 20%, show a Low Battery alert; otherwise keep going silently.',
    programmingExample: {
      title: 'Voting Eligibility Check',
      pseudocode: 'IF age >= 18:\n  PRINT "Eligible to vote"',
    },
    pythonLab: {
      code: 'age = 20\nif age >= 18:\n    print("Eligible to vote")\nprint("Check complete")',
      expectedOutput: 'Eligible to vote\nCheck complete',
      explanation: 'Because age >= 18 is True, the indented print executes before "Check complete".',
    },
    examAnswers: {
      twoMark: 'The if statement executes an indented block only when a boolean condition is True. Syntax: if condition: statement(s).',
      threeMark: 'Python requires a colon (:) after the if condition and consistent indentation (4 spaces) for all statements belonging to the if block.',
      fiveMark: [
        'Syntax & Indentation rules.',
        'Flowchart with Diamond decision node and single branch.',
        'Python Example (Positive number or Voting age check).',
      ],
      tenMark: [
        'Single-way Selection in Python.',
        'Role of indentation instead of curly braces.',
        'Flowchart + Worked Examples.',
      ],
    },
    quickRevision: [
      'End the if header with a colon (:).',
      'Indentation defines which lines belong inside the if.',
    ],
    mcqs: [
      {
        id: 'm3-t2-q1',
        question: 'What defines the body block of an if statement in Python?',
        options: ['Curly braces { }', 'Keywords BEGIN/END', 'Indentation', 'Semicolons'],
        correctIndex: 2,
        explanation: 'Python uses consistent indentation (typically 4 spaces) to group block statements.',
      },
    ],
    outputPrediction: {
      id: 'm3-t2-op',
      prompt: 'Predict the output:',
      code: 'temp = 15\nif temp > 30:\n    print("Hot")\nprint("Done")',
      expectedOutput: 'Done',
      hint: '15 > 30 is False, so "Hot" is skipped.',
    },
    codingExercise: {
      prompt: 'Write an if condition that prints "Pass" when marks = 45 is >= 40.',
      starterCode: 'marks = 45\n# Write if condition\n',
      expectedOutput: 'Pass',
      solutionCode: 'marks = 45\nif marks >= 40:\n    print("Pass")',
    },
    voiceScript: {
      english: 'The simple if statement checks one condition. If it is true, the indented lines run. If it is false, Python skips right past them.',
      hinglish: 'Simple if condition tab chalti hai jab condition True ho. Yaad rakho colon lagana zaroori hai aur andar ki lines 4 spaces se indented honi chahiye.',
    },
  },
  {
    id: 'm3-t3',
    moduleId: 'mod3',
    order: 3,
    title: 'if-else',
    subtitle: 'Two-way alternative branching',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'if-else provides two mutually exclusive paths: if the condition is True, the if block runs; otherwise the else block runs.',
    examDefinition:
      'The if-else statement is a two-way selection construct that guarantees execution of exactly one of two alternative blocks depending on whether the test condition evaluates to True or False.',
    diagram: {
      kind: 'flowchart',
      title: 'Two-Way if-else (Even or Odd)',
      nodes: [
        { id: 'n1', shape: 'oval', label: 'Start', x: 300, y: 36 },
        { id: 'n2', shape: 'parallelogram', label: 'n = 7', x: 300, y: 108 },
        { id: 'n3', shape: 'diamond', label: 'n % 2 == 0?', x: 300, y: 192 },
        { id: 'n4', shape: 'parallelogram', label: 'Print Even', x: 150, y: 274 },
        { id: 'n5', shape: 'parallelogram', label: 'Print Odd', x: 450, y: 274 },
        { id: 'n6', shape: 'oval', label: 'Stop', x: 300, y: 342 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3' },
        { from: 'n3', to: 'n4', label: 'True' },
        { from: 'n3', to: 'n5', label: 'False' },
        { from: 'n4', to: 'n6' },
        { from: 'n5', to: 'n6' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Start execution.', vars: {} },
        { nodeId: 'n2', explanation: 'Assign n = 7.', vars: { n: '7' } },
        { nodeId: 'n3', explanation: 'Evaluate 7 % 2 == 0 -> 1 == 0 -> False.', vars: { n: '7', rem: '1' } },
        { nodeId: 'n5', explanation: 'Else branch runs and prints Odd.', vars: { output: 'Odd' } },
        { nodeId: 'n6', explanation: 'Finish.', vars: { output: 'Odd' } },
      ],
    },
    realLifeExample: 'If your train ticket is confirmed, board the train; else wait at the counter.',
    programmingExample: {
      title: 'Even or Odd Number Check',
      pseudocode: 'IF n % 2 == 0:\n  PRINT "Even"\nELSE:\n  PRINT "Odd"',
    },
    pythonLab: {
      code: 'n = 7\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
      expectedOutput: 'Odd',
      explanation: '7 % 2 is 1, so condition is False and the else block prints Odd.',
    },
    examAnswers: {
      twoMark: 'if-else is a two-way decision statement where the if block runs if the condition is True and the else block runs if False.',
      threeMark: 'Exactly one branch of an if-else statement always executes—never both and never neither. Also supports inline conditional expressions (a if cond else b).',
      fiveMark: [
        'Syntax of if-else with colons and matching indentation.',
        'Two-way decision flowchart.',
        'Even/Odd or Leap Year Python program with output.',
      ],
      tenMark: [
        'Two-way Selection Control Structure.',
        'Flowchart and Syntax rules.',
        'Worked programs: Even/Odd, Positive/Negative, Largest of Two.',
        'Inline ternary form: x if cond else y.',
      ],
    },
    quickRevision: [
      'else takes NO condition—just else:.',
      'Exactly one of the two branches always runs.',
    ],
    mcqs: [
      {
        id: 'm3-t3-q1',
        question: 'Can you write a condition on the else line (like else x < 0:)?',
        options: ['Yes, always', 'No, else never takes a condition (use elif)', 'Only inside loops', 'Only with parentheses'],
        correctIndex: 1,
        explanation: 'else is a catch-all fallback and takes no condition; use elif for another condition.',
      },
    ],
    outputPrediction: {
      id: 'm3-t3-op',
      prompt: 'Predict the output:',
      code: 'num = -4\nif num >= 0:\n    print("Non-negative")\nelse:\n    print("Negative")',
      expectedOutput: 'Negative',
      hint: '-4 >= 0 is False.',
    },
    codingExercise: {
      prompt: 'Given score = 35, print "Pass" if score >= 40 else print "Fail".',
      starterCode: 'score = 35\n# Write if-else\n',
      expectedOutput: 'Fail',
      solutionCode: 'score = 35\nif score >= 40:\n    print("Pass")\nelse:\n    print("Fail")',
    },
    voiceScript: {
      english: 'An if-else statement guarantees one of two branches will run. Remember that else never takes a condition—just a colon.',
      hinglish: 'if-else mein do raste hote hain: condition True toh if chalega, False toh else chalega. Dhyan rakhna else ke aage kabhi condition nahi likhte.',
    },
  },
  {
    id: 'm3-t4',
    moduleId: 'mod3',
    order: 4,
    title: 'if-elif-else',
    subtitle: 'Chained multi-way conditionals',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'if-elif-else checks multiple conditions one by one from top to bottom and runs the first branch that evaluates to True.',
    examDefinition:
      'Chained conditional (if-elif-else) is a multi-way selection structure that tests sequential boolean conditions and executes only the block corresponding to the first True condition (or else if none match).',
    diagram: {
      kind: 'flowchart',
      title: 'Multi-Way Grade Classification',
      nodes: [
        { id: 'n1', shape: 'rect', label: 'marks = 78', x: 300, y: 36 },
        { id: 'n2', shape: 'diamond', label: 'marks >= 90?', x: 300, y: 112 },
        { id: 'n3', shape: 'parallelogram', label: 'Print A', x: 475, y: 112 },
        { id: 'n4', shape: 'diamond', label: 'marks >= 75?', x: 300, y: 204 },
        { id: 'n5', shape: 'parallelogram', label: 'Print B', x: 475, y: 204 },
        { id: 'n6', shape: 'parallelogram', label: 'Print C', x: 300, y: 296 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3', label: 'True' },
        { from: 'n2', to: 'n4', label: 'False' },
        { from: 'n4', to: 'n5', label: 'True' },
        { from: 'n4', to: 'n6', label: 'False' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Set marks = 78.', vars: { marks: '78' } },
        { nodeId: 'n2', explanation: '78 >= 90 is False, check next elif.', vars: { marks: '78' } },
        { nodeId: 'n4', explanation: '78 >= 75 is True!', vars: { marks: '78', grade: 'B' } },
        { nodeId: 'n5', explanation: 'Print B and exit the entire chain.', vars: { output: 'B' } },
      ],
    },
    realLifeExample: 'Grading marks into A (>=90), B (>=75), C (>=50), or Fail—checking from highest tier downward.',
    programmingExample: {
      title: 'Grade Calculator',
      pseudocode: 'IF marks >= 90: PRINT "A"\nELIF marks >= 75: PRINT "B"\nELSE: PRINT "C"',
    },
    pythonLab: {
      code: 'marks = 78\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelse:\n    print("C")',
      expectedOutput: 'B',
      explanation: 'Stops at the first True condition (marks >= 75) and prints B.',
    },
    examAnswers: {
      twoMark: 'if-elif-else is a chained conditional for multi-way branching; Python checks each condition in order and runs only the first True branch.',
      threeMark: 'Unlike independent if statements, elif skips all remaining checks once a branch succeeds. A trailing else is optional as a default fallback.',
      fiveMark: [
        'Syntax: if cond1: ... elif cond2: ... else: ...',
        'Top-to-bottom evaluation: Only the FIRST True branch executes.',
        'Flowchart showing cascading diamonds.',
        'Worked Example: Student Grade Calculator or Largest of 3 Numbers.',
      ],
      tenMark: [
        'Chained Conditionals vs Nested Conditionals.',
        'Complete Grade Classification and Largest-of-Three-Numbers programs.',
        'Importance of condition ordering (highest threshold first).',
      ],
    },
    quickRevision: [
      'elif stands for "else if".',
      'Only the FIRST True branch executes.',
      'Order matters: check >= 90 before >= 75.',
    ],
    mcqs: [
      {
        id: 'm3-t4-q1',
        question: 'In an if-elif-else chain, if two conditions are True, which block runs?',
        options: ['Both blocks', 'Only the first True block', 'Only the last True block', 'The else block'],
        correctIndex: 1,
        explanation: 'Python exits the chained conditional immediately after running the first True block.',
      },
    ],
    outputPrediction: {
      id: 'm3-t4-op',
      prompt: 'Predict the output:',
      code: 'n = 0\nif n > 0:\n    print("Pos")\nelif n < 0:\n    print("Neg")\nelse:\n    print("Zero")',
      expectedOutput: 'Zero',
      hint: 'Both n > 0 and n < 0 are False.',
    },
    codingExercise: {
      prompt: 'Given a=12, b=28, c=19, print the largest number using if-elif-else.',
      starterCode: 'a, b, c = 12, 28, 19\n# Print largest\n',
      expectedOutput: '28',
      solutionCode: 'a, b, c = 12, 28, 19\nif a >= b and a >= c:\n    print(a)\nelif b >= c:\n    print(b)\nelse:\n    print(c)',
    },
    voiceScript: {
      english: 'When you have three or more choices, use if, elif, and else. Python checks top to bottom and stops as soon as it finds the first true condition.',
      hinglish: 'Jab do se zyada options check karne hon toh if-elif-else lagate hain. Python upar se neeche check karta hai aur pehli True condition milte hi baaki skip kar deta hai.',
    },
  },
  {
    id: 'm3-t5',
    moduleId: 'mod3',
    order: 5,
    title: 'Iteration and State',
    subtitle: 'Updating accumulator and counter variables inside loops',
    readTimeMin: 4,
    examWeight: '3 Marks',
    simpleExplanation:
      'Iteration repeatedly updates a state variable—such as a running sum or counter—across every pass of a loop until a final result is computed.',
    examDefinition:
      'Loop state refers to variables initialized before a loop (counters, accumulators) and systematically updated during each iteration to compute a cumulative result.',
    diagram: {
      kind: 'memory',
      title: 'Accumulator State Evolution (total += i)',
      stages: [
        {
          label: 'Before loop: total = 0',
          description: 'Initialize accumulator total to 0 before looping.',
          pointers: [{ name: 'total', targetId: 't0' }],
          objects: [{ id: 't0', type: 'int', value: '0', highlight: true }],
        },
        {
          label: 'After i=1, i=2: total = 3',
          description: 'total adds 1 -> 1, then adds 2 -> 3.',
          pointers: [
            { name: 'total', targetId: 't3' },
            { name: 'i', targetId: 'i2' },
          ],
          objects: [
            { id: 't3', type: 'int', value: '3', highlight: true },
            { id: 'i2', type: 'int', value: '2' },
          ],
        },
        {
          label: 'After i=3, i=4: total = 10',
          description: 'Adds 3 -> 6, then adds 4 -> 10.',
          pointers: [
            { name: 'total', targetId: 't10' },
            { name: 'i', targetId: 'i4' },
          ],
          objects: [
            { id: 't10', type: 'int', value: '10', highlight: true },
            { id: 'i4', type: 'int', value: '4' },
          ],
        },
      ],
    },
    realLifeExample: 'Adding items to a shopping cart bill one by one: running_total starts at 0 and grows with each scanned item.',
    programmingExample: {
      title: 'Sum of 1 to 4 Trace Table',
      traceTable: {
        headers: ['Iteration i', 'total before', 'total after (total += i)'],
        rows: [
          ['1', '0', '1'],
          ['2', '1', '3'],
          ['3', '3', '6'],
          ['4', '6', '10'],
        ],
      },
    },
    pythonLab: {
      code: 'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)',
      expectedOutput: '10',
      explanation: 'total accumulates 0 + 1 + 2 + 3 + 4 = 10.',
    },
    examAnswers: {
      twoMark: 'Iteration updates state variables (such as counters or accumulators) on every loop pass to compute an aggregate result like a sum or product.',
      threeMark: 'An accumulator must be initialized before the loop (e.g., total = 0 for sum, prod = 1 for product) so each iteration updates its prior state.',
      fiveMark: [
        'Initialization before loop (identity value: 0 for sum, 1 for product).',
        'Update step inside loop (total += i or count += 1).',
        'Trace table showing iteration-by-iteration state.',
      ],
      tenMark: [
        'Loop State & Accumulator Pattern.',
        'Trace Tables for Sum of N numbers and Counting digits.',
        'Common bug: Initializing accumulator inside the loop resets state every pass.',
      ],
    },
    quickRevision: [
      'Initialize sum = 0 BEFORE the loop, not inside it.',
      'Use trace tables in exams to verify loop state.',
    ],
    mcqs: [
      {
        id: 'm3-t5-q1',
        question: 'What happens if total = 0 is mistakenly placed inside the for loop body?',
        options: ['SyntaxError', 'total resets to 0 on every iteration', 'Loop runs forever', 'Nothing changes'],
        correctIndex: 1,
        explanation: 'Resetting total = 0 inside the loop erases previous iterations.',
      },
    ],
    outputPrediction: {
      id: 'm3-t5-op',
      prompt: 'Predict the final state of count:',
      code: 'count = 0\nfor x in [2, 5, 8, 1]:\n    if x > 3:\n        count += 1\nprint(count)',
      expectedOutput: '2',
      hint: 'Only 5 and 8 are greater than 3.',
    },
    codingExercise: {
      prompt: 'Compute and print the sum of even numbers in [2, 3, 4, 5, 6].',
      starterCode: 'nums = [2, 3, 4, 5, 6]\ntotal = 0\n# Add even numbers into total and print\n',
      expectedOutput: '12',
      solutionCode: 'nums = [2, 3, 4, 5, 6]\ntotal = 0\nfor n in nums:\n    if n % 2 == 0:\n        total += n\nprint(total)',
    },
    voiceScript: {
      english: 'Inside a loop, variables like total or count hold the running state. Always initialize them before the loop starts, otherwise they reset on every pass.',
      hinglish: 'Loop ke andar total ya count jaise variables state hold karte hain. Inhe hamesha loop ke bahar initialize karo, warna har step par reset ho jayenge.',
    },
  },
  {
    id: 'm3-t6',
    moduleId: 'mod3',
    order: 6,
    title: 'while and for Loops',
    subtitle: 'Condition-controlled while vs sequence-based for with range()',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'A while loop repeats as long as a condition stays True. A for loop iterates cleanly over a sequence or a range() of numbers.',
    examDefinition:
      'while is an entry-controlled indefinite loop executing while a boolean condition remains True; for is a definite iterator loop traversing each element of a sequence or range().',
    diagram: {
      kind: 'flowchart',
      title: 'while Loop Execution Cycle',
      nodes: [
        { id: 'n1', shape: 'rect', label: 'i = 1', x: 300, y: 38 },
        { id: 'n2', shape: 'diamond', label: 'i <= 3?', x: 300, y: 122 },
        { id: 'n3', shape: 'parallelogram', label: 'Print i', x: 180, y: 215 },
        { id: 'n4', shape: 'rect', label: 'i = i + 1', x: 180, y: 300 },
        { id: 'n5', shape: 'oval', label: 'Exit Loop', x: 460, y: 122 },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3', label: 'True' },
        { from: 'n3', to: 'n4' },
        { from: 'n4', to: 'n2', label: 'Repeat' },
        { from: 'n2', to: 'n5', label: 'False' },
      ],
      steps: [
        { nodeId: 'n1', explanation: 'Initialize loop counter i = 1.', vars: { i: '1' } },
        { nodeId: 'n2', explanation: '1 <= 3 is True -> enter body.', vars: { i: '1' } },
        { nodeId: 'n3', explanation: 'Print 1.', vars: { i: '1', out: '1' } },
        { nodeId: 'n4', explanation: 'Increment i to 2 and loop back.', vars: { i: '2' } },
        { nodeId: 'n2', explanation: 'After printing 2 and 3, i becomes 4 (4 <= 3 False).', vars: { i: '4' } },
        { nodeId: 'n5', explanation: 'Exit while loop.', vars: { i: '4', out: '1 2 3' } },
      ],
    },
    realLifeExample: 'while: "Keep stirring until sugar dissolves." for: "Send an invite to each guest on this list of 10 names."',
    programmingExample: {
      title: 'while Loop and for Loop with range()',
      pseudocode: 'i = 1\nwhile i <= 3: print(i); i += 1\nfor j in range(1, 4): print(j * 10)',
    },
    pythonLab: {
      code: 'i = 1\nwhile i <= 3:\n    print(i, end=" ")\n    i += 1\nprint()\nfor j in range(1, 4):\n    print(j * 10, end=" ")',
      expectedOutput: '1 2 3 \n10 20 30 ',
      explanation: 'while runs 1..3 via manual counter; for iterates range(1, 4) automatically.',
    },
    examAnswers: {
      twoMark: 'while repeats while a condition is True (indefinite); for iterates over every item in a sequence or range() (definite).',
      threeMark: 'range(start, stop, step) generates numbers from start up to stop-1. Always update the loop variable inside a while loop to avoid an infinite loop.',
      fiveMark: [
        'while Loop: Syntax, flowchart, manual initialization & update.',
        'for Loop: Syntax with sequence or range(start, stop, step).',
        'Comparison Table: Definite vs Indefinite, counter update, infinite-loop risk.',
      ],
      tenMark: [
        'Detailed explanation of while and for loops with flowcharts.',
        'range() function forms: range(n), range(a, b), range(a, b, step).',
        'Comparison Table between while and for.',
        'Examples: Sum of digits (while) and Multiplication table (for).',
      ],
    },
    quickRevision: [
      'range(1, 5) produces 1, 2, 3, 4 (stops BEFORE 5).',
      'while requires manual counter update; for auto-advances.',
    ],
    mcqs: [
      {
        id: 'm3-t6-q1',
        question: 'What values does range(2, 8, 2) generate?',
        options: ['2, 4, 6, 8', '2, 4, 6', '2, 3, 4, 5, 6, 7', '4, 6, 8'],
        correctIndex: 1,
        explanation: 'range(start, stop, step) excludes stop (8), so it yields 2, 4, 6.',
      },
    ],
    outputPrediction: {
      id: 'm3-t6-op',
      prompt: 'Predict the output:',
      code: 'for k in range(5, 0, -2):\n    print(k, end=" ")',
      expectedOutput: '5 3 1 ',
      hint: 'Starts at 5, steps by -2, stops before 0.',
    },
    codingExercise: {
      prompt: 'Use a for loop with range() to print squares of 1, 2, 3, 4 on separate lines.',
      starterCode: '# Print squares of 1 to 4\n',
      expectedOutput: '1\n4\n9\n16',
      solutionCode: 'for n in range(1, 5):\n    print(n * n)',
    },
    voiceScript: {
      english: 'Use a for loop when you know the sequence or count in advance using range. Use a while loop when repetition depends on a condition that changes during execution.',
      hinglish: 'Jab count ya list pehle se pata ho toh for loop aur range() best hai. Jab loop kisi condition ke True rehne tak chalana ho toh while loop use karte hain.',
    },
  },
  {
    id: 'm3-t7',
    moduleId: 'mod3',
    order: 7,
    title: 'break, continue and pass',
    subtitle: 'Loop exit, iteration skip, and null placeholder statements',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'break immediately exits the loop, continue skips the rest of the current pass and jumps to the next iteration, and pass does nothing as a syntax placeholder.',
    examDefinition:
      'break terminates the innermost enclosing loop; continue aborts the current iteration and jumps to the next loop condition/item; pass is a null operation used where syntax requires a statement.',
    diagram: {
      kind: 'pipeline',
      title: 'Loop Control Jump Statements',
      stages: [
        { heading: 'break', detail: 'Terminates the loop immediately and jumps to the line after the loop.', code: 'if i == 4: break' },
        { heading: 'continue', detail: 'Skips remaining lines in this iteration and moves to next item.', code: 'if i == 2: continue' },
        { heading: 'pass', detail: 'Does nothing; placeholder for empty blocks.', code: 'if i == 1: pass' },
      ],
    },
    realLifeExample: 'Searching a book shelf: finding your book and stopping (break), skipping torn pages (continue), or leaving an empty bookmark note "To fill later" (pass).',
    programmingExample: {
      title: 'break and continue in One Loop',
      pseudocode: 'for i in 1..5:\n  if i == 2: continue\n  if i == 4: break\n  print i',
    },
    pythonLab: {
      code: 'for i in range(1, 6):\n    if i == 2:\n        continue\n    if i == 4:\n        break\n    print(i, end=" ")',
      expectedOutput: '1 3 ',
      explanation: 'Skips 2 via continue, prints 1 and 3, then stops at 4 via break.',
    },
    examAnswers: {
      twoMark: 'break exits a loop immediately, continue skips to the next iteration, and pass is a no-op placeholder statement.',
      threeMark: 'break and continue only affect the innermost loop containing them. pass prevents IndentationError when writing stub functions or empty blocks.',
      fiveMark: [
        'break: Terminates loop prematurely.',
        'continue: Skips current pass and re-tests loop.',
        'pass: Null placeholder executing nothing.',
        'Comparison Table + output example.',
      ],
      tenMark: [
        'Detailed explanation and flowcharts of break, continue, and pass.',
        'Comparison Table across effect on loop, control target, and valid contexts.',
        'Loop else clause behavior (else runs only if loop was NOT exited by break).',
        'Worked Python programs for each.',
      ],
    },
    quickRevision: [
      'break = stop loop completely.',
      'continue = skip current turn only.',
      'pass = empty placeholder (does nothing).',
    ],
    mcqs: [
      {
        id: 'm3-t7-q1',
        question: 'Which statement acts as a null placeholder and performs no action?',
        options: ['break', 'continue', 'pass', 'skip'],
        correctIndex: 2,
        explanation: 'pass is Python’s null statement used as a syntactic placeholder.',
      },
    ],
    outputPrediction: {
      id: 'm3-t7-op',
      prompt: 'Predict the output:',
      code: 'for x in [1, 2, 3, 4]:\n    if x == 3:\n        break\n    print(x)',
      expectedOutput: '1\n2',
      hint: 'Loop stops as soon as x equals 3.',
    },
    codingExercise: {
      prompt: 'Loop 1..5, skip 3 using continue, and print the rest on separate lines.',
      starterCode: 'for i in range(1, 6):\n    # skip 3 and print\n',
      expectedOutput: '1\n2\n4\n5',
      solutionCode: 'for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)',
    },
    voiceScript: {
      english: 'Break, continue, and pass are top exam favorites. Remember: break exits the whole loop, continue skips just this turn, and pass does nothing at all.',
      hinglish: 'break, continue aur pass exam ka bahut important topic hai. break loop ko poori tarah rok deta hai, continue sirf current turn skip karta hai, aur pass kuch nahi karta.',
    },
  },
  {
    id: 'm3-t8',
    moduleId: 'mod3',
    order: 8,
    title: 'Return Values and Parameters',
    subtitle: 'Fruitful functions vs void functions using return',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'A fruitful function computes a result and sends it back to the caller using return. A function without return (a void function) implicitly returns None.',
    examDefinition:
      'The return statement terminates function execution and passes a computed value back to the caller; functions returning a meaningful value are fruitful functions, while others are void functions returning None.',
    diagram: {
      kind: 'stack',
      title: 'Fruitful Function Returning Value to Caller',
      steps: [
        {
          stepTitle: '1. Caller invokes add(3, 4)',
          description: 'Arguments 3 and 4 bind to parameters a and b.',
          stack: [
            { fn: '<module>', locals: 'waiting for ans = add(3, 4)', status: 'waiting' },
            { fn: 'add(a, b)', locals: 'a = 3, b = 4', status: 'active' },
          ],
        },
        {
          stepTitle: '2. return a + b executes',
          description: 'add() finishes immediately and hands 7 back to caller.',
          stack: [{ fn: '<module>', locals: 'ans = 7', status: 'returning', returnVal: '7' }],
        },
      ],
    },
    realLifeExample: 'Asking a friend to buy groceries and bring back the change (return value), vs asking them to lock the door (void action).',
    programmingExample: {
      title: 'Fruitful vs Void Function',
      pseudocode: 'def add(a, b): return a + b\nans = add(3, 4)\nprint(ans)',
    },
    pythonLab: {
      code: 'def add(a, b):\n    return a + b\n\ndef log_hi():\n    print("Hi")\n\nans = add(3, 4)\nprint(ans)\nprint(log_hi())',
      expectedOutput: '7\nHi\nNone',
      explanation: 'add returns 7, whereas log_hi has no return statement so it returns None.',
    },
    examAnswers: {
      twoMark: 'return exits a function and sends a value back to the caller. Fruitful functions return a value; void functions implicitly return None.',
      threeMark: 'Any code written after a return statement inside the same block is unreachable (dead code). Returned values can be stored in variables or passed to other expressions.',
      fiveMark: [
        'Fruitful Functions vs Void Functions comparison.',
        'Syntax & behavior of return (immediately exits function).',
        'Implicit return value None when return is omitted.',
        'Python example demonstrating both.',
      ],
      tenMark: [
        'Parameter passing and return mechanism.',
        'Fruitful vs Void functions with call-stack diagram.',
        'Returning multiple values via tuples.',
        'Dead code and incremental development using return.',
      ],
    },
    quickRevision: [
      'return immediately exits the function.',
      'print() displays on screen; return sends data back to code.',
      'No return statement = returns None.',
    ],
    mcqs: [
      {
        id: 'm3-t8-q1',
        question: 'What does a Python function return if it has no return statement?',
        options: ['0', 'False', 'None', 'Error'],
        correctIndex: 2,
        explanation: 'Functions without an explicit return statement automatically return None.',
      },
    ],
    outputPrediction: {
      id: 'm3-t8-op',
      prompt: 'Predict the output:',
      code: 'def mul(x, y):\n    return x * y\nprint(mul(4, 5) + 1)',
      expectedOutput: '21',
      hint: 'mul(4, 5) returns 20, then 20 + 1 = 21.',
    },
    codingExercise: {
      prompt: 'Write a fruitful function area_rect(l, w) that returns l * w, and print area_rect(6, 4).',
      starterCode: '# Define area_rect(l, w) using return\n',
      expectedOutput: '24',
      solutionCode: 'def area_rect(l, w):\n    return l * w\nprint(area_rect(6, 4))',
    },
    voiceScript: {
      english: 'Do not confuse print with return. Print only shows text on screen, whereas return sends a usable value back to the code that called the function.',
      hinglish: 'print aur return mein confuse mat hona! print sirf screen par dikhata hai, jabki return value ko wapas caller ke paas bhejta hai taaki aage use kar sakein.',
    },
  },
  {
    id: 'm3-t9',
    moduleId: 'mod3',
    order: 9,
    title: 'Local and Global Scope',
    subtitle: 'Variable lifetime, LEGB lookup, and global keyword',
    readTimeMin: 5,
    examWeight: '5 Marks',
    simpleExplanation:
      'Local variables exist only inside the function where they are created. Global variables exist outside all functions and are visible throughout the module.',
    examDefinition:
      'Scope defines the region of a program where a variable binding is accessible. Local scope is confined to a function’s execution frame, while global scope spans the entire module (resolved via LEGB: Local, Enclosing, Global, Built-in).',
    diagram: {
      kind: 'memory',
      title: 'Local vs Global Scope Frames',
      stages: [
        {
          label: '1. Global x = 10 defined at module level',
          description: 'x = 10 lives in the Global namespace.',
          pointers: [{ name: 'Global x', targetId: 'g10' }],
          objects: [{ id: 'g10', type: 'Global Frame', value: 'x = 10', highlight: true }],
        },
        {
          label: '2. Inside show(): local x = 5 created',
          description: 'Assigning x = 5 inside show() creates a separate local variable; Global x stays 10.',
          pointers: [
            { name: 'Global x', targetId: 'g10' },
            { name: 'Local x (show)', targetId: 'l5' },
          ],
          objects: [
            { id: 'g10', type: 'Global Frame', value: 'x = 10' },
            { id: 'l5', type: 'Local Frame', value: 'x = 5', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'A hotel room key (local) only works inside your room, while the building entrance pass (global) works throughout the hotel.',
    programmingExample: {
      title: 'Shadowing Global Variable with Local Variable',
      pseudocode: 'x = 10\ndef show(): x = 5; print(x)\nshow()\nprint(x)',
    },
    pythonLab: {
      code: 'x = 10\ndef show():\n    x = 5\n    print("Local:", x)\n\nshow()\nprint("Global:", x)',
      expectedOutput: 'Local: 5\nGlobal: 10',
      explanation: 'Local x = 5 shadows global x only inside show(); global x remains 10.',
    },
    examAnswers: {
      twoMark: 'A local variable is declared inside a function and accessible only there; a global variable is declared outside all functions and accessible across the module.',
      threeMark: 'Python resolves names using the LEGB rule (Local -> Enclosing -> Global -> Built-in). To modify a global variable inside a function, declare global var_name.',
      fiveMark: [
        'Local Scope: Created on function call, destroyed on return.',
        'Global Scope: Persists for program lifetime.',
        'LEGB Lookup Rule explained.',
        'global keyword example showing modification of global variable.',
      ],
      tenMark: [
        'Scope and Lifetime of Variables.',
        'Comparison Table: Local vs Global Variables.',
        'LEGB Resolution Order with nested function diagram.',
        'Examples with and without global keyword.',
      ],
    },
    quickRevision: [
      'LEGB = Local -> Enclosing -> Global -> Built-in.',
      'Local variables are destroyed when the function returns.',
      'Use global x inside a function to modify a global variable.',
    ],
    mcqs: [
      {
        id: 'm3-t9-q1',
        question: 'In Python’s LEGB rule, what does "E" stand for?',
        options: ['External', 'Enclosing', 'Execution', 'Environment'],
        correctIndex: 1,
        explanation: 'LEGB stands for Local, Enclosing (outer nested functions), Global, and Built-in.',
      },
    ],
    outputPrediction: {
      id: 'm3-t9-op',
      prompt: 'Predict the output using global keyword:',
      code: 'count = 1\ndef inc():\n    global count\n    count += 4\ninc()\nprint(count)',
      expectedOutput: '5',
      hint: 'global count lets inc() modify the outer count variable.',
    },
    codingExercise: {
      prompt: 'Create a global score = 10, write a function add_five() using global score to add 5, call it, and print score.',
      starterCode: 'score = 10\n# Write add_five() using global score\n',
      expectedOutput: '15',
      solutionCode: 'score = 10\ndef add_five():\n    global score\n    score += 5\nadd_five()\nprint(score)',
    },
    voiceScript: {
      english: 'Variables made inside a function are local and vanish when the function ends. Variables outside are global. Python looks up names in LEGB order: Local, Enclosing, Global, Built-in.',
      hinglish: 'Function ke andar bana variable Local hota hai aur baahar Global. Python variable dhundhne ke liye LEGB rule follow karta hai: Local, Enclosing, Global, Built-in.',
    },
  },
  {
    id: 'm3-t10',
    moduleId: 'mod3',
    order: 10,
    title: 'Function Composition',
    subtitle: 'Calling one function inside or with the output of another',
    readTimeMin: 3,
    examWeight: '3 Marks',
    simpleExplanation:
      'Function composition means combining small functions by passing the return value of one function directly into another, or calling helper functions inside a parent function.',
    examDefinition:
      'Function composition is the technique of chaining or nesting function calls so that the output produced by an inner function serves as the direct input to an outer function: g(f(x)).',
    diagram: {
      kind: 'pipeline',
      title: 'Composition Flow: double(square(3))',
      stages: [
        { heading: '1. Input x = 3', detail: 'Start with input 3 passed to inner function square().' },
        { heading: '2. square(3) -> 9', detail: 'Inner function returns 9.', code: 'return 3 * 3  # 9' },
        { heading: '3. double(9) -> 18', detail: 'Outer function receives 9 and returns 18.', code: 'return 9 * 2  # 18' },
      ],
    },
    realLifeExample: 'Washing clothes in a washer and feeding the wet clothes directly into a dryer: dry(wash(clothes)).',
    programmingExample: {
      title: 'Composing square() and double()',
      pseudocode: 'PRINT double(square(3))',
    },
    pythonLab: {
      code: 'def square(x):\n    return x * x\n\ndef double(x):\n    return x * 2\n\nprint(double(square(3)))',
      expectedOutput: '18',
      explanation: 'square(3) evaluates first to 9, then double(9) evaluates to 18.',
    },
    examAnswers: {
      twoMark: 'Function composition is calling one function from within another or passing one function’s return value directly as an argument to another: g(f(x)).',
      threeMark: 'Composition encourages clean decomposition: small single-purpose functions are built and combined to solve bigger problems without intermediate clutter.',
      fiveMark: [
        'Definition & mathematical analogy g(f(x)).',
        'Evaluation order: Innermost function evaluates first.',
        'Example: distance/area composition or double(square(3)).',
      ],
      tenMark: [
        'Incremental Development & Function Composition.',
        'Inner-to-outer evaluation trace.',
        'Worked Example: Circle area from center and perimeter point using distance() and area().',
      ],
    },
    quickRevision: [
      'Innermost function runs first: in g(f(x)), f(x) runs before g().',
      'Inner function MUST return a value (fruitful).',
    ],
    mcqs: [
      {
        id: 'm3-t10-q1',
        question: 'In print(double(square(4))), which function runs first?',
        options: ['print', 'double', 'square', 'All simultaneously'],
        correctIndex: 2,
        explanation: 'Arguments are evaluated inside-out, so square(4) runs first.',
      },
    ],
    outputPrediction: {
      id: 'm3-t10-op',
      prompt: 'Predict the output:',
      code: 'def inc(x): return x + 1\ndef sq(x): return x * x\nprint(sq(inc(4)))',
      expectedOutput: '25',
      hint: 'inc(4) = 5, then sq(5) = 25.',
    },
    codingExercise: {
      prompt: 'Define add2(x) returning x+2 and triple(x) returning x*3, then print triple(add2(4)).',
      starterCode: '# Define add2 and triple, print triple(add2(4))\n',
      expectedOutput: '18',
      solutionCode: 'def add2(x):\n    return x + 2\ndef triple(x):\n    return x * 3\nprint(triple(add2(4)))',
    },
    voiceScript: {
      english: 'Function composition means plugging the output of one function straight into another, like double of square of 3. Python always evaluates from the inside out.',
      hinglish: 'Function composition ka matlab ek function ke output ko seedha dusre function mein pass karna, jaise double(square(3)). Python hamesha sabse andar wala function pehle chalata hai.',
    },
  },
  {
    id: 'm3-t11',
    moduleId: 'mod3',
    order: 11,
    title: 'Recursion',
    subtitle: 'Base case, recursive step, and call-stack unwinding',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Recursion is when a function calls itself to break a problem into a smaller version of the same problem, stopping once it hits a base case.',
    examDefinition:
      'Recursion is a programming technique in which a function invokes itself directly or indirectly, consisting of a terminating base case and a recursive case that reduces the input toward the base case.',
    diagram: {
      kind: 'stack',
      title: 'Recursive Call Stack: sum_n(3)',
      steps: [
        {
          stepTitle: '1. Push sum_n(3) -> sum_n(2)',
          description: 'sum_n(3) needs 3 + sum_n(2).',
          stack: [
            { fn: 'sum_n(3)', locals: 'n = 3', status: 'waiting' },
            { fn: 'sum_n(2)', locals: 'n = 2', status: 'active' },
          ],
        },
        {
          stepTitle: '2. Hit Base Case sum_n(1)',
          description: 'n == 1 returns 1 immediately.',
          stack: [
            { fn: 'sum_n(3)', locals: 'n = 3', status: 'waiting' },
            { fn: 'sum_n(2)', locals: 'n = 2', status: 'waiting' },
            { fn: 'sum_n(1)', locals: 'n == 1 -> returns 1', status: 'returning', returnVal: '1' },
          ],
        },
        {
          stepTitle: '3. Unwind to 6',
          description: 'sum_n(2) returns 2+1=3, sum_n(3) returns 3+3=6.',
          stack: [{ fn: 'sum_n(3)', locals: '3 + 3', status: 'returning', returnVal: '6' }],
        },
      ],
    },
    realLifeExample: 'Standing between two facing mirrors or counting down steps from N to 1.',
    programmingExample: {
      title: 'Sum of First N Natural Numbers',
      pseudocode: 'def sum_n(n):\n  if n == 1: return 1\n  return n + sum_n(n - 1)',
    },
    pythonLab: {
      code: 'def sum_n(n):\n    if n <= 1:\n        return n\n    return n + sum_n(n - 1)\n\nprint(sum_n(5))',
      expectedOutput: '15',
      explanation: 'Computes 5 + 4 + 3 + 2 + 1 = 15 recursively.',
    },
    examAnswers: {
      twoMark: 'Recursion is a process where a function calls itself until a stopping condition (base case) is met.',
      threeMark: 'Every valid recursive function requires (1) a Base Case to stop calls and (2) a Recursive Case that moves input closer to the base case.',
      fiveMark: [
        'Base Case & Recursive Case anatomy.',
        'Call Stack execution & unwinding.',
        'Worked Program: Factorial, Sum of N numbers, or Fibonacci.',
      ],
      tenMark: [
        'Definition and Two Pillars of Recursion (Base Case + Recursive Step).',
        'Stack Frame diagram showing push and unwind phases.',
        'Programs: Recursive Factorial, Recursive Fibonacci, and Recursive GCD.',
        'Advantages vs Disadvantages (clean code vs stack overhead / RecursionError).',
      ],
    },
    quickRevision: [
      'Two parts: Base Case + Recursive Step.',
      'Missing base case causes infinite recursion (RecursionError).',
    ],
    mcqs: [
      {
        id: 'm3-t11-q1',
        question: 'Every recursive function must include which essential component to avoid infinite calls?',
        options: ['A for loop', 'A global variable', 'A base case', 'A list'],
        correctIndex: 2,
        explanation: 'The base case stops further recursive self-calls.',
      },
    ],
    outputPrediction: {
      id: 'm3-t11-op',
      prompt: 'Predict the Fibonacci output fib(5):',
      code: 'def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\nprint(fib(5))',
      expectedOutput: '5',
      hint: '0, 1, 1, 2, 3, 5 -> fib(5) is 5.',
    },
    codingExercise: {
      prompt: 'Write recursive function countdown(n) that prints n down to 1, and call countdown(3).',
      starterCode: '# Recursive countdown(n)\n',
      expectedOutput: '3\n2\n1',
      solutionCode: 'def countdown(n):\n    if n <= 0:\n        return\n    print(n)\n    countdown(n - 1)\ncountdown(3)',
    },
    voiceScript: {
      english: 'Recursion has two rules: always include a base case to stop, and make each recursive call move closer to that base case. Stack diagrams earn top marks in 10-mark answers.',
      hinglish: 'Recursion ke 2 rules pakke rakho: pehla ek Base Case jo function ko roke, aur dusra recursive step jo input ko chhota kare. Exam mein stack diagram zaroor banana.',
    },
  },
  {
    id: 'm3-t12',
    moduleId: 'mod3',
    order: 12,
    title: 'String Slices and Immutability',
    subtitle: 'Indexing, s[start:stop:step], and why strings cannot change in place',
    readTimeMin: 5,
    examWeight: '5 Marks',
    simpleExplanation:
      'String slicing extracts substrings using s[start:stop:step]. Strings are immutable, meaning individual characters cannot be modified in place after creation.',
    examDefinition:
      'A string slice is a substring extracted via start:stop:step indexing, and string immutability means a string object cannot be altered in memory once created—any modification produces a new string.',
    diagram: {
      kind: 'slice',
      title: 'Interactive String Index & Slice Explorer',
      label: 's = "Python"',
      items: ['P', 'y', 't', 'h', 'o', 'n'],
      defaultStart: 1,
      defaultStop: 4,
      defaultStep: 1,
      isMutable: false,
    },
    realLifeExample: 'A printed book page: you can photocopy paragraphs (slices) or print a revised edition (new string), but you cannot morph the ink on the original page.',
    programmingExample: {
      title: 'Positive/Negative Slicing & Reversal',
      pseudocode: 's = "Python"\nprint(s[1:4], s[::-1])',
    },
    pythonLab: {
      code: 's = "Python"\nprint(s[1:4])\nprint(s[::-1])\nprint("J" + s[1:])',
      expectedOutput: 'yth\nnohtyP\nJython',
      explanation: 's[1:4] extracts indices 1,2,3; s[::-1] reverses; concatenation builds a new string.',
    },
    examAnswers: {
      twoMark: 'String slicing extracts substrings via s[start:stop:step]. Strings are immutable, so assigning s[0] = "J" raises a TypeError.',
      threeMark: 'Positive indices run 0 to len-1; negative indices run -1 (last char) backward. Slicing stops before stop index.',
      fiveMark: [
        'Index Map diagram (0..5 and -6..-1 for "Python").',
        'Slice syntax s[start:stop:step] with defaults (0, len, 1).',
        'Immutability explanation + TypeError on s[0] = "X".',
        'Workaround: Create a new string using slicing + concatenation.',
      ],
      tenMark: [
        'String Representation, Positive & Negative Indexing.',
        'Complete Slicing cases (s[:3], s[2:], s[::2], s[::-1]).',
        'Immutability proof and how concatenation creates new objects.',
        'Palindrome check using s == s[::-1].',
      ],
    },
    quickRevision: [
      's[start:stop] includes start, EXCLUDES stop.',
      's[::-1] reverses a string.',
      'Strings are immutable: s[0] = "A" fails with TypeError.',
    ],
    mcqs: [
      {
        id: 'm3-t12-q1',
        question: 'What is the output of "Computer"[2:5]?',
        options: ['omp', 'mpu', 'mput', 'ompu'],
        correctIndex: 1,
        explanation: 'Index 2 is m, 3 is p, 4 is u (stop index 5 is excluded).',
      },
    ],
    outputPrediction: {
      id: 'm3-t12-op',
      prompt: 'Predict the output:',
      code: 'word = "madam"\nprint(word == word[::-1])\nprint(word[1:4])',
      expectedOutput: 'True\nada',
      hint: 'word[::-1] reverses "madam".',
    },
    codingExercise: {
      prompt: 'Slice s = "Algorithm" to print "gor" and its reversed string.',
      starterCode: 's = "Algorithm"\n# Print slice "gor" and reversed string\n',
      expectedOutput: 'gor\nmhtiroglA',
      solutionCode: 's = "Algorithm"\nprint(s[2:5])\nprint(s[::-1])',
    },
    voiceScript: {
      english: 'String slicing follows start, stop, step—and remember the stop index is never included. Also, strings are immutable in Python, so you can build a new string, never edit characters in place.',
      hinglish: 'String slicing s[start:stop:step] mein stop index include nahi hota. Aur strings immutable hoti hain, matlab s[0] = "A" karne par TypeError aata hai.',
    },
  },
  {
    id: 'm3-t13',
    moduleId: 'mod3',
    order: 13,
    title: 'String Functions and Methods',
    subtitle: 'len(), upper(), lower(), strip(), split(), replace(), find()',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Python provides built-in functions like len() and string methods like upper(), strip(), split(), replace(), and find() that return new transformed strings.',
    examDefinition:
      'String methods are built-in operations invoked on string objects via dot notation (s.method()) to inspect, search, split, or transform text without mutating the original string.',
    diagram: {
      kind: 'pipeline',
      title: 'Method Chaining on Strings',
      stages: [
        { heading: 'Raw Input', detail: 'Contains leading and trailing spaces.', code: '"  bca python  "' },
        { heading: '.strip()', detail: 'Removes surrounding whitespace.', code: '"bca python"' },
        { heading: '.replace("bca", "it")', detail: 'Replaces substring with new text.', code: '"it python"' },
        { heading: '.upper()', detail: 'Converts all letters to uppercase.', code: '"IT PYTHON"' },
      ],
    },
    realLifeExample: 'Cleaning a user-typed email or name in a signup form by trimming spaces and standardizing capitalization.',
    programmingExample: {
      title: 'Cleaning & Transforming Text',
      pseudocode: 's = "  bca python  "\nprint(len(s.strip()))\nprint(s.strip().replace("bca", "it").upper())',
    },
    pythonLab: {
      code: 's = "  bca python  "\nclean = s.strip()\nprint(len(clean))\nprint(clean.replace("bca", "it").upper())\nprint(clean.split())',
      expectedOutput: "10\nIT PYTHON\n['bca', 'python']",
      explanation: 'strip() trims spaces, replace() swaps text, upper() capitalizes, split() breaks into a list.',
    },
    examAnswers: {
      twoMark: 'Common string methods include upper(), lower(), strip(), split(), replace(old, new), and find(sub); built-in len(s) returns string length.',
      threeMark: 'Because strings are immutable, methods like s.upper() return a brand-new string and leave s unchanged unless reassigned.',
      fiveMark: [
        'len(s): Total character count.',
        'upper() / lower(): Case conversion.',
        'strip(): Removes leading/trailing whitespace.',
        'split(sep): Splits string into a list of words.',
        'replace(old, new) & find(sub): Substitution and index search (-1 if missing).',
      ],
      tenMark: [
        'Built-in String Functions vs String Methods.',
        'Table of 8 Essential String Methods with syntax, description, and Python example.',
        'split() and join() workflow.',
        'Program counting words and vowels in a sentence.',
      ],
    },
    quickRevision: [
      'find() returns -1 if substring is not found.',
      'split() converts string -> list; join() converts list -> string.',
      'Methods return new strings; original string stays unchanged.',
    ],
    mcqs: [
      {
        id: 'm3-t13-q1',
        question: 'What does "hello".find("z") return?',
        options: ['0', '-1', 'None', 'ValueError'],
        correctIndex: 1,
        explanation: 'find() returns -1 when the substring is not present.',
      },
    ],
    outputPrediction: {
      id: 'm3-t13-op',
      prompt: 'Predict the output:',
      code: 'txt = "a-b-c"\nparts = txt.split("-")\nprint(parts)\nprint(":".join(parts))',
      expectedOutput: "['a', 'b', 'c']\na:b:c",
      hint: 'split("-") breaks on hyphens; ":".join joins with colons.',
    },
    codingExercise: {
      prompt: 'Trim "  hello world  ", convert to uppercase, and print both its length and uppercase string.',
      starterCode: 'text = "  hello world  "\n# Strip, print len, print upper\n',
      expectedOutput: '11\nHELLO WORLD',
      solutionCode: 'text = "  hello world  "\nclean = text.strip()\nprint(len(clean))\nprint(clean.upper())',
    },
    voiceScript: {
      english: 'For 5 and 10-mark exam questions, memorize at least six string methods with examples: upper, lower, strip, split, replace, and find. Remember find returns minus one if missing.',
      hinglish: 'Exam mein 6 string methods examples ke saath zaroor yaad rakhna: upper, lower, strip, split, replace, aur find. Yaad rakho find() na milne par -1 deta hai.',
    },
  },
  {
    id: 'm3-t14',
    moduleId: 'mod3',
    order: 14,
    title: 'String Module',
    subtitle: 'Ready-made character constants in the string module',
    readTimeMin: 3,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'Python’s built-in string module provides ready-to-use character sets such as digits, ascii_lowercase, ascii_uppercase, ascii_letters, and punctuation.',
    examDefinition:
      'The string module is a standard library module providing predefined ASCII character constants and formatting helpers for character classification and validation.',
    diagram: {
      kind: 'pipeline',
      title: 'Constants Inside import string',
      stages: [
        { heading: 'string.digits', detail: 'All decimal digit characters.', code: "'0123456789'" },
        { heading: 'string.ascii_lowercase', detail: '26 lowercase English letters.', code: "'abcdefghijklmnopqrstuvwxyz'" },
        { heading: 'string.ascii_uppercase', detail: '26 uppercase English letters.', code: "'ABCDEFGHIJKLMNOPQRSTUVWXYZ'" },
        { heading: 'string.punctuation', detail: 'Standard ASCII punctuation symbols.', code: "'!\"#$%&...'" },
      ],
    },
    realLifeExample: 'Checking if a new password contains at least one digit and one punctuation symbol without typing out every character manually.',
    programmingExample: {
      title: 'Validating Characters with string Constants',
      pseudocode: 'import string\nprint(string.digits)\nprint("A" in string.ascii_uppercase)',
    },
    pythonLab: {
      code: 'import string\nprint(string.digits)\nprint("A" in string.ascii_uppercase)\nprint("7" in string.digits)',
      expectedOutput: '0123456789\nTrue\nTrue',
      explanation: 'Uses membership (in) against string module constants.',
    },
    examAnswers: {
      twoMark: 'The string module supplies predefined character constants such as string.digits, string.ascii_letters, string.ascii_lowercase, string.ascii_uppercase, and string.punctuation.',
      threeMark: 'Using import string simplifies password validation, character counting, and filtering without hardcoding long alphabet strings.',
      fiveMark: [
        'Importing the string module.',
        'List 5 key constants with their exact values.',
        'Example program counting uppercase letters and digits in a string.',
      ],
      tenMark: [
        'Overview of Python string module vs str methods.',
        'Complete list of string constants.',
        'Practical validation program using in operator with string.digits and string.ascii_uppercase.',
      ],
    },
    quickRevision: [
      'import string gives digits, ascii_letters, punctuation.',
      'Combine with the in operator for clean character checks.',
    ],
    mcqs: [
      {
        id: 'm3-t14-q1',
        question: 'Which constant in the string module equals "0123456789"?',
        options: ['string.numbers', 'string.digits', 'string.ints', 'string.numeric'],
        correctIndex: 1,
        explanation: 'string.digits holds "0123456789".',
      },
    ],
    outputPrediction: {
      id: 'm3-t14-op',
      prompt: 'Predict the output:',
      code: 'import string\nprint(len(string.digits))\nprint("z" in string.ascii_lowercase)',
      expectedOutput: '10\nTrue',
      hint: 'There are 10 digits 0..9 and z is lowercase.',
    },
    codingExercise: {
      prompt: 'Import string and count how many digits appear in "BCA2026".',
      starterCode: 'import string\ncode = "BCA2026"\n# Count digits using string.digits\n',
      expectedOutput: '4',
      solutionCode: 'import string\ncode = "BCA2026"\ncount = 0\nfor ch in code:\n    if ch in string.digits:\n        count += 1\nprint(count)',
    },
    voiceScript: {
      english: 'The string module gives you prebuilt character sets like string dot digits and string dot ascii underscore uppercase, making character validation clean and bug-free.',
      hinglish: 'string module mein ready-made constants milte hain jaise string.digits aur string.ascii_uppercase, jinse password ya character validation aasaan ho jaata hai.',
    },
  },
  {
    id: 'm3-t15',
    moduleId: 'mod3',
    order: 15,
    title: 'Lists as Arrays',
    subtitle: 'Indexed mutable sequences for array-like operations',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Python uses lists ([]) as flexible, zero-indexed arrays that store ordered items, allow O(1) index access, and can grow or shrink dynamically.',
    examDefinition:
      'In Python, a list serves as a dynamic, zero-indexed, mutable array capable of storing homogeneous or heterogeneous elements with direct index access and in-place updates.',
    diagram: {
      kind: 'slice',
      title: 'Zero-Indexed Array Layout of arr = [10, 20, 30, 40]',
      label: 'arr = [10, 20, 30, 40]',
      items: ['10', '20', '30', '40'],
      defaultStart: 0,
      defaultStop: 3,
      defaultStep: 1,
      isMutable: true,
    },
    realLifeExample: 'Numbered lockers in a hallway (0, 1, 2...): you can jump straight to locker #1 and replace what is inside.',
    programmingExample: {
      title: 'Indexing and In-Place Update',
      pseudocode: 'arr = [10, 20, 30]\narr[1] = 25\nprint(arr, arr[-1])',
    },
    pythonLab: {
      code: 'arr = [10, 20, 30]\narr[1] = 25\nprint(arr)\nprint("Last:", arr[-1])',
      expectedOutput: '[10, 25, 30]\nLast: 30',
      explanation: 'Lists are mutable, so arr[1] = 25 updates index 1 in place; -1 reads the last item.',
    },
    examAnswers: {
      twoMark: 'Python lists act as dynamic zero-indexed arrays supporting random access (arr[i]), negative indexing (arr[-1]), and in-place modification.',
      threeMark: 'Unlike fixed-size static arrays in C, Python lists resize dynamically and can hold mixed types if needed.',
      fiveMark: [
        'Zero-based indexing (0 to len-1) and negative indexing (-1 to -len).',
        'Mutability: updating elements via arr[i] = new_val.',
        'Comparison: Python List vs Static C Array.',
        'Array traversal and linear search example.',
      ],
      tenMark: [
        'Lists as Dynamic Arrays in Python.',
        'Memory indexing diagram (positive and negative indices).',
        'Comparison with C/Java static arrays and Python array module.',
        'Linear Search & Sum/Average of array elements.',
      ],
    },
    quickRevision: [
      'First element is index 0; last element is index -1.',
      'Lists are mutable (unlike strings).',
      'Lists resize automatically.',
    ],
    mcqs: [
      {
        id: 'm3-t15-q1',
        question: 'If items = [4, 5, 6], what is items[-1]?',
        options: ['4', '5', '6', 'IndexError'],
        correctIndex: 2,
        explanation: 'Index -1 always refers to the last element in a sequence.',
      },
    ],
    outputPrediction: {
      id: 'm3-t15-op',
      prompt: 'Predict the output:',
      code: 'items = [4, 5, 6]\nitems[1] = 50\nprint(items)',
      expectedOutput: '[4, 50, 6]',
      hint: 'Index 1 (second element) is replaced with 50.',
    },
    codingExercise: {
      prompt: 'Create nums = [10, 20, 30, 40], change the last element to 99, and print nums.',
      starterCode: 'nums = [10, 20, 30, 40]\n# Update last element to 99 and print\n',
      expectedOutput: '[10, 20, 30, 99]',
      solutionCode: 'nums = [10, 20, 30, 40]\nnums[-1] = 99\nprint(nums)',
    },
    voiceScript: {
      english: 'Python lists work like super-powered arrays: zero-indexed from the left, negative-indexed from the right, mutable in place, and dynamically resizable.',
      hinglish: 'Python mein lists dynamic arrays ki tarah kaam karti hain: left se 0-indexed, right se -1, aur aap index se value directly update kar sakte hain.',
    },
  },
];
