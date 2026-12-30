// The rule engine: SPPopup.runRule with a fake g_form
const { ok, done, wait: tick, page } = require('./helper');
const w = page();
const S = w.SPPopup;
const $ = (s) => w.document.querySelector(s);

function fakeForm(values, onForm) {
  const state = { values: Object.assign({}, values), mandatory: {}, display: {}, ro: {}, submitted: [], msgs: [] };
  const f = {
    state,
    getTableName: () => 'incident', getUniqueValue: () => 'abc',
    getValue: (k) => state.values[k] === undefined ? '' : state.values[k],
    setValue: (k, v) => { state.values[k] = v; },
    clearValue: (k) => { state.values[k] = ''; },
    hasField: (k) => onForm.indexOf(k) > -1,
    setMandatory: (k, v) => { state.mandatory[k] = v; },
    setReadOnly: (k, v) => { state.ro[k] = v; },
    setDisplay: (k, v) => { state.display[k] = v; },
    addInfoMessage: (m) => state.msgs.push('info:' + m),
    addErrorMessage: (m) => state.msgs.push('error:' + m),
    showFieldMsg: (k, m) => state.msgs.push('field:' + k + ':' + m),
    getActionName: () => 'sysverb_update',
    submit: (a) => state.submitted.push(a || '(none)'),
    getOption: (k, v) => ({ '1': { text: '1 - High' }, '2': { text: '2 - Medium' } }[v] || null),
  };
  return f;
}

// fake GlideAjax: answers from a function
function fakeGA(answerFn, sent) {
  return function GA(name) {
    const params = {};
    this.addParam = (k, v) => { params[k] = v; };
    this.getXMLAnswer = (cb) => { sent.push(Object.assign({ _name: name }, params)); setTimeout(() => cb(JSON.stringify(answerFn(params))), 5); };
  };
}

const baseRule = () => ({
  id: 'r1', name: 'Test', event: 'onChange', field: 'impact', values: ['1'], frequency: 'every', reverse: true,
  server: true, ajax: 'x.PopupRuleAjax', sendFields: ['active', 'impact'],
  popup: { type: 'warning', title: 'High impact for {label}', message: '<p>Impact {label} (was {oldValue}) on ${number}</p>', size: 'md', allowDismiss: false },
  fieldActions: [{ field: 'description', mandatory: 'true', readOnly: 'ignore', visible: 'ignore', clear: false, value: '' }],
  buttons: [
    { label: 'Undo', style: 'default', action: 'revert_value', field: '', value: '' },
    { label: 'Urgency high', style: 'primary', action: 'set_value', field: 'urgency', value: '1' },
  ],
});

