(function () {
  /* Widget: spModal Form Content - server script
   * `input` holds the widgetInput passed from spModal.open() on first load.
   */
  data.defaultPriority = (input && input.defaultPriority) || '4';
  var table = (input && input.table) || 'incident';

  // Load the priority choices for the target table. Choices are often defined
  // on the parent table (task) instead of incident, so fall back to it.
  function loadChoices(tableName) {
    var list = [];
    var ch = new GlideRecord('sys_choice');
    ch.addQuery('name', tableName);
    ch.addQuery('element', 'priority');
    ch.addQuery('inactive', false);
    ch.addQuery('language', 'en');
    ch.orderBy('sequence');
    ch.query();
    while (ch.next()) {
      list.push({ value: ch.getValue('value'), label: ch.getValue('label') });
    }
    return list;
  }
  data.priorities = loadChoices(table);
  if (!data.priorities.length) { data.priorities = loadChoices('task'); }
})();
