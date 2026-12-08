import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = 'src';
const colorPattern = /#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\([^)]*\)|\b(?:white|black|red|blue|green|transparent)\b/gi;
const allowedFiles = new Set(['src/styles/theme.css']);
const exceptions = [
  { pattern: /gradient\s*\([^)]*\)/i, reason: 'Photo overlay or decorative gradient (documented exception).' },
  { pattern: /--chart-[\w-]+\s*:/i, reason: 'Chart series color (documented exception).' },
];

async function walk(dir) {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) files.push(...await walk(path));
    else if (/\.(?:css|tsx?|jsx?)$/i.test(item.name)) files.push(path);
  }
  return files;
}

let remaining = 0;
const details = [];
for (const path of await walk(root)) {
  const text = await readFile(path, 'utf8');
  const lines = text.split(/\r?\n/);
  let fileCount = 0;
  if (!allowedFiles.has(path.replaceAll('\\', '/'))) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^\s*\/\//.test(line) || /^\s*\/\*/.test(line) || /^\s*\*/.test(line)) continue;
      const matches = line.match(colorPattern) ?? [];
      for (const match of matches) {
        const declaredException = exceptions.some((entry) => entry.pattern.test(line));
        if (!declaredException) fileCount++;
      }
    }
  }
  if (fileCount) { remaining += fileCount; details.push(`${path}: ${fileCount}`); }
}
console.log(`Hard-coded color literals remaining outside the token file and documented exceptions: ${remaining}`);
if (details.length) console.log(details.join('\n'));
if (remaining) process.exitCode = 1;
