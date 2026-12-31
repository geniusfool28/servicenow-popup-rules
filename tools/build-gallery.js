/**
 * Puts all rules of gallery/rules/ in one import file: gallery/all-rules.json.
 * Run after changing a gallery rule: node tools/build-gallery.js
 */
const fs = require('fs');
const path = require('path');

const gallery = path.join(__dirname, '..', 'gallery');
const files = fs.readdirSync(path.join(gallery, 'rules')).filter((f) => f.endsWith('.json')).sort();
const rules = files.flatMap((f) => JSON.parse(fs.readFileSync(path.join(gallery, 'rules', f), 'utf8')).rules);
fs.writeFileSync(path.join(gallery, 'all-rules.json'),
  JSON.stringify({ format: 'servicenow-popup-rules', version: 1, rules }, null, 2) + '\n');
console.log(`gallery/all-rules.json: ${rules.length} rules`);
