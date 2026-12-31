// The ready-made rules in gallery/: the import page has to accept them, and their scripts have to do what they promise
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ok, equal, done, wait, page, read } = require('./helper');

const dir = path.join(__dirname, '..', '..', 'gallery');
const files = fs.readdirSync(path.join(dir, 'rules')).filter((f) => f.endsWith('.json')).sort();
const all = files.map((f) => JSON.parse(read('gallery/rules/' + f)));
const rules = all.flatMap((d) => d.rules);

// What the import writes and the actions the app knows, from the app itself
const c = { Class: { create: () => function () {} } };
vm.createContext(c);
vm.runInContext(read('app/src/scripts/PopupRuleTransfer.js') + read('app/src/scripts/PopupRuleGenerator.js') +
  ';this.T = PopupRuleTransfer; this.G = PopupRuleGenerator;', c);
const make = (K) => { const o = Object.create(K.prototype); o.initialize(); return o; };
const transfer = make(c.T);
const ACTIONS = make(c.G).ACTIONS;
const TYPES = ['info', 'success', 'warning', 'error', 'question', 'note', 'reminder'];

ok(files.length > 0, 'there are gallery rules');
equal(JSON.parse(read('gallery/all-rules.json')).rules, rules, 'all-rules.json is up to date (node tools/build-gallery.js)');
equal(new Set(rules.map((r) => r.name)).size, rules.length, 'every rule has its own name');

const page1 = read('gallery/README.md');
files.forEach((f, i) => {
  const d = all[i];
  const r = d.rules[0];
  equal([d.format, d.version, d.rules.length], [transfer.FORMAT, 1, 1], f + ': one rule in the format of the import page');
  const unknown = Object.keys(r).filter((k) => !transfer.FIELDS.rule.includes(k) && !['buttons', 'fieldActions'].includes(k))
    .concat(...['buttons', 'fieldActions'].map((k) => r[k].flatMap((x) => Object.keys(x).filter((n) => !transfer.FIELDS[k].includes(n)))));
  equal(unknown, [], f + ': only fields that are imported'); // also: no sys_id, so that an import never replaces a rule
  ok(r.name.length <= 100 && r.title.length <= 200 && TYPES.includes(r.popup_type), f + ': name, title and type');
  ok(r.buttons.every((b) => ACTIONS.includes(b.action) && b.label.length <= 80), f + ': buttons');
  ok(page1.includes(r.name) && page1.includes('rules/' + f), f + ': is on the gallery page');
  [r.condition_script, r.server_script].filter(Boolean).forEach((s) => {
    let error = '';
    try { new Function(s); } catch (e) { error = String(e); }
    equal(error, '', f + ': script can be read');
  });
});

const rule = (file) => JSON.parse(read('gallery/rules/' + file + '.json')).rules[0];
const condition = (file) => new Function('return (' + rule(file).condition_script + ')')();
const form = (values, isNew) => ({ getValue: (f) => values[f] || '', isNewRecord: () => !!isNew });

const password = condition('password-in-text');
[['password: Summer2027', true], ['The Password is hunter2.', true], ['pwd=abc123', true], ['passcode : 4711', true],
  ['password is expired', false], ['Password: not working', false], ['forgot my password 3 times', false],
  ['password reset for INC0010001', false], ['', false]]
  .forEach(([text, expected]) => equal(password(form({ description: text })), expected, 'password check: "' + text + '"'));
equal(password(form({ work_notes: 'pwd: x9y8z7' })), true, 'password check: work notes too');

const reassign = condition('reason-for-reassigning');
equal(reassign(form({}), { oldValue: 'a', newValue: 'b' }), true, 'reassigning: from one group to another');
equal(reassign(form({}), { oldValue: '', newValue: 'b' }), false, 'reassigning: the first group');
equal(reassign(form({}), { oldValue: 'a', newValue: '' }), false, 'reassigning: group cleared');
equal(reassign(form({}, true), { oldValue: 'a', newValue: 'b' }), false, 'reassigning: new record');

const comment = condition('comment-visible-to-caller');
equal([comment(form({ comments: 'Hi' })), comment(form({ comments: '  ' })), comment(form({ work_notes: 'x' }))], [true, false, false],
  'comment check: only for real comments');

// The library has to be able to show each of them, with every placeholder filled in
(async () => {
  for (const r of rules) {
    const w = page();
    w.SPPopup.previewRule({
      id: 'x', name: r.name, event: r.type, field: r.field || '', buttons: r.buttons,
      popup: { type: r.popup_type, title: r.title, message: r.message },
      reply: r.ask_reply ? { label: r.reply_label, required: true, field: r.reply_field, text: r.reply_text || '' } : null,
    }, { value: '1', label: 'Sample' });
    await wait();
    const seen = [w.document.body, ...[...w.document.querySelectorAll('*')].map((e) => e.shadowRoot).filter(Boolean)]
      .map((n) => n.textContent).join(' ');
    ok(r.buttons.every((b) => seen.includes(b.label)), r.name + ': the pop-up shows its buttons');
    const left = (seen.match(/\{\w+\}/g) || []).filter((p) => !(r.server_script || '').includes(p.slice(1, -1) + ':'));
    equal(left, [], r.name + ': no placeholder left over');
    w.close();
  }
  done();
})();
