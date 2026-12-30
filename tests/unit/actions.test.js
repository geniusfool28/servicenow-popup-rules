// Every action a button can have, and what field actions do
const { ok, equal, done, wait, page } = require('./helper');

const w = page();
const S = w.SPPopup;
const opened = [];
w.open = (...args) => { opened.push(args); };

function form() {
  const calls = [];
  const g = { calls, getTableName: () => 'incident', getUniqueValue: () => 'abc', getValue: () => '1', hasField: () => true, getActionName: () => 'sysverb_update' };
  ['setValue', 'clearValue', 'setMandatory', 'setReadOnly', 'setDisplay', 'addInfoMessage', 'addErrorMessage', 'showFieldMsg', 'submit']
    .forEach((name) => { g[name] = (...args) => { calls.push([name, ...args]); }; });
  return g;
}
let id = 0;
const rule = (more) => ({ id: 'r' + (++id), name: 'test', event: 'onChange', field: 'impact', values: [], frequency: 'every',
  popup: { type: 'info', title: 'T', message: 'm' }, buttons: [], fieldActions: [], ...more });
const run = (r, g) => S.runRule(r, { g_form: g, event: 'onChange', oldValue: '3', newValue: '1' });
const click = () => w.document.querySelector('[data-spp-i="0"]').click();

async function button(action, more, expected) {
  const g = form();
  run(rule({ buttons: [{ label: 'x', action, field: 'state', value: 'v', ...more }] }), g);
  await wait();
  equal(g.calls, [], action + ': nothing happens before the click');
  click();
  await wait();
  equal(g.calls, expected, action);
  ok(!w.document.querySelector('.sppo-dialog'), action + ': the pop-up closes');
}

async function fieldAction(name, action, expected) {
  const g = form();
  run(rule({ fieldActions: [{ field: 'state', mandatory: 'ignore', readOnly: 'ignore', visible: 'ignore', clear: false, value: '', ...action }] }), g);
  await wait();
  equal(g.calls, expected, 'field action: ' + name);
  click();
  await wait();
}

(async () => {
  await button('none', {}, []);
  await button('cancel_submit', {}, []);
  await button('submit', {}, [['submit']]);
  await button('set_value', {}, [['setValue', 'state', 'v']]);
  await button('clear_value', {}, [['clearValue', 'state']]);
  await button('revert_value', {}, [['setValue', 'impact', '3']]);
  await button('set_mandatory', {}, [['setMandatory', 'state', true]]);
  await button('set_not_mandatory', {}, [['setMandatory', 'state', false]]);
  await button('set_readonly', {}, [['setReadOnly', 'state', true]]);
  await button('set_editable', {}, [['setReadOnly', 'state', false]]);
  await button('show_field', {}, [['setDisplay', 'state', true]]);
  await button('hide_field', {}, [['setMandatory', 'state', false], ['setDisplay', 'state', false]]);
  await button('info_message', {}, [['addInfoMessage', 'v']]);
  await button('error_message', {}, [['addErrorMessage', 'v']]);
  await button('field_message', {}, [['showFieldMsg', 'state', 'v', 'info']]);
  await button('run_script', { script: (g_form) => g_form.setValue('a', 'from script') }, [['setValue', 'a', 'from script']]);
  await button('open_url', { url: 'https://example.com/', newTab: true }, []);
  await button('open_url', { url: '/kb', newTab: false }, []);
  await button('open_url', { url: 'javascript:alert(1)', newTab: true }, []);
  equal(opened, [['https://example.com/', '_blank', 'noopener'], ['/kb', '_self']], 'open_url: links open, code does not');

  await fieldAction('mandatory', { mandatory: 'true' }, [['setMandatory', 'state', true]]);
  await fieldAction('not mandatory', { mandatory: 'false' }, [['setMandatory', 'state', false]]);
  await fieldAction('read-only', { readOnly: 'true' }, [['setReadOnly', 'state', true]]);
  await fieldAction('hidden: first not mandatory', { visible: 'false', mandatory: 'false' }, [['setMandatory', 'state', false], ['setDisplay', 'state', false]]);
  await fieldAction('clear the value', { clear: true }, [['clearValue', 'state']]);
  await fieldAction('set a value', { value: '2' }, [['setValue', 'state', '2']]);

  const once = rule({ frequency: 'once_session', buttons: [{ label: 'x', action: 'none' }] });
  run(once, form());
  await wait();
  ok(w.document.querySelector('.sppo-dialog'), 'once per session: the first time');
  click();
  await wait();
  const other = form();
  other.getUniqueValue = () => 'another record';
  run(once, other);
  await wait();
  ok(!w.document.querySelector('.sppo-dialog'), 'once per session: not again, also not on another record');
  done();
})();
