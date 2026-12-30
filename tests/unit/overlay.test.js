// SPPopup's own overlay, as used in workspaces
const { ok, equal, done, wait, page } = require('./helper');

const w = page({ body: '<button id="outside">x</button>' });
const S = w.SPPopup;
const $ = (s) => w.document.querySelector(s);
const click = (i) => $(`[data-spp-i="${i}"]`).click();
const key = (k, target, shiftKey) =>
  (target || w.document).dispatchEvent(new w.KeyboardEvent('keydown', { key: k, shiftKey: !!shiftKey, bubbles: true, cancelable: true }));

(async () => {
  equal(S.ui(), 'workspace', 'a workspace is recognised');

  let acted = '';
  let p = S.choice('Handle?', [
    { label: 'Escalate', value: 'esc', style: 'danger', action: () => { acted = 'esc'; } },
    { label: 'Mine', value: 'mine', style: 'primary' },
    { label: 'Snooze', value: 'snz', style: 'warning' },
    { label: 'Close', cancel: true },
  ], { title: 'INC1' });
  await wait();
  ok($('.sppo-dialog'), 'the pop-up opens');
  equal($('.spp-title').textContent, 'INC1', 'title');
  equal([...w.document.querySelectorAll('.sppo-btn')].map((b) => b.textContent), ['Escalate', 'Mine', 'Snooze', 'Close'], 'four buttons in order');
  ok(!$('.sppo-close'), 'no X unless closing is allowed');
  ok($('.sppo-dialog').contains(w.document.activeElement), 'the focus is in the pop-up');
  key('Escape');
  await wait();
  ok($('.sppo-dialog'), 'Esc does not close it');
  click(0);
  let r = await p;
  equal([r.button, r.confirmed, acted], ['esc', true, 'esc'], 'the clicked button and its action');
  ok(!$('.sppo-backdrop'), 'removed from the page');

  p = S.prompt('Reason?', '', { required: true });
  await wait();
  click(1);
  await wait();
  ok($('.sppo-dialog') && $('.sppo-invalid'), 'an empty mandatory answer is not accepted');
  $('.sppo-input').value = 'Because';
  key('Enter', $('.sppo-input'));
  r = await p;
  equal([r.button, r.value], ['ok', 'Because'], 'Enter sends the answer');

  p = S.confirm('Sure?');
  await wait();
  const [first, last] = w.document.querySelectorAll('.sppo-btn');
  last.focus();
  key('Tab', last);
  ok(w.document.activeElement === first, 'Tab goes from the last button to the first');
  key('Tab', first, true);
  ok(w.document.activeElement === last, 'Shift + Tab goes back');
  $('#outside').focus();
  key('Tab', $('#outside'));
  ok(w.document.activeElement === first, 'Tab on the page goes into the pop-up');
  click(0);
  r = await p;
  equal([r.button, r.cancelled], ['cancel', true], 'cancel');

  p = S.info('Dismiss me', { allowDismiss: true });
  await wait();
  ok($('.sppo-close'), 'X when closing is allowed');
  key('Escape');
  r = await p;
  ok(r.cancelled, 'Esc closes it when closing is allowed');

  const g_form = { getOptions: () => [{ value: 'hardware', label: 'Hardware' }] };
  p = S.fieldNote('hardware', { hardware: { type: 'reminder', title: '{label} incident', message: 'Tag it' } }, { field: 'category', g_form });
  await wait();
  equal($('.spp-title').textContent, 'Hardware incident', '{label} from getOptions()');
  ok($('.spp-badge svg'), 'icon');
  ok($('.spp-reminder'), 'colours of the type');
  click(0);
  await p;

  p = S.choice('x', [{ label: '<b>bold</b>' }], { title: '<img src=x onerror=alert(1)>' });
  await wait();
  ok(!$('.spp-title img') && !$('.sppo-btn b'), 'HTML in the title and buttons is shown as text');
  click(0);
  await p;

  let submitted = null;
  const form = { getActionName: () => 'sysverb_update', submit: (action) => { submitted = action; } };
  equal(S.confirmSubmit(form, 'Save?'), false, 'confirmSubmit holds the submit');
  await wait();
  click(1);
  await wait();
  await wait();
  equal(submitted, 'sysverb_update', 'and submits again with the same action');
  equal(S.confirmSubmit(form, 'Save?'), true, 'which then goes through');
  done();
})();
