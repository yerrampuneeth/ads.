export type TokenType =
  | 'plain'
  | 'comment'
  | 'preprocessor'
  | 'header'
  | 'keyword'
  | 'type'
  | 'constant'
  | 'string'
  | 'number'
  | 'function'
  | 'operator';

export interface CodeToken {
  type: TokenType;
  value: string;
}

const KEYWORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'return',
  'struct',
  'typedef',
  'sizeof',
  'const',
  'static',
  'extern',
  'enum',
  'union',
  'goto',
]);

const TYPES = new Set([
  'int',
  'void',
  'char',
  'float',
  'double',
  'long',
  'short',
  'unsigned',
  'signed',
  'size_t',
]);

const CONSTANTS = new Set(['NULL', 'EOF', 'MAX', 'INF', 'CHAR', 'PRIME', 'BASE', 'NO_OF_CHARS']);

export function tokenizeCLines(code: string): CodeToken[][] {
  const rawLines = code.split('\n');
  let inBlockComment = false;

  return rawLines.map((line) => {
    const tokens: CodeToken[] = [];
    let i = 0;
    const len = line.length;

    const push = (type: TokenType, value: string) => {
      if (!value) return;
      const last = tokens[tokens.length - 1];
      if (last && last.type === type) {
        last.value += value;
      } else {
        tokens.push({ type, value });
      }
    };

    while (i < len) {
      if (inBlockComment) {
        const end = line.indexOf('*/', i);
        if (end === -1) {
          push('comment', line.slice(i));
          i = len;
        } else {
          push('comment', line.slice(i, end + 2));
          i = end + 2;
          inBlockComment = false;
        }
        continue;
      }

      // Line comment
      if (line[i] === '/' && line[i + 1] === '/') {
        push('comment', line.slice(i));
        break;
      }

      // Block comment start
      if (line[i] === '/' && line[i + 1] === '*') {
        const end = line.indexOf('*/', i + 2);
        if (end === -1) {
          push('comment', line.slice(i));
          inBlockComment = true;
          break;
        } else {
          push('comment', line.slice(i, end + 2));
          i = end + 2;
          continue;
        }
      }

      // Preprocessor directives (#include, #define, etc.)
      if (line[i] === '#') {
        let j = i + 1;
        while (j < len && /[a-zA-Z_]/.test(line[j])) j++;
        const directive = line.slice(i, j);
        push('preprocessor', directive);
        i = j;

        if (directive === '#include') {
          const rest = line.slice(i);
          const headerMatch = rest.match(/^(\s*)(<[^>]+>|"[^"]+")/);
          if (headerMatch) {
            if (headerMatch[1]) push('plain', headerMatch[1]);
            push('header', headerMatch[2]);
            i += headerMatch[0].length;
          }
        }
        continue;
      }

      // String literal
      if (line[i] === '"') {
        let j = i + 1;
        while (j < len) {
          if (line[j] === '\\' && j + 1 < len) {
            j += 2;
            continue;
          }
          if (line[j] === '"') {
            j++;
            break;
          }
          j++;
        }
        push('string', line.slice(i, j));
        i = j;
        continue;
      }

      // Char literal
      if (line[i] === "'") {
        let j = i + 1;
        while (j < len) {
          if (line[j] === '\\' && j + 1 < len) {
            j += 2;
            continue;
          }
          if (line[j] === "'") {
            j++;
            break;
          }
          j++;
        }
        push('string', line.slice(i, j));
        i = j;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
        let j = i;
        while (j < len && /[0-9a-fA-FxX.]/.test(line[j])) j++;
        push('number', line.slice(i, j));
        i = j;
        continue;
      }

      // Identifiers, keywords, types, functions
      if (/[a-zA-Z_]/.test(line[i])) {
        let j = i;
        while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);

        // Look ahead for function call '('
        let k = j;
        while (k < len && line[k] === ' ') k++;
        const isFunction = line[k] === '(';

        if (KEYWORDS.has(word)) {
          push('keyword', word);
        } else if (TYPES.has(word)) {
          push('type', word);
        } else if (CONSTANTS.has(word)) {
          push('constant', word);
        } else if (isFunction) {
          push('function', word);
        } else {
          push('plain', word);
        }
        i = j;
        continue;
      }

      // Operators and punctuation
      if (/[+\-*/%=!<>&|^~?:;,.()[\]{}]/.test(line[i])) {
        push('operator', line[i]);
        i++;
        continue;
      }

      // Whitespace or other characters
      push('plain', line[i]);
      i++;
    }

    return tokens;
  });
}

export const TOKEN_CLASSES: Record<TokenType, string> = {
  plain: 'text-[#E2E8F0]',
  comment: 'text-[#64748B] italic',
  preprocessor: 'text-[#F472B6]',
  header: 'text-[#34D399]',
  keyword: 'text-[#C084FC]',
  type: 'text-[#38BDF8]',
  constant: 'text-[#FB923C]',
  string: 'text-[#86EFAC]',
  number: 'text-[#FBBF24]',
  function: 'text-[#60A5FA]',
  operator: 'text-[#94A3B8]',
};
