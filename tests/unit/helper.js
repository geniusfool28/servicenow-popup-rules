// Shared by all unit tests. A test file fails when a check fails, when it throws, or when it stops before done().
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const root = path.join(__dirname, '..', '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const library = read('ui_scripts/SPPopup.js');

let failed = 0;
let finished = false;

function ok(condition, message) {
  console.log((condition ? 'PASS ' : 'FAIL ') + message);
  if (!condition) { failed++; }
}

function equal(actual, expected, message) {
  const same = JSON.stringify(actual) === JSON.stringify(expected);
  ok(same, message + (same ? '' : `: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`));
}

function done() { finished = true; }

process.on('exit', () => {
  if (!finished) { console.log('FAIL the test stopped before its end'); }
  if (failed || !finished) { process.exitCode = 1; }
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms || 15));

const WORKSPACE = 'https://example.service-now.com/now/sow/record/incident/1';

// A browser page with the pop-up library on it
function page(options) {
  const { url = WORKSPACE, css = '', body = '', load = true, visual = false } = options || {};
  const w = new JSDOM(`<!DOCTYPE html><html><head><style>${css}</style></head><body>${body}</body></html>`,
    { url, runScripts: 'outside-only', pretendToBeVisual: visual }).window;
  w.console.warn = () => {};
  if (load) { w.eval(library); }
  return w;
}

module.exports = { ok, equal, done, wait, page, read, library };
