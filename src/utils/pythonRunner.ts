export interface PythonRunResult {
  stdout: string;
  error: string | null;
  stepsExecuted: number;
}

type PyValue =
  | number
  | boolean
  | string
  | null
  | PyList
  | PyTuple
  | PyDict
  | PyFunction
  | PyBuiltin
  | PyModule;

interface PyList {
  __type: 'list';
  items: PyValue[];
}

interface PyTuple {
  __type: 'tuple';
  items: PyValue[];
}

interface PyDict {
  __type: 'dict';
  entries: Map<string, { key: PyValue; value: PyValue }>;
}

interface PyFunction {
  __type: 'function';
  name: string;
  params: Array<{ name: string; defaultExpr?: ExprNode }>;
  body: StmtNode[];
  closure: Scope;
}

interface PyBuiltin {
  __type: 'builtin';
  name: string;
  fn: (args: PyValue[], kwargs: Record<string, PyValue>) => PyValue;
}

interface PyModule {
  __type: 'module';
  name: string;
  attrs: Record<string, PyValue>;
}

class ReturnSignal {
  constructor(public value: PyValue) {}
}
class BreakSignal {}
class ContinueSignal {}

function isList(v: PyValue): v is PyList {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'list';
}
function isTuple(v: PyValue): v is PyTuple {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'tuple';
}
function isDict(v: PyValue): v is PyDict {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'dict';
}
function isFunc(v: PyValue): v is PyFunction {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'function';
}
function isBuiltin(v: PyValue): v is PyBuiltin {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'builtin';
}
function isModule(v: PyValue): v is PyModule {
  return typeof v === 'object' && v !== null && '__type' in v && v.__type === 'module';
}

function makeList(items: PyValue[]): PyList {
  return { __type: 'list', items };
}
function makeTuple(items: PyValue[]): PyTuple {
  return { __type: 'tuple', items };
}
function makeDict(pairs: Array<[PyValue, PyValue]> = []): PyDict {
  const entries = new Map<string, { key: PyValue; value: PyValue }>();
  for (const [k, v] of pairs) {
    entries.set(dictKey(k), { key: k, value: v });
  }
  return { __type: 'dict', entries };
}

function dictKey(k: PyValue): string {
  if (typeof k === 'string') return `s:${k}`;
  if (typeof k === 'number') return `n:${k}`;
  if (typeof k === 'boolean') return `b:${k}`;
  if (k === null) return 'none';
  if (isTuple(k)) return `t:(${k.items.map(dictKey).join(',')})`;
  throw new Error(`TypeError: unhashable type: '${pyTypeName(k)}'`);
}

function pyTypeName(v: PyValue): string {
  if (v === null) return 'NoneType';
  if (typeof v === 'boolean') return 'bool';
  if (typeof v === 'number') return Number.isInteger(v) ? 'int' : 'float';
  if (typeof v === 'string') return 'str';
  if (isList(v)) return 'list';
  if (isTuple(v)) return 'tuple';
  if (isDict(v)) return 'dict';
  if (isFunc(v) || isBuiltin(v)) return 'function';
  if (isModule(v)) return 'module';
  return 'object';
}

function pyTruthy(v: PyValue): boolean {
  if (v === null || v === false) return false;
  if (v === true) return true;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') return v.length > 0;
  if (isList(v) || isTuple(v)) return v.items.length > 0;
  if (isDict(v)) return v.entries.size > 0;
  return true;
}

