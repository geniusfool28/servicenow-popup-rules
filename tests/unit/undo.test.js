// Undo and {oldValue} use the value just before the change, not the one from when the form was loaded
const { ok, done, wait: T, page } = require('./helper');
const w = page();
const S = w.SPPopup;
const rule = {
  id: 'r',
  name: 'u',
  event: 'onChange',
  field: 'urgency',
  popup: { type: 'info', title: 'was {oldValue}', message: 'x' },
  buttons: [
    { label: 'Undo', action: 'revert_value' },
    { label: 'Ok', action: 'none', style: 'primary' },
  ],
};
let id = 'a';
let base = '3';
const v = { urgency: '3' };
const g = {
  getTableName: () => 'incident',
  getUniqueValue: () => id,
  getValue: (k) => v[k] || '',
  setValue: (k, x) => {
    v[k] = x;
    ev(x);
  },
};
const ev = (x, l, b) => {
  v.urgency = x;
  S.runRule(rule, { g_form: g, event: 'onChange', oldValue: b === undefined ? base : b, newValue: x, isLoading: !!l });
};
const txt = () => {
  const d = w.document.querySelector('.sppo-dialog');
  return d ? d.textContent : '(none)';
};
const click = (l) => [...w.document.querySelectorAll('.sppo-btn')].find((b) => b.textContent === l).click();
(async () => {
  ev('3', true, '');
  ok(txt() === '(none)', 'no pop-up on load');
  ev('2');
  await T();
  ok(/was 3/.test(txt()), '3>2 old is 3');
  click('Ok');
  await T(400);
  ev('1');
  await T();
  ok(/was 2/.test(txt()), '2>1 old is 2');
  click('Undo');
  await T(400);
  ok(v.urgency === '2', 'Undo gives 2');
  ok(txt() === '(none)', 'no pop-up after undo');
  ev('1');
  await T();
  ok(/was 2/.test(txt()), 'again 2>1 old is 2');
  click('Undo');
  await T(400);
  ok(v.urgency === '2', 'Undo gives 2 again');
  base = '2';
  ev('3');
  await T();
  ok(/was 2/.test(txt()), 'after save: new base');
  click('Ok');
  await T(400);
  ev('2', true, '');
  ev('1');
  await T();
  ok(/was 2/.test(txt()), 'after reload old is 2');
  click('Ok');
  await T(400);
  id = 'b';
  base = '1';
  ev('3');
  await T();
  ok(/was 1/.test(txt()), 'other record is separate');
  click('Ok');
  await T(400);
  done();
})();
