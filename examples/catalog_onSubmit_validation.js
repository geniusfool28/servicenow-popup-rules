/**
 * Catalog Client Script - onSubmit
 * Blocks the submit with an error pop-up when validation fails,
 * and offers several buttons, each doing something different.
 *
 * Isolate script: UNCHECKED
 */
function onSubmit() {
  var justification = g_form.getValue('justification');

  if (justification && justification.length >= 20) {
    return true; // valid - submit normally
  }

  SPPopup.choice('The business justification must be at least 20 characters.', [
    {
      label: 'Fix it',
      value: 'fix',
      style: 'primary',
      action: function () {
        g_form.showFieldMsg('justification', 'Please add more detail (20+ characters).', 'error');
      }
    },
    {
      label: 'Use template text',
      value: 'template',
      style: 'default',
      action: function () {
        g_form.setValue('justification', 'Required for daily work: ' + (justification || ''));
      }
    },
    { label: 'Close', value: 'close', cancel: true }
  ], { type: 'error', title: 'Cannot submit yet' });

  return false; // stop the submit; the user fixes the form and submits again
}
