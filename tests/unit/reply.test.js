// Pop-ups that ask for a typed reply, and the ready-made templates
const vm = require('vm');
const { ok, done, wait: tick, page, read } = require('./helper');
const w = page();
const S = w.SPPopup,
  $ = (s) => w.document.querySelector(s);
let uid = 0;
const form = (vals, missing) => {
  const st = { v: vals, sub: [], err: [] },
    id = 'f' + ++uid;
  return {
    st,
    getTableName: () => 'incident',
    getUniqueValue: () => id,
    getValue: (k) => st.v[k] || '',
    setValue: (k, x) => {
      st.v[k] = x;
    },
    hasField: (k) => k !== missing,
    addErrorMessage: (m) => st.err.push(m),
    getActionName: () => 'sysverb_update',
    submit: (a) => st.sub.push([a, st.v.work_notes]),
    setMandatory() {},
    setReadOnly() {},
    setDisplay() {},
    clearValue: (k) => {
      st.v[k] = '';
    },
    getOption: (k, x) => (k === 'urgency' ? { text: 'L' + x } : null),
  };
};
const rule = (o) =>
  Object.assign(
    {
      id: 'q' + ++uid,
      name: 't',
      event: 'onChange',
      field: 'urgency',
      values: [],
      popup: { type: 'question', title: 'T', message: '<p>m</p>' },
      buttons: [],
      reply: { label: 'Why {label}?', required: true, field: 'work_notes', text: 'To {label} on ${number}: {reply}', append: true },
    },
    o,
  );
const type = (t) => {
    $('textarea').value = t;
  },
  b = (i) => $('[data-spp-i="' + i + '"]').click(),
  run = (r, g, e) => S.runRule(r, { g_form: g, event: e || 'onChange', oldValue: '1', newValue: '3' });
