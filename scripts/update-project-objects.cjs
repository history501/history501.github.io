const fs = require('fs');
const path = require('path');

const mapId = 'constructor:8aeb04549568b1574221b7a7a4f230bb2953eeff78a0564b294d6301d75cbf0d';
const sourceUrl = 'https://yandex.ru/maps/?um=' + encodeURIComponent(mapId);
const widgetUrl = 'https://yandex.ru/map-widget/v1/?lang=ru_RU&source=constructor-api&um=' + encodeURIComponent(mapId);

function extractUserMap(html) {
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/class=["'][^"']*\b(?:config-view|state-view)\b/.test(match[1])) continue;
    const state = JSON.parse(match[2]);
    const map = state.userMap || state.config?.userMap;
    if (map?.id === mapId && map.isPublicAccess && Array.isArray(map.features)) return map;
  }
  throw new Error('Public constructor map data not found; the saved objects have not been replaced.');
}

function validateCollection(collection) {
  if (collection.type !== 'FeatureCollection' || !collection.features?.length) throw new Error('Empty project objects collection');
  function position(point) {
    if (!Array.isArray(point) || point.length < 2 || !Number.isFinite(point[0]) || !Number.isFinite(point[1]) ||
        Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90) throw new Error('Invalid longitude/latitude');
  }
  for (const feature of collection.features) {
    if (feature.type !== 'Feature' || !feature.properties) throw new Error('Invalid project object');
    const {type, coordinates} = feature.geometry || {};
    if (type === 'Point') position(coordinates);
    else if (type === 'LineString') {
      if (!Array.isArray(coordinates) || coordinates.length < 2) throw new Error('Invalid line');
      coordinates.forEach(position);
    } else if (type === 'Polygon') {
      if (!Array.isArray(coordinates) || !coordinates.length) throw new Error('Invalid polygon');
      for (const ring of coordinates) {
        if (!Array.isArray(ring) || ring.length < 4) throw new Error('Invalid polygon ring');
        ring.forEach(position);
        if (ring[0][0] !== ring.at(-1)[0] || ring[0][1] !== ring.at(-1)[1]) throw new Error('Unclosed polygon ring');
      }
    } else throw new Error('Unsupported project object geometry: ' + type);
    for (const style of [feature.properties.stroke, feature.properties.fill]) {
      if (!style || !/^#[\da-f]{6}$/i.test(style.color) || !Number.isFinite(style.opacity) || style.opacity < 0 || style.opacity > 1) {
        throw new Error('Invalid project object style');
      }
    }
    const width = feature.properties.stroke.width;
    if (!Number.isFinite(width) || width < 0) throw new Error('Invalid line width');
  }
  return collection;
}

function toGeoJSON(map, importedAt = new Date().toISOString()) {
  const types = {placemark:'Point', line:'LineString', polygon:'Polygon'};
  return validateCollection({
    type:'FeatureCollection', name:map.title,
    source:{url:sourceUrl, id:mapId, updatedAt:new Date(map.lastUpdated * 1000).toISOString(), importedAt},
    features:map.features.map((item, index) => {
      const type = types[item.type];
      if (!type) throw new Error('Unsupported constructor object: ' + item.type);
      if (item.type !== 'placemark' && item.geometry?.type !== type) throw new Error('Constructor geometry type mismatch');
      return {
        type:'Feature', id:'project-object-' + (index + 1),
        geometry:{type, coordinates:item.type === 'placemark' ? item.coordinates : item.geometry.coordinates},
        properties:{
          name:item.caption || item.title || 'Объект', title:item.title || item.caption || 'Объект',
          titleIsHtml:!!item.isTextInTitle, description:item.content?.text || '', zIndex:item.zIndex || 0,
          stroke:{color:item.stroke?.color || '#1e98ff', opacity:item.stroke?.opacity ?? 1, width:item.stroke?.width ?? 3},
          fill:{color:item.fill?.color || item.stroke?.color || '#1e98ff', opacity:item.fill?.opacity ?? 0}
        }
      };
    })
  });
}

async function main() {
  const inputIndex = process.argv.indexOf('--input-file');
  let html;
  if (inputIndex >= 0) html = fs.readFileSync(process.argv[inputIndex + 1], 'utf8');
  else {
    const response = await fetch(widgetUrl, {signal:AbortSignal.timeout(30000)});
    if (!response.ok) throw new Error('Constructor map HTTP ' + response.status);
    html = await response.text();
  }
  const collection = toGeoJSON(extractUserMap(html));
  // Parse and validate everything before replacing the previous snapshot.
  const target = path.join(__dirname, '../src/maps/project-objects.geojson');
  const temporary = target + '.tmp';
  fs.writeFileSync(temporary, JSON.stringify(collection, null, 2) + '\n');
  fs.renameSync(temporary, target);
  const count = type => collection.features.filter(f => f.geometry.type === type).length;
  console.log(`Project objects: ${count('Point')} markers, ${count('LineString')} lines, ${count('Polygon')} polygons.`);
}

module.exports = {extractUserMap, toGeoJSON, validateCollection};
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
