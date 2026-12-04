import test from 'node:test';
import assert from 'node:assert/strict';
import { runPython } from './pythonRunner';

test('arithmetic, operator precedence, and print', () => {
  const res = runPython(`
a = 10
b = 20
print("Sum:", a + b)
print(2 + 3 * 4 ** 2)
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, 'Sum: 30\n50');
});

test('tuple assignment and swap without temp variable', () => {
  const res = runPython(`
a, b = 5, 10
a, b = b, a
print(a, b)
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, '10 5');
});

test('if-elif-else, while, for, break, and continue', () => {
  const res = runPython(`
for i in range(1, 6):
    if i == 2:
        continue
    if i == 4:
        break
    print(i, end=" ")
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, '1 3 ');
});

test('recursion and default parameters', () => {
  const res = runPython(`
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)
print(fact(4))

def power(base, exp=2):
    print(base ** exp)
power(5)
power(2, 3)
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, '24\n25\n8');
});

test('string slicing, immutability error, and methods', () => {
  const res = runPython(`
s = "Python"
print(s[1:4], s[::-1])
t = "  bca python  "
print(len(t.strip()))
print(t.strip().replace("bca", "it").upper())
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, 'yth nohtyP\n10\nIT PYTHON');

  const errRes = runPython(`
s = "Python"
s[0] = "J"
`);
  assert.ok(errRes.error && errRes.error.includes('TypeError'));
});

test('lists, aliasing vs cloning, dicts, and list comprehension', () => {
  const res = runPython(`
a = [1, 2, 3]
b = a
b[0] = 99
print(a)

c = a[:]
c[0] = 1
print(a, c)

student = {"name": "Asha", "marks": 88}
student["grade"] = "A"
print(list(student.keys()))
print(student.get("marks"))

evens = [x**2 for x in range(1, 6) if x % 2 == 0]
print(evens)
`);
  assert.equal(res.error, null);
  assert.equal(
    res.stdout,
    "[99, 2, 3]\n[99, 2, 3] [1, 2, 3]\n['name', 'marks', 'grade']\n88\n[4, 16]"
  );
});

test('math and string modules', () => {
  const res = runPython(`
import math
import string
print(math.sqrt(16), math.factorial(4))
print(string.digits)
print('A' in string.ascii_uppercase)
`);
  assert.equal(res.error, null);
  assert.equal(res.stdout, '4 24\n0123456789\nTrue');
});
