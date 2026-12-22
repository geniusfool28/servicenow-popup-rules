/**
 * Catalog Client Script - onChange (variable: delivery_location)
 * Shows a note or reminder pop-up when a particular value is selected.
 * One rule per value; values without a rule show nothing.
 *
 * Isolate script: UNCHECKED
 */
function onChange(control, oldValue, newValue, isLoading) {
  SPPopup.fieldNote(newValue, {

    // Plain text = a yellow "Note" pop-up
    'office': 'Office deliveries go to reception. Bring your ID to collect it.',

    // Full options: type, title, message, buttons, actions...
    'home': {
      type: 'reminder',
      title: 'Before you continue',
      message: 'Someone must be at home to sign for the delivery.\nDeliveries arrive between 9am and 6pm.'
    },

    // Several values share one rule with "|".
    // {label} = display text of the choice ("Warehouse"), {value} = raw value ("warehouse")
    'branch|warehouse': {
      type: 'note',
      title: '{label} delivery',
      message: 'Deliveries to the {label} can take 2 extra days.'
    },

    // A note with its own buttons mapped to actions
    'other': {
      type: 'warning',
      title: 'Address needed',
      message: 'Please add the full delivery address in Special instructions.',
      buttons: [
        { label: 'Use my office instead', value: 'office', style: 'default',
          action: function () { g_form.setValue('delivery_location', 'office'); } },
        { label: 'OK, I will add it', value: 'ok', style: 'primary' }
      ]
    }

  }, {
    isLoading: isLoading,          // no pop-up while the form loads
    field: 'delivery_location',
    g_form: g_form,                // enables {label}
    once: true                     // each note shows only once per page
  });
}
