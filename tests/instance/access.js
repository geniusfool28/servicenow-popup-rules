// Scope: global (only there can a script impersonate). What an admin, an ITIL user and a user without roles get to know.
var R = GIVEN.rules, item = GIVEN.item;
function find(table, query) {
  var g = new GlideRecord(table);
  g.addEncodedQuery(query);
  g.setLimit(1);
  g.query();
  return g.next() ? g.getUniqueValue() : '';
}
function impersonate(user, work) {
  var me = gs.getSession().impersonate(user);
  try { work(); } finally { gs.getSession().impersonate(me); }
}
function answer(rule, table, record, values) {
  var ajax = new x_2363005_spp.PopupRuleAjax();
  var params = { sysparm_rule: rule, sysparm_table: table, sysparm_record: record || '-1', sysparm_values: JSON.stringify(values || {}) };
  ajax.getParameter = function (k) { return params[k] === undefined ? null : params[k]; };
  try { return JSON.parse(ajax.evaluate() + '').match; } catch (e) { return 'error: ' + e; }
}
var vip = find('sys_user', 'active=true^vip=true'), other = find('sys_user', 'active=true^vip=false^managerISEMPTY');
var plain = find('sys_user', 'user_name=abel.tuter^active=true');
var hasRole = new GlideRecord('sys_user_has_role');
hasRole.addEncodedQuery('role.name=itil^user.active=true^user.user_name!=admin');
hasRole.setLimit(1);
hasRole.query();
var itil = hasRole.next() ? hasRole.getValue('user') : '';
var foreign = find('incident', 'caller_id.user_name!=abel.tuter^opened_by.user_name!=abel.tuter^active=true');
var vipIncident = find('incident', 'caller_id.vip=true'), otherIncident = find('incident', 'caller_id.vip=false');
ok('the demo data is there (abel.tuter, a VIP, an ITIL user, incidents)', vip && other && plain && itil && foreign && vipIncident && otherIncident);

// seesVip: may read sys_user.vip. agent: may read other people's incidents.
function run(who, seesVip, agent) {
  function check(name, rule, table, record, values, expected) { equal(who + ': ' + name, answer(rule, table, record, values), expected); }
  check('new record in a table without access', R.props, 'sys_properties', '', {}, who === 'admin');
  check('new incident', R.inc, 'incident', '', {}, true);
  check('new change', R.chg, 'change_request', '', {}, true);
  check('VIP is true, for a VIP', R.vip, 'incident', '', { caller_id: vip }, seesVip);
  check('VIP is true, for someone else', R.vip, 'incident', '', { caller_id: other }, false);
  check('VIP is not true, for a VIP', R.notvip, 'incident', '', { caller_id: vip }, false);
  check('VIP is not true, for someone else', R.notvip, 'incident', '', { caller_id: other }, seesVip);
  check('VIP is not true, without a caller', R.notvip, 'incident', '', { caller_id: '' }, seesVip);
  check('readable field of the caller', R.name, 'incident', '', { caller_id: vip }, true);
  check('hidden field two steps away', R.mgr, 'incident', '', { caller_id: other }, seesVip);
  check('hidden field after OR', R.orc, 'incident', '', { priority: '1', caller_id: vip }, seesVip);
  check('empty field on the form', R.empty, 'incident', '', { short_description: '', priority: '5' }, true);
  check('filled field on the form', R.empty, 'incident', '', { short_description: 'a', priority: '5' }, false);
  check('is not, same value', R.notprio, 'incident', '', { priority: '1' }, false);
  check('is not, other value', R.notprio, 'incident', '', { priority: '3' }, true);
  check('P1 without an assignee', R.p1, 'incident', '', { priority: '1', assigned_to: '' }, true);
  check('P1 with an assignee', R.p1, 'incident', '', { priority: '1', assigned_to: vip }, false);
  check('empty date', R.due, 'incident', '', { due_date: '' }, true);
  check('filled date', R.due, 'incident', '', { due_date: new GlideDateTime().getDisplayValue() }, false);
  check('field that does not exist', R.unk, 'incident', '', {}, false);
  check('incident of someone else', R.notprio, 'incident', foreign, { priority: '3' }, agent);
  check('unsaved record that has an id already', R.inc, 'incident', gs.generateGUID() + '', {}, true);
  check('catalog item', R.cat, '', '', {}, true);
  check('wrong table', R.inc, 'problem', '', {}, false);
  check('unknown rule', 'x', 'incident', '', {}, false);
}
run('admin', true, true);
equal('admin: saved incident of a VIP', answer(R.vip, 'incident', vipIncident), true);
equal('admin: saved incident of someone else', answer(R.vip, 'incident', otherIncident), false);
impersonate(itil, function () { run('itil', true, true); });
impersonate(plain, function () { run('plain', false, false); });

// Who may see the catalog item
var Ajax = x_2363005_spp.PopupRuleAjax.prototype;
var gr = new GlideRecord('sc_cat_item');
gr.get(item);
function set(field, value) { gr.setValue(field, value); gr.setWorkflow(false); gr.update(); }
function both(name, admin, user) {
  equal('admin: item ' + name, Ajax._canViewItem(item), admin);
  impersonate(plain, function () { equal('plain: item ' + name, Ajax._canViewItem(item), user); });
}
if (gr.getValue('name') === PREFIX + 'item') {
  both('published', true, true);
  set('availability', 'on_mobile'); both('for mobile only', true, true); set('availability', 'on_desktop');
  set('state', 'draft'); both('draft', true, false); set('state', 'published');
  set('active', false); both('inactive', true, false);
  impersonate(plain, function () { equal('plain: rule of an inactive item', answer(R.cat, ''), false); });
  set('active', true);
} else {
  ok('our own catalog item is found', false);
}
equal('no item', Ajax._canViewItem(''), false);
equal('unknown item', Ajax._canViewItem('abc'), false);

// A wrong value for a field the user can't read tells nothing about the real one
var target = find('sys_user', 'last_login_timeISNOTEMPTY');
impersonate(plain, function () {
  ['last_login_time', 'last_login', 'failed_attempts', 'vip'].forEach(function (field) {
    ['ISNOTEMPTY', 'ISEMPTY', '!=zz'].forEach(function (operator) {
      var values = {};
      values[field] = 'garbage';
      equal('plain: hidden ' + field + operator, Ajax._conditionHolds.call(Ajax, 'sys_user', target, values, field + operator), false);
    });
  });
  equal('plain: readable name', Ajax._conditionHolds.call(Ajax, 'sys_user', target, {}, 'nameISNOTEMPTY'), true);
});
