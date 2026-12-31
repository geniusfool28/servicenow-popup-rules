// Saving again: which onSubmit rules are checked again, and which let the save through
const { ok, equal, done, wait, page } = require('./helper');

// A form that behaves like ServiceNow: every submit runs all onSubmit rules, and a refusal stops it
function setup(rules, values, options) {
  const w = page();
  const o = Object.assign({ onSubmit: () => {}, delay: 0 }, options);
  const s = { w, values: Object.assign({}, values), saved: 0, submits: 0, asked: [] };
  function GA() {
    const p = {};
    this.addParam = (k, v) => { p[k] = v; };
    this.getXMLAnswer = (cb) => {
      s.asked.push(p.sysparm_rule);
      const rule = rules.find((r) => r.id === p.sysparm_rule);
      const match = rule.matches(JSON.parse(p.sysparm_values));
      setTimeout(() => cb(JSON.stringify({ match })), 1);
    };
  }
  const g = {
    getTableName: () => 'change_request', getUniqueValue: () => 'chg1', getActionName: () => 'sysverb_update',
    getValue: (f) => s.values[f] || '', setValue: (f, v) => { s.values[f] = v; }, hasField: (f) => o.missing !== f,
    addErrorMessage: (m) => { s.message = m; }, addInfoMessage: () => {}, getOption: () => null,
    submit: () => { if (o.delay) { setTimeout(submit, o.delay); } else { submit(); } },
  };
  function submit() {
    if (++s.submits > 40) { return; } // an endless loop
    o.onSubmit(s, g);
    for (const r of rules) {
      if (w.SPPopup.runRule(r, { g_form: g, GlideAjax: GA, event: 'onSubmit' }) === false) { return; }
    }
    s.saved++;
  }
  s.save = async () => { submit(); await wait(60); };
  s.title = () => (w.document.querySelector('.spp-title') || {}).textContent || '';
  s.press = async (label) => {
    [...w.document.querySelectorAll('.sppo-btn')].find((b) => b.textContent === label).click();
    await wait(60);
  };
  // Let the clock of the page run ahead
  let ahead = 0;
  const now = w.Date.now.bind(w.Date);
  w.Date.now = () => now() + ahead;
  s.later = (ms) => { ahead += ms; };
  return s;
}

const rule = (id, more) => Object.assign({
  id, name: id, event: 'onSubmit', field: '', values: [], frequency: 'every', reverse: false, server: true, ajax: 'x', sendFields: [],
  popup: { type: 'warning', title: id, message: 'm' }, fieldActions: [],
  buttons: [{ label: 'Back', action: 'cancel_submit' }, { label: 'Save', action: 'submit' }],
}, more);
const backout = () => rule('backout', { sendFields: ['risk', 'plan'], matches: (v) => v.risk === '2' && !v.plan });
const freeze = (more) => rule('freeze', Object.assign({ sendFields: ['start'], matches: (v) => v.start === 'freeze' }, more));

(async () => {
  // 1. The gap: a rule had nothing to say, another pop-up stops the save, and the user changes the form
  let s = setup([backout(), freeze()], { risk: '2', plan: 'x', start: 'freeze' });
  await s.save();
  equal(s.title(), 'freeze', 'the first rule has nothing to say, the second one asks');
  await s.press('Back');
  s.values.plan = '';
  await s.save();
  equal([s.title(), s.saved], ['backout', 0], 'plan removed after going back: the first rule asks');
  await s.press('Save');
  equal(s.title(), 'freeze', 'then the second one asks again');
  await s.press('Save');
  equal([s.title(), s.saved], ['', 1], 'both answered: saved once');

  // 2. The same when the user had answered the first rule already
  s = setup([backout(), freeze()], { risk: '2', plan: '', start: 'freeze' });
  await s.save(); await s.press('Save'); await s.press('Back');
  await s.save();
  equal(s.title(), 'backout', 'going back in the second pop-up also takes back the first answer');

  // 3. The form changes later, without a pop-up in between
  s = setup([backout()], { risk: '2', plan: 'x' });
  await s.save();
  equal(s.saved, 1, 'nothing wrong: saved');
  s.later(6000); s.values.plan = '';
  await s.save();
  equal([s.title(), s.saved], ['backout', 1], 'form changed 6 seconds later (workspaces stay on the form): checked again');

  // 4. Nothing changed: no needless questions
  s = setup([backout()], { risk: '2', plan: '' });
  await s.save(); await s.press('Save');
  s.later(6000);
  await s.save();
  equal([s.title(), s.saved], ['', 2], 'same values shortly after the answer: not asked again');
  s.later(16000);
  await s.save();
  equal(s.title(), 'backout', 'much later: asked again');

  // 5. Closing the pop-up without choosing a button, and buttons that do something else
  s = setup([backout(), freeze({ popup: { title: 'freeze', message: 'm', allowDismiss: true }, buttons: [{ label: 'Save', action: 'submit' }] })],
    { risk: '2', plan: '', start: 'freeze' });
  await s.save(); await s.press('Save');
  s.w.document.dispatchEvent(new s.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); await wait();
  equal(s.title(), '', 'closed with Esc');
  await s.save();
  equal(s.title(), 'backout', 'closed with Esc: everything is asked again');
  s = setup([backout(), freeze({ buttons: [{ label: 'Tell me', action: 'info_message', value: 'x' }] })], { risk: '2', plan: '', start: 'freeze' });
  await s.save(); await s.press('Save'); await s.press('Tell me'); await s.save();
  equal(s.title(), 'backout', 'any button that does not save: everything is asked again');

  // 6. A script that changes a checked field on every save must not send the form round in circles
  for (const delay of [0, 20]) {
    let n = 0;
    s = setup([backout(), freeze()], { risk: '1', plan: '', start: '' }, { delay, onSubmit: (x) => { x.values.plan = 'saved ' + (++n); } });
    await s.save(); await wait(200);
    equal([s.saved, s.submits <= 3], [1, true], 'field changes on every save, submit takes ' + delay + ' ms: saved once, no loop');
  }

  // 7. A reply that can't be saved: the message promises that saving again goes through
  s = setup([freeze({ reply: { label: 'Why?', required: true, field: 'notes', text: '' } })], { start: 'freeze' }, { missing: 'notes' });
  await s.save();
  const box = s.w.document.querySelector('.sppo-dialog textarea');
  box.value = 'because'; box.dispatchEvent(new s.w.Event('input', { bubbles: true }));
  await s.press('Save');
  ok(/Save again to continue/.test(s.message || '') && s.saved === 0, 'lost reply: the user gets the message');
  s.later(6000);
  await s.save();
  equal([s.title(), s.saved], ['', 1], 'lost reply: saving again goes through');

  // 8. Two saves in a row
  s = setup([backout()], { risk: '1' });
  await s.save(); await s.save();
  equal(s.saved, 2, 'saving twice in a row works');
  done();
})();
