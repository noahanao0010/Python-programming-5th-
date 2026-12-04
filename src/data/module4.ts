import type { Topic } from '../types/syllabus';

export const module4Topics: Topic[] = [
  {
    id: 'm4-t1',
    moduleId: 'mod4',
    order: 1,
    title: 'List Operations and Slices',
    subtitle: 'Concatenation (+), repetition (*), membership (in), and slicing',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Lists support joining with +, repeating with *, checking membership with in, and extracting sublists with lst[start:stop:step].',
    examDefinition:
      'List operations include sequence concatenation (+), repetition (*), membership testing (in / not in), and slicing (lst[start:stop:step]) which yields a new sublist.',
    diagram: {
      kind: 'slice',
      title: 'Interactive List Slice Explorer',
      label: 'a = [10, 20, 30, 40, 50]',
      items: ['10', '20', '30', '40', '50'],
      defaultStart: 1,
      defaultStop: 4,
      defaultStep: 1,
      isMutable: true,
    },
    realLifeExample: 'Joining two playlists (+), looping a track twice (* 2), checking if a song is in the playlist (in), or playing tracks 2 to 4 (slice).',
    programmingExample: {
      title: 'List Slicing and Concatenation',
      pseudocode: 'a = [10, 20, 30, 40, 50]\nprint(a[1:4])\nprint([1, 2] + [3, 4])',
    },
    pythonLab: {
      code: 'a = [10, 20, 30, 40, 50]\nprint(a[1:4])\nprint([1, 2] + [3, 4])\nprint([0] * 3)\nprint(30 in a)',
      expectedOutput: '[20, 30, 40]\n[1, 2, 3, 4]\n[0, 0, 0]\nTrue',
      explanation: 'Demonstrates slicing, concatenation, repetition, and membership.',
    },
    examAnswers: {
      twoMark: 'Lists support + (concatenation), * (repetition), in (membership), and lst[start:stop:step] (slicing).',
      threeMark: 'Slicing a list always returns a new list object containing the selected elements from start up to stop - 1.',
      fiveMark: [
        'Concatenation (+): Combines two lists into a new list.',
        'Repetition (*): Repeats elements N times.',
        'Membership (in / not in): Boolean check for element presence.',
        'Slicing: lst[start:stop:step], lst[:3], lst[2:], lst[::-1].',
      ],
      tenMark: [
        'All List Operators (+, *, in, not in, len, min, max).',
        'Comprehensive Slicing Guide including step and negative indices.',
        'Slice Assignment: Replacing a slice in-place.',
        'Output-prediction worked examples.',
      ],
    },
    quickRevision: [
      '[1, 2] + [3] -> [1, 2, 3].',
      '[1, 2] * 2 -> [1, 2, 1, 2].',
      'a[1:4] includes indices 1, 2, 3 (excludes 4).',
    ],
    mcqs: [
      {
        id: 'm4-t1-q1',
        question: 'What is the output of [1, 2] * 2 + [3]?',
        options: ['[2, 4, 3]', '[1, 2, 1, 2, 3]', '[1, 2, 3]', 'Error'],
        correctIndex: 1,
        explanation: '* repeats [1, 2] twice to [1, 2, 1, 2], then + appends [3].',
      },
    ],
    outputPrediction: {
      id: 'm4-t1-op',
      prompt: 'Predict the output:',
      code: 'nums = [5, 10, 15, 20, 25]\nprint(nums[::2])\nprint(nums[-2:])',
      expectedOutput: '[5, 15, 25]\n[20, 25]',
      hint: '::2 takes every 2nd element; -2: takes last 2 elements.',
    },
    codingExercise: {
      prompt: 'Slice data = [10, 20, 30, 40, 50] to print [20, 30, 40] and check if 60 is in data.',
      starterCode: 'data = [10, 20, 30, 40, 50]\n# Print slice and membership check\n',
      expectedOutput: '[20, 30, 40]\nFalse',
      solutionCode: 'data = [10, 20, 30, 40, 50]\nprint(data[1:4])\nprint(60 in data)',
    },
    voiceScript: {
      english: 'List operations work just like strings: plus joins two lists, star repeats items, in checks membership, and slicing extracts sublists cleanly.',
      hinglish: 'List operations bilkul string jaise hain: + do lists ko jodta hai, * repeat karta hai, in membership check karta hai, aur slicing sublist nikalta hai.',
    },
  },
  {
    id: 'm4-t2',
    moduleId: 'mod4',
    order: 2,
    title: 'List Methods',
    subtitle: 'append, extend, insert, remove, pop, sort, and reverse',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'Python lists include built-in methods that modify the list in place, such as append(), extend(), insert(), remove(), pop(), and sort().',
    examDefinition:
      'List methods are member functions operating directly on mutable list objects to add (append, extend, insert), delete (remove, pop, clear), reorder (sort, reverse), or search (index, count) elements.',
    diagram: {
      kind: 'pipeline',
      title: 'Step-by-Step List Mutations',
      stages: [
        { heading: 'Start', detail: 'Initial unsorted list.', code: 'nums = [3, 1, 4]' },
        { heading: '.append(2)', detail: 'Adds 2 as a single item at the end.', code: '[3, 1, 4, 2]' },
        { heading: '.sort()', detail: 'Sorts items ascending in place (returns None).', code: '[1, 2, 3, 4]' },
        { heading: '.pop()', detail: 'Removes and returns the last item (4).', code: '[1, 2, 3]' },
      ],
    },
    realLifeExample: 'Managing a waiting queue: append adds a person at the back, insert puts a VIP at index 0, pop serves and removes a person.',
    programmingExample: {
      title: 'append vs extend and pop',
      pseudocode: 'nums = [3, 1, 4]\nnums.append(2)\nnums.sort()\nprint(nums)',
    },
    pythonLab: {
      code: 'nums = [3, 1, 4]\nnums.append(2)\nnums.sort()\nprint(nums)\nremoved = nums.pop()\nprint("Popped:", removed, "List:", nums)',
      expectedOutput: '[1, 2, 3, 4]\nPopped: 4 List: [1, 2, 3]',
      explanation: 'append and sort modify nums in place; pop removes and returns the last element.',
    },
    examAnswers: {
      twoMark: 'Key list methods: append(x) adds one item, extend(iter) adds multiple items, remove(x) deletes by value, pop(i) deletes by index and returns it.',
      threeMark: 'Crucial exam point: methods like sort() and append() modify the list in place and return None—never write x = nums.sort().',
      fiveMark: [
        'Adding: append(x), extend(iterable), insert(i, x).',
        'Removing: remove(value), pop(index), clear().',
        'Ordering/Inspecting: sort(), reverse(), count(x), index(x).',
        'append() vs extend() comparison with example.',
      ],
      tenMark: [
        'Complete Table of 10 List Methods with syntax, return value, and example.',
        'Important Distinctions: append() vs extend(), remove() vs pop(), sort() vs sorted().',
        'Stack & Queue simulation using list append() and pop().',
      ],
    },
    quickRevision: [
      'append([4, 5]) nests a list; extend([4, 5]) adds 4 and 5 individually.',
      'remove(val) deletes by value; pop(idx) deletes by index and returns it.',
      'nums.sort() returns None (mutates in place).',
    ],
    mcqs: [
      {
        id: 'm4-t2-q1',
        question: 'What is the result after a = [1, 2]; a.append([3, 4]); print(a)?',
        options: ['[1, 2, 3, 4]', '[1, 2, [3, 4]]', '[3, 4, 1, 2]', 'Error'],
        correctIndex: 1,
        explanation: 'append() adds its argument as a single nested element; extend() unpacks it.',
      },
    ],
    outputPrediction: {
      id: 'm4-t2-op',
      prompt: 'Predict the output:',
      code: 'a = [10, 20, 30]\na.insert(1, 15)\na.remove(20)\nprint(a)',
      expectedOutput: '[10, 15, 30]',
      hint: 'insert(1, 15) places 15 at index 1, then remove(20) deletes 20.',
    },
    codingExercise: {
      prompt: 'Start with a = [1, 2], extend it with [3, 4], reverse it, and print a.',
      starterCode: 'a = [1, 2]\n# Use extend and reverse, then print a\n',
      expectedOutput: '[4, 3, 2, 1]',
      solutionCode: 'a = [1, 2]\na.extend([3, 4])\na.reverse()\nprint(a)',
    },
    voiceScript: {
      english: 'Exams love testing append versus extend, and remove versus pop. Remember append adds one single object, extend unpacks an iterable, remove deletes by value, and pop deletes by index.',
      hinglish: 'Exam ke do favourite differences: append ek single item add karta hai jabki extend multiple items khol ke add karta hai. remove value se delete karta hai aur pop index se.',
    },
  },
  {
    id: 'm4-t3',
    moduleId: 'mod4',
    order: 3,
    title: 'List Loops',
    subtitle: 'Iterating directly, by index, and with enumerate()',
    readTimeMin: 4,
    examWeight: '3 Marks',
    simpleExplanation:
      'You can loop over a list directly (for x in lst), by index (range(len(lst))), or get both index and value together using enumerate().',
    examDefinition:
      'List traversal is the process of visiting each element of a list sequentially using direct element iteration, index-based iteration, or enumerate().',
    diagram: {
      kind: 'pipeline',
      title: 'Three Patterns for Looping Over Lists',
      stages: [
        { heading: '1. Direct Iteration', detail: 'Cleanest when you only need values.', code: 'for m in marks:' },
        { heading: '2. Index Loop', detail: 'Use when modifying elements in place.', code: 'for i in range(len(marks)):' },
        { heading: '3. enumerate()', detail: 'Gives both (index, value) pairs cleanly.', code: 'for idx, val in enumerate(marks):' },
      ],
    },
    realLifeExample: 'Taking roll call in class: reading just names (direct), calling by roll number (index), or reading "Roll 0: Asha" (enumerate).',
    programmingExample: {
      title: 'Using enumerate() on Marks',
      pseudocode: 'marks = [80, 90, 85]\nfor idx, val in enumerate(marks):\n  print(idx, "->", val)',
    },
    pythonLab: {
      code: 'marks = [80, 90, 85]\nfor idx, val in enumerate(marks):\n    print(idx, "->", val)',
      expectedOutput: '0 -> 80\n1 -> 90\n2 -> 85',
      explanation: 'enumerate() yields (index, value) pairs starting at 0.',
    },
    examAnswers: {
      twoMark: 'Lists can be traversed using for item in lst (direct), for i in range(len(lst)) (index-based), or enumerate(lst) (both index and value).',
      threeMark: 'Index-based loops are necessary when updating list elements in place (e.g., lst[i] = lst[i] * 2). Direct loops only read values.',
      fiveMark: [
        'Direct loop syntax + example.',
        'Index loop with range(len(lst)) for in-place modification.',
        'enumerate() syntax + output.',
        'Sum and average program using list loop.',
      ],
      tenMark: [
        'Three List Traversal Techniques compared.',
        'In-place update pitfalls (modifying loop variable x does not change list).',
        'Programs: Sum & Average of Marks, Linear Search in a List.',
      ],
    },
    quickRevision: [
      'Direct for x in lst cannot modify lst in place.',
      'Use range(len(lst)) to update lst[i].',
      'enumerate(lst) gives (index, value).',
    ],
    mcqs: [
      {
        id: 'm4-t3-q1',
        question: 'Which built-in function provides both index and element while looping?',
        options: ['range()', 'enumerate()', 'len()', 'sorted()'],
        correctIndex: 1,
        explanation: 'enumerate() yields (index, item) pairs.',
      },
    ],
    outputPrediction: {
      id: 'm4-t3-op',
      prompt: 'Predict the output:',
      code: 'nums = [2, 4, 6]\nfor i in range(len(nums)):\n    nums[i] = nums[i] + 1\nprint(nums)',
      expectedOutput: '[3, 5, 7]',
      hint: 'Index loop modifies every element in place.',
    },
    codingExercise: {
      prompt: 'Loop through scores = [10, 20, 30] and print their sum and average.',
      starterCode: 'scores = [10, 20, 30]\n# Compute sum and print sum and average\n',
      expectedOutput: '60\n20',
      solutionCode: 'scores = [10, 20, 30]\ntotal = 0\nfor s in scores:\n    total += s\nprint(total)\nprint(total // len(scores))',
    },
    voiceScript: {
      english: 'Three ways to loop a list: directly when reading values, range of len when updating items in place, and enumerate when you want both index and value.',
      hinglish: 'List loop karne ke 3 tarike hain: direct reading ke liye for x in lst, value update karne ke liye range(len(lst)), aur index + value dono ke liye enumerate().',
    },
  },
  {
    id: 'm4-t4',
    moduleId: 'mod4',
    order: 4,
    title: 'Mutability and Aliasing',
    subtitle: 'Shared object references when b = a',
    readTimeMin: 5,
    examWeight: '5 Marks',
    simpleExplanation:
      'Lists are mutable (changeable in place). Aliasing happens when two variables point to the exact same list object (b = a), so changing one changes the other.',
    examDefinition:
      'Mutability is the ability of an object to change its internal contents in place without changing its identity. Aliasing occurs when two or more references bind to the identical object in memory.',
    diagram: {
      kind: 'memory',
      title: 'Aliasing: a and b Point to the Same List',
      stages: [
        {
          label: '1. a = [1, 2, 3]',
          description: 'Variable a points to list object [1, 2, 3].',
          pointers: [{ name: 'a', targetId: 'lst1' }],
          objects: [{ id: 'lst1', type: 'list', value: '[1, 2, 3]', highlight: true }],
        },
        {
          label: '2. b = a (Aliasing)',
          description: 'b does NOT create a new list—it points to the SAME list object as a!',
          pointers: [
            { name: 'a', targetId: 'lst1' },
            { name: 'b', targetId: 'lst1' },
          ],
          objects: [{ id: 'lst1', type: 'list', value: '[1, 2, 3]', highlight: true }],
        },
        {
          label: '3. b[0] = 99',
          description: 'Mutating via b modifies the shared list, so a[0] is also 99!',
          pointers: [
            { name: 'a', targetId: 'lst1' },
            { name: 'b', targetId: 'lst1' },
          ],
          objects: [{ id: 'lst1', type: 'list', value: '[99, 2, 3]', highlight: true }],
        },
      ],
    },
    realLifeExample: 'Two people holding copies of a shared Google Doc link—when one edits the document, the other immediately sees the edit.',
    programmingExample: {
      title: 'Aliasing Side Effect',
      pseudocode: 'a = [1, 2, 3]\nb = a\nb[0] = 99\nprint(a)',
    },
    pythonLab: {
      code: 'a = [1, 2, 3]\nb = a\nb[0] = 99\nprint("a:", a)\nprint("Same object?", a is b)',
      expectedOutput: 'a: [99, 2, 3]\nSame object? True',
      explanation: 'b = a creates an alias; a is b evaluates to True.',
    },
    examAnswers: {
      twoMark: 'Mutability allows in-place modification of a list. Aliasing occurs when two variables (b = a) refer to the exact same object in memory.',
      threeMark: 'The is operator tests whether two variables refer to the same object (a is b is True for aliases), whereas == checks if values are equal.',
      fiveMark: [
        'Mutability definition with list vs string/tuple contrast.',
        'Aliasing diagram showing two names pointing to one memory object.',
        '== vs is operator distinction.',
        'Code demonstrating why changing b alters a.',
      ],
      tenMark: [
        'Mutable vs Immutable types in Python.',
        'Memory reference diagram for Aliasing.',
        'Identity (is) vs Equality (==).',
        'Hazards of unintended aliasing and how cloning solves it.',
      ],
    },
    quickRevision: [
      'b = a creates an alias (same memory object).',
      'a is b is True for aliases.',
      'Changes via b affect a too.',
    ],
    mcqs: [
      {
        id: 'm4-t4-q1',
        question: 'If x = [1, 2] and y = x, what does x is y evaluate to?',
        options: ['True', 'False', 'None', 'Error'],
        correctIndex: 0,
        explanation: 'y = x binds y to the exact same list object as x, so x is y is True.',
      },
    ],
    outputPrediction: {
      id: 'm4-t4-op',
      prompt: 'Predict the output:',
      code: 'x = [10, 20]\ny = x\ny.append(30)\nprint(x)',
      expectedOutput: '[10, 20, 30]',
      hint: 'x and y refer to the same list.',
    },
    codingExercise: {
      prompt: 'Show aliasing by setting p = [5, 6], q = p, updating q[1] = 60, and printing p and p is q.',
      starterCode: 'p = [5, 6]\n# Alias q = p, mutate q[1], print p and (p is q)\n',
      expectedOutput: '[5, 60]\nTrue',
      solutionCode: 'p = [5, 6]\nq = p\nq[1] = 60\nprint(p)\nprint(p is q)',
    },
    voiceScript: {
      english: 'When you write b equals a for a list, Python does not copy the list—both names point to the exact same object. That is aliasing, and you can verify it with the is operator.',
      hinglish: 'List mein b = a likhne se copy nahi banti, balki dono variables same memory object ko point karte hain. Ise Aliasing kehte hain, aur a is b check karne par True aata hai.',
    },
  },
  {
    id: 'm4-t5',
    moduleId: 'mod4',
    order: 5,
    title: 'Cloning Lists',
    subtitle: 'Creating independent copies with a[:], list(a), or copy()',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Cloning creates a completely independent copy of a list (using a[:], list(a), or a.copy()) so modifying the copy never affects the original.',
    examDefinition:
      'Cloning is the process of creating a distinct shallow copy of a list in memory so that mutations to the clone leave the original list intact.',
    diagram: {
      kind: 'memory',
      title: 'Cloning Creates Two Independent List Objects',
      stages: [
        {
          label: '1. a = [1, 2, 3]; b = a[:]',
          description: 'Slice a[:] allocates a separate list object in memory.',
          pointers: [
            { name: 'a', targetId: 'orig' },
            { name: 'b', targetId: 'clone' },
          ],
          objects: [
            { id: 'orig', type: 'list #1', value: '[1, 2, 3]' },
            { id: 'clone', type: 'list #2', value: '[1, 2, 3]', highlight: true },
          ],
        },
        {
          label: '2. b[0] = 99',
          description: 'Only list #2 changes; original list a stays [1, 2, 3]!',
          pointers: [
            { name: 'a', targetId: 'orig' },
            { name: 'b', targetId: 'clone' },
          ],
          objects: [
            { id: 'orig', type: 'list #1', value: '[1, 2, 3]' },
            { id: 'clone', type: 'list #2', value: '[99, 2, 3]', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'Photocopying a form before writing on your copy so the original blank form stays untouched.',
    programmingExample: {
      title: 'Cloning via Slice a[:]',
      pseudocode: 'a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a, b)',
    },
    pythonLab: {
      code: 'a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a, b)\nprint("Same object?", a is b)',
      expectedOutput: '[1, 2, 3] [99, 2, 3]\nSame object? False',
      explanation: 'a[:] creates a new object, so a is b is False and a stays [1, 2, 3].',
    },
    examAnswers: {
      twoMark: 'Cloning creates an independent copy of a list using b = a[:], b = list(a), or b = a.copy() so changes to b do not affect a.',
      threeMark: 'Unlike aliasing (b = a), cloning yields a == b as True (equal values) while a is b is False (distinct memory objects).',
      fiveMark: [
        'Three ways to clone: slicing a[:], constructor list(a), method a.copy().',
        'Memory diagram contrasting Aliasing vs Cloning.',
        'Code proof with a is b -> False.',
      ],
      tenMark: [
        'Aliasing vs Cloning Comparison Table.',
        'Shallow Copy (a[:], copy()) vs Deep Copy (copy.deepcopy() for nested lists).',
        'Worked Python examples.',
      ],
    },
    quickRevision: [
      '3 ways to clone: a[:], list(a), a.copy().',
      'For clones: a == b is True, a is b is False.',
    ],
    mcqs: [
      {
        id: 'm4-t5-q1',
        question: 'Which statement creates a cloned copy of list a instead of an alias?',
        options: ['b = a', 'b = a[:]', 'a = b', 'b is a'],
        correctIndex: 1,
        explanation: 'Full slicing a[:] creates a new list object.',
      },
    ],
    outputPrediction: {
      id: 'm4-t5-op',
      prompt: 'Predict the output:',
      code: 'a = [4, 5]\nb = a.copy()\nb.append(6)\nprint(a, b)',
      expectedOutput: '[4, 5] [4, 5, 6]',
      hint: 'a.copy() creates an independent list.',
    },
    codingExercise: {
      prompt: 'Clone orig = [10, 20, 30] into copy_list using slicing, change copy_list[0] = 99, and print both lists.',
      starterCode: 'orig = [10, 20, 30]\n# Clone, modify copy_list[0], print orig and copy_list\n',
      expectedOutput: '[10, 20, 30] [99, 20, 30]',
      solutionCode: 'orig = [10, 20, 30]\ncopy_list = orig[:]\ncopy_list[0] = 99\nprint(orig, copy_list)',
    },
    voiceScript: {
      english: 'To avoid accidental aliasing, clone your list using a colon slice, list of a, or a dot copy. That way a equals b is true, but a is b is false.',
      hinglish: 'Aliasing se bachne ke liye list ko clone karo: a[:], list(a), ya a.copy() use karke. Isse clone badalne par original list safe rehti hai.',
    },
  },
  {
    id: 'm4-t6',
    moduleId: 'mod4',
    order: 6,
    title: 'List Parameters',
    subtitle: 'How passing mutable lists to functions behaves',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'When you pass a list into a function, the parameter receives an alias to the original list—so in-place methods like append() inside the function affect the caller’s list.',
    examDefinition:
      'Python uses pass-by-object-reference: passing a mutable list argument binds the parameter as an alias to the caller’s list object, causing in-place mutations inside the function to persist outside.',
    diagram: {
      kind: 'stack',
      title: 'Pass-by-Object-Reference for Lists',
      steps: [
        {
          stepTitle: '1. Caller creates nums = [1, 2, 3]',
          description: 'nums points to list [1, 2, 3].',
          stack: [{ fn: '<module>', locals: 'nums -> [1, 2, 3]', status: 'active' }],
        },
        {
          stepTitle: '2. Call add_item(nums)',
          description: 'Parameter x aliases the same list; x.append(4) mutates it.',
          stack: [
            { fn: '<module>', locals: 'nums -> [1, 2, 3, 4]', status: 'waiting' },
            { fn: 'add_item(x)', locals: 'x aliases nums; x.append(4)', status: 'active' },
          ],
        },
        {
          stepTitle: '3. Return to caller',
          description: 'nums is now [1, 2, 3, 4]!',
          stack: [{ fn: '<module>', locals: 'nums = [1, 2, 3, 4]', status: 'returning' }],
        },
      ],
    },
    realLifeExample: 'Handing someone your physical notebook to write a note in—when they hand it back, the note stays inside your notebook.',
    programmingExample: {
      title: 'Mutating a List Inside a Function',
      pseudocode: 'def add_item(x): x.append(4)\nnums = [1, 2, 3]\nadd_item(nums)\nprint(nums)',
    },
    pythonLab: {
      code: 'def add_item(x):\n    x.append(4)\n\nnums = [1, 2, 3]\nadd_item(nums)\nprint(nums)',
      expectedOutput: '[1, 2, 3, 4]',
      explanation: 'x is an alias to nums, so x.append(4) updates nums directly.',
    },
    examAnswers: {
      twoMark: 'Passing a list to a function passes its reference, making the parameter an alias so in-place mutations inside the function affect the original list.',
      threeMark: 'Distinguish mutating the parameter (x.append(4) persists) vs rebinding the parameter (x = [9] only rebinds local x).',
      fiveMark: [
        'Pass-by-object-reference explanation.',
        'In-place mutation (append/sort) vs Rebinding (=) comparison.',
        'How to protect caller’s list: pass a clone fn(nums[:]).',
      ],
      tenMark: [
        'Parameter Passing Model in Python for Mutable vs Immutable objects.',
        'Call-stack + Reference diagram.',
        'Modifier functions (in-place) vs Pure functions (return new list).',
      ],
    },
    quickRevision: [
      'x.append(4) mutates caller’s list.',
      'x = [9, 9] only rebinds local parameter x.',
      'Pass nums[:] if you want to keep original safe.',
    ],
    mcqs: [
      {
        id: 'm4-t6-q1',
        question: 'If def f(x): x = [99] is called on a = [1, 2], what is a afterwards?',
        options: ['[99]', '[1, 2]', '[1, 2, 99]', 'Error'],
        correctIndex: 1,
        explanation: 'Reassigning x = [99] only rebinds the local parameter x; a still points to [1, 2].',
      },
    ],
    outputPrediction: {
      id: 'm4-t6-op',
      prompt: 'Predict the output:',
      code: 'def add_100(a):\n    a.append(100)\nitems = [1, 2]\nadd_100(items)\nprint(items)',
      expectedOutput: '[1, 2, 100]',
      hint: 'append mutates the passed list in place.',
    },
    codingExercise: {
      prompt: 'Write a function double_first(lst) that multiplies lst[0] by 2 in place, call it on vals = [5, 8], and print vals.',
      starterCode: 'vals = [5, 8]\n# Define double_first(lst) and call on vals\n',
      expectedOutput: '[10, 8]',
      solutionCode: 'def double_first(lst):\n    lst[0] = lst[0] * 2\nvals = [5, 8]\ndouble_first(vals)\nprint(vals)',
    },
    voiceScript: {
      english: 'When you pass a list into a function, the parameter becomes an alias to the original list. In-place changes like append persist outside, while reassigning the parameter name does not.',
      hinglish: 'Function mein list pass karne par parameter original list ka alias ban jaata hai. Agar andar append karoge toh baahar ki list bhi badal jayegi.',
    },
  },
  {
    id: 'm4-t7',
    moduleId: 'mod4',
    order: 7,
    title: 'Tuple Assignment',
    subtitle: 'Immutable tuples, packing, and unpacking',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Tuples () are ordered, immutable sequences. Tuple packing groups comma-separated values into a tuple, while unpacking assigns each element to separate variables.',
    examDefinition:
      'A tuple is an immutable ordered sequence of elements enclosed in parentheses (). Tuple packing combines values into a tuple, and tuple unpacking distributes elements into target variables.',
    diagram: {
      kind: 'memory',
      title: 'Tuple Packing & Unpacking',
      stages: [
        {
          label: '1. Packing: t = (10, 20, 30)',
          description: 'Three integers packed into one immutable tuple object.',
          pointers: [{ name: 't', targetId: 'tup' }],
          objects: [{ id: 'tup', type: 'tuple (immutable)', value: '(10, 20, 30)', highlight: true }],
        },
        {
          label: '2. Unpacking: x, y, z = t',
          description: 'Each element binds to x, y, and z in order.',
          pointers: [
            { name: 'x', targetId: 'v10' },
            { name: 'y', targetId: 'v20' },
            { name: 'z', targetId: 'v30' },
          ],
          objects: [
            { id: 'v10', type: 'int', value: '10', highlight: true },
            { id: 'v20', type: 'int', value: '20', highlight: true },
            { id: 'v30', type: 'int', value: '30', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'A sealed combo box (Starter, Main, Dessert): you cannot swap items inside the sealed box, but you can unpack all 3 onto plates.',
    programmingExample: {
      title: 'Tuple Packing and Unpacking',
      pseudocode: 't = (10, 20, 30)\nx, y, z = t\nprint(x + z)',
    },
    pythonLab: {
      code: 't = (10, 20, 30)\nx, y, z = t\nprint(x + z)\nsingle = (5,)\nprint(type(single))',
      expectedOutput: "40\n<class 'tuple'>",
      explanation: 'Unpacks t into x=10, y=20, z=30; trailing comma creates a 1-element tuple.',
    },
    examAnswers: {
      twoMark: 'A tuple is an immutable sequence defined with (). Packing creates a tuple (t = 1, 2); unpacking extracts items into variables (a, b = t).',
      threeMark: 'A single-element tuple requires a trailing comma: (5,) is a tuple, whereas (5) is just an integer.',
      fiveMark: [
        'List vs Tuple Comparison Table (Mutability, Syntax [], (), Speed, Dictionary keys).',
        'Single-element tuple trailing comma rule.',
        'Packing & Unpacking examples.',
      ],
      tenMark: [
        'Tuple Properties & Immutability.',
        'Comprehensive List vs Tuple Comparison.',
        'Tuple Packing, Unpacking, and Swapping.',
        'Why tuples are hashable and valid as dictionary keys.',
      ],
    },
    quickRevision: [
      'Tuples are immutable: t[0] = 99 raises TypeError.',
      'Single-item tuple needs a comma: (5,).',
      'Tuples are faster and safer for fixed data than lists.',
    ],
    mcqs: [
      {
        id: 'm4-t7-q1',
        question: 'Which expression creates a one-element tuple?',
        options: ['(5)', '(5,)', '[5]', '{5}'],
        correctIndex: 1,
        explanation: 'A trailing comma (5,) is required for a 1-element tuple; (5) is an int.',
      },
    ],
    outputPrediction: {
      id: 'm4-t7-op',
      prompt: 'Predict the output:',
      code: 'record = ("Asha", 19, "BCA")\nname, age, dept = record\nprint(name, dept)',
      expectedOutput: 'Asha BCA',
      hint: 'Unpacks all three values into name, age, dept.',
    },
    codingExercise: {
      prompt: 'Create tuple dims = (12, 5), unpack it into w, h, and print w * h.',
      starterCode: 'dims = (12, 5)\n# Unpack and print area\n',
      expectedOutput: '60',
      solutionCode: 'dims = (12, 5)\nw, h = dims\nprint(w * h)',
    },
    voiceScript: {
      english: 'Tuples are like immutable lists written with parentheses. Remember the classic exam trap: a single-item tuple needs a trailing comma, like five comma inside parentheses.',
      hinglish: 'Tuple immutable sequence hoti hai jo () mein likhi jaati hai. Exam ka favourite trick question: single-item tuple mein comma zaroor lagta hai, jaise (5,).',
    },
  },
  {
    id: 'm4-t8',
    moduleId: 'mod4',
    order: 8,
    title: 'Tuples as Return Values',
    subtitle: 'Returning multiple values from a function via a tuple',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'Although a Python function technically returns one object, returning comma-separated values packs them into a tuple so you can return and unpack multiple results at once.',
    examDefinition:
      'Functions return multiple values in Python by packing comma-separated expressions in the return statement into a single tuple, which the caller can immediately unpack (as built-in divmod() does).',
    diagram: {
      kind: 'stack',
      title: 'Returning Packed Tuple from min_max()',
      steps: [
        {
          stepTitle: '1. Call min_max([4, 9, 2, 7])',
          description: 'Computes min=2 and max=9 inside function.',
          stack: [
            { fn: '<module>', locals: 'waiting for lo, hi', status: 'waiting' },
            { fn: 'min_max(nums)', locals: 'min=2, max=9', status: 'active' },
          ],
        },
        {
          stepTitle: '2. return 2, 9 -> (2, 9)',
          description: 'Packs (2, 9) as a tuple and unpacks into lo=2, hi=9.',
          stack: [{ fn: '<module>', locals: 'lo = 2, hi = 9', status: 'returning', returnVal: '(2, 9)' }],
        },
      ],
    },
    realLifeExample: 'Asking a cashier for quotient and remainder of ₹17 divided by ₹5 notes: you receive both (3 notes, ₹2 change) together.',
    programmingExample: {
      title: 'Returning Min and Max Together',
      pseudocode: 'def min_max(nums): return min(nums), max(nums)\nlo, hi = min_max([4, 9, 2, 7])',
    },
    pythonLab: {
      code: 'def min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([4, 9, 2, 7])\nprint(lo, hi)\nprint(divmod(17, 5))',
      expectedOutput: '2 9\n(3, 2)',
      explanation: 'min_max returns tuple (2, 9) unpacked into lo and hi; built-in divmod returns (quotient, remainder).',
    },
    examAnswers: {
      twoMark: 'A function can return multiple values by returning comma-separated expressions, which Python packs as a tuple (e.g., return min(x), max(x)).',
      threeMark: 'Built-in divmod(a, b) demonstrates tuples as return values by returning (a // b, a % b) together.',
      fiveMark: [
        'Mechanism: return a, b implicitly builds tuple (a, b).',
        'Caller unpacking: x, y = func().',
        'Built-in example: divmod(17, 5) -> (3, 2).',
        'Custom example: min_max(nums) or stats(nums).',
      ],
      tenMark: [
        'Why tuples are ideal for heterogeneous multi-value returns.',
        'Stack & unpacking trace.',
        'Worked programs: min_max, quotient_remainder, circle area & circumference.',
      ],
    },
    quickRevision: [
      'return a, b returns a tuple (a, b).',
      'Unpack at call site: x, y = fn().',
      'divmod(a, b) returns (a // b, a % b).',
    ],
    mcqs: [
      {
        id: 'm4-t8-q1',
        question: 'What does built-in divmod(11, 4) return?',
        options: ['[2, 3]', '(2, 3)', '2.75', '3'],
        correctIndex: 1,
        explanation: 'divmod(11, 4) returns the tuple (quotient, remainder) = (2, 3).',
      },
    ],
    outputPrediction: {
      id: 'm4-t8-op',
      prompt: 'Predict the output:',
      code: 'def calc(a, b):\n    return a + b, a * b\ns, p = calc(3, 5)\nprint(s, p)',
      expectedOutput: '8 15',
      hint: 'calc returns (8, 15) which unpacks into s and p.',
    },
    codingExercise: {
      prompt: 'Write circle_props(r) returning (2 * 3 * r, 3 * r * r) using pi=3, unpack c, a = circle_props(4), and print c, a.',
      starterCode: '# Define circle_props(r) returning circumference and area (pi=3)\n',
      expectedOutput: '24 48',
      solutionCode: 'def circle_props(r):\n    return 2 * 3 * r, 3 * r * r\nc, a = circle_props(4)\nprint(c, a)',
    },
    voiceScript: {
      english: 'Python functions can return multiple values easily by separating them with commas after return. Python packs them into a tuple, just like built-in divmod.',
      hinglish: 'Function se ek saath multiple values return karne ke liye return ke baad comma laga ke likho—Python unhe tuple mein pack karke bhej deta hai, jaise divmod().',
    },
  },
  {
    id: 'm4-t9',
    moduleId: 'mod4',
    order: 9,
    title: 'Dictionaries and Their Methods',
    subtitle: 'Key-value pairs, lookup, keys(), values(), items(), and get()',
    readTimeMin: 5,
    examWeight: '5 / 10 Marks',
    simpleExplanation:
      'A dictionary {} stores data as key-value pairs for instant lookup by key. Keys must be unique and immutable; values can be any type.',
    examDefinition:
      'A dictionary is a mutable, insertion-ordered mapping collection storing unique immutable keys mapped to associated values, providing O(1) average lookup and methods like keys(), values(), items(), get(), update(), and pop().',
    diagram: {
      kind: 'memory',
      title: 'Dictionary Key-Value Mapping',
      stages: [
        {
          label: '1. student = {"name": "Asha", "marks": 88}',
          description: 'Keys "name" and "marks" map directly to values "Asha" and 88.',
          pointers: [
            { name: 'key: "name"', targetId: 'val1' },
            { name: 'key: "marks"', targetId: 'val2' },
          ],
          objects: [
            { id: 'val1', type: 'str', value: '"Asha"' },
            { id: 'val2', type: 'int', value: '88' },
          ],
        },
        {
          label: '2. student["grade"] = "A"',
          description: 'Adds a new key-value pair directly into the dictionary.',
          pointers: [
            { name: 'key: "name"', targetId: 'val1' },
            { name: 'key: "marks"', targetId: 'val2' },
            { name: 'key: "grade"', targetId: 'val3' },
          ],
          objects: [
            { id: 'val1', type: 'str', value: '"Asha"' },
            { id: 'val2', type: 'int', value: '88' },
            { id: 'val3', type: 'str', value: '"A"', highlight: true },
          ],
        },
      ],
    },
    realLifeExample: 'A phonebook or actual dictionary: you look up a unique word/name (key) to get its definition/number (value) instantly.',
    programmingExample: {
      title: 'Dictionary Operations & Methods',
      pseudocode: 'student = {"name": "Asha", "marks": 88}\nstudent["grade"] = "A"\nprint(list(student.keys()))\nprint(student.get("marks"))',
    },
    pythonLab: {
      code: 'student = {"name": "Asha", "marks": 88}\nstudent["grade"] = "A"\nprint(list(student.keys()))\nprint(student.get("marks"))\nprint(student.get("city", "N/A"))',
      expectedOutput: "['name', 'marks', 'grade']\n88\nN/A",
      explanation: 'get() safely returns a default ("N/A") instead of raising KeyError when a key is absent.',
    },
    examAnswers: {
      twoMark: 'A dictionary {} stores unique immutable keys mapped to values. Key methods: keys(), values(), items(), get(), update(), pop().',
      threeMark: 'd[key] raises KeyError if key is missing, whereas d.get(key, default) returns default safely without crashing.',
      fiveMark: [
        'Properties: Curly braces {}, unique & immutable keys, mutable collection.',
        'Essential Methods: keys(), values(), items(), get(), update(), pop().',
        'Iterating over a dictionary with for k, v in d.items().',
      ],
      tenMark: [
        'Dictionary Structure, Key Rules, and Hashing concept.',
        'All Dictionary Methods with examples.',
        'Comparison: List vs Dictionary.',
        'Classic Exam Program: Character / Word Frequency Counter using a dictionary.',
      ],
    },
    quickRevision: [
      'Keys must be unique and immutable (str, int, tuple).',
      'Use d.get(k, default) to avoid KeyError.',
      'items() gives (key, value) pairs.',
    ],
    mcqs: [
      {
        id: 'm4-t9-q1',
        question: 'Which data type CANNOT be used as a Python dictionary key?',
        options: ['str', 'int', 'tuple', 'list'],
        correctIndex: 3,
        explanation: 'Lists are mutable and unhashable, so they cannot be dictionary keys.',
      },
    ],
    outputPrediction: {
      id: 'm4-t9-op',
      prompt: 'Predict the output:',
      code: 'd = {"a": 1, "b": 2}\nd["b"] = 20\nprint(d["b"], d.get("c", 0))',
      expectedOutput: '20 0',
      hint: 'Updating existing key overwrites 2 with 20; "c" defaults to 0.',
    },
    codingExercise: {
      prompt: 'Count character frequencies in "aba" using a dictionary and print the dict.',
      starterCode: 'text = "aba"\nfreq = {}\n# Count frequency of each character\nprint(freq)',
      expectedOutput: "{'a': 2, 'b': 1}",
      solutionCode: 'text = "aba"\nfreq = {}\nfor ch in text:\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq)',
    },
    voiceScript: {
      english: 'Dictionaries store key-value pairs inside curly braces. Keys must be unique and immutable, and using dot get prevents crashes when a key is missing. Expect a frequency-counter question in 10-mark exams.',
      hinglish: 'Dictionary key-value pairs store karti hai. Keys unique aur immutable honi chahiye. Missing key par crash se bachne ke liye d.get() use karte hain, aur frequency counting 10-mark ke liye ready rakho.',
    },
  },
  {
    id: 'm4-t10',
    moduleId: 'mod4',
    order: 10,
    title: 'List Comprehension',
    subtitle: 'Concise one-line list generation and filtering',
    readTimeMin: 4,
    examWeight: '3 / 5 Marks',
    simpleExplanation:
      'List comprehension is a compact, readable one-line syntax to build a new list by transforming and optionally filtering items from an existing iterable.',
    examDefinition:
      'List comprehension is a declarative Python expression [expr for item in iterable if condition] that constructs a new list by applying an expression to filtered elements of an iterable.',
    diagram: {
      kind: 'pipeline',
      title: 'Anatomy: [x**2 for x in range(1, 6) if x % 2 == 0]',
      stages: [
        { heading: '1. Iterable', detail: 'Generates source items 1, 2, 3, 4, 5.', code: 'for x in range(1, 6)' },
        { heading: '2. Filter Condition', detail: 'Keeps only even numbers: 2 and 4.', code: 'if x % 2 == 0' },
        { heading: '3. Transform Expression', detail: 'Squares each kept item: 2**2=4, 4**2=16.', code: 'x**2 -> [4, 16]' },
      ],
    },
    realLifeExample: 'An assembly line: take raw numbers 1–5, filter out odd ones, square the remaining even ones, and pack them into a box.',
    programmingExample: {
      title: 'Squares of Even Numbers',
      pseudocode: 'evens = [x**2 for x in range(1, 6) if x % 2 == 0]\nprint(evens)',
    },
    pythonLab: {
      code: 'evens = [x**2 for x in range(1, 6) if x % 2 == 0]\nprint(evens)\nupper_words = [w.upper() for w in ["bca", "it"]]\nprint(upper_words)',
      expectedOutput: "[4, 16]\n['BCA', 'IT']",
      explanation: 'First comprehension filters evens and squares them; second transforms strings to uppercase.',
    },
    examAnswers: {
      twoMark: 'List comprehension builds a new list in one line using [expression for item in iterable if condition].',
      threeMark: 'It replaces verbose empty-list + for-loop + append() patterns with concise, faster Pythonic syntax.',
      fiveMark: [
        'Syntax breakdown: [transform for var in iterable if filter].',
        'Equivalent standard for-loop conversion.',
        'Examples: squares, even filter, string transformation.',
      ],
      tenMark: [
        'List Comprehension Syntax and Variants (with/without if filter).',
        'Side-by-side comparison: Traditional Loop vs List Comprehension.',
        'Multiple examples: Filtering positives, squaring, extracting initials.',
      ],
    },
    quickRevision: [
      'Syntax: [expr for item in iterable if cond].',
      'Replaces res = []; for ...: res.append(...).',
      'if at the end filters which items enter the list.',
    ],
    mcqs: [
      {
        id: 'm4-t10-q1',
        question: 'What is the output of [x + 1 for x in [10, 20, 30]]?',
        options: ['[10, 20, 30]', '[11, 21, 31]', '[1, 2, 3]', 'Error'],
        correctIndex: 1,
        explanation: 'Adds 1 to each element of [10, 20, 30], producing [11, 21, 31].',
      },
    ],
    outputPrediction: {
      id: 'm4-t10-op',
      prompt: 'Predict the output:',
      code: 'print([n * 2 for n in range(1, 5) if n > 2])',
      expectedOutput: '[6, 8]',
      hint: 'Numbers in 1..4 greater than 2 are 3 and 4; doubled gives [6, 8].',
    },
    codingExercise: {
      prompt: 'Use a list comprehension to build and print cubes [x**3] for x in 1..4.',
      starterCode: '# Build cubes of 1..4 using list comprehension\n',
      expectedOutput: '[1, 8, 27, 64]',
      solutionCode: 'cubes = [x**3 for x in range(1, 5)]\nprint(cubes)',
    },
    voiceScript: {
      english: 'List comprehension lets you replace a 4-line append loop with one expressive line: square brackets, output expression, for loop, and optional if filter.',
      hinglish: 'List comprehension se 4 line ka for-loop aur append ek hi line mein aa jaata hai: [expression for item in iterable if condition].',
    },
  },
];
