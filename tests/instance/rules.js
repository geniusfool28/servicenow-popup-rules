// Scope: app. Creates the rules for access.js, and tries scripts that must be refused.
function rule(name, values) {
  var r = new GlideRecord('x_2363005_spp_rule');
  r.initialize();
  var all = { applies_to: 'table', table: 'incident', type: 'onLoad', title: 'x', message: 'm', active: true };
  for (var d in all) { r.setValue(d, all[d]); }
  for (var k in values) { r.setValue(k, values[k]); }
  r.setValue('name', PREFIX + name);
  return String(r.insert() || '');
}
function script(name, body, expected) {
  var code = 'function beforeShow(g_form, popup, ctx) {\n' + body + '\n}';
  equal('script: ' + name, !!rule('script ' + name, { advanced: true, before_show_script: code }), expected);
}
script('valid', 'var a = 1;', true);
script('const only in text', '// const a;\nvar s = "const b;"; const c = 1;', true);
script('const without a value', 'const a;', false);
script('__proto__ twice', 'var a={__proto__:1,__proto__:2};', false);
script('regex flag d', 'return /a/d.test("a");', false);
script('regex flag v', 'return /[a]/v.test("a");', false);
script('broken', 'return (;', false);
script('with in strict mode', '"use strict"; with({}){}', false);

var server = { advanced: true, server_script: 'popup.data = {secret: "S"};' };
function withServer(more) { var o = {}; for (var k in server) { o[k] = server[k]; } for (k in more) { o[k] = more[k]; } return o; }
var rules = {
  props: rule('props', withServer({ table: 'sys_properties' })),
  inc: rule('inc', withServer({})),
  chg: rule('chg', withServer({ table: 'change_request' })),
  vip: rule('vip', { condition: 'caller_id.vip=true' }),
  notvip: rule('notvip', { condition: 'caller_id.vip!=true' }),
  name: rule('name', { condition: 'caller_id.nameISNOTEMPTY' }),
  mgr: rule('mgr', { condition: 'caller_id.manager.vip!=true' }),
  empty: rule('empty', { condition: 'short_descriptionISEMPTY^priority=5' }),
  notprio: rule('notprio', { condition: 'priority!=1' }),
  p1: rule('p1', { condition: 'priority=1^assigned_toISEMPTY' }),
  due: rule('due', { condition: 'due_dateISEMPTY' }),
  orc: rule('orc', { condition: 'priority=1^ORcaller_id.vip!=true' }),
  unk: rule('unk', { condition: 'nope_z=1^active=true' }),
  cat: rule('cat', withServer({ applies_to: 'catalog_item', catalog_item: GIVEN.item })),
};
for (var r in rules) { ok('rule created: ' + r, !!rules[r]); }
give({ rules: rules });
