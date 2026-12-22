/**
 * Catalog Client Script - onChange (variable: urgency)
 * Shows a pop-up with several buttons, each mapped to a different action.
 * Nothing else happens on the form until the user picks a button.
 *
 * Isolate script: UNCHECKED
 */
function onChange(control, oldValue, newValue, isLoading) {
  if (isLoading || newValue !== '1') {
    return;
  }

  SPPopup.open({
    type: 'warning',
    title: 'High urgency selected',
    message: 'Urgency "{level}" pages the on-call team.\nWhat would you like to do?',
    data: { level: 'High' },
    size: 'md',
    buttons: [
      { label: 'Keep High',        value: 'keep',   style: 'danger' },
      { label: 'Change to Medium', value: 'medium', style: 'primary' },
      { label: 'Undo',             value: 'undo',   cancel: true }
    ],
    // Map button values to actions (alternative to putting action on each button)
    actions: {
      keep: function () {
        g_form.setMandatory('justification', true);
        g_form.showFieldMsg('justification', 'Required for High urgency.', 'info');
      },
      medium: function () {
        g_form.setValue('urgency', '2');
      },
      undo: function () {
        g_form.setValue('urgency', oldValue);
      }
    }
  });
}
