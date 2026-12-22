/**
 * Widget: SPPopup Gallery (id: sp-popup-gallery)
 * Needs the SPPopup UI Script added to the portal theme (see README).
 */
api.controller = function ($scope) {
  var c = this;
  c.lastResult = null;

  function show(result) { c.lastResult = result; }

  c.demos = [
    { label: 'Alert', css: 'btn-default', run: function () {
      SPPopup.alert('Your changes have been saved.').then(show);
    } },
    { label: 'Success', css: 'btn-success', run: function () {
      SPPopup.success('Request {num} was submitted.', { data: { num: 'REQ0010023' } }).then(show);
    } },
    { label: 'Warning', css: 'btn-warning', run: function () {
      SPPopup.warning('This item is out of stock.\nDelivery may take 2 weeks.').then(show);
    } },
    { label: 'Error', css: 'btn-danger', run: function () {
      SPPopup.error('We could not reach the server. Please try again.', { title: 'Something went wrong' }).then(show);
    } },
    { label: 'Note', css: 'btn-default', run: function () {
      SPPopup.note('VPN access needs manager approval.').then(show);
    } },
    { label: 'Reminder', css: 'btn-default', run: function () {
      SPPopup.reminder('Your laptop must be returned within {days} days.', { data: { days: 5 } }).then(show);
    } },
    { label: 'Field note (value "home")', css: 'btn-default', run: function () {
      var p = SPPopup.fieldNote('home', {
        home: { type: 'reminder', message: 'Someone must be at home to sign for the delivery.' },
        office: 'Pick it up at reception.'
      }, { field: 'delivery_location' });
      if (p) { p.then(show); }
    } },
    { label: 'Confirm (OK / Cancel)', css: 'btn-default', run: function () {
      SPPopup.confirm('Do you want to continue?').then(show);
    } },
    { label: 'Yes / No', css: 'btn-default', run: function () {
      SPPopup.yesNo('Do you want to receive email updates?').then(show);
    } },
    { label: 'Confirm delete', css: 'btn-danger', run: function () {
      SPPopup.confirmDelete('This attachment will be removed permanently.').then(show);
    } },
    { label: 'Prompt (required)', css: 'btn-default', run: function () {
      SPPopup.prompt('Why are you cancelling this request?', '', { required: true }).then(show);
    } },
    { label: 'Many buttons + actions', css: 'btn-primary', run: function () {
      SPPopup.choice('How would you like to handle this incident?', [
        { label: 'Escalate',     value: 'escalate', style: 'danger',  action: function () { console.log('escalate'); } },
        { label: 'Assign to me', value: 'mine',     style: 'primary', action: function () { console.log('assign'); } },
        { label: 'Snooze 1h',    value: 'snooze',   style: 'warning', action: function () { console.log('snooze'); } },
        { label: 'Close',        value: 'close',    cancel: true }
      ], { title: 'INC0012345', size: 'lg' }).then(show);
    } },
    { label: 'Custom HTML', css: 'btn-default', run: function () {
      SPPopup.open({
        type: 'info',
        title: 'What is new',
        html: true,
        message: '<h4>Release 2.0</h4><ul><li>Faster search</li><li>Dark mode</li></ul>' +
                 '<p><a href="?id=kb_article&sysparm_article=KB0010001">Read more</a></p>',
        buttons: [{ label: 'Got it', style: 'primary' }]
      }).then(show);
    } },
    { label: 'Embedded form widget', css: 'btn-primary', run: function () {
      SPPopup.widget('spmodal-form-content', {
        title: 'Request more information',
        widgetInput: { defaultPriority: '3', table: 'incident' }
      }).then(show);
    } },
    { label: 'Chained pop-ups', css: 'btn-default', run: function () {
      SPPopup.confirm('Start the 2-step wizard?')
        .then(function (r) { if (!r.confirmed) { throw r; } return SPPopup.prompt('Step 1: your name?'); })
        .then(function (r) { return SPPopup.success('Hello, {n}!', { data: { n: r.value } }); })
        .then(show, show);
    } }
  ];
};
