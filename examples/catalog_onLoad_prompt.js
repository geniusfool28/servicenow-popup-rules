/**
 * Catalog Client Script - onLoad
 * Shows a welcome info pop-up, then asks for a value with a prompt,
 * one after the other: the second only opens after the first is closed.
 *
 * Isolate script: UNCHECKED
 */
function onLoad() {
  SPPopup.info('Welcome, {name}!\nThis form takes about 2 minutes.', {
    title: 'New laptop request',
    data: { name: g_user.firstName }
  })
  .then(function () {
    return SPPopup.prompt('Which cost center should we charge?', '', { required: true });
  })
  .then(function (r) {
    if (r.confirmed) {
      g_form.setValue('cost_center_note', r.value);
      SPPopup.success('Thanks! Cost center "{cc}" saved.', { data: { cc: r.value } });
    }
  });
}
