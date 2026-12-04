import type { Topic } from '../types/syllabus';

export const module2Topics: Topic[] = [
  {
    id: 'm2-t1',
    moduleId: 'mod2',
    order: 1,
    title: 'Python Interpreter and Interactive Mode',
    subtitle: 'Interactive prompt vs saved script execution',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'The Python interpreter translates and executes Python code line by line. Interactive mode runs single commands immediately at >>>, while Script mode runs saved .py files.',
    examDefinition:
      'The Python interpreter is a program that reads, compiles into bytecode, and executes Python instructions on the Python Virtual Machine (PVM) in either Interactive mode or Script mode.',
    diagram: {
      kind: 'pipeline',
      title: 'How the Python Interpreter Executes Code',
      stages: [
        { heading: '1. Source Code', detail: 'Written at >>> prompt (Interactive) or saved in app.py (Script).' },
        { heading: '2. Bytecode (.pyc)', detail: 'Interpreter compiles source into platform-independent bytecode.' },
        { heading: '3. Python Virtual Machine', detail: 'PVM executes bytecode instructions one by one.' },
        { heading: '4. Output', detail: 'Result appears immediately on standard output.', code: 'Running script mode' },
      ],
    },
    realLifeExample: 'Interactive mode is like asking a calculator one sum at a time; Script mode is like writing a full formula sheet and running all calculations together.',
    programmingExample: {
      title: 'Interactive vs Script Output',
      pseudocode: '# Interactive: >>> 5 + 3  (outputs 8)\n# Script: print("Running script mode")',
    },
    pythonLab: {
      code: '# Script mode example\nprint("Running script mode")\nprint(5 + 3)',
      expectedOutput: 'Running script mode\n8',
      explanation: 'In script mode, print() displays results to stdout.',
    },
    examAnswers: {
      twoMark: 'Interactive mode executes single expressions immediately at the >>> prompt; Script mode executes a saved .py source file from top to bottom.',
      threeMark: 'Python compiles source code into bytecode and runs it on the Python Virtual Machine (PVM). Interactive mode suits quick testing; Script mode suits complete programs.',
      fiveMark: [
        'Interactive Mode: Uses >>> prompt, displays expression values automatically, does not save code.',
        'Script Mode: Uses .py files, requires print() to show values, reusable and editable.',
        'Execution Pipeline: Source (.py) -> Bytecode -> PVM -> Output.',
      ],
      tenMark: [
        'Architecture of Python Interpreter (Parser, Bytecode Compiler, PVM).',
        'Detailed comparison table between Interactive Mode and Script Mode.',
        'Steps to write and execute a Python script.',
        'Sample interactive session and script program.',
      ],
    },
    quickRevision: [
      '>>> is the Python interactive prompt.',
      'Script files end with .py extension.',
      'Interactive mode is great for quick tests; Script mode for saving programs.',
    ],
    mcqs: [
      {
        id: 'm2-t1-q1',
        question: 'Which prompt symbol indicates Python Interactive Mode?',
        options: ['$', '>>>', '##', '-->'],
        correctIndex: 1,
        explanation: 'The triple chevron >>> indicates Python is waiting in interactive mode.',
      },
    ],
    outputPrediction: {
      id: 'm2-t1-op',
      prompt: 'Predict the script output:',
      code: 'print("Python")\nprint(10 + 5)',
      expectedOutput: 'Python\n15',
      hint: 'Each print() outputs on a new line.',
    },
    codingExercise: {
      prompt: 'Write a script that prints "Hello Python" on the first line and 25 on the second.',
      starterCode: '# Print Hello Python and 25\n',
      expectedOutput: 'Hello Python\n25',
      solutionCode: 'print("Hello Python")\nprint(25)',
    },
    voiceScript: {
      english: 'Python has two execution modes: Interactive mode with the triple-arrow prompt for quick single-line checks, and Script mode where you save code in a dot-py file and run the whole program.',
      hinglish: 'Python mein code chalane ke 2 tarike hain: Interactive mode jisme >>> prompt par turant answer milta hai, aur Script mode jisme .py file save karke poora program run karte hain.',
    },
  },
  {
    id: 'm2-t2',
    moduleId: 'mod2',
    order: 2,
    title: 'Values and Data Types',
    subtitle: 'int, float, str, bool, list, tuple, and dict',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'A value is a basic piece of data such as 10 or "BCA". Every value has a data type (int, float, str, bool) that determines what operations can be done on it.',
    examDefinition:
      'A value is a fundamental unit of data manipulated by a program, and a data type classifies values into categories (numeric, boolean, sequence, mapping) that define memory layout and valid operations.',
    diagram: {
      kind: 'pipeline',
      title: 'Core Python Data Types & type()',
      stages: [
        { heading: 'Numeric', detail: 'int (10), float (3.5), complex (2+3j) for mathematical values.', code: 'type(10) -> <class \'int\'>' },
        { heading: 'Boolean', detail: 'bool represents truth values True and False.', code: 'type(True) -> <class \'bool\'>' },
        { heading: 'Sequence', detail: 'str ("BCA"), list ([1, 2]), tuple ((1, 2)) store ordered items.', code: 'type("BCA") -> <class \'str\'>' },
        { heading: 'Mapping', detail: 'dict ({"a": 1}) stores key-value pairs.', code: 'type({"a": 1}) -> <class \'dict\'>' },
      ],
    },
    realLifeExample: 'Just as forms have fields for Age (whole number), Price (decimal), Name (text), and Agreed (Yes/No), Python uses int, float, str, and bool.',
    programmingExample: {
      title: 'Inspecting Types with type()',
      pseudocode: 'PRINT type(10), type(3.5), type("BCA"), type(True)',
    },
    pythonLab: {
      code: 'print(type(10))\nprint(type(3.5))\nprint(type("BCA"))\nprint(type(True))',
      expectedOutput: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
      explanation: 'Built-in type() returns the exact class of each value.',
    },
    examAnswers: {
      twoMark: 'A value is a basic unit of data (e.g., 10, "Hi"). Data type specifies the kind of value, such as int, float, str, or bool.',
      threeMark: 'Python is dynamically typed: type() inspects a value’s class at runtime. Major built-in types include Numeric (int, float), Boolean (bool), Sequence (str, list, tuple), and Mapping (dict).',
      fiveMark: [
        'int: Whole numbers without decimals (e.g., 10, -4).',
        'float: Decimal/floating-point numbers (e.g., 3.14).',
        'str: Ordered sequence of characters in quotes.',
        'bool: Logical True or False.',
        'list / tuple / dict: Compound collection types.',
      ],
      tenMark: [
        'Definition of Value and Dynamic Typing in Python.',
        'Classification tree of Python built-in data types (Numeric, Boolean, Sequence, Set, Mapping).',
        'Mutable vs Immutable types distinction.',
        'Type conversion (int(), float(), str()) and type() examples.',
      ],
    },
    quickRevision: [
      'type(x) tells you the data type of x.',
      'True and False must start with capital letters.',
      'Python is dynamically typed (no need to declare int x).',
    ],
    mcqs: [
      {
        id: 'm2-t2-q1',
        question: 'What does type(3.5) return in Python?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'double'>"],
        correctIndex: 1,
        explanation: 'Numbers with decimal points are represented as float in Python.',
      },
    ],
    outputPrediction: {
      id: 'm2-t2-op',
      prompt: 'Predict the output:',
      code: 'print(type(42))\nprint(type("42"))',
      expectedOutput: "<class 'int'>\n<class 'str'>",
      hint: 'Quotes turn 42 into a string.',
    },
    codingExercise: {
      prompt: 'Print the type of False and the integer conversion of "15".',
      starterCode: '# Print type(False) and int("15")\n',
      expectedOutput: "<class 'bool'>\n15",
      solutionCode: 'print(type(False))\nprint(int("15"))',
    },
    voiceScript: {
      english: 'Values are raw data like 10 or "BCA", and data types classify them into int, float, string, boolean, list, tuple, or dictionary. Use the type function anytime to check a value.',
      hinglish: 'Value matlab data jaise 10 ya "BCA", aur Data Type batata hai ki woh int hai, float hai, string hai, ya boolean. Check karne ke liye type() function use hota hai.',
    },
  },
  {
    id: 'm2-t3',
    moduleId: 'mod2',
    order: 3,
    title: 'Variables and Expressions',
    subtitle: 'Naming rules, references, and evaluating expressions',
    readTimeMin: 4,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'A variable is a named label pointing to a value in memory. An expression combines values, variables, and operators to compute a new value.',
    examDefinition:
      'A variable is a symbolic identifier bound to an object in memory, and an expression is a valid combination of literals, variables, and operators that evaluates to a single value.',
    diagram: {
      kind: 'memory',
      title: 'Variable Binding & Expression Evaluation',
      stages: [
        {
          label: '1. x = 10',
          description: 'Variable x binds to integer object 10.',
          pointers: [{ name: 'x', targetId: 'v1' }],
          objects: [{ id: 'v1', type: 'int', value: '10', highlight: true }],
        },
        {
          label: '2. result = x * 2 + 5',
          description: 'Expression x * 2 + 5 evaluates to 25 and binds to result.',
          pointers: [
            { name: 'x', targetId: 'v1' },
            { name: 'result', targetId: 'v2' },
          ],
          objects: [
            { id: 'v1', type: 'int', value: '10' },
            { id: 'v2', type: 'int', value: '25', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'A labeled jar in a kitchen: the sticker is the variable name, and the sugar inside is the value.',
    programmingExample: {
      title: 'Evaluating an Arithmetic Expression',
      pseudocode: 'x = 10\nresult = x * 2 + 5\nPRINT result',
    },
    pythonLab: {
      code: 'x = 10\nresult = x * 2 + 5\nprint(result)',
      expectedOutput: '25',
      explanation: 'Evaluates 10 * 2 + 5 = 25 and prints it.',
    },
    examAnswers: {
      twoMark: 'A variable is a named reference to a value in memory. An expression combines variables, values, and operators to produce a result.',
      threeMark: 'Valid Python variable names must start with a letter or underscore (_), contain only letters, digits, or underscores, cannot be keywords, and are case-sensitive.',
      fiveMark: [
        'Variable Definition & Dynamic Binding.',
        'Identifier Naming Rules: Start with A-Z, a-z, or _; no spaces; no special symbols; no reserved keywords (if, for, class).',
        'Case Sensitivity: age and Age are distinct variables.',
        'Expressions: Combinations of operands and operators that yield a value.',
      ],
      tenMark: [
        'Variables in Python: Reference model vs box model.',
        'Complete rules for valid vs invalid identifiers with 5 examples of each.',
        'Reserved Keywords in Python.',
        'Types of Expressions (Arithmetic, Relational, Logical) with Python code.',
      ],
    },
    quickRevision: [
      'Variable names cannot start with a digit (1name is invalid).',
      'Reserved words like class, def, if cannot be variable names.',
      'An expression always evaluates to a single value.',
    ],
    mcqs: [
      {
        id: 'm2-t3-q1',
        question: 'Which of the following is a valid Python variable name?',
        options: ['2total', 'total-marks', '_total_marks', 'for'],
        correctIndex: 2,
        explanation: '_total_marks starts with an underscore and contains only letters and underscores.',
      },
    ],
    outputPrediction: {
      id: 'm2-t3-op',
      prompt: 'Predict the evaluated output:',
      code: 'a = 4\nb = 3\nprint(a * b + 2)',
      expectedOutput: '14',
      hint: '4 * 3 = 12, plus 2 = 14.',
    },
    codingExercise: {
      prompt: 'Create length = 8 and width = 5, compute area = length * width, and print area.',
      starterCode: 'length = 8\nwidth = 5\n# Compute and print area\n',
      expectedOutput: '40',
      solutionCode: 'length = 8\nwidth = 5\narea = length * width\nprint(area)',
    },
    voiceScript: {
      english: 'Variables are names pointing to values in memory. Remember the naming rules for exams: start with a letter or underscore, never start with a number, no spaces, and never use reserved keywords.',
      hinglish: 'Variable matlab memory mein value ka naam. Naming rules: letter ya underscore se start karo, digit se nahi, spaces allowed nahi, aur Python keywords jaise if/for use mat karo.',
    },
  },
  {
    id: 'm2-t4',
    moduleId: 'mod2',
    order: 4,
    title: 'Statements',
    subtitle: 'Executable instructions vs value-producing expressions',
    readTimeMin: 3,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'A statement is a complete unit of code that Python executes to perform an action (such as assigning a variable or printing). Unlike expressions, statements do not return a value.',
    examDefinition:
      'A statement is a syntactic unit of Python code representing an executable command or action performed by the interpreter, such as assignment, import, conditional, or print statements.',
    diagram: {
      kind: 'pipeline',
      title: 'Expression vs Statement',
      stages: [
        { heading: 'Expression', detail: 'Evaluates to a value (e.g. 2 + 3 produces 5).', code: '2 + 3' },
        { heading: 'Assignment Statement', detail: 'Performs action of binding a name to a value.', code: 'name = "Python"' },
        { heading: 'Print Statement', detail: 'Performs action of writing output to console.', code: 'print(name)' },
      ],
    },
    realLifeExample: 'An expression is asking "What is 5 plus 3?" (answer: 8). A statement is giving a command: "Write 8 on the board."',
    programmingExample: {
      title: 'Assignment and Print Statements',
      pseudocode: 'name = "Python"\nPRINT name',
    },
    pythonLab: {
      code: 'name = "Python"\ncourse = "BCA-IT"\nprint(name, course)',
      expectedOutput: 'Python BCA-IT',
      explanation: 'Two assignment statements store strings, then a print statement displays them.',
    },
    examAnswers: {
      twoMark: 'A statement is an executable unit of Python code that performs an action (e.g., x = 5, print(x), import math), whereas an expression evaluates to a value.',
      threeMark: 'Key types of statements include Assignment (=), Print/Call, Import, Conditional (if), Loop (for/while), and Return statements. Statements cause state changes or side effects.',
      fiveMark: [
        'Definition of Statement vs Expression.',
        'Categories: Simple statements (assignment, return, pass, break) and Compound statements (if, while, for, def).',
        'Interactive behavior: Expressions display values at >>>; assignment statements produce no immediate output.',
      ],
      tenMark: [
        'Statement Definition and Role in Python.',
        'Comparison Table: Expression vs Statement.',
        'Simple Statements vs Compound Statements (header + colon + indented suite).',
        'Multi-line statements and examples.',
      ],
    },
    quickRevision: [
      'Expression produces a value; Statement performs an action.',
      'Simple statements fit on one line; Compound statements have a header and indented body.',
    ],
    mcqs: [
      {
        id: 'm2-t4-q1',
        question: 'Which of the following is an assignment statement rather than a pure expression?',
        options: ['5 + 3', 'x * 2', 'x = 10', '"hello"'],
        correctIndex: 2,
        explanation: 'x = 10 performs the action of binding variable x to 10.',
      },
    ],
    outputPrediction: {
      id: 'm2-t4-op',
      prompt: 'Predict the output:',
      code: 'msg = "Exam Ready"\nprint(msg)',
      expectedOutput: 'Exam Ready',
      hint: 'Assignment binds msg, print displays it.',
    },
    codingExercise: {
      prompt: 'Assign "Module II" to topic and print it.',
      starterCode: '# Assign and print topic\n',
      expectedOutput: 'Module II',
      solutionCode: 'topic = "Module II"\nprint(topic)',
    },
    voiceScript: {
      english: 'Keep this exam distinction crystal clear: an expression evaluates to a value like 2 plus 3, while a statement executes an action like x equals 5 or print x.',
      hinglish: 'Exam ke liye difference clear rakho: Expression ek value calculate karta hai jaise 2 + 3, jabki Statement ek action perform karta hai jaise x = 5 ya print(x).',
    },
  },
  {
    id: 'm2-t5',
    moduleId: 'mod2',
    order: 5,
    title: 'Tuple Assignment',
    subtitle: 'Assigning multiple variables and swapping in one line',
    readTimeMin: 4,
    examWeight: '2 / 3 Marks',
    simpleExplanation:
      'Tuple assignment lets you assign values to multiple variables on a single line, making variable swapping possible without a temporary variable.',
    examDefinition:
      'Tuple assignment (tuple unpacking) is a Python feature allowing a tuple of target variables on the left side of = to receive corresponding elements from a sequence on the right side in a single statement.',
    diagram: {
      kind: 'memory',
      title: 'Tuple Swap Without Temporary Variable',
      stages: [
        {
          label: '1. a, b = 5, 10',
          description: 'a points to 5 and b points to 10.',
          pointers: [
            { name: 'a', targetId: 'n5' },
            { name: 'b', targetId: 'n10' },
          ],
          objects: [
            { id: 'n5', type: 'int', value: '5', highlight: true },
            { id: 'n10', type: 'int', value: '10', highlight: true },
          ],
        },
        {
          label: '2. Evaluate right side (b, a) -> (10, 5)',
          description: 'Python first evaluates the right-hand tuple (10, 5) before rebinding.',
          pointers: [
            { name: 'a', targetId: 'n10' },
            { name: 'b', targetId: 'n5' },
          ],
          objects: [
            { id: 'n5', type: 'int', value: '5', highlight: true },
            { id: 'n10', type: 'int', value: '10', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'Two people trading seats simultaneously instead of needing a third empty chair.',
    programmingExample: {
      title: 'Swap Two Variables Without Temp',
      pseudocode: 'a, b = 5, 10\na, b = b, a\nPRINT a, b',
    },
    pythonLab: {
      code: 'a, b = 5, 10\na, b = b, a\nprint(a, b)',
      expectedOutput: '10 5',
      explanation: 'Right side (b, a) evaluates to (10, 5) and unpacks into a and b.',
    },
    examAnswers: {
      twoMark: 'Tuple assignment assigns multiple values to multiple variables simultaneously, e.g., a, b = b, a swaps two variables without a temporary variable.',
      threeMark: 'The number of variables on the left must match the number of values on the right, otherwise Python raises a ValueError. Right-side expressions evaluate completely before assignment.',
      fiveMark: [
        'Syntax: var1, var2 = val1, val2.',
        'Simultaneous Swapping: a, b = b, a avoids needing temp.',
        'Unpacking Sequences: Works with tuples, lists, and strings.',
        'Mismatch Rule: Unequal counts trigger ValueError.',
      ],
      tenMark: [
        'Concept of Packing and Unpacking in Tuple Assignment.',
        'Internal evaluation order (RHS tuple created first, then bound to LHS).',
        'Use Cases: Swapping variables, splitting email/strings, receiving multiple return values.',
        'Python examples + error case demonstration.',
      ],
    },
    quickRevision: [
      'a, b = b, a swaps a and b in one line.',
      'RHS evaluates completely before LHS variables change.',
      'Counts on both sides must match.',
    ],
    mcqs: [
      {
        id: 'm2-t5-q1',
        question: 'What is the result of x, y = 1, 2; x, y = y, x + y?',
        options: ['x=2, y=3', 'x=2, y=4', 'x=1, y=3', 'Error'],
        correctIndex: 0,
        explanation: 'RHS evaluates to (2, 1+2) = (2, 3), so x becomes 2 and y becomes 3.',
      },
    ],
    outputPrediction: {
      id: 'm2-t5-op',
      prompt: 'Predict the output:',
      code: 'p, q, r = 10, 20, 30\np, r = r, p\nprint(p, q, r)',
      expectedOutput: '30 20 10',
      hint: 'p and r swap; q stays 20.',
    },
    codingExercise: {
      prompt: 'Use tuple assignment to swap x = 100 and y = 200 and print x, y.',
      starterCode: 'x, y = 100, 200\n# Swap in one line and print\n',
      expectedOutput: '200 100',
      solutionCode: 'x, y = 100, 200\nx, y = y, x\nprint(x, y)',
    },
    voiceScript: {
      english: 'Tuple assignment lets you assign or swap multiple variables at once. Writing a comma b equals b comma a swaps their values cleanly without a temporary variable.',
      hinglish: 'Tuple assignment se aap ek hi line mein multiple variables assign ya swap kar sakte hain. Jaise a, b = b, a likhne se bina temp variable ke swap ho jaata hai.',
    },
  },
  {
    id: 'm2-t6',
    moduleId: 'mod2',
    order: 6,
    title: 'Operator Precedence',
    subtitle: 'PEMDAS evaluation order and associativity rules',
    readTimeMin: 5,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Operator precedence decides which operation runs first in an expression with multiple operators, following PEMDAS: Parentheses, Exponents, Multiply/Divide, Add/Subtract.',
    examDefinition:
      'Operator precedence defines the hierarchy of operator evaluation in compound expressions, while associativity determines evaluation direction (left-to-right or right-to-left) for operators of equal precedence.',
    diagram: {
      kind: 'pipeline',
      title: 'Step-by-Step Evaluation of 2 + 3 * 4 ** 2',
      stages: [
        { heading: '1. Exponent (**)', detail: 'Highest arithmetic priority (after parentheses): 4 ** 2 = 16.', code: '2 + 3 * 16' },
        { heading: '2. Multiplication (*)', detail: 'Next priority: 3 * 16 = 48.', code: '2 + 48' },
        { heading: '3. Addition (+)', detail: 'Lowest among arithmetic: 2 + 48 = 50.', code: '50' },
      ],
    },
    realLifeExample: 'In a checkout bill with 2 items of ₹50 plus a ₹10 bag, you multiply 2×50 first before adding ₹10.',
    programmingExample: {
      title: 'PEMDAS Order Trace',
      traceTable: {
        headers: ['Step', 'Rule Applied', 'Expression State'],
        rows: [
          ['Start', '-', '2 + 3 * 4 ** 2'],
          ['1', 'Exponent (**)', '2 + 3 * 16'],
          ['2', 'Multiply (*)', '2 + 48'],
          ['3', 'Add (+)', '50'],
        ],
      },
    },
    pythonLab: {
      code: 'print(2 + 3 * 4 ** 2)\nprint((2 + 3) * 4)\nprint(15 // 4, 15 % 4)',
      expectedOutput: '50\n20\n3 3',
      explanation: '** runs before *, parentheses override default order, // is floor division, % is remainder.',
    },
    examAnswers: {
      twoMark: 'Operator precedence specifies evaluation priority in expressions (PEMDAS: (), **, *, /, //, %, +, -, relational, not, and, or).',
      threeMark: 'Parentheses () have highest precedence; ** is right-associative (2**3**2 = 2**9 = 512); *, /, //, % share equal precedence evaluated left-to-right.',
      fiveMark: [
        '1. Parentheses () — Highest',
        '2. Exponentiation ** (Right-to-left)',
        '3. Unary +x, -x',
        '4. Multiplication/Division: *, /, //, % (Left-to-right)',
        '5. Addition/Subtraction: +, -',
        '6. Relational (<, >, ==) then Logical (not -> and -> or).',
      ],
      tenMark: [
        'Complete Python Operator Precedence Table from highest to lowest.',
        'Associativity rule: Left-to-right vs Right-to-left (**).',
        'Difference between / (float division), // (floor division), and % (modulus).',
        '3 worked expression trace examples.',
      ],
    },
    quickRevision: [
      'PEMDAS: () -> ** -> */ // % -> + - -> Comparisons -> not -> and -> or.',
      '** is right-to-left: 2 ** 3 ** 2 = 512.',
      '// gives integer quotient; % gives remainder.',
    ],
    mcqs: [
      {
        id: 'm2-t6-q1',
        question: 'What is the output of print(2 ** 3 ** 2)?',
        options: ['64', '512', '12', '36'],
        correctIndex: 1,
        explanation: '** is right-associative: 3 ** 2 = 9, then 2 ** 9 = 512.',
      },
      {
        id: 'm2-t6-q2',
        question: 'Which operator has higher precedence than multiplication (*)?',
        options: ['+', '==', '**', 'and'],
        correctIndex: 2,
        explanation: 'Exponentiation (**) executes before multiplication (*).',
      },
    ],
    outputPrediction: {
      id: 'm2-t6-op',
      prompt: 'Predict the output:',
      code: 'print(10 - 2 * 3 + 4)',
      expectedOutput: '8',
      hint: 'Multiply first (2*3=6), then left-to-right: 10 - 6 + 4 = 8.',
    },
    codingExercise: {
      prompt: 'Use parentheses so 4 + 6 is multiplied by 3 to print 30.',
      starterCode: '# Add parentheses to print 30\nprint(4 + 6 * 3)',
      expectedOutput: '30',
      solutionCode: 'print((4 + 6) * 3)',
    },
    voiceScript: {
      english: 'Operator precedence follows PEMDAS: Parentheses first, then Exponents, then Multiply and Divide, then Add and Subtract. Remember that exponentiation evaluates from right to left!',
      hinglish: 'Operator precedence PEMDAS follow karta hai: pehle Parentheses, phir Power **, phir Multiply/Divide, phir Add/Subtract. Yaad rakhna ** right-to-left solve hota hai.',
    },
  },
  {
    id: 'm2-t7',
    moduleId: 'mod2',
    order: 7,
    title: 'Comments',
    subtitle: 'Documenting code with # and docstrings',
    readTimeMin: 3,
    examWeight: '2 Marks',
    simpleExplanation:
      'Comments are human-readable notes inside Python code that are completely ignored by the interpreter during execution.',
    examDefinition:
      'Comments are non-executable explanatory annotations written inside source code (using # for single-line comments or triple-quoted docstrings for multi-line documentation) to improve readability and maintenance.',
    diagram: {
      kind: 'pipeline',
      title: 'How Python Handles Comments',
      stages: [
        { heading: 'Single-Line (#)', detail: 'Everything after # on that line is ignored.', code: '# Calculate area' },
        { heading: 'Inline Comment', detail: 'Placed on the same line after a statement.', code: 'side = 4  # cm' },
        { heading: 'Docstring (""")', detail: 'Triple quotes document modules or functions.', code: '"""Computes square."""' },
      ],
    },
    realLifeExample: 'Sticky notes pasted in a textbook margin—they help the reader understand, without altering the textbook content.',
    programmingExample: {
      title: 'Single-Line and Inline Comments',
      pseudocode: '# Calculate area of square\nside = 4  # side length\nprint(side * side)',
    },
    pythonLab: {
      code: '# Calculate area of square\nside = 4  # length in cm\nprint(side * side)',
      expectedOutput: '16',
      explanation: 'Python skips comment text and executes only side = 4 and print(side * side).',
    },
    examAnswers: {
      twoMark: 'Comments are non-executable notes added using # (single-line) or """...""" (docstrings) to explain code logic; the Python interpreter ignores them.',
      threeMark: 'Good comments explain WHY code works, clarify complex formulas, and temporarily disable lines while debugging without deleting them.',
      fiveMark: [
        'Single-line comment: Begins with # and extends to line end.',
        'Inline comment: Written after code on the same line.',
        'Docstrings: Triple quotes """...""" used inside functions/modules.',
        'Importance: Readability, team collaboration, and easy maintenance.',
      ],
      tenMark: [
        'Purpose and Types of Comments in Python.',
        'Single-line vs Multi-line/Docstring syntax with examples.',
        'Best practices for writing clear comments (explain intent, keep updated).',
      ],
    },
    quickRevision: [
      '# starts a single-line comment.',
      'Interpreter ignores all comments.',
      '"""...""" creates documentation strings (docstrings).',
    ],
    mcqs: [
      {
        id: 'm2-t7-q1',
        question: 'Which symbol starts a single-line comment in Python?',
        options: ['//', '/*', '#', '--'],
        correctIndex: 2,
        explanation: 'Python uses the hash symbol # for single-line comments.',
      },
    ],
    outputPrediction: {
      id: 'm2-t7-op',
      prompt: 'Predict what prints:',
      code: 'x = 5\n# x = 99\nprint(x)',
      expectedOutput: '5',
      hint: 'Line 2 is commented out, so it does not run.',
    },
    codingExercise: {
      prompt: 'Comment out the line that sets price = 0 so 150 is printed.',
      starterCode: 'price = 150\nprice = 0\nprint(price)',
      expectedOutput: '150',
      solutionCode: 'price = 150\n# price = 0\nprint(price)',
    },
    voiceScript: {
      english: 'Comments are notes for humans that Python ignores. Use hash for single-line comments and triple quotes for function docstrings.',
      hinglish: 'Comments sirf humans ke samajhne ke liye hote hain, Python unhe ignore karta hai. Single line ke liye # use hota hai aur documentation ke liye triple quotes.',
    },
  },
  {
    id: 'm2-t8',
    moduleId: 'mod2',
    order: 8,
    title: 'Modules and Functions',
    subtitle: 'Importing and reusing standard library modules like math',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'A module is a Python file (.py) containing ready-made functions and variables (like math or random) that you can bring into your program with import.',
    examDefinition:
      'A module is a file containing Python definitions and statements that promotes code organization and reuse across programs via the import mechanism.',
    diagram: {
      kind: 'pipeline',
      title: 'Three Ways to Import a Module',
      stages: [
        { heading: '1. import math', detail: 'Imports whole module; access with dot notation.', code: 'math.sqrt(16)' },
        { heading: '2. from math import sqrt', detail: 'Imports specific function directly into local scope.', code: 'sqrt(16)' },
        { heading: '3. import math as m', detail: 'Imports module with a shorter alias name.', code: 'm.factorial(4)' },
      ],
    },
    realLifeExample: 'A toolbox: instead of forging a hammer from scratch, you import the toolbox and pick the tool you need.',
    programmingExample: {
      title: 'Using the Built-in math Module',
      pseudocode: 'IMPORT math\nPRINT math.sqrt(16), math.factorial(4)',
    },
    pythonLab: {
      code: 'import math\nprint(math.sqrt(16), math.factorial(4))',
      expectedOutput: '4 24',
      explanation: 'math.sqrt(16) returns 4.0 (4) and math.factorial(4) returns 24.',
    },
    examAnswers: {
      twoMark: 'A module is a .py file containing reusable functions, variables, and classes. It is loaded using the import statement (e.g., import math).',
      threeMark: 'Python modules can be imported in three ways: import module, from module import item, and import module as alias.',
      fiveMark: [
        'Definition: A Python file grouping logically related code.',
        'Syntax 1: import math -> math.sqrt(25).',
        'Syntax 2: from math import sqrt -> sqrt(25).',
        'Syntax 3: import math as m -> m.sqrt(25).',
        'Common built-in modules: math, random, string, datetime.',
      ],
      tenMark: [
        'Concept of Modules & Code Modularity.',
        'Built-in Modules vs User-defined Modules (creating mymod.py and importing it).',
        'All import syntaxes and namespace impact.',
        'Examples using math.sqrt, math.factorial, math.ceil, math.floor.',
      ],
    },
    quickRevision: [
      'Module = .py file of reusable functions.',
      'Use dot operator (math.sqrt) after import math.',
      'as creates an alias; from ... import imports specific items.',
    ],
    mcqs: [
      {
        id: 'm2-t8-q1',
        question: 'Which statement imports only factorial from the math module?',
        options: ['import factorial', 'from math import factorial', 'use math.factorial', 'include math'],
        correctIndex: 1,
        explanation: 'from math import factorial brings factorial directly into your program.',
      },
    ],
    outputPrediction: {
      id: 'm2-t8-op',
      prompt: 'Predict the output:',
      code: 'from math import factorial\nprint(factorial(5))',
      expectedOutput: '120',
      hint: '5! = 120.',
    },
    codingExercise: {
      prompt: 'Import math and print math.floor(4.9) and math.ceil(4.1).',
      starterCode: 'import math\n# Print floor and ceil\n',
      expectedOutput: '4 5',
      solutionCode: 'import math\nprint(math.floor(4.9), math.ceil(4.1))',
    },
    voiceScript: {
      english: 'A module is just a Python file filled with useful functions like math. You can import the whole module, import just one function with from math import sqrt, or give it a short nickname using as.',
      hinglish: 'Module ek .py file hoti hai jisme ready-made functions hote hain, jaise math module. Aap import math, from math import sqrt, ya import math as m use kar sakte hain.',
    },
  },
  {
    id: 'm2-t9',
    moduleId: 'mod2',
    order: 9,
    title: 'Function Definition and Use',
    subtitle: 'Creating reusable code blocks with def and calling them',
    readTimeMin: 4,
    examWeight: '5 Marks',
    simpleExplanation:
      'You define a function using the def keyword followed by its name, parentheses, and a colon. Once defined, you can call it as many times as needed.',
    examDefinition:
      'A function definition specifies the name, parameter list, and indented body of a new function using the def keyword; calling the function executes that body.',
    diagram: {
      kind: 'pipeline',
      title: 'Anatomy of a Python Function',
      stages: [
        { heading: '1. def Keyword & Name', detail: 'Starts with def followed by a valid identifier.', code: 'def square(n):' },
        { heading: '2. Header & Colon (:)', detail: 'Parameters inside () and mandatory colon at end.' },
        { heading: '3. Indented Body', detail: '4-space indented statements forming the task.', code: '    print(n * n)' },
        { heading: '4. Function Call', detail: 'Invoke by name with parentheses.', code: 'square(5)' },
      ],
    },
    realLifeExample: 'Programming a microwave preset button ("Popcorn") once, then pressing it whenever you want popcorn.',
    programmingExample: {
      title: 'Define and Call square(n)',
      pseudocode: 'DEFINE square(n):\n  PRINT n * n\nCALL square(5)',
    },
    pythonLab: {
      code: 'def square(n):\n    print(n * n)\n\nsquare(5)\nsquare(7)',
      expectedOutput: '25\n49',
      explanation: 'Defines square once and reuses it for inputs 5 and 7.',
    },
    examAnswers: {
      twoMark: 'A function is defined with def fn_name(params): followed by an indented block, and executed by calling fn_name(args).',
      threeMark: 'Functions follow DRY (Don’t Repeat Yourself): write logic once, call anywhere. Built-in functions (print, len) come ready-made; user-defined functions use def.',
      fiveMark: [
        'Syntax: def name(parameters): followed by indented body.',
        'Header vs Body: Header declares name and inputs; body holds executable statements.',
        'Function Call: Transfers control to the body.',
        'Example showing definition and multiple calls.',
      ],
      tenMark: [
        'Need for Functions in modular programming.',
        'Built-in vs User-defined functions.',
        'Complete syntax rules (def, identifier, parentheses, colon, indentation).',
        'Worked Python program using multiple user-defined functions.',
      ],
    },
    quickRevision: [
      'Always end def header with a colon (:).',
      'Body must be indented consistently (4 spaces).',
      'A function must be defined before it is called.',
    ],
    mcqs: [
      {
        id: 'm2-t9-q1',
        question: 'Which keyword is used to define a user-defined function in Python?',
        options: ['function', 'define', 'def', 'fun'],
        correctIndex: 2,
        explanation: 'Python uses def to create functions.',
      },
    ],
    outputPrediction: {
      id: 'm2-t9-op',
      prompt: 'Predict the output:',
      code: 'def cube(n):\n    print(n ** 3)\ncube(3)',
      expectedOutput: '27',
      hint: '3 ** 3 = 27.',
    },
    codingExercise: {
      prompt: 'Define a function double(n) that prints n * 2 and call it with 9.',
      starterCode: '# Define double(n) and call double(9)\n',
      expectedOutput: '18',
      solutionCode: 'def double(n):\n    print(n * 2)\ndouble(9)',
    },
    voiceScript: {
      english: 'To define a function in Python, write def, the function name, parentheses, and a colon, then indent the body. Once defined, you can call it repeatedly with different inputs.',
      hinglish: 'Python mein function banane ke liye def keyword, naam, parentheses, aur colon lagate hain, phir body ko indent karte hain. Ek baar bana ke aap use baar-baar call kar sakte hain.',
    },
  },
  {
    id: 'm2-t10',
    moduleId: 'mod2',
    order: 10,
    title: 'Execution Flow, Parameters and Arguments',
    subtitle: 'Flow of execution plus positional, keyword, and default arguments',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Parameters are the variable names listed in a function’s def header; arguments are the actual values passed when calling it. Execution skips def bodies until called.',
    examDefinition:
      'Parameters are formal variables named in a function definition, whereas arguments are the actual expressions supplied during a function call. Execution flow jumps from caller to callee and returns upon completion.',
    diagram: {
      kind: 'stack',
      title: 'Execution Flow with Default Parameter exp=2',
      steps: [
        {
          stepTitle: '1. Define power(base, exp=2)',
          description: 'Python records def power without running its body.',
          stack: [{ fn: '<module>', locals: 'power defined', status: 'active' }],
        },
        {
          stepTitle: '2. Call power(5)',
          description: 'base=5 is passed positionally; exp defaults to 2 -> prints 25.',
          stack: [
            { fn: '<module>', locals: 'at line 4', status: 'waiting' },
            { fn: 'power(5)', locals: 'base=5, exp=2', status: 'active', returnVal: 'prints 25' },
          ],
        },
        {
          stepTitle: '3. Call power(2, 3)',
          description: 'base=2, exp=3 overrides default -> prints 8.',
          stack: [
            { fn: '<module>', locals: 'at line 5', status: 'waiting' },
            { fn: 'power(2, 3)', locals: 'base=2, exp=3', status: 'active', returnVal: 'prints 8' },
          ],
        },
      ],
    },
    realLifeExample: 'A coffee machine has empty cups labeled "Size" and "Sugar" (parameters). When you order "Large, 1 spoon" (arguments), it fills them in.',
    programmingExample: {
      title: 'Positional, Keyword, and Default Arguments',
      pseudocode: 'def power(base, exp=2):\n  print(base ** exp)\npower(5)\npower(exp=3, base=2)',
    },
    pythonLab: {
      code: 'def power(base, exp=2):\n    print(base ** exp)\n\npower(5)\npower(2, 3)\npower(exp=4, base=2)',
      expectedOutput: '25\n8\n16',
      explanation: 'Demonstrates default argument (25), positional (8), and keyword (16).',
    },
    examAnswers: {
      twoMark: 'Parameters are variables listed inside def parentheses; arguments are actual values passed when calling the function.',
      threeMark: 'Python supports positional arguments (matched by order), keyword arguments (matched by name=value), and default arguments (fallback value in def).',
      fiveMark: [
        'Flow of Execution: Top-to-bottom, skipping def bodies until invoked, jumping in and returning.',
        'Parameters vs Arguments distinction.',
        'Positional Arguments: Order matters.',
        'Keyword Arguments: Order flexible using param=value.',
        'Default Parameters: Optional parameters assigned a default in def (must follow non-default params).',
      ],
      tenMark: [
        'Execution Flow diagram & explanation.',
        'Comparison: Formal Parameters vs Actual Arguments.',
        'All Argument Passing Styles: Positional, Keyword, Default, Variable-length (*args, **kwargs).',
        'Common Pitfall: Default parameters must come after non-default parameters.',
      ],
    },
    quickRevision: [
      'Parameter = variable in def | Argument = value in call.',
      'Default parameters go after required parameters.',
      'Keyword arguments can be passed in any order.',
    ],
    mcqs: [
      {
        id: 'm2-t10-q1',
        question: 'In def add(a, b): return a + b, what are a and b?',
        options: ['Arguments', 'Parameters', 'Return values', 'Modules'],
        correctIndex: 1,
        explanation: 'Names inside the def header are formal parameters.',
      },
    ],
    outputPrediction: {
      id: 'm2-t10-op',
      prompt: 'Predict the output:',
      code: 'def info(name, course="BCA"):\n    print(name, course)\ninfo("Riya")\ninfo("Aman", "IT")',
      expectedOutput: 'Riya BCA\nAman IT',
      hint: 'Riya uses the default course "BCA".',
    },
    codingExercise: {
      prompt: 'Define greet(name, msg="Hello") to print msg and name, then call greet("Asha").',
      starterCode: '# Define greet with default msg="Hello"\n',
      expectedOutput: 'Hello Asha',
      solutionCode: 'def greet(name, msg="Hello"):\n    print(msg, name)\ngreet("Asha")',
    },
    voiceScript: {
      english: 'Remember the difference: parameters are the placeholders in the function definition, while arguments are the actual values you send during the call. Default arguments let you omit optional values.',
      hinglish: 'Parameter aur Argument ka difference exam mein zaroor aata hai: def ke andar likhe variables Parameters hain, aur call karte waqt bheji gayi values Arguments hain.',
    },
  },
];
