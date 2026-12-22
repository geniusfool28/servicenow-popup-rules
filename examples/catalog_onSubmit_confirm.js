/**
 * Catalog Client Script - onSubmit
 * Pauses the submit until the user clicks "Yes, submit" (like alert()/confirm(), but styled).
 *
 * Type: onSubmit   UI Type: Mobile / Service Portal (or All)
 * Isolate script: UNCHECKED  (so the script can see the global SPPopup)
 */
function onSubmit() {
  var cost = g_form.getValue('estimated_cost') || '0';

  return SPPopup.confirmSubmit(g_form, 'You are about to submit a request costing ${cost}.\nDo you want to continue?', {
    title: 'Submit request',
    data: { cost: cost },          // fills {cost} in the message
    okLabel: 'Yes, submit',
    cancelLabel: 'Go back'
  });
}
