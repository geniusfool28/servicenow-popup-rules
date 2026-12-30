/**
 * Checks an installed copy of Popup Rules on a real instance. Takes about a minute.
 *
 *   node tests/instance/run.js <auth alias> --test-instance
 *
 * The alias is one you added with "npx now-sdk auth --add" (an admin). Run "npm ci" in app/ first.
 * Use a developer instance with the demo data, never production: it creates rules and a catalog item (named
 * "SPPTEST ..."), impersonates two demo users, and removes what it created. While it runs, the test rules are
 * active on incident, change and sys_properties forms.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const [alias, confirmed] = process.argv.slice(2);
if (!/^[\w.-]+$/.test(alias || '') || confirmed !== '--test-instance') {
  console.log('Usage: node tests/instance/run.js <auth alias> --test-instance\nUse a developer instance, never production.');
  process.exit(2);
}

const appDir = path.join(__dirname, '..', '..', 'app');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'popup-rules-'));
const APP = 'x_2363005_spp';
let given = {};
let passed = 0;
const failures = [];

const wrap = (code) => `(function () {
var PREFIX = 'SPPTEST ', GIVEN = ${JSON.stringify(given)};
function out(s) { gs.info('SPPT1 ' + s + ' SPPT2'); }
function ok(name, condition) { out((condition ? 'PASS ' : 'FAIL ') + String(name).replace(/\\s+/g, ' ')); }
function equal(name, actual, expected) {
  var a = JSON.stringify(actual), b = JSON.stringify(expected);
  ok(name + (a === b ? '' : ': expected ' + b + ', got ' + a), a === b);
}
function give(o) { out('GIVE ' + JSON.stringify(o)); }
try {
${code}
} catch (e) { out('FAIL stopped: ' + e); }
out('END');
})();`;

function run(name, scope) {
  const file = path.join(temp, name + '.js');
  fs.writeFileSync(file, wrap(fs.readFileSync(path.join(__dirname, name + '.js'), 'utf8')));
  return new Promise((resolve) => {
    // shell: npx is a .cmd file on Windows. The alias is checked above, the rest is ours.
    const child = spawn(`npx now-sdk exec -f "${file}" --scope ${scope} -a ${alias} --server-logs`, { cwd: appDir, shell: true });
    let text = '';
    child.stdout.on('data', (d) => { text += d; });
    child.stderr.on('data', (d) => { text += d; });
    child.on('close', () => {
      // The log can hold a line more than once
      const lines = [...new Set([...text.matchAll(/SPPT1 (.*?) SPPT2/g)].map((m) => m[1]))];
      const bad = lines.filter((l) => l.startsWith('FAIL '));
      const good = lines.filter((l) => l.startsWith('PASS ')).length;
      if (!lines.includes('END')) { bad.push('FAIL did not finish. Last output: ' + text.trim().split('\n').slice(-3).join(' | ').slice(0, 400)); }
      lines.filter((l) => l.startsWith('GIVE ')).forEach((l) => { given = { ...given, ...JSON.parse(l.slice(5)) }; });
      passed += good;
      failures.push(...bad.map((b) => `${name}: ${b.slice(5)}`));
      console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}: ${good} passed, ${bad.length} failed`);
      resolve(!bad.length);
    });
  });
}

(async () => {
  try {
    if (await run('item', 'global') && await run('rules', APP)) {
      await Promise.all([run('access', 'global'), run('conditions', APP), run('saving', APP)]);
    }
  } finally {
    await run('cleanup-rules', APP);
    await run('cleanup-item', 'global');
    fs.rmSync(temp, { recursive: true, force: true });
  }
  failures.forEach((f) => console.log('  ' + f));
  console.log(failures.length ? `${failures.length} FAILED, ${passed} passed` : `All ${passed} checks passed`);
  process.exitCode = failures.length ? 1 : 0;
})();
