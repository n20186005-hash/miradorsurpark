// Structural parity check for the three locale message files.
// Ensures all languages share the exact same object keys and array lengths.
import fs from 'fs';
import path from 'path';

const dir = path.join(process.cwd(), 'src', 'messages');
const langs = ['es', 'en', 'zh'];
const loaded = langs.map((l) => ({
  lang: l,
  data: JSON.parse(fs.readFileSync(path.join(dir, `${l}.json`), 'utf8')),
}));

function describe(node, pathStr, report) {
  if (Array.isArray(node)) {
    const lenKey = `${pathStr}.<length>`;
    report.set(lenKey, node.length);
    if (node.length > 0) describe(node[0], `${pathStr}.[]`, report);
    return;
  }
  if (node !== null && typeof node === 'object') {
    for (const key of Object.keys(node).sort()) {
      describe(node[key], pathStr ? `${pathStr}.${key}` : key, report);
    }
    return;
  }
  const typeKey = `${pathStr}.<type>`;
  report.set(typeKey, typeof node);
}

const reports = loaded.map(({ data }) => {
  const r = new Map();
  describe(data, '', r);
  return r;
});

const base = reports[0];
const failures = [];

for (let i = 1; i < reports.length; i++) {
  const other = reports[i];
  for (const [k, v] of base) {
    if (!other.has(k) || other.get(k) !== v) {
      failures.push(`${loaded[0].lang} vs ${loaded[i].lang}: mismatch at "${k}" (base=${v}, other=${other.get(k) ?? 'missing'})`);
    }
  }
  for (const [k] of other) {
    if (!base.has(k)) {
      failures.push(`${loaded[i].lang} has extra key "${k}" not in ${loaded[0].lang}`);
    }
  }
}

if (failures.length) {
  console.error(`i18n PARITY FAIL (${failures.length} issue(s)):`);
  failures.slice(0, 60).forEach((f) => console.error(' - ' + f));
  process.exit(1);
}

console.log(
  `i18n PARITY PASS: ${langs.join('/')} share identical structure (${base.size} leaf nodes)`
);
