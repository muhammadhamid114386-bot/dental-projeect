// Keep client-navigation payload URLs portable across ordinary static hosts.
// Next emits some __next.* payloads in subfolders while its client requests flat names.
import fs from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('out');
let count = 0;
async function flatten(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await flatten(file);
    else if (entry.name.endsWith('.txt')) {
      const parts = path.relative(root, file).split(path.sep);
      const start = parts.findIndex((part) => part.startsWith('__next.'));
      if (start >= 0 && start < parts.length - 1) {
        const target = path.join(root, ...parts.slice(0, start), parts.slice(start).join('.'));
        await fs.copyFile(file, target);
        count++;
      }
    }
  }
}
await flatten(root);
console.log(`Prepared ${count} static navigation payload files. No server routes required.`);
