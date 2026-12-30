// Scope: global. Removes only what these checks created. Runs after cleanup-rules.js.
var g = new GlideRecord('sc_cat_item');
g.addQuery('name', PREFIX + 'item');
g.query();
while (g.next()) { g.deleteRecord(); }
[['sc_cat_item', 'nameSTARTSWITH' + PREFIX], ['sys_script_client', 'nameSTARTSWITHSPPopup Rule: ' + PREFIX]].forEach(function (left) {
  g = new GlideRecord(left[0]);
  g.addEncodedQuery(left[1]);
  g.query();
  equal('left in ' + left[0], g.getRowCount(), 0);
});
