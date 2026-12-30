// Scope: app. What the form accepts, the generated scripts, and export / import.
function mk(name, values, expected) {
  var r = new GlideRecord('x_2363005_spp_rule');
  r.initialize();
  var all = { applies_to: 'table', table: 'incident', type: 'onChange', field: 'category', title: 't', message: 'm', active: true };
  for (var d in all) { r.setValue(d, all[d]); }
  for (var k in values) { r.setValue(k, values[k]); }
  r.setValue('name', PREFIX + name);
  var id = String(r.insert() || '');
  equal('save: ' + name.split('\n')[0], !!id, expected);
  return id;
}
function generated(ruleId) {
  var r = new GlideRecord('x_2363005_spp_rule');
  var s = new GlideRecord('sys_script_client');
  return r.get(ruleId) && s.get(r.getValue('generated_client_script')) ? s : null;
}
function code(ruleId) { var s = generated(ruleId); return s ? String(s.script) : ''; }

mk('unknown table', { table: 'nope_x' }, false);
mk('unknown field', { field: 'nope_x' }, false);
mk('empty pop-up', { title: '', message: '<p></p>' }, false);
mk('broken condition script', { use_script_condition: true, condition_script: 'function condition(g){ return (; }' }, false);
mk('condition script without condition()', { use_script_condition: true, condition_script: 'return true;' }, false);
mk('broken server script', { advanced: true, server_script: '(function(){ return ; ;' }, false);
mk('unknown reply field', { ask_reply: true, reply_field: 'nope' }, false);
mk('title only', { message: '' }, true);
mk('modern JavaScript', { use_script_condition: true, condition_script: 'const condition = (g_form, ctx) => { const {newValue: v} = ctx; return v?.length > 0; };' }, true);
var off = mk('broken but switched off', { active: false, use_script_condition: true, condition_script: 'function condition(g){ return (; }' }, true);
ok('the broken script is not in the client script', code(off) && code(off).indexOf('return (;') < 0);

var host = mk('host', {}, true);
function child(table, name, values, expected) {
  var g = new GlideRecord(table);
  g.initialize();
  g.setValue('rule', host);
  for (var k in values) { g.setValue(k, values[k]); }
  equal('save: ' + name, !!g.insert(), expected);
}
var BUTTON = 'x_2363005_spp_button', ACTION = 'x_2363005_spp_field_action';
child(BUTTON, 'button with a broken script', { label: 'a', action: 'run_script', script: 'function onClick( {' }, false);
child(BUTTON, 'button without a field', { label: 'a', action: 'set_value' }, false);
child(BUTTON, 'button with an unknown field', { label: 'a', action: 'set_value', field: 'nope' }, false);
child(BUTTON, 'button without a URL', { label: 'a', action: 'open_url' }, false);
child(BUTTON, 'button with an unknown action', { label: 'a', action: 'close' }, false);
child(BUTTON, 'button', { label: 'a', action: 'set_value', field: 'urgency', value: '1', order: 100 }, true);
child(BUTTON, 'button with a script', { label: 'b', action: 'run_script', script: 'function onClick(g_form){ g_form.addInfoMessage(`x`); }', order: 200 }, true);
child(ACTION, 'field action without a field', { mandatory: 'true' }, false);
child(ACTION, 'field action', { field: 'cmdb_ci', mandatory: 'true' }, true);
ok('buttons and field actions are in the client script', code(host).indexOf('addInfoMessage(`x`)') > 0 && code(host).indexOf('"cmdb_ci"') > 0);
equal('the client script is global', String(generated(host).sys_scope), 'global');

function answer(id) {
  var ajax = new PopupRuleAjax();
  var params = { sysparm_rule: id, sysparm_table: 'incident', sysparm_record: '-1', sysparm_values: '{}' };
  ajax.getParameter = function (k) { return params[k] === undefined ? null : params[k]; };
  return JSON.parse(ajax.evaluate()).match;
}
equal('server script that fails: no pop-up', answer(mk('failing server script', { type: 'onSubmit', advanced: true, server_script: 'throw "test";' }, true)), false);
equal('server script as it comes: pop-up', answer(mk('default server script', { type: 'onSubmit', advanced: true }, true)), true);

// A crafted name can't claim the client script of another rule
var evil = mk('x\n * Do not edit\n * Rule: x_2363005_spp_rule.do?sys_id=' + host + ' */', {}, true);
var writer = new global.SPPopupRuleWriter();
equal('crafted name: the script belongs to its own rule', writer._ruleOf(code(evil)), evil);
ok('crafted name: another rule can not remove it', !writer.remove('sys_script_client', generated(evil).getUniqueValue(), host));

var draft = new GlideRecord('x_2363005_spp_rule');
draft.get(host);
draft.setValue('message', 'from [start date] to [end date]');
draft.setValue('condition', 'nope_y=1^active=true');
var warnings = new PopupRuleGenerator().warnings(draft).join(' ');
ok('warnings for template text and unknown fields', warnings.indexOf('[start date]') >= 0 && warnings.indexOf('nope_y') >= 0);

// Export, delete, import: the rule comes back the same
var transfer = new PopupRuleTransfer();
function content(text) { return text.replace(/"sys_id": ?"[^"]*"/g, ''); } // buttons get a new sys_id
var file = transfer.exportRules([host]);
equal('import without applying', transfer.importRules(file, false, false).rules[0].state, 'replace');
var old = new GlideRecord('x_2363005_spp_rule');
old.get(host);
old.deleteRecord();
var result = transfer.importRules(file, true, true);
equal('import', [result.error, result.rules[0].state, result.rules[0].problem], ['', 'new', '']);
ok('the imported rule has the same content', content(transfer.exportRules([host])) === content(file));
transfer.importRules(file, true, false);
var back = new GlideRecord('x_2363005_spp_rule');
equal('imported switched off, with the same id', [back.get(host), back.getValue('active')], [true, '0']);
ok('not an export file', transfer.importRules('{}', true).error && transfer.importRules('nope', true).error);
var bad = JSON.stringify({ format: 'servicenow-popup-rules', version: 1, rules: [{ name: PREFIX + 'q', table: 'nope', type: 'onLoad' }, null] });
ok('damaged rules are refused', transfer.importRules(bad, true).rules.every(function (r) { return r.problem && !r.id; }));
