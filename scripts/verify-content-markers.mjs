import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';

// Educational text uses Unicode symbols rather than unsupported LaTeX.
// GitHub alerts ([!NOTE], etc.) are supported by remark-admonitions.
const patterns = [
  {name: 'orenderad LaTeX', regex: /\$[^$]{1,250}\$/g},
  {name: 'trasigt symbolkommando', regex: /(?:^|\n)[ \t]*(?:ightarrow|earrow|imes)\$/g},
  {name: 'naket LaTeX-kommando', regex: /\\(?:[a-z]*arrow|checkmark|times|sigma|theta|neq|mathbf|text)\b/g},
  {name: 'oväntat kontrolltecken', regex: /[\x00-\x08\x0b\x0c\x0e-\x1f]/g},
];
let files = 0;
let errors = 0;
function scan(directory) {
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scan(file);
      continue;
    }
    if (!entry.name.endsWith('.mdx')) continue;
    files++;
    const source = readFileSync(file, 'utf8');
    for (const {name, regex} of patterns) {
      for (const match of source.matchAll(regex)) {
        const line = source.slice(0, match.index).split('\n').length;
        console.error(`${file}:${line}: ${name}: ${JSON.stringify(match[0])}`);
        errors++;
      }
    }
  }
}
scan('content');
scan('content_lattsam');
if (errors) {
  console.error(`${errors} misstänkta markörer i ${files} granskade MDX-filer.`);
  process.exitCode = 1;
} else {
  console.log(`OK: ${files} MDX-filer utan kvarvarande LaTeX-rester eller trasiga symbolmarkörer.`);
}