(async () => {
  // 1. onChange matching value, server says match -> field action + pop-up
  let sent = [];
  let g = fakeForm({ impact: '1', number: 'INC001<b>', urgency: '3' }, ['impact', 'number', 'urgency', 'description']);
  S.runRule(baseRule(), { g_form: g, GlideAjax: fakeGA(() => ({ match: true, popup: {} }), sent), event: 'onChange', oldValue: '2', newValue: '1' });
  await tick(40);
  ok(sent.length === 1, 'server asked once');
  ok(sent[0] && JSON.parse(sent[0].sysparm_values).active === undefined, 'field not on form (active) not sent');
  ok(sent[0] && JSON.parse(sent[0].sysparm_values).impact === '1', 'trigger value sent');
  ok(g.state.mandatory.description === true, 'field action applied (description mandatory)');
  ok(!!$('.sppo-dialog'), 'pop-up shown');
  ok($('.spp-title') && $('.spp-title').textContent === 'High impact for 1 - High', 'title placeholder {label}: ' + ($('.spp-title') || {}).textContent);
  ok($('.spp-body') && $('.spp-body').innerHTML.indexOf('INC001&lt;b&gt;') > -1, '${number} escaped in message');
  ok($('.spp-body') && $('.spp-body').textContent.indexOf('(was 2)') > -1, '{oldValue} filled');
  $('[data-spp-i="1"]').click(); // Urgency high
  await tick();
  ok(g.state.values.urgency === '1', 'set_value button set urgency');
  ok(!$('.sppo-dialog'), 'pop-up closed');

  // 2. revert button + suppress the onChange it causes
  sent = [];
  const rule2 = baseRule();
  S.runRule(rule2, { g_form: g, GlideAjax: fakeGA(() => ({ match: true }), sent), event: 'onChange', oldValue: '2', newValue: '1' });
  await tick(40);
  $('[data-spp-i="0"]').click(); // Undo
  await tick();
  ok(g.state.values.impact === '2', 'revert_value restored old value');
  g.state.mandatory.description = true;
  S.runRule(rule2, { g_form: g, GlideAjax: fakeGA(() => ({ match: true }), sent), event: 'onChange', oldValue: '2', newValue: '2' });
  await tick(40);
  ok(!$('.sppo-dialog') && g.state.mandatory.description === false, 'revert: no pop-up, and field actions are undone');

  // 3. value not matching -> reverse field action, no server call, no pop-up
  sent = [];
  g.state.mandatory.description = true;
  S.runRule(baseRule(), { g_form: g, GlideAjax: fakeGA(() => ({ match: true }), sent), event: 'onChange', oldValue: '1', newValue: '3' });
  await tick(40);
  ok(sent.length === 0 && !$('.sppo-dialog'), 'no match: no server call, no pop-up');
  ok(g.state.mandatory.description === false, 'reverse if false undid the field action');

  // 4. server says no match
  S.runRule(baseRule(), { g_form: g, GlideAjax: fakeGA(() => ({ match: false }), []), event: 'onChange', oldValue: '2', newValue: '1' });
  await tick(40);
  ok(!$('.sppo-dialog'), 'server no match: no pop-up');

  // 5. isLoading: field actions only
  g.state.mandatory = {};
  S.runRule(baseRule(), { g_form: g, GlideAjax: fakeGA(() => ({ match: true }), []), event: 'onChange', oldValue: '', newValue: '1', isLoading: true });
  await tick(40);
  ok(g.state.mandatory.description === true && !$('.sppo-dialog'), 'while loading: field action yes, pop-up no');

  // 6. once per form
  const once = Object.assign(baseRule(), { id: 'r6', server: false, frequency: 'once_form', buttons: [] });
  S.runRule(once, { g_form: g, event: 'onChange', oldValue: '2', newValue: '1' });
  await tick();
  ok(!!$('.sppo-dialog'), 'once per form: first time shown');
  ok($('.sppo-btn') && $('.sppo-btn').textContent === 'OK', 'no buttons -> OK');
  $('[data-spp-i="0"]').click(); await tick();
  S.runRule(once, { g_form: g, event: 'onChange', oldValue: '2', newValue: '1' });
  await tick();
  ok(!$('.sppo-dialog'), 'once per form: second time not shown');

  // 7. client condition script + beforeShow returning false
  const cond = Object.assign(baseRule(), { id: 'r7', server: false, condition: (gf) => gf.getValue('urgency') === '9' });
  S.runRule(cond, { g_form: g, event: 'onChange', oldValue: '2', newValue: '1' });
  await tick();
  ok(!$('.sppo-dialog'), 'script condition false: not shown');
  const bs = Object.assign(baseRule(), { id: 'r7b', server: false, beforeShow: (gf, p) => { p.title = 'Changed'; } });
  S.runRule(bs, { g_form: g, event: 'onChange', oldValue: '2', newValue: '1' });
  await tick();
  ok($('.spp-title') && $('.spp-title').textContent === 'Changed', 'beforeShow changed the title');
  $('[data-spp-i="0"]').click(); await tick();

  // 8. onSubmit without server: blocks, Continue resubmits with the same action, then passes
  const g2 = fakeForm({ priority: '1' }, ['priority']);
  const sub = { id: 'r8', name: 'P1', event: 'onSubmit', field: '', values: [], frequency: 'every', reverse: false, server: false,
    sendFields: [], popup: { type: 'question', title: 'Save P1?', message: 'Sure?' }, fieldActions: [], buttons: [] };
  const r1 = S.runRule(sub, { g_form: g2, event: 'onSubmit' });
  await tick();
  ok(r1 === false && !!$('.sppo-dialog'), 'onSubmit blocked and pop-up shown');
  ok([...w.document.querySelectorAll('.sppo-btn')].map(b => b.textContent).join('|') === 'Cancel|Continue', 'default onSubmit buttons Cancel|Continue');
  $('[data-spp-i="1"]').click(); await tick();
  ok(g2.state.submitted[0] === 'sysverb_update', 'Continue resubmitted with the same action');
  ok(S.runRule(sub, { g_form: g2, event: 'onSubmit' }) === true, 'second submit goes through');

  // 9. onSubmit with server: no match -> resubmits by itself
  const g3 = fakeForm({ priority: '3' }, ['priority']);
  const sub2 = Object.assign({}, sub, { id: 'r9', server: true, sendFields: ['priority'] });
  const r9 = S.runRule(sub2, { g_form: g3, GlideAjax: fakeGA(() => ({ match: false }), []), event: 'onSubmit' });
  await tick(40);
  ok(r9 === false && g3.state.submitted.length === 1 && !$('.sppo-dialog'), 'server no match: resubmitted without a pop-up');

  // 10. server popup override + run_script button + messages
  const g4 = fakeForm({ impact: '1' }, ['impact']);
  let ran = null;
  const r10 = Object.assign(baseRule(), { id: 'r10', buttons: [
    { label: 'Script', action: 'run_script', script: (gf, P, res) => { ran = typeof P.open; } },
    { label: 'Msg', action: 'info_message', value: 'hello' }] });
  S.runRule(r10, { g_form: g4, GlideAjax: fakeGA(() => ({ match: true, popup: { title: 'From server', type: 'error' } }), []), event: 'onChange', oldValue: '2', newValue: '1' });
  await tick(40);
  ok($('.spp-title') && $('.spp-title').textContent === 'From server' && !!$('.spp-error'), 'server script changed title and type');
  $('[data-spp-i="0"]').click(); await tick();
  ok(ran === 'function', 'run_script button got g_form and SPPopup');

  // 11. classic UI renames onSubmit to onSubmit<sys_id> inside strings
  const g5 = fakeForm({ priority: '1' }, ['priority'], 'sysverb_insert');
  const ev = 'onSubmit8305c40e0f5d5b1036790fc530d1b236';
  const r11 = S.runRule(Object.assign({}, sub, { id: 'r11', event: ev, server: true, sendFields: ['priority'] }), { g_form: g5, GlideAjax: fakeGA(() => ({ match: true }), []), event: ev });
  await tick(40);
  ok(r11 === false && !!$('.sppo-dialog') && g5.state.submitted.length === 0, 'renamed onSubmit event still holds the submit');

  $('[data-spp-i="0"]').click(); await tick();
  const one = (o) => Object.assign(baseRule(), { server: false }, o);

  // 12. revert that causes no onChange must not swallow the next real change
  let h = fakeForm({ impact: '1' }, ['impact']);
  let r = one({ id: 'r12' });
  S.runRule(r, { g_form: h, event: 'onChange', oldValue: '1', newValue: '1' }); await tick();
  $('[data-spp-i="0"]').click(); await tick();
  r.values = ['5'];
  S.runRule(r, { g_form: h, event: 'onChange', oldValue: '1', newValue: '5' }); await tick();
  ok(!!$('.sppo-dialog'), 'next real change after a silent revert still pops up');
  $('[data-spp-i="0"]').click(); await tick();

  // 13. slow answer for an old value is dropped
  h = fakeForm({ impact: '3' }, ['impact']);
  r = Object.assign(baseRule(), { id: 'r13' });
  S.runRule(r, { g_form: h, GlideAjax: fakeGA(() => ({ match: true }), []), event: 'onChange', oldValue: '2', newValue: '1' });
  S.runRule(r, { g_form: h, GlideAjax: fakeGA(() => ({ match: true }), []), event: 'onChange', oldValue: '2', newValue: '3' });
  await tick(40);
  ok(!$('.sppo-dialog') && h.state.mandatory.description === false, 'stale server answer ignored');

  // 14. confirming one record does not let another one through
  const mk = (id) => Object.assign(fakeForm({ priority: '1' }, ['priority']), { getUniqueValue: () => id });
  const A = mk('A'), B = mk('B'); const s14 = Object.assign({}, sub, { id: 'r14' });
  S.runRule(s14, { g_form: A, event: 'onSubmit' }); await tick();
  $('[data-spp-i="1"]').click(); await tick();
  ok(S.runRule(s14, { g_form: A, event: 'onSubmit' }) === true, 'confirmed record goes through');
  ok(S.runRule(s14, { g_form: B, event: 'onSubmit' }) === false, 'other record is asked again');
  await tick(); $('[data-spp-i="0"]').click(); await tick();
  S.confirmSubmit(A, 'Sure?'); await tick(); $('[data-spp-i="1"]').click(); await tick();
  ok(S.confirmSubmit(B, 'Sure?') === false, 'confirmSubmit: other record is asked again');
  await tick(); $('[data-spp-i="1"]').click(); await tick();
  ok(S.confirmSubmit(B, 'Sure?') === true, 'confirmSubmit: confirmed record goes through');
  ok(S.confirmSubmit(B, 'Sure?') === false, 'confirmSubmit: only once');
  await tick(); $('[data-spp-i="0"]').click(); await tick();

  // 15. double click while the server decides, and a failing server
  const C = mk('C'); const sent15 = []; const s15 = Object.assign({}, sub, { id: 'r15', server: true });
  S.runRule(s15, { g_form: C, GlideAjax: fakeGA(() => ({ match: true }), sent15), event: 'onSubmit' });
  ok(S.runRule(s15, { g_form: C, GlideAjax: fakeGA(() => ({ match: true }), sent15), event: 'onSubmit' }) === false && sent15.length === 1, 'second click: held, no second check');
  await tick(40); ok(w.document.querySelectorAll('.sppo-dialog').length === 1, 'one pop-up'); $('[data-spp-i="0"]').click(); await tick();
  const D = mk('D');
  function BadGA() { this.addParam = () => {}; this.setErrorCallback = (f) => { this.e = f; }; this.getXMLAnswer = () => setTimeout(() => this.e(), 5); }
  S.runRule(Object.assign({}, s15, { id: 'r15b' }), { g_form: D, GlideAjax: BadGA, event: 'onSubmit' }); await tick(40);
  ok(D.state.submitted.length === 1, 'server error: the form is not held forever');

  // 16. HTML in placeholder values, and values that look like placeholders
  const X = '<img src=x onerror=alert(1)>';
  S.open({ html: true, message: '<b>{n}</b>', data: { n: X } }); await tick();
  ok(!$('.spp-body img') && !!$('.spp-body b') && $('.spp-body').textContent === X, 'open html:true escapes data'); $('[data-spp-i="0"]').click(); await tick();
  h = fakeForm({ impact: '1', number: '{label}' + X }, ['impact', 'number']);
  S.runRule(one({ id: 'r16', popup: { title: 'T ${number}', message: '<p>${number}</p>' } }), { g_form: h, event: 'onChange', oldValue: '2', newValue: '1' }); await tick();
  ok($('.spp-body').textContent === '{label}' + X && !$('.spp-body img') && $('.spp-title').textContent === 'T {label}' + X, 'field text stays text in title and message'); $('[data-spp-i="0"]').click(); await tick();

  // 17. URLs
  const opened = []; w.open = (...a) => opened.push(a.join(' '));
  for (const u of ['javascript:alert(1)', ' java\nscript:alert(1)', 'data:text/html,x', '/kb?id=1', 'https://example.com']) {
    S.runRule(one({ id: 'r17' + u, buttons: [{ label: 'Go', action: 'open_url', url: u, newTab: true }] }), { g_form: h, event: 'onChange', oldValue: '2', newValue: '1' }); await tick();
    $('[data-spp-i="0"]').click(); await tick();
  }
  ok(opened.join('|') === '/kb?id=1 _blank noopener|https://example.com _blank noopener', 'only real links open, without opener: ' + opened.join('|'));

  // 18. two pop-ups: keys go to the top one
  S.alert('one', { allowDismiss: true }); S.alert('two', { allowDismiss: true }); await tick();
  w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); await tick();
  ok(w.document.querySelectorAll('.sppo-dialog').length === 1 && $('.spp-body').textContent === 'one', 'Esc closes the top pop-up'); $('[data-spp-i="0"]').click(); await tick();

  done();
})();