function pyRepr(v: PyValue): string {
  if (v === null) return 'None';
  if (v === true) return 'True';
  if (v === false) return 'False';
  if (typeof v === 'number') return Object.is(v, -0) ? '0' : String(v);
  if (typeof v === 'string') return `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  if (isList(v)) return `[${v.items.map(pyRepr).join(', ')}]`;
  if (isTuple(v)) {
    if (v.items.length === 1) return `(${pyRepr(v.items[0])},)`;
    return `(${v.items.map(pyRepr).join(', ')})`;
  }
  if (isDict(v)) {
    const parts: string[] = [];
    for (const { key, value } of v.entries.values()) {
      parts.push(`${pyRepr(key)}: ${pyRepr(value)}`);
    }
    return `{${parts.join(', ')}}`;
  }
  if (isFunc(v)) return `<function ${v.name}>`;
  if (isBuiltin(v)) return `<built-in function ${v.name}>`;
  if (isModule(v)) return `<module '${v.name}'>`;
  return String(v);
}

function pyStr(v: PyValue): string {
  if (typeof v === 'string') return v;
  return pyRepr(v);
}

function pyEquals(a: PyValue, b: PyValue): boolean {
  if (a === b) return true;
  if (typeof a === 'boolean' && typeof b === 'number') return (a ? 1 : 0) === b;
  if (typeof a === 'number' && typeof b === 'boolean') return a === (b ? 1 : 0);
  if (isList(a) && isList(b)) {
    return a.items.length === b.items.length && a.items.every((x, i) => pyEquals(x, b.items[i]));
  }
  if (isTuple(a) && isTuple(b)) {
    return a.items.length === b.items.length && a.items.every((x, i) => pyEquals(x, b.items[i]));
  }
  if (isDict(a) && isDict(b)) {
    if (a.entries.size !== b.entries.size) return false;
    for (const [k, entry] of a.entries.entries()) {
      const other = b.entries.get(k);
      if (!other || !pyEquals(entry.value, other.value)) return false;
    }
    return true;
  }
  return false;
}

function pyToIterable(v: PyValue): PyValue[] {
  if (typeof v === 'string') return Array.from(v);
  if (isList(v) || isTuple(v)) return v.items;
  if (isDict(v)) return Array.from(v.entries.values()).map((e) => e.key);
  throw new Error(`TypeError: '${pyTypeName(v)}' object is not iterable`);
}

function pySlice<T>(arr: T[], start: number | null, stop: number | null, step: number | null): T[] {
  const s = step === null ? 1 : step;
  if (s === 0) throw new Error('ValueError: slice step cannot be zero');
  const len = arr.length;
  let begin: number;
  let end: number;
  if (s > 0) {
    begin = start === null ? 0 : start < 0 ? Math.max(0, len + start) : Math.min(len, start);
    end = stop === null ? len : stop < 0 ? Math.max(0, len + stop) : Math.min(len, stop);
    const out: T[] = [];
    for (let i = begin; i < end; i += s) out.push(arr[i]);
    return out;
  } else {
    begin = start === null ? len - 1 : start < 0 ? Math.max(-1, len + start) : Math.min(len - 1, start);
    end = stop === null ? -1 : stop < 0 ? Math.max(-1, len + stop) : Math.min(len - 1, stop);
    const out: T[] = [];
    for (let i = begin; i > end; i += s) out.push(arr[i]);
    return out;
  }
}

// --- Lexer & Parser ---

type TokenType =
  | 'NUMBER'
  | 'STRING'
  | 'FSTRING'
  | 'IDENT'
  | 'OP'
  | 'LPAREN'
  | 'RPAREN'
  | 'LBRACKET'
  | 'RBRACKET'
  | 'LBRACE'
  | 'RBRACE'
  | 'COMMA'
  | 'COLON'
  | 'DOT'
  | 'ASSIGN'
  | 'AUGASSIGN'
  | 'EOF';

interface Token {
  type: TokenType;
  value: string;
}

function tokenizeLine(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      i++;
      continue;
    }
    if (ch === '#') break;

    // f-string
    if ((ch === 'f' || ch === 'F') && (src[i + 1] === '"' || src[i + 1] === "'")) {
      const quote = src[i + 1];
      i += 2;
      let str = '';
      while (i < src.length && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < src.length) {
          const next = src[i + 1];
          if (next === 'n') str += '\n';
          else if (next === 't') str += '\t';
          else str += next;
          i += 2;
        } else {
          str += src[i++];
        }
      }
      if (src[i] !== quote) throw new Error('SyntaxError: unterminated string literal');
      i++;
      tokens.push({ type: 'FSTRING', value: str });
      continue;
    }

    // string
    if (ch === '"' || ch === "'") {
      const quote = ch;
      if (src.slice(i, i + 3) === quote.repeat(3)) {
        i += 3;
        const end = src.indexOf(quote.repeat(3), i);
        if (end === -1) throw new Error('SyntaxError: unterminated triple-quoted string');
        tokens.push({ type: 'STRING', value: src.slice(i, end) });
        i = end + 3;
        continue;
      }
      i++;
      let str = '';
      while (i < src.length && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < src.length) {
          const next = src[i + 1];
          if (next === 'n') str += '\n';
          else if (next === 't') str += '\t';
          else str += next;
          i += 2;
        } else {
          str += src[i++];
        }
      }
      if (src[i] !== quote) throw new Error('SyntaxError: unterminated string literal');
      i++;
      tokens.push({ type: 'STRING', value: str });
      continue;
    }

    // number
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let num = '';
      while (i < src.length && /[0-9.]/.test(src[i])) {
        num += src[i++];
      }
      tokens.push({ type: 'NUMBER', value: num });
      continue;
    }

    // identifier or keyword
    if (/[A-Za-z_]/.test(ch)) {
      let ident = '';
      while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) {
        ident += src[i++];
      }
      tokens.push({ type: 'IDENT', value: ident });
      continue;
    }

    // multi-char ops
    const two = src.slice(i, i + 2);
    const three = src.slice(i, i + 3);
    if (three === '//=' || three === '**=') {
      tokens.push({ type: 'AUGASSIGN', value: three });
      i += 3;
      continue;
    }
    if (two === '**' || two === '//' || two === '==' || two === '!=' || two === '<=' || two === '>=') {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }
    if (two === '+=' || two === '-=' || two === '*=' || two === '/=' || two === '%=') {
      tokens.push({ type: 'AUGASSIGN', value: two });
      i += 2;
      continue;
    }

    if ('+-*/%<>'.includes(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }
    if (ch === '=') { tokens.push({ type: 'ASSIGN', value: '=' }); i++; continue; }
    if (ch === '(') { tokens.push({ type: 'LPAREN', value: '(' }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'RPAREN', value: ')' }); i++; continue; }
    if (ch === '[') { tokens.push({ type: 'LBRACKET', value: '[' }); i++; continue; }
    if (ch === ']') { tokens.push({ type: 'RBRACKET', value: ']' }); i++; continue; }
    if (ch === '{') { tokens.push({ type: 'LBRACE', value: '{' }); i++; continue; }
    if (ch === '}') { tokens.push({ type: 'RBRACE', value: '}' }); i++; continue; }
    if (ch === ',') { tokens.push({ type: 'COMMA', value: ',' }); i++; continue; }
    if (ch === ':') { tokens.push({ type: 'COLON', value: ':' }); i++; continue; }
    if (ch === '.') { tokens.push({ type: 'DOT', value: '.' }); i++; continue; }

    throw new Error(`SyntaxError: unexpected character '${ch}'`);
  }
  tokens.push({ type: 'EOF', value: '' });
  return tokens;
}

// --- AST Nodes ---

type ExprNode =
  | { kind: 'literal'; value: PyValue }
  | { kind: 'fstring'; raw: string }
  | { kind: 'var'; name: string }
  | { kind: 'list'; elements: ExprNode[] }
  | { kind: 'tuple'; elements: ExprNode[] }
  | { kind: 'dict'; entries: Array<{ key: ExprNode; value: ExprNode }> }
  | { kind: 'listcomp'; expr: ExprNode; target: string; iter: ExprNode; cond?: ExprNode }
  | { kind: 'unary'; op: string; arg: ExprNode }
  | { kind: 'binop'; op: string; left: ExprNode; right: ExprNode }
  | { kind: 'ternary'; cond: ExprNode; whenTrue: ExprNode; whenFalse: ExprNode }
  | { kind: 'attr'; obj: ExprNode; name: string }
  | { kind: 'index'; obj: ExprNode; index: ExprNode }
  | { kind: 'slice'; obj: ExprNode; start?: ExprNode; stop?: ExprNode; step?: ExprNode }
  | { kind: 'call'; callee: ExprNode; args: Array<{ name?: string; expr: ExprNode }> };

type AssignTarget =
  | { kind: 'var'; name: string }
  | { kind: 'index'; obj: ExprNode; index: ExprNode }
  | { kind: 'tuple'; targets: AssignTarget[] };

type StmtNode =
  | { kind: 'expr'; expr: ExprNode }
  | { kind: 'assign'; target: AssignTarget; value: ExprNode }
  | { kind: 'augassign'; target: AssignTarget; op: string; value: ExprNode }
  | { kind: 'if'; branches: Array<{ cond?: ExprNode; body: StmtNode[] }> }
  | { kind: 'while'; cond: ExprNode; body: StmtNode[] }
  | { kind: 'for'; target: AssignTarget; iter: ExprNode; body: StmtNode[] }
  | { kind: 'def'; name: string; params: Array<{ name: string; defaultExpr?: ExprNode }>; body: StmtNode[] }
  | { kind: 'return'; value?: ExprNode }
  | { kind: 'break' }
  | { kind: 'continue' }
  | { kind: 'pass' }
  | { kind: 'global'; names: string[] }
  | { kind: 'import'; module: string; alias?: string }
  | { kind: 'from_import'; module: string; names: Array<{ name: string; alias?: string }> };

class ExprParser {
  private pos = 0;
  constructor(private tokens: Token[]) {}

  peek(offset = 0): Token {
    return this.tokens[this.pos + offset] || { type: 'EOF', value: '' };
  }
  consume(): Token {
    return this.tokens[this.pos++];
  }
  match(type: TokenType, value?: string): boolean {
    const t = this.peek();
    if (t.type !== type) return false;
    if (value !== undefined && t.value !== value) return false;
    this.pos++;
    return true;
  }
  expect(type: TokenType, value?: string): Token {
    const t = this.peek();
    if (t.type !== type || (value !== undefined && t.value !== value)) {
      throw new Error(`SyntaxError: expected ${value || type}, got '${t.value || t.type}'`);
    }
    this.pos++;
    return t;
  }

  parseExpressionOrTuple(): ExprNode {
    const first = this.parseExpression();
    if (!this.match('COMMA')) return first;
    const elements: ExprNode[] = [first];
    while (this.peek().type !== 'EOF' && this.peek().type !== 'ASSIGN' && this.peek().type !== 'AUGASSIGN') {
      if (this.peek().type === 'RPAREN' || this.peek().type === 'RBRACKET' || this.peek().type === 'COLON') break;
      elements.push(this.parseExpression());
      if (!this.match('COMMA')) break;
    }
    return { kind: 'tuple', elements };
  }

  parseExpression(): ExprNode {
    const expr = this.parseOr();
    if (this.match('IDENT', 'if')) {
      const cond = this.parseOr();
      this.expect('IDENT', 'else');
      const whenFalse = this.parseExpression();
      return { kind: 'ternary', cond, whenTrue: expr, whenFalse };
    }
    return expr;
  }

  parseOr(): ExprNode {
    let left = this.parseAnd();
    while (this.match('IDENT', 'or')) {
      const right = this.parseAnd();
      left = { kind: 'binop', op: 'or', left, right };
    }
    return left;
  }

  parseAnd(): ExprNode {
    let left = this.parseNot();
    while (this.match('IDENT', 'and')) {
      const right = this.parseNot();
      left = { kind: 'binop', op: 'and', left, right };
    }
    return left;
  }

  parseNot(): ExprNode {
    if (this.match('IDENT', 'not')) {
      return { kind: 'unary', op: 'not', arg: this.parseNot() };
    }
    return this.parseCompare();
  }

  parseCompare(): ExprNode {
    const left = this.parseAddSub();
    const comparisons: Array<{ op: string; right: ExprNode }> = [];
    while (true) {
      const t = this.peek();
      if (t.type === 'OP' && ['==', '!=', '<', '<=', '>', '>='].includes(t.value)) {
        this.consume();
        comparisons.push({ op: t.value, right: this.parseAddSub() });
      } else if (t.type === 'IDENT' && t.value === 'in') {
        this.consume();
        comparisons.push({ op: 'in', right: this.parseAddSub() });
      } else if (t.type === 'IDENT' && t.value === 'not' && this.peek(1).type === 'IDENT' && this.peek(1).value === 'in') {
        this.consume();
        this.consume();
        comparisons.push({ op: 'not in', right: this.parseAddSub() });
      } else if (t.type === 'IDENT' && t.value === 'is') {
        this.consume();
        if (this.match('IDENT', 'not')) {
          comparisons.push({ op: 'is not', right: this.parseAddSub() });
        } else {
          comparisons.push({ op: 'is', right: this.parseAddSub() });
        }
      } else {
        break;
      }
    }
    if (comparisons.length === 0) return left;
    // Support chained comparisons like 1 <= x <= 10
    let result: ExprNode = { kind: 'binop', op: comparisons[0].op, left, right: comparisons[0].right };
    for (let i = 1; i < comparisons.length; i++) {
      const prevRight = comparisons[i - 1].right;
      const nextComp: ExprNode = { kind: 'binop', op: comparisons[i].op, left: prevRight, right: comparisons[i].right };
      result = { kind: 'binop', op: 'and', left: result, right: nextComp };
    }
    return result;
  }

  parseAddSub(): ExprNode {
    let left = this.parseMulDiv();
    while (this.peek().type === 'OP' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value;
      left = { kind: 'binop', op, left, right: this.parseMulDiv() };
    }
    return left;
  }

  parseMulDiv(): ExprNode {
    let left = this.parseUnary();
    while (this.peek().type === 'OP' && ['*', '/', '//', '%'].includes(this.peek().value)) {
      const op = this.consume().value;
      left = { kind: 'binop', op, left, right: this.parseUnary() };
    }
    return left;
  }

  parseUnary(): ExprNode {
    if (this.peek().type === 'OP' && (this.peek().value === '-' || this.peek().value === '+')) {
      const op = this.consume().value;
      return { kind: 'unary', op, arg: this.parseUnary() };
    }
    return this.parsePower();
  }

  parsePower(): ExprNode {
    const base = this.parsePostfix();
    if (this.match('OP', '**')) {
      // right-associative
      return { kind: 'binop', op: '**', left: base, right: this.parseUnary() };
    }
    return base;
  }

  parsePostfix(): ExprNode {
    let expr = this.parsePrimary();
    while (true) {
      if (this.match('DOT')) {
        const name = this.expect('IDENT').value;
        expr = { kind: 'attr', obj: expr, name };
      } else if (this.match('LPAREN')) {
        const args: Array<{ name?: string; expr: ExprNode }> = [];
        while (!this.match('RPAREN')) {
          if (this.peek().type === 'IDENT' && this.peek(1).type === 'ASSIGN') {
            const name = this.consume().value;
            this.consume(); // =
            args.push({ name, expr: this.parseExpression() });
          } else {
            args.push({ expr: this.parseExpression() });
          }
          if (!this.match('COMMA')) {
            this.expect('RPAREN');
            break;
          }
        }
        expr = { kind: 'call', callee: expr, args };
      } else if (this.match('LBRACKET')) {
        // index or slice
        let start: ExprNode | undefined;
        let stop: ExprNode | undefined;
        let step: ExprNode | undefined;
        if (this.peek().type !== 'COLON') {
          start = this.parseExpression();
        }
        if (this.match('COLON')) {
          if (this.peek().type !== 'COLON' && this.peek().type !== 'RBRACKET') {
            stop = this.parseExpression();
          }
          if (this.match('COLON')) {
            if (this.peek().type !== 'RBRACKET') {
              step = this.parseExpression();
            }
          }
          this.expect('RBRACKET');
          expr = { kind: 'slice', obj: expr, start, stop, step };
        } else {
          this.expect('RBRACKET');
          expr = { kind: 'index', obj: expr, index: start! };
        }
      } else {
        break;
      }
    }
    return expr;
  }

  parsePrimary(): ExprNode {
    const t = this.peek();
    if (t.type === 'NUMBER') {
      this.consume();
      const val = t.value.includes('.') ? parseFloat(t.value) : parseInt(t.value, 10);
      return { kind: 'literal', value: val };
    }
    if (t.type === 'STRING') {
      this.consume();
      return { kind: 'literal', value: t.value };
    }
    if (t.type === 'FSTRING') {
      this.consume();
      return { kind: 'fstring', raw: t.value };
    }
    if (t.type === 'IDENT') {
      this.consume();
      if (t.value === 'True') return { kind: 'literal', value: true };
      if (t.value === 'False') return { kind: 'literal', value: false };
      if (t.value === 'None') return { kind: 'literal', value: null };
      return { kind: 'var', name: t.value };
    }
    if (this.match('LPAREN')) {
      if (this.match('RPAREN')) return { kind: 'tuple', elements: [] };
      const first = this.parseExpression();
      if (this.match('COMMA')) {
        const elements: ExprNode[] = [first];
        while (this.peek().type !== 'RPAREN') {
          elements.push(this.parseExpression());
          if (!this.match('COMMA')) break;
        }
        this.expect('RPAREN');
        return { kind: 'tuple', elements };
      }
      this.expect('RPAREN');
      return first;
    }
    if (this.match('LBRACKET')) {
      if (this.match('RBRACKET')) return { kind: 'list', elements: [] };
      const first = this.parseExpression();
      if (this.match('IDENT', 'for')) {
        const target = this.expect('IDENT').value;
        this.expect('IDENT', 'in');
        const iter = this.parseOr();
        let cond: ExprNode | undefined;
        if (this.match('IDENT', 'if')) {
          cond = this.parseExpression();
        }
        this.expect('RBRACKET');
        return { kind: 'listcomp', expr: first, target, iter, cond };
      }
      const elements: ExprNode[] = [first];
      while (this.match('COMMA')) {
        if (this.peek().type === 'RBRACKET') break;
        elements.push(this.parseExpression());
      }
      this.expect('RBRACKET');
      return { kind: 'list', elements };
    }
    if (this.match('LBRACE')) {
      if (this.match('RBRACE')) return { kind: 'dict', entries: [] };
      const entries: Array<{ key: ExprNode; value: ExprNode }> = [];
      while (true) {
        const key = this.parseExpression();
        this.expect('COLON');
        const value = this.parseExpression();
        entries.push({ key, value });
        if (!this.match('COMMA')) break;
        if (this.peek().type === 'RBRACE') break;
      }
      this.expect('RBRACE');
      return { kind: 'dict', entries };
    }
    throw new Error(`SyntaxError: unexpected token '${t.value || t.type}'`);
  }
}

// Join multi-line brackets/parens/braces into logical lines
interface LogicalLine {
  indent: number;
  text: string;
}

function splitLogicalLines(code: string): LogicalLine[] {
  const rawLines = code.split('\n');
  const logical: LogicalLine[] = [];
  let buffer = '';
  let bufferIndent = 0;
  let depth = 0;
  let inTriple: string | null = null;

  for (const raw of rawLines) {
    // Strip trailing comments outside strings when tracking depth
    const stripped = raw.trim();
    if (!inTriple && depth === 0) {
      if (stripped === '' || stripped.startsWith('#')) continue;
      if ((stripped.startsWith('"""') && stripped.endsWith('"""') && stripped.length > 6) ||
          (stripped.startsWith("'''") && stripped.endsWith("'''") && stripped.length > 6)) {
        continue; // ignore standalone docstring line
      }
      if (stripped.startsWith('"""') || stripped.startsWith("'''")) {
        inTriple = stripped.slice(0, 3);
        continue;
      }
      const match = raw.match(/^([ \t]*)/);
      const indentStr = match ? match[1].replace(/\t/g, '    ') : '';
      bufferIndent = indentStr.length;
      buffer = stripped;
    } else if (inTriple) {
      if (stripped.includes(inTriple)) {
        inTriple = null;
      }
      continue;
    } else {
      buffer += ' ' + stripped;
    }

    // Recalculate bracket depth across buffer
    depth = 0;
    let quote: string | null = null;
    for (let i = 0; i < buffer.length; i++) {
      const ch = buffer[i];
      if (quote) {
        if (ch === '\\') { i++; continue; }
        if (ch === quote) quote = null;
      } else {
        if (ch === '#') break;
        if (ch === '"' || ch === "'") quote = ch;
        else if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
      }
    }

    if (depth === 0) {
      logical.push({ indent: bufferIndent, text: buffer });
      buffer = '';
    }
  }
  if (buffer) {
    logical.push({ indent: bufferIndent, text: buffer });
  }
  return logical;
}

function splitTopLevelByComma(s: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      cur += ch;
      if (ch === '\\' && i + 1 < s.length) { cur += s[++i]; continue; }
      if (ch === quote) quote = null;
    } else {
      if (ch === '"' || ch === "'") { quote = ch; cur += ch; }
      else if ('([{'.includes(ch)) { depth++; cur += ch; }
      else if (')]}'.includes(ch)) { depth--; cur += ch; }
      else if (ch === ',' && depth === 0) {
        if (cur.trim()) parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function findTopLevelColon(s: string): number {
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
    } else {
      if (ch === '#') return -1;
      if (ch === '"' || ch === "'") quote = ch;
      else if ('([{'.includes(ch)) depth++;
      else if (')]}'.includes(ch)) depth--;
      else if (ch === ':' && depth === 0) return i;
    }
  }
  return -1;
}

function parseAssignTarget(exprStr: string): AssignTarget {
  const trimmed = exprStr.trim();
  const parts = splitTopLevelByComma(trimmed);
  if (parts.length > 1 || (trimmed.startsWith('(') && trimmed.endsWith(')') && trimmed.includes(','))) {
    const inner = trimmed.startsWith('(') && trimmed.endsWith(')') ? trimmed.slice(1, -1) : trimmed;
    return {
      kind: 'tuple',
      targets: splitTopLevelByComma(inner).map(parseAssignTarget),
    };
  }
  const node = new ExprParser(tokenizeLine(trimmed)).parseExpression();
  if (node.kind === 'var') return { kind: 'var', name: node.name };
  if (node.kind === 'index') return { kind: 'index', obj: node.obj, index: node.index };
  throw new Error(`SyntaxError: cannot assign to '${trimmed}'`);
}

function findTopLevelAssignment(s: string): { lhs: string; op: string; rhs: string } | null {
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
    } else {
      if (ch === '#') break;
      if (ch === '"' || ch === "'") quote = ch;
      else if ('([{'.includes(ch)) depth++;
      else if (')]}'.includes(ch)) depth--;
      else if (depth === 0) {
        const three = s.slice(i, i + 3);
        if (three === '//=' || three === '**=') {
          return { lhs: s.slice(0, i).trim(), op: three, rhs: s.slice(i + 3).trim() };
        }
        const two = s.slice(i, i + 2);
        if (['+=', '-=', '*=', '/=', '%='].includes(two)) {
          return { lhs: s.slice(0, i).trim(), op: two, rhs: s.slice(i + 2).trim() };
        }
        if (['==', '!=', '<=', '>='].includes(two)) {
          i++;
          continue;
        }
        if (ch === '=') {
          return { lhs: s.slice(0, i).trim(), op: '=', rhs: s.slice(i + 1).trim() };
        }
      }
    }
  }
  return null;
}

function parseSingleLineStatement(text: string): StmtNode {
  const trimmed = text.trim();
  if (trimmed === 'pass') return { kind: 'pass' };
  if (trimmed === 'break') return { kind: 'break' };
  if (trimmed === 'continue') return { kind: 'continue' };
  if (trimmed === 'return') return { kind: 'return' };
  if (trimmed.startsWith('return ')) {
    const rhs = trimmed.slice(7).trim();
    return { kind: 'return', value: new ExprParser(tokenizeLine(rhs)).parseExpressionOrTuple() };
  }
  if (trimmed.startsWith('global ')) {
    const names = trimmed.slice(7).split(',').map((s) => s.trim()).filter(Boolean);
    return { kind: 'global', names };
  }
  if (trimmed.startsWith('import ')) {
    const rest = trimmed.slice(7).trim();
    const asMatch = rest.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+as\s+([A-Za-z_][A-Za-z0-9_]*)$/);
    if (asMatch) return { kind: 'import', module: asMatch[1], alias: asMatch[2] };
    return { kind: 'import', module: rest };
  }
  if (trimmed.startsWith('from ')) {
    const m = trimmed.match(/^from\s+([A-Za-z_][A-Za-z0-9_]*)\s+import\s+(.+)$/);
    if (!m) throw new Error(`SyntaxError: invalid import statement '${trimmed}'`);
    const names = m[2].split(',').map((part) => {
      const asMatch = part.trim().match(/^([A-Za-z_*][A-Za-z0-9_]*)\s+as\s+([A-Za-z_][A-Za-z0-9_]*)$/);
      if (asMatch) return { name: asMatch[1], alias: asMatch[2] };
      return { name: part.trim() };
    });
    return { kind: 'from_import', module: m[1], names };
  }

  const assign = findTopLevelAssignment(trimmed);
  if (assign) {
    const target = parseAssignTarget(assign.lhs);
    const value = new ExprParser(tokenizeLine(assign.rhs)).parseExpressionOrTuple();
    if (assign.op === '=') return { kind: 'assign', target, value };
    return { kind: 'augassign', target, op: assign.op, value };
  }

  return { kind: 'expr', expr: new ExprParser(tokenizeLine(trimmed)).parseExpressionOrTuple() };
}

function parseBlock(lines: LogicalLine[], startIdx: number, minIndent: number): { stmts: StmtNode[]; nextIdx: number } {
  const stmts: StmtNode[] = [];
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    if (line.indent < minIndent) break;
    if (line.indent > minIndent) {
      throw new Error(`IndentationError: unexpected indent near '${line.text}'`);
    }

    const text = line.text;

    if (text.startsWith('if ')) {
      const branches: Array<{ cond?: ExprNode; body: StmtNode[] }> = [];
      const colonIdx = findTopLevelColon(text);
      if (colonIdx === -1) throw new Error(`SyntaxError: expected ':' in '${text}'`);
      const cond = new ExprParser(tokenizeLine(text.slice(3, colonIdx))).parseExpression();
      const inlineBody = text.slice(colonIdx + 1).trim();
      if (inlineBody) {
        branches.push({ cond, body: [parseSingleLineStatement(inlineBody)] });
        i++;
      } else {
        const res = parseIndentedBody(lines, i + 1, minIndent);
        branches.push({ cond, body: res.stmts });
        i = res.nextIdx;
      }
      while (i < lines.length && lines[i].indent === minIndent) {
        const nextText = lines[i].text;
        if (nextText.startsWith('elif ')) {
          const cIdx = findTopLevelColon(nextText);
          if (cIdx === -1) throw new Error(`SyntaxError: expected ':' in '${nextText}'`);
          const elifCond = new ExprParser(tokenizeLine(nextText.slice(5, cIdx))).parseExpression();
          const inline = nextText.slice(cIdx + 1).trim();
          if (inline) {
            branches.push({ cond: elifCond, body: [parseSingleLineStatement(inline)] });
            i++;
          } else {
            const res = parseIndentedBody(lines, i + 1, minIndent);
            branches.push({ cond: elifCond, body: res.stmts });
            i = res.nextIdx;
          }
        } else if (nextText.startsWith('else:')) {
          const inline = nextText.slice(5).trim();
          if (inline) {
            branches.push({ body: [parseSingleLineStatement(inline)] });
            i++;
          } else {
            const res = parseIndentedBody(lines, i + 1, minIndent);
            branches.push({ body: res.stmts });
            i = res.nextIdx;
          }
          break;
        } else {
          break;
        }
      }
      stmts.push({ kind: 'if', branches });
      continue;
    }

    if (text.startsWith('while ')) {
      const colonIdx = findTopLevelColon(text);
      if (colonIdx === -1) throw new Error(`SyntaxError: expected ':' in '${text}'`);
      const cond = new ExprParser(tokenizeLine(text.slice(6, colonIdx))).parseExpression();
      const inline = text.slice(colonIdx + 1).trim();
      if (inline) {
        stmts.push({ kind: 'while', cond, body: [parseSingleLineStatement(inline)] });
        i++;
      } else {
        const res = parseIndentedBody(lines, i + 1, minIndent);
        stmts.push({ kind: 'while', cond, body: res.stmts });
        i = res.nextIdx;
      }
      continue;
    }

    if (text.startsWith('for ')) {
      const colonIdx = findTopLevelColon(text);
      if (colonIdx === -1) throw new Error(`SyntaxError: expected ':' in '${text}'`);
      const header = text.slice(4, colonIdx).trim();
      // split on first top-level " in "
      const inMatch = header.match(/^(.+?)\s+in\s+(.+)$/);
      if (!inMatch) throw new Error(`SyntaxError: invalid for loop '${text}'`);
      const target = parseAssignTarget(inMatch[1]);
      const iter = new ExprParser(tokenizeLine(inMatch[2])).parseExpressionOrTuple();
      const inline = text.slice(colonIdx + 1).trim();
      if (inline) {
        stmts.push({ kind: 'for', target, iter, body: [parseSingleLineStatement(inline)] });
        i++;
      } else {
        const res = parseIndentedBody(lines, i + 1, minIndent);
        stmts.push({ kind: 'for', target, iter, body: res.stmts });
        i = res.nextIdx;
      }
      continue;
    }

    if (text.startsWith('def ')) {
      const colonIdx = findTopLevelColon(text);
      if (colonIdx === -1) throw new Error(`SyntaxError: expected ':' in '${text}'`);
      const header = text.slice(4, colonIdx).trim();
      const m = header.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*\((.*)\)$/);
      if (!m) throw new Error(`SyntaxError: invalid function definition '${text}'`);
      const name = m[1];
      const rawParams = m[2].trim() ? splitTopLevelByComma(m[2]) : [];
      const params = rawParams.map((p) => {
        const eq = p.indexOf('=');
        if (eq !== -1) {
          return {
            name: p.slice(0, eq).trim(),
            defaultExpr: new ExprParser(tokenizeLine(p.slice(eq + 1).trim())).parseExpression(),
          };
        }
        return { name: p.trim() };
      });
      const inline = text.slice(colonIdx + 1).trim();
      if (inline) {
        stmts.push({ kind: 'def', name, params, body: [parseSingleLineStatement(inline)] });
        i++;
      } else {
        const res = parseIndentedBody(lines, i + 1, minIndent);
        stmts.push({ kind: 'def', name, params, body: res.stmts });
        i = res.nextIdx;
      }
      continue;
    }

    stmts.push(parseSingleLineStatement(text));
    i++;
  }

  return { stmts, nextIdx: i };
}

function parseIndentedBody(lines: LogicalLine[], startIdx: number, parentIndent: number) {
  if (startIdx >= lines.length || lines[startIdx].indent <= parentIndent) {
    throw new Error('IndentationError: expected an indented block');
  }
  return parseBlock(lines, startIdx, lines[startIdx].indent);
}

// --- Scope & Evaluator ---

class Scope {
  vars = new Map<string, PyValue>();
  globals = new Set<string>();
  constructor(public parent: Scope | null = null) {}

  get(name: string): PyValue {
    if (this.globals.has(name) && this.parent) {
      return this.root().get(name);
    }
    if (this.vars.has(name)) return this.vars.get(name)!;
    if (this.parent) return this.parent.get(name);
    throw new Error(`NameError: name '${name}' is not defined`);
  }

  set(name: string, val: PyValue): void {
    if (this.globals.has(name) && this.parent) {
      this.root().set(name, val);
      return;
    }
    this.vars.set(name, val);
  }

  root(): Scope {
    let cur: Scope = this;
    while (cur.parent) cur = cur.parent;
    return cur;
  }
}

export function runPython(code: string): PythonRunResult {
  const outputLines: string[] = [];
  let steps = 0;
  const MAX_STEPS = 12000;

  function tick() {
    steps++;
    if (steps > MAX_STEPS) {
      throw new Error('RuntimeError: execution limit exceeded (possible infinite loop or recursion)');
    }
  }

  const mathModule: PyModule = {
    __type: 'module',
    name: 'math',
    attrs: {
      pi: Math.PI,
      e: Math.E,
      sqrt: {
        __type: 'builtin',
        name: 'math.sqrt',
        fn: ([x]) => Math.sqrt(Number(x)),
      },
      factorial: {
        __type: 'builtin',
        name: 'math.factorial',
        fn: ([x]) => {
          const n = Number(x);
          if (!Number.isInteger(n) || n < 0) throw new Error('ValueError: factorial() not defined for negative/non-integer values');
          let res = 1;
          for (let i = 2; i <= n; i++) res *= i;
          return res;
        },
      },
      pow: { __type: 'builtin', name: 'math.pow', fn: ([a, b]) => Math.pow(Number(a), Number(b)) },
      floor: { __type: 'builtin', name: 'math.floor', fn: ([x]) => Math.floor(Number(x)) },
      ceil: { __type: 'builtin', name: 'math.ceil', fn: ([x]) => Math.ceil(Number(x)) },
      fabs: { __type: 'builtin', name: 'math.fabs', fn: ([x]) => Math.abs(Number(x)) },
      gcd: {
        __type: 'builtin',
        name: 'math.gcd',
        fn: ([a, b]) => {
          let x = Math.abs(Number(a));
          let y = Math.abs(Number(b));
          while (y !== 0) { const t = y; y = x % y; x = t; }
          return x;
        },
      },
    },
  };

  const stringModule: PyModule = {
    __type: 'module',
    name: 'string',
    attrs: {
      digits: '0123456789',
      ascii_lowercase: 'abcdefghijklmnopqrstuvwxyz',
      ascii_uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      ascii_letters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
      punctuation: '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~',
      whitespace: ' \t\n\r\x0b\x0c',
    },
  };

  const modules: Record<string, PyModule> = {
    math: mathModule,
    string: stringModule,
  };

  const globalScope = new Scope(null);

  const registerBuiltin = (name: string, fn: (args: PyValue[], kwargs: Record<string, PyValue>) => PyValue) => {
    globalScope.set(name, { __type: 'builtin', name, fn });
  };

  let currentStdoutLine = '';
  const flushPrint = (text: string, end: string) => {
    const full = currentStdoutLine + text + end;
    const lines = full.split('\n');
    currentStdoutLine = lines.pop() ?? '';
    for (const l of lines) {
      outputLines.push(l);
    }
  };

  registerBuiltin('print', (args, kwargs) => {
    const sep = kwargs.sep !== undefined ? pyStr(kwargs.sep) : ' ';
    const end = kwargs.end !== undefined ? pyStr(kwargs.end) : '\n';
    const text = args.map((a) => pyStr(a)).join(sep);
    flushPrint(text, end);
    return null;
  });

  registerBuiltin('len', ([x]) => {
    if (typeof x === 'string') return x.length;
    if (isList(x) || isTuple(x)) return x.items.length;
    if (isDict(x)) return x.entries.size;
    throw new Error(`TypeError: object of type '${pyTypeName(x)}' has no len()`);
  });

  registerBuiltin('type', ([x]) => `<class '${pyTypeName(x)}'>`);

  registerBuiltin('int', ([x]) => {
    if (typeof x === 'number') return Math.trunc(x);
    if (typeof x === 'boolean') return x ? 1 : 0;
    if (typeof x === 'string') {
      const n = parseInt(x.trim(), 10);
      if (Number.isNaN(n)) throw new Error(`ValueError: invalid literal for int(): '${x}'`);
      return n;
    }
    throw new Error(`TypeError: int() argument must be a string or number`);
  });

  registerBuiltin('float', ([x]) => {
    const n = Number(x);
    if (Number.isNaN(n)) throw new Error(`ValueError: could not convert string to float: '${x}'`);
    return n;
  });

  registerBuiltin('str', ([x]) => pyStr(x));
  registerBuiltin('bool', ([x]) => pyTruthy(x));
  registerBuiltin('list', ([x]) => makeList(x === undefined ? [] : [...pyToIterable(x)]));
  registerBuiltin('tuple', ([x]) => makeTuple(x === undefined ? [] : [...pyToIterable(x)]));
  registerBuiltin('abs', ([x]) => Math.abs(Number(x)));
  registerBuiltin('round', ([x, n]) => {
    const num = Number(x);
    if (n === undefined) return Math.round(num);
    const f = Math.pow(10, Number(n));
    return Math.round(num * f) / f;
  });

  registerBuiltin('range', (args) => {
    let start = 0;
    let stop = 0;
    let step = 1;
    if (args.length === 1) stop = Number(args[0]);
    else if (args.length === 2) { start = Number(args[0]); stop = Number(args[1]); }
    else if (args.length === 3) { start = Number(args[0]); stop = Number(args[1]); step = Number(args[2]); }
    else throw new Error('TypeError: range expected 1 to 3 arguments');
    if (step === 0) throw new Error('ValueError: range() arg 3 must not be zero');
    const items: number[] = [];
    if (step > 0) {
      for (let i = start; i < stop; i += step) items.push(i);
    } else {
      for (let i = start; i > stop; i += step) items.push(i);
    }
    return makeList(items);
  });

  registerBuiltin('enumerate', (args) => {
    const seq = pyToIterable(args[0]);
    const start = args[1] !== undefined ? Number(args[1]) : 0;
    return makeList(seq.map((val, idx) => makeTuple([start + idx, val])));
  });

  registerBuiltin('sum', (args) => {
    const seq = pyToIterable(args[0]);
    let total = args[1] !== undefined ? Number(args[1]) : 0;
    for (const item of seq) total += Number(item);
    return total;
  });

  registerBuiltin('min', (args) => {
    const seq = args.length === 1 ? pyToIterable(args[0]) : args;
    if (seq.length === 0) throw new Error('ValueError: min() iterable argument is empty');
    return seq.reduce((a, b) => ((a as number) < (b as number) ? a : b));
  });

  registerBuiltin('max', (args) => {
    const seq = args.length === 1 ? pyToIterable(args[0]) : args;
    if (seq.length === 0) throw new Error('ValueError: max() iterable argument is empty');
    return seq.reduce((a, b) => ((a as number) > (b as number) ? a : b));
  });

  registerBuiltin('sorted', (args, kwargs) => {
    const items = [...pyToIterable(args[0])];
    const rev = Boolean(kwargs.reverse);
    items.sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return a - b;
      return String(a).localeCompare(String(b));
    });
    if (rev) items.reverse();
    return makeList(items);
  });

  registerBuiltin('divmod', ([a, b]) => {
    const x = Number(a);
    const y = Number(b);
    if (y === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    const q = Math.floor(x / y);
    const r = x - q * y;
    return makeTuple([q, r]);
  });

  function getAttr(obj: PyValue, name: string): PyValue {
    if (isModule(obj)) {
      if (name in obj.attrs) return obj.attrs[name];
      throw new Error(`AttributeError: module '${obj.name}' has no attribute '${name}'`);
    }
    if (typeof obj === 'string') {
      const strMethods: Record<string, (args: PyValue[]) => PyValue> = {
        upper: () => obj.toUpperCase(),
        lower: () => obj.toLowerCase(),
        title: () => obj.replace(/\b\w/g, (c) => c.toUpperCase()),
        capitalize: () => obj.charAt(0).toUpperCase() + obj.slice(1).toLowerCase(),
        strip: () => obj.trim(),
        lstrip: () => obj.trimStart(),
        rstrip: () => obj.trimEnd(),
        split: ([sep]) => makeList(sep === undefined ? obj.trim().split(/\s+/).filter(Boolean) : obj.split(String(sep))),
        join: ([iter]) => pyToIterable(iter).map(pyStr).join(obj),
        replace: ([oldS, newS]) => obj.split(String(oldS)).join(String(newS)),
        find: ([sub]) => obj.indexOf(String(sub)),
        count: ([sub]) => obj.split(String(sub)).length - 1,
        startswith: ([p]) => obj.startsWith(String(p)),
        endswith: ([s]) => obj.endsWith(String(s)),
        isdigit: () => /^\d+$/.test(obj),
        isalpha: () => /^[A-Za-z]+$/.test(obj),
      };
      if (name in strMethods) {
        return { __type: 'builtin', name: `str.${name}`, fn: (args) => strMethods[name](args) };
      }
    }
    if (isList(obj)) {
      const listMethods: Record<string, (args: PyValue[], kwargs: Record<string, PyValue>) => PyValue> = {
        append: ([x]) => { obj.items.push(x); return null; },
        extend: ([iter]) => { obj.items.push(...pyToIterable(iter)); return null; },
        insert: ([idx, x]) => { obj.items.splice(Number(idx), 0, x); return null; },
        remove: ([x]) => {
          const i = obj.items.findIndex((item) => pyEquals(item, x));
          if (i === -1) throw new Error('ValueError: list.remove(x): x not in list');
          obj.items.splice(i, 1);
          return null;
        },
        pop: ([idx]) => {
          if (obj.items.length === 0) throw new Error('IndexError: pop from empty list');
          if (idx === undefined) return obj.items.pop()!;
          const raw = Number(idx);
          const pos = raw < 0 ? obj.items.length + raw : raw;
          if (pos < 0 || pos >= obj.items.length) throw new Error('IndexError: pop index out of range');
          return obj.items.splice(pos, 1)[0];
        },
        sort: (_args, kwargs) => {
          const rev = Boolean(kwargs.reverse);
          obj.items.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))));
          if (rev) obj.items.reverse();
          return null;
        },
        reverse: () => { obj.items.reverse(); return null; },
        count: ([x]) => obj.items.filter((item) => pyEquals(item, x)).length,
        index: ([x]) => {
          const i = obj.items.findIndex((item) => pyEquals(item, x));
          if (i === -1) throw new Error(`ValueError: ${pyRepr(x)} is not in list`);
          return i;
        },
        copy: () => makeList([...obj.items]),
        clear: () => { obj.items.length = 0; return null; },
      };
      if (name in listMethods) {
        return { __type: 'builtin', name: `list.${name}`, fn: listMethods[name] };
      }
    }
    if (isDict(obj)) {
      const dictMethods: Record<string, (args: PyValue[]) => PyValue> = {
        keys: () => makeList(Array.from(obj.entries.values()).map((e) => e.key)),
        values: () => makeList(Array.from(obj.entries.values()).map((e) => e.value)),
        items: () => makeList(Array.from(obj.entries.values()).map((e) => makeTuple([e.key, e.value]))),
        get: ([k, def]) => {
          const entry = obj.entries.get(dictKey(k));
          return entry ? entry.value : (def !== undefined ? def : null);
        },
        pop: ([k, def]) => {
          const dk = dictKey(k);
          const entry = obj.entries.get(dk);
          if (entry) { obj.entries.delete(dk); return entry.value; }
          if (def !== undefined) return def;
          throw new Error(`KeyError: ${pyRepr(k)}`);
        },
        update: ([other]) => {
          if (!isDict(other)) throw new Error('TypeError: update() expects a dict');
          for (const [k, entry] of other.entries.entries()) obj.entries.set(k, entry);
          return null;
        },
        clear: () => { obj.entries.clear(); return null; },
      };
      if (name in dictMethods) {
        return { __type: 'builtin', name: `dict.${name}`, fn: dictMethods[name] };
      }
    }
    throw new Error(`AttributeError: '${pyTypeName(obj)}' object has no attribute '${name}'`);
  }

  function callValue(fn: PyValue, posArgs: PyValue[], kwargs: Record<string, PyValue>): PyValue {
    if (isBuiltin(fn)) {
      return fn.fn(posArgs, kwargs);
    }
    if (isFunc(fn)) {
      const fnScope = new Scope(fn.closure);
      fn.params.forEach((param, idx) => {
        if (idx < posArgs.length) {
          fnScope.set(param.name, posArgs[idx]);
        } else if (param.name in kwargs) {
          fnScope.set(param.name, kwargs[param.name]);
        } else if (param.defaultExpr) {
          fnScope.set(param.name, evalExpr(param.defaultExpr, fn.closure));
        } else {
          throw new Error(`TypeError: ${fn.name}() missing required argument: '${param.name}'`);
        }
      });
      try {
        execBlock(fn.body, fnScope);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value;
        throw sig;
      }
      return null;
    }
    throw new Error(`TypeError: '${pyTypeName(fn)}' object is not callable`);
  }

  function evalExpr(node: ExprNode, scope: Scope): PyValue {
    tick();
    switch (node.kind) {
      case 'literal':
        return node.value;
      case 'fstring': {
        return node.raw.replace(/\{([^}]+)\}/g, (_m, inner) => {
          const expr = new ExprParser(tokenizeLine(inner)).parseExpression();
          return pyStr(evalExpr(expr, scope));
        });
      }
      case 'var':
        return scope.get(node.name);
      case 'list':
        return makeList(node.elements.map((e) => evalExpr(e, scope)));
      case 'tuple':
        return makeTuple(node.elements.map((e) => evalExpr(e, scope)));
      case 'dict': {
        const pairs: Array<[PyValue, PyValue]> = node.entries.map((e) => [
          evalExpr(e.key, scope),
          evalExpr(e.value, scope),
        ]);
        return makeDict(pairs);
      }
      case 'listcomp': {
        const iterVal = pyToIterable(evalExpr(node.iter, scope));
        const compScope = new Scope(scope);
        const out: PyValue[] = [];
        for (const item of iterVal) {
          compScope.set(node.target, item);
          if (!node.cond || pyTruthy(evalExpr(node.cond, compScope))) {
            out.push(evalExpr(node.expr, compScope));
          }
        }
        return makeList(out);
      }
      case 'unary': {
        const v = evalExpr(node.arg, scope);
        if (node.op === 'not') return !pyTruthy(v);
        if (node.op === '-') return -Number(v);
        if (node.op === '+') return +Number(v);
        throw new Error(`Unsupported unary op ${node.op}`);
      }
      case 'ternary': {
        return pyTruthy(evalExpr(node.cond, scope))
          ? evalExpr(node.whenTrue, scope)
          : evalExpr(node.whenFalse, scope);
      }
      case 'binop': {
        if (node.op === 'and') {
          const l = evalExpr(node.left, scope);
          return pyTruthy(l) ? evalExpr(node.right, scope) : l;
        }
        if (node.op === 'or') {
          const l = evalExpr(node.left, scope);
          return pyTruthy(l) ? l : evalExpr(node.right, scope);
        }
        const l = evalExpr(node.left, scope);
        const r = evalExpr(node.right, scope);
        switch (node.op) {
          case '+':
            if (typeof l === 'string' && typeof r === 'string') return l + r;
            if (isList(l) && isList(r)) return makeList([...l.items, ...r.items]);
            if (isTuple(l) && isTuple(r)) return makeTuple([...l.items, ...r.items]);
            if (typeof l === 'number' && typeof r === 'number') return l + r;
            if (typeof l === 'boolean' || typeof r === 'boolean') return Number(l) + Number(r);
            throw new Error(`TypeError: unsupported operand type(s) for +: '${pyTypeName(l)}' and '${pyTypeName(r)}'`);
          case '-':
            return Number(l) - Number(r);
          case '*':
            if (typeof l === 'string' && typeof r === 'number') return l.repeat(Math.max(0, Math.trunc(r)));
            if (typeof l === 'number' && typeof r === 'string') return r.repeat(Math.max(0, Math.trunc(l)));
            if (isList(l) && typeof r === 'number') {
              const items: PyValue[] = [];
              for (let k = 0; k < Math.trunc(r); k++) items.push(...l.items);
              return makeList(items);
            }
            return Number(l) * Number(r);
          case '/':
            if (Number(r) === 0) throw new Error('ZeroDivisionError: division by zero');
            return Number(l) / Number(r);
          case '//':
            if (Number(r) === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
            return Math.floor(Number(l) / Number(r));
          case '%': {
            const b = Number(r);
            if (b === 0) throw new Error('ZeroDivisionError: integer modulo by zero');
            const a = Number(l);
            return ((a % b) + b) % b;
          }
          case '**':
            return Math.pow(Number(l), Number(r));
          case '==':
            return pyEquals(l, r);
          case '!=':
            return !pyEquals(l, r);
          case '<':
            return (l as number | string) < (r as number | string);
          case '<=':
            return (l as number | string) <= (r as number | string);
          case '>':
            return (l as number | string) > (r as number | string);
          case '>=':
            return (l as number | string) >= (r as number | string);
          case 'is':
            return l === r;
          case 'is not':
            return l !== r;
          case 'in':
          case 'not in': {
            let found = false;
            if (typeof r === 'string' && typeof l === 'string') {
              found = r.includes(l);
            } else if (isDict(r)) {
              found = r.entries.has(dictKey(l));
            } else {
              found = pyToIterable(r).some((x) => pyEquals(x, l));
            }
            return node.op === 'in' ? found : !found;
          }
          default:
            throw new Error(`Unsupported operator '${node.op}'`);
        }
      }
      case 'attr':
        return getAttr(evalExpr(node.obj, scope), node.name);
      case 'index': {
        const obj = evalExpr(node.obj, scope);
        const idx = evalExpr(node.index, scope);
        if (isDict(obj)) {
          const entry = obj.entries.get(dictKey(idx));
          if (!entry) throw new Error(`KeyError: ${pyRepr(idx)}`);
          return entry.value;
        }
        const rawIdx = Number(idx);
        if (typeof obj === 'string') {
          const pos = rawIdx < 0 ? obj.length + rawIdx : rawIdx;
          if (pos < 0 || pos >= obj.length) throw new Error('IndexError: string index out of range');
          return obj[pos];
        }
        if (isList(obj) || isTuple(obj)) {
          const pos = rawIdx < 0 ? obj.items.length + rawIdx : rawIdx;
          if (pos < 0 || pos >= obj.items.length) throw new Error('IndexError: list index out of range');
          return obj.items[pos];
        }
        throw new Error(`TypeError: '${pyTypeName(obj)}' object is not subscriptable`);
      }
      case 'slice': {
        const obj = evalExpr(node.obj, scope);
        const start = node.start ? Number(evalExpr(node.start, scope)) : null;
        const stop = node.stop ? Number(evalExpr(node.stop, scope)) : null;
        const step = node.step ? Number(evalExpr(node.step, scope)) : null;
        if (typeof obj === 'string') return pySlice(Array.from(obj), start, stop, step).join('');
        if (isList(obj)) return makeList(pySlice(obj.items, start, stop, step));
        if (isTuple(obj)) return makeTuple(pySlice(obj.items, start, stop, step));
        throw new Error(`TypeError: '${pyTypeName(obj)}' object is not sliceable`);
      }
      case 'call': {
        const fn = evalExpr(node.callee, scope);
        const posArgs: PyValue[] = [];
        const kwargs: Record<string, PyValue> = {};
        for (const a of node.args) {
          const val = evalExpr(a.expr, scope);
          if (a.name) kwargs[a.name] = val;
          else posArgs.push(val);
        }
        return callValue(fn, posArgs, kwargs);
      }
    }
  }

  function assignTarget(target: AssignTarget, value: PyValue, scope: Scope) {
    if (target.kind === 'var') {
      scope.set(target.name, value);
      return;
    }
    if (target.kind === 'index') {
      const obj = evalExpr(target.obj, scope);
      const idx = evalExpr(target.index, scope);
      if (isList(obj)) {
        const raw = Number(idx);
        const pos = raw < 0 ? obj.items.length + raw : raw;
        if (pos < 0 || pos >= obj.items.length) throw new Error('IndexError: list assignment index out of range');
        obj.items[pos] = value;
        return;
      }
      if (isDict(obj)) {
        obj.entries.set(dictKey(idx), { key: idx, value });
        return;
      }
      throw new Error(`TypeError: '${pyTypeName(obj)}' object does not support item assignment`);
    }
    if (target.kind === 'tuple') {
      const items = pyToIterable(value);
      if (items.length !== target.targets.length) {
        throw new Error(`ValueError: expected ${target.targets.length} values to unpack, got ${items.length}`);
      }
      target.targets.forEach((sub, idx) => assignTarget(sub, items[idx], scope));
    }
  }

  function execBlock(stmts: StmtNode[], scope: Scope) {
    for (const stmt of stmts) {
      tick();
      switch (stmt.kind) {
        case 'pass':
          break;
        case 'break':
          throw new BreakSignal();
        case 'continue':
          throw new ContinueSignal();
        case 'return':
          throw new ReturnSignal(stmt.value ? evalExpr(stmt.value, scope) : null);
        case 'global':
          for (const n of stmt.names) scope.globals.add(n);
          break;
        case 'import': {
          const mod = modules[stmt.module];
          if (!mod) throw new Error(`ModuleNotFoundError: No module named '${stmt.module}'`);
          scope.set(stmt.alias || stmt.module, mod);
          break;
        }
        case 'from_import': {
          const mod = modules[stmt.module];
          if (!mod) throw new Error(`ModuleNotFoundError: No module named '${stmt.module}'`);
          for (const item of stmt.names) {
            if (item.name === '*') {
              for (const [k, v] of Object.entries(mod.attrs)) scope.set(k, v);
            } else if (item.name in mod.attrs) {
              scope.set(item.alias || item.name, mod.attrs[item.name]);
            } else {
              throw new Error(`ImportError: cannot import name '${item.name}' from '${stmt.module}'`);
            }
          }
          break;
        }
        case 'expr':
          evalExpr(stmt.expr, scope);
          break;
        case 'assign': {
          const val = evalExpr(stmt.value, scope);
          assignTarget(stmt.target, val, scope);
          break;
        }
        case 'augassign': {
          const op = stmt.op.slice(0, -1);
          let current: PyValue;
          if (stmt.target.kind === 'var') current = scope.get(stmt.target.name);
          else if (stmt.target.kind === 'index') {
            current = evalExpr({ kind: 'index', obj: stmt.target.obj, index: stmt.target.index }, scope);
          } else {
            throw new Error('SyntaxError: invalid augmented assignment');
          }
          const rhsVal = evalExpr(stmt.value, scope);
          const nextVal = evalExpr(
            { kind: 'binop', op, left: { kind: 'literal', value: current }, right: { kind: 'literal', value: rhsVal } },
            scope
          );
          assignTarget(stmt.target, nextVal, scope);
          break;
        }
        case 'if': {
          for (const br of stmt.branches) {
            if (!br.cond || pyTruthy(evalExpr(br.cond, scope))) {
              execBlock(br.body, scope);
              break;
            }
          }
          break;
        }
        case 'while': {
          while (pyTruthy(evalExpr(stmt.cond, scope))) {
            tick();
            try {
              execBlock(stmt.body, scope);
            } catch (sig) {
              if (sig instanceof BreakSignal) break;
              if (sig instanceof ContinueSignal) continue;
              throw sig;
            }
          }
          break;
        }
        case 'for': {
          const items = pyToIterable(evalExpr(stmt.iter, scope));
          for (const item of items) {
            tick();
            assignTarget(stmt.target, item, scope);
            try {
              execBlock(stmt.body, scope);
            } catch (sig) {
              if (sig instanceof BreakSignal) break;
              if (sig instanceof ContinueSignal) continue;
              throw sig;
            }
          }
          break;
        }
        case 'def': {
          const fnObj: PyFunction = {
            __type: 'function',
            name: stmt.name,
            params: stmt.params,
            body: stmt.body,
            closure: scope,
          };
          scope.set(stmt.name, fnObj);
          break;
        }
      }
    }
  }

  try {
    const logicalLines = splitLogicalLines(code);
    const { stmts } = parseBlock(logicalLines, 0, 0);
    execBlock(stmts, globalScope);
    if (currentStdoutLine.length > 0) {
      outputLines.push(currentStdoutLine);
    }
    return {
      stdout: outputLines.join('\n'),
      error: null,
      stepsExecuted: steps,
    };
  } catch (err) {
    if (currentStdoutLine.length > 0) {
      outputLines.push(currentStdoutLine);
    }
    const msg = err instanceof Error ? err.message : String(err);
    return {
      stdout: outputLines.join('\n'),
      error: msg,
      stepsExecuted: steps,
    };
  }
}
