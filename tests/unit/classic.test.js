// Classic UI: a pop-up in ServiceNow's GlideModal
const { ok, equal, done, wait, page, library } = require('./helper');

const w = page({ url: 'https://example.service-now.com/incident.do', body: '<input id="form-field">', load: false });
// jsdom has no layout: without this, every element counts as hidden
w.Element.prototype.getClientRects = () => [{}];
w.GlideModal = function () {
  let box;
  this.setTitle = () => {};
  this.on = () => {};
  this.destroy = () => box.remove();
  this.renderWithContent = (html) => {
    box = w.document.createElement('div');
    box.className = 'modal';
    box.innerHTML = '<div role="dialog">' + html + '</div>';
    w.document.body.appendChild(box);
  };
};
w.eval(library);
const S = w.SPPopup;
const $ = (s) => w.document.querySelector(s);
const active = () => w.document.activeElement;
// Presses a key on the focused element. Answers true when the page (GlideModal, the browser) still gets it.
function press(key, shiftKey) {
  let arrived = false;
  const listen = () => { arrived = true; };
  w.document.addEventListener('keydown', listen);
  const allowed = active().dispatchEvent(new w.KeyboardEvent('keydown', { key, shiftKey: !!shiftKey, bubbles: true, cancelable: true }));
  w.document.removeEventListener('keydown', listen);
  return arrived && allowed;
}

(async () => {
  equal(S.ui(), 'classic', 'the classic UI is recognised');
  $('#form-field').focus();
  let p = S.confirm('Sure?');
  await wait();
  const [first, last] = w.document.querySelectorAll('.modal button');
  ok(active() === last, 'the main button has the focus');
  press('Tab');
  ok(active() === first, 'Tab goes from the last button to the first');
  press('Tab', true);
  ok(active() === last, 'Shift + Tab goes back');
  $('#form-field').focus();
  press('Tab');
  ok($('.modal').contains(active()), 'Tab on the form goes into the pop-up');
  ok(!press('Escape'), 'Esc does not reach GlideModal, which would close it');
  last.click();
  ok((await p).confirmed, 'the button answers');
  ok(!$('.modal'), 'closed');
  $('#form-field').focus();
  ok(press('Tab') && press('Escape'), 'afterwards the form gets its keys back');

  p = S.info('x', { allowDismiss: true });
  await wait();
  ok(press('Escape'), 'Esc reaches GlideModal when closing is allowed');
  $('.modal button').click();
  await p;
  done();
})();
