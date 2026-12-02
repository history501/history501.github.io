const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const docs = path.join(root, 'docs');
fs.mkdirSync(docs, { recursive: true });
for (const name of fs.readdirSync(dist)) {
  // docs/maps is the canonical catalog and has already been built in place.
  if (name === 'maps') continue;
  fs.cpSync(path.join(dist, name), path.join(docs, name), { recursive: true });
}
console.log('GitHub Pages files updated in docs/.');
