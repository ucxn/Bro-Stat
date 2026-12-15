const fs = require('fs');
const vm = require('vm');

const files = fs.readdirSync('.').filter(f => f.endsWith('.user.js')).sort();
for (const f of files) {
  new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f });
  console.log('[V8 OK]', f);
}
console.log(`All ${files.length} scripts passed V8 syntax check.`);