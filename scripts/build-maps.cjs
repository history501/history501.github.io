const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src/maps');
const output = path.join(root, 'docs/maps');
const read = name => fs.readFileSync(path.join(source, name), 'utf8');
const data = JSON.parse(fs.readFileSync(path.join(output, 'catalog.json'), 'utf8'));
const projectObjects = require('./update-project-objects.cjs').validateCollection(JSON.parse(read('project-objects.geojson')));

// Fail before building the site if a local scan or its printed metadata is missing.
const assets = new Set(['lake-current.geojson', 'lake-scale-comparison.png']);
for (const entry of data.entries) {
  if (entry.header) assets.add(entry.header);
  if (entry.overlay && entry.overlay.type === 'image') assets.add(entry.overlay.image);
}
for (const asset of assets) {
  const file = path.resolve(output, asset);
  if (!file.startsWith(output + path.sep) || !fs.statSync(file).isFile()) {
    throw new Error(`Invalid map asset: ${asset}`);
  }
}

const replacements = {
  __LEAFLET_CSS__: read('vendor/leaflet.css'),
  __LEAFLET_JS__: read('vendor/leaflet.js'),
  __OVERLAY_JS__: read('overlay-layers.js'),
  __FULLSCREEN_JS__: read('fullscreen.js'),
  __YANDEX_JS__: read('yandex-layer.js'),
  __PROJECT_OBJECTS_JS__: read('project-objects.js'),
  __PROJECT_OBJECTS_DATA__: JSON.stringify(projectObjects).replace(/</g, '\\u003c'),
  __DATA__: JSON.stringify(data).replace(/</g, '\\u003c')
};
const page = read('catalog-template.html').replace(
  /__LEAFLET_CSS__|__LEAFLET_JS__|__OVERLAY_JS__|__FULLSCREEN_JS__|__YANDEX_JS__|__PROJECT_OBJECTS_JS__|__PROJECT_OBJECTS_DATA__|__DATA__/g,
  token => replacements[token]
);
fs.writeFileSync(path.join(output, 'index.html'), page);
fs.copyFileSync(path.join(source, 'vendor/LICENSE'), path.join(output, 'leaflet-LICENSE.txt'));
fs.copyFileSync(path.join(source, 'vendor/yandex-logo.svg'), path.join(output, 'yandex-logo.svg'));
fs.copyFileSync(path.join(source, 'project-objects.geojson'), path.join(output, 'project-objects.geojson'));
console.log(`Maps: ${data.entries.length} catalog entries, ${assets.size} local assets checked.`);
