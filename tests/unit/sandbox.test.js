// Workspaces run a UI Script in a sandbox, where window and document are null
const { ok, equal, done, wait, page, library } = require('./helper');

const w = page({ load: false });
const source = library.replace(/^\/\*\*[\s\S]*?\*\/\s*/, ''); // the platform removes comments
const run = w.Function('window', 'document', 'return (function() { return ' + source + '; }).call(this);');
const S = run.apply(run, [null, null]);

(async () => {
  ok(S && typeof S.runRule === 'function', 'the library is returned');
  equal(S.ui(), 'workspace', 'the workspace is recognised');
  const p = S.choice('Pick', [{ label: 'A', style: 'danger' }, { label: 'B', cancel: true }], { title: 'T' });
  await wait();
  ok(w.document.querySelector('.sppo-dialog'), 'the pop-up is on the real page');
  w.document.querySelector('[data-spp-i="0"]').click();
  const r = await p;
  ok(r.confirmed, 'and answers');
  done();
})();
