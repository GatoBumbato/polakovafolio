/**
 * Checks that every value the stylesheets share comes from a token.
 *
 * Values live in src/styles/tokens.scss as CSS custom properties. Anywhere else a literal value (a length, time,
 * colour, easing or number) may appear in one place only; once it is needed twice, it becomes a token.
 * Colours, durations, easings, layers and type settings are tokens even when they are used once.
 * 0, 1, 2 (halving, doubling), 1em and 100% are structural rather than design values, and so are grid line numbers.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const TOKENS = join(ROOT, 'src/styles/tokens.scss');
const STRUCTURAL = new Set(['0', '1', '-1', '2', '1em', '100%', '1fr', '0s']);
const PLACEMENT = /^(grid-column|grid-row|grid-area|order)$/;
const SKIPPED_AT_RULES =
  /^@(media|supports|keyframes|use|forward|mixin|function|content|if|else|each|return)\b/;

const LITERAL = new RegExp(
  [
    '#[0-9a-f]{3,8}\\b',
    '(?:rgba?|hsla?|oklch|oklab|color-mix|cubic-bezier)\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)',
    '(?<![\\w$#.-])-?(?:\\d*\\.\\d+|\\d+)(?:px|rem|em|%|vw|vh|svh|dvh|ms|s|deg|ch|fr)?(?![\\w.%-])',
  ].join('|'),
  'gi',
);

function* scssFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* scssFiles(path);
    else if (entry.name.endsWith('.scss') && path !== TOKENS) yield path;
  }
}

const stripComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

/** Literal values in one declaration (or mixin argument list), ignoring token references and strings. */
function literals(property, value) {
  if (PLACEMENT.test(property)) return [];
  const bare = value
    .replace(/var\(--[\w-]+\)/g, '')
    .replace(/(['"]).*?\1/g, '')
    .replace(/repeat\(\s*\d+\s*,/g, 'repeat(,');
  const found = new Set();
  for (const [match] of bare.matchAll(LITERAL)) {
    const normal = match.toLowerCase().replace(/^(-?)0\./, '$1.');
    if (!STRUCTURAL.has(normal)) found.add(normal);
  }
  return [...found];
}

// These are decisions about the whole design, so even a single use goes through a token.
const DESIGN_VALUE =
  /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|cubic-bezier)\(|(?<![\w.-])(?!0m?s\b)(?:\d*\.)?\d+m?s\b/i;
const DESIGN_PROPERTY = /^(z-index|font-size|font-weight|line-height|letter-spacing)$/;
const tokenOnly = [];

const uses = new Map();
for (const file of scssFiles(join(ROOT, 'src'))) {
  const text = stripComments(readFileSync(file, 'utf8'));
  const lineOf = (index) => text.slice(0, index).split('\n').length;
  // Statements end at a brace or a semicolon; a selector is followed by "{", a declaration by ";" or "}".
  const statement = /([^{};]+)(?=[;}])/g;
  for (const match of text.matchAll(statement)) {
    const raw = match[1].trim();
    if (!raw || SKIPPED_AT_RULES.test(raw)) continue;
    let property;
    let value;
    if (raw.startsWith('@include')) {
      property = 'include';
      value = raw.replace(/^@include\s+[\w-]+/, '');
    } else {
      const colon = raw.indexOf(':');
      if (colon < 0) continue;
      property = raw.slice(0, colon).trim();
      value = raw.slice(colon + 1);
      if (property.startsWith('--')) continue;
    }
    const bare = value.replace(/var\(--[\w-]+\)/g, '').replace(/max\([^)]*\)/g, '');
    if (DESIGN_VALUE.test(bare) || (DESIGN_PROPERTY.test(property) && /(?<![\w-])[1-9]/.test(bare))) {
      tokenOnly.push(`${relative(ROOT, file)}:${lineOf(match.index)}  ${property}: ${value.trim()}`);
    }
    for (const literal of literals(property, value)) {
      const where = `${relative(ROOT, file)}:${lineOf(match.index)}`;
      uses.set(literal, [...(uses.get(literal) ?? []), where]);
    }
  }
}

if (tokenOnly.length) {
  console.error('Colours, timing, layers and type belong in src/styles/tokens.scss:\n');
  for (const problem of tokenOnly) console.error(`  ${problem}`);
  process.exit(1);
}

const repeated = [...uses].filter(([, places]) => places.length > 1);
if (repeated.length) {
  console.error(
    'These values are used in more than one place; make each a token in src/styles/tokens.scss:\n',
  );
  for (const [literal, places] of repeated) console.error(`  ${literal}\n    ${places.join('\n    ')}`);
  process.exit(1);
}
console.log(`Token check passed: ${uses.size} literal values, each used once.`);
