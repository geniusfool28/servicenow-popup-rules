/**
 * Widget: spModal Demo (id: spmodal-demo)
 * Shows every common spModal pattern. Inject `spModal` into the controller.
 */
api.controller = function (spModal, spUtil, $scope) {
  var c = this;
  c.lastResult = '';

  // 1. Alert - single OK button
  c.showAlert = function () {
    spModal.alert('Your request has been saved.').then(function () {
      c.lastResult = 'Alert closed';
    });
  };

  // 2. Confirm - OK / Cancel, resolves with true or false
  c.showConfirm = function () {
    spModal.confirm('Are you sure you want to cancel this request?').then(function (confirmed) {
      c.lastResult = confirmed ? 'User clicked OK' : 'User clicked Cancel';
    });
  };

  // 3. Prompt - text input, resolves with the typed value
  c.showPrompt = function () {
    spModal.prompt('Please enter a reason:', 'No longer needed').then(function (value) {
      c.lastResult = 'Reason entered: ' + value;
    }, function () {
      c.lastResult = 'Prompt cancelled';
    });
  };

  // 4. Custom buttons with spModal.open - resolves with the clicked button object
  c.showCustomButtons = function () {
    spModal.open({
      title: 'Approve request?',
      message: 'Choose what to do with this request.',
      buttons: [
        { label: 'Cancel', cancel: true },
        { label: 'Reject', value: 'reject' },
        { label: 'Approve', value: 'approve', primary: true }
      ]
    }).then(function (button) {
      c.lastResult = 'Button clicked: ' + button.label + ' (' + button.value + ')';
    }, function () {
      c.lastResult = 'Dismissed / cancelled';
    });
  };

  // 5. HTML message, large size, cannot be dismissed by clicking the backdrop
  c.showHtml = function () {
    spModal.open({
      title: 'Terms of use',
      message: '<p>Please read the <b>terms</b> below.</p><ul><li>Rule one</li><li>Rule two</li></ul>',
      size: 'lg',            // 'sm' | 'md' (default) | 'lg'
      backdrop: 'static',    // clicking outside does not close it
      keyboard: false,       // Esc does not close it
      showCloseIcon: false,  // hide the X (noDismiss would hide the whole header, title too)
      buttons: [{ label: 'I agree', primary: true }]
    }).then(function () {
      c.lastResult = 'Terms accepted';
    });
  };

  // 6. Embed another widget in the modal and read values back via `shared`
  c.showEmbeddedWidget = function () {
    var shared = {}; // the embedded widget writes into this object

    spModal.open({
      title: 'Request more information',
      widget: 'spmodal-form-content',
      widgetInput: { defaultPriority: '3', table: 'incident' }, // arrives as `input` in its server script
      shared: shared,
      buttons: [
        { label: 'Cancel', cancel: true },
        { label: 'Submit', primary: true }
      ]
    }).then(function () {
      if (!shared.shortDescription) {
        spUtil.addErrorMessage('Short description is required.');
        return;
      }
      // Send the values to this widget's server script
      c.server.get({ action: 'submit', form: shared }).then(function (r) {
        c.lastResult = r.data.message;
        spUtil.addInfoMessage(r.data.message);
      });
    }, function () {
      c.lastResult = 'Form cancelled';
    });
  };
};
