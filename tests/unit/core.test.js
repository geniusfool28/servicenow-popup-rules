// Service Portal (spModal) and the plain fallback without any ServiceNow API
const { equal, done, library } = require('./helper');

const opened = [];
const services = {
  $q: (f) => new Promise(f),
  $timeout: (f) => f(),
  spModal: {
    open: (o) => { opened.push(o); return Promise.resolve(o.buttons[o.buttons.length - 1]); },
    prompt: (title) => { opened.push({ prompt: title }); return Promise.resolve('typed'); },
  },
};
global.document = {
  body: {}, documentElement: {}, head: { appendChild() {} },
  createElement: () => ({ appendChild() {} }), createTextNode() {},
};
global.window = {
  document: global.document,
  angular: { element: () => ({ injector: () => ({ has: (n) => n === 'spModal', get: (n) => services[n] }) }) },
};
(0, eval)(library);

(async () => {
  const S = global.window.SPPopup;
  equal(S.ui(), 'sp', 'the portal is recognised');

  let r = await S.confirm('Go?');
  equal([r.button, r.confirmed], ['ok', true], 'confirm');

  const ran = [];
  r = await S.choice('x', [
    { label: 'A', value: 'a', action: () => ran.push('a') },
    { label: 'B', value: 'b', style: 'danger', action: () => ran.push('b') },
  ]);
  equal([r.button, ran], ['b', ['b']], 'choice runs only the action of the clicked button');
  equal(opened[opened.length - 1].buttons.map((b) => b['class']), ['btn-default', 'btn-danger'], 'button styles');

  r = await S.prompt('Name?', 'x', { required: true });
  equal([r.button, r.value], ['ok', 'typed'], 'prompt returns the text');

  const g_form = { getField: () => ({ choices: [{ value: 'warehouse', label: 'Warehouse' }] }) };
  await S.fieldNote('warehouse', { warehouse: { title: '{label} delivery', message: 'to {label}' } }, { field: 'f', g_form });
  equal(opened[opened.length - 1].title, 'Warehouse delivery', '{label} in a field note');

  global.window.angular = undefined;
  global.document.body = null;
  global.window.confirm = () => true;
  equal(S.ui(), 'basic', 'fallback without a UI API');
  r = await S.confirm('ok?');
  equal(r.button, 'ok', 'fallback confirm');
  done();
})();