(async () => {
  let g = form({ urgency: '3', number: 'INC<1>', work_notes: 'draft' });
  run(rule(), g);
  await tick();
  ok($('.sppo-dialog') && $('textarea'), 'text box shown');
  ok($('label').textContent === 'Why L3? *', 'question label filled');
  ok([...w.document.querySelectorAll('.sppo-btn')].map((x) => x.textContent).join() === 'Undo,Save', 'default buttons Undo, Save');
  b(1);
  await tick();
  ok($('.sppo-invalid') && g.st.v.work_notes === 'draft', 'empty mandatory reply keeps it open');
  type('  {label} <b>why</b> ${number} ');
  b(1);
  await tick();
  ok(
    g.st.v.work_notes === 'draft\nTo L3 on INC<1>: {label} <b>why</b> ${number}',
    'appended, typed text not read as placeholder: ' + JSON.stringify(g.st.v.work_notes),
  );
  ok(!$('.sppo-dialog'), 'closed');
  g = form({ urgency: '3' });
  run(rule(), g);
  await tick();
  b(0);
  await tick();
  ok(g.st.v.urgency === '1' && !g.st.v.work_notes && !$('.sppo-dialog'), 'Undo needs and saves no reply');
  // onSubmit: saved before submit
  g = form({});
  let r = run(
    rule({ event: 'onSubmit', field: '', reply: { label: '', required: true, field: 'work_notes', text: '', append: false } }),
    g,
    'onSubmit',
  );
  await tick();
  ok(r === false, 'submit held');
  b(0);
  await tick();
  ok(!g.st.sub.length && !g.st.v.work_notes, 'Cancel: not saved');
  const r2 = rule({ event: 'onSubmit', field: '', reply: { label: '', required: true, field: 'work_notes', text: '', append: false } });
  run(r2, g, 'onSubmit');
  await tick();
  type('x');
  b(1);
  await tick();
  ok(JSON.stringify(g.st.sub) === '[["sysverb_update","x"]]', 'reply in the field before the submit ' + JSON.stringify(g.st.sub));
  // missing field
  g = form({}, 'work_notes');
  const r3 = rule({ event: 'onSubmit', field: '', reply: { required: true, field: 'work_notes', text: '' } });
  run(r3, g, 'onSubmit');
  await tick();
  type('x');
  b(1);
  await tick();
  ok(!g.st.sub.length && /not saved/.test(g.st.err[0]), 'field not on form: told, not submitted');
  ok(run(r3, g, 'onSubmit') === true, 'second save goes through');
  // optional, {reply} in button value, script
  let got;
  g = form({});
  run(
    rule({
      reply: { required: false, field: '', text: '' },
      buttons: [{ label: 'A', action: 'set_value', field: 'close_notes', value: 'R: {reply}' }],
    }),
    g,
  );
  await tick();
  type('yes');
  b(0);
  await tick();
  ok(g.st.v.close_notes === 'R: yes', '{reply} in a button value');
  g = form({});
  run(
    rule({
      reply: { required: false, field: 'work_notes', text: 'p {reply}' },
      buttons: [
        {
          label: 'A',
          action: 'run_script',
          script: (f, s, res) => {
            got = res.value;
          },
        },
      ],
    }),
    g,
  );
  await tick();
  b(0);
  await tick();
  ok(got === '' && !g.st.v.work_notes, 'optional empty reply not saved');
  g = form({});
  run(rule({ reply: null, buttons: [{ label: 'A', action: 'set_value', field: 'x', value: '{reply}' }] }), g);
  await tick();
  ok(!$('textarea'), 'no reply: no text box');
  b(0);
  await tick();
  ok(g.st.v.x === '{reply}', 'no reply: value untouched');
  // keyboard
  g = form({});
  run(rule(), g);
  await tick();
  type('a');
  const key = (o) => $('textarea').dispatchEvent(new w.KeyboardEvent('keydown', Object.assign({ key: 'Enter', bubbles: true, cancelable: true }, o)));
  key({});
  await tick();
  ok($('.sppo-dialog'), 'Enter = new line');
  key({ ctrlKey: true });
  await tick();
  ok(!$('.sppo-dialog') && /: a$/.test(g.st.v.work_notes), 'Ctrl+Enter = save');
  // preview
  let p;
  w.sessionStorage.clear();
  S.previewRule(
    rule({
      frequency: 'once_session',
      beforeShow: () => false,
      popup: { type: 'info', title: '${number} {label}', message: 'was {oldValue} <i>${x}</i>' },
    }),
    { value: '1', label: 'High', oldValue: 'low', fields: { number: '[Number]' } },
    (btn, res, t) => {
      p = [btn.label, t];
    },
  );
  await tick();
  ok(
    $('.spp-title').textContent === '[Number] High' && $('.spp-body').textContent === 'was low [x]',
    'preview sample values: ' + $('.spp-title').textContent + ' / ' + $('.spp-body').textContent,
  );
  type('r');
  b(1);
  await tick();
  ok(p[0] === 'Save' && p[1] === 'To High on [Number]: r', 'preview reports the answer ' + p);
  ok(w.sessionStorage.length === 0, 'preview does not count as shown');

  // templates: definitions are consistent
  const c = {
    Class: {
      create: () =>
        function () {
          this.initialize && this.initialize();
        },
    },
    gs: { tableExists: () => true },
    GlideRecord: function (t) {
      this.getClassDisplayValue = () => 'Label ' + t;
    },
  };
  vm.createContext(c);
  vm.runInContext(read('app/src/scripts/PopupRuleTemplates.js') + ';this.T=new PopupRuleTemplates()', c);
  const l = c.T.list();
  console.log(l.length, 'templates', new Set(l.map((t) => t.id)).size);
  for (const t of l) {
    S.previewRule(t.definition, t.sample);
    await tick();
    ok($('.sppo-dialog') && !/undefined|\{\w+\}/.test($('.sppo-dialog').textContent), t.id + ': ' + $('.sppo-dialog').textContent.slice(0, 110));
    if ($('textarea')) type('r');
    const n = w.document.querySelectorAll('.sppo-btn').length;
    b(n - 1);
    await tick();
  }
  const cs = l && c.T.TEMPLATES[1].rule.condition_script;
  const f = vm.runInContext('(' + cs.replace(/^function condition/, 'function') + ')', c);
  ok(
    f({ isNewRecord: () => false }, { newValue: '3', oldValue: '1' }) &&
      !f({ isNewRecord: () => false }, { newValue: '1', oldValue: '3' }) &&
      !f({ isNewRecord: () => true }, { newValue: '3', oldValue: '1' }),
    'lower-urgency condition',
  );
  done();
})();
