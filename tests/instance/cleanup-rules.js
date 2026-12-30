// Scope: app. Removes only what these checks created.
var g = new GlideRecord('x_2363005_spp_rule');
g.addQuery('name', 'STARTSWITH', PREFIX);
g.query();
while (g.next()) { g.deleteRecord(); }
g = new GlideRecord('x_2363005_spp_rule');
g.addQuery('name', 'STARTSWITH', PREFIX);
g.query();
equal('rules left', g.getRowCount(), 0);
