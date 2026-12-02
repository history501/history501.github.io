const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
// Keep the large, prepared scans in Git only once, under the Pages directory.
fs.cpSync(path.join(root, 'docs/maps'), path.join(root, 'dist/maps'), { recursive: true });
console.log('Maps copied to dist/maps.');
