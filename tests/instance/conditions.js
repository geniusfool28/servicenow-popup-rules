// Scope: app. The app has to agree with ServiceNow's own GlideFilter for an admin, who can read every field.
function find(table, query) {
  var g = new GlideRecord(table);
  g.addEncodedQuery(query);
  g.setLimit(1);
  g.query();
  return g.next() ? g.getUniqueValue() : '';
}
var Ajax = PopupRuleAjax.prototype;
function compare(name, table, record, values, conditions) {
  var matches = 0;
  conditions.forEach(function (condition) {
    var gr = new GlideRecord(table);
    if (record) { gr.get(record); } else { gr.newRecord(); }
    for (var k in values) { gr.setValue(k, values[k]); }
    var expected = GlideFilter.checkRecord(gr, condition);
    if (expected) { matches++; }
    equal(name + ': ' + condition, Ajax._conditionHolds.call(Ajax, table, record, values, condition), expected);
  });
  ok(name + ': some conditions match and some do not', matches > 0 && matches < conditions.length);
}
var incident = find('incident', 'caller_id.vip=true^assigned_toISNOTEMPTY');
var gr = new GlideRecord('incident');
ok('demo incident found', gr.get(incident));
var caller = gr.getValue('caller_id');
var CONDITIONS = [
  'active=true',
  'priority=1^ORpriority=2^ORpriority=3^ORpriority=4^ORpriority=5',
  'caller_id.vip=true',
  'caller_id.vip!=true',
  'caller_id=' + caller,
  'caller_idSAMEASopened_by',
  'caller_idNSAMEASopened_by',
  'opened_atGT_FIELDclosed_at',
  'opened_atLT_FIELDsys_updated_on',
  'opened_atMORETHANsys_updated_on@day@before@1',
  'opened_atONToday@javascript:gs.beginningOfToday()@javascript:gs.endOfToday()',
  'opened_atRELATIVELT@day@ago@1',
  'assigned_toISEMPTY',
  'assigned_toISNOTEMPTY',
  'caller_idDYNAMIC90d1921e5f510100a9ad2572f2b477fe',
  'assignment_group.manager.active=true',
  'caller_id.department.nameISNOTEMPTY',
  'short_descriptionLIKEa',
  'short_descriptionSTARTSWITHSAP',
  'numberSTARTSWITHINC',
  'stateIN1,2,3',
  'stateNOT IN6,7',
  'sys_tags.b1=b1',
  'sys_tagsISEMPTY',
  'work_notesISNOTEMPTY',
  'sys_created_byISNOTEMPTY',
  'sys_class_name=incident',
  'watch_listLIKEx',
  'active=true^NQpriority=1',
  'active=true^EQ',
  'priority=1^NQcaller_id.vip=true^ORcaller_id.active=true',
  'priorityANYTHING',
  'cmdb_ci.nameISEMPTY',
  'problem_id.priority=1',
  'problem_id.priority!=1',
  'caller_id.manager.manager.vip!=true',
  'priorityBETWEEN1@5',
  'caller_id.sys_idISNOTEMPTY',
  'short_descriptionSAMEASdescription',
  'rfc.stateISEMPTY',
  'parent_incident.caller_id.vip!=true',
  'location.nameSAMEAScaller_id.location.name',
  'RLQUERYtask_sla.task,>=0^ENDRLQUERY',
];
compare('saved', 'incident', incident, {}, CONDITIONS);
compare('saved and changed', 'incident', incident, { priority: '1', caller_id: caller }, CONDITIONS);
compare('new', 'incident', '', {}, CONDITIONS);
compare('new and filled in', 'incident', '', { caller_id: caller, priority: '3' }, CONDITIONS);

var requested = [], ritm = find('sc_req_item', 'active=true');
var variable = new GlideRecord('sc_item_option_mtom');
variable.addNotNullQuery('request_item');
variable.setLimit(1);
variable.query();
if (variable.next()) {
  ritm = variable.getValue('request_item');
  requested = ['ISNOTEMPTY', 'ISEMPTY'].map(function (o) { return 'variables.' + variable.sc_item_option.item_option_new + o; });
}
compare('requested item', 'sc_req_item', ritm, {}, requested.concat(['cat_item.nameISNOTEMPTY', 'request.requested_for.vip!=true', 'request.requested_for.active=true']));
compare('task', 'task', find('task', 'sys_class_name=incident'), {}, ['ref_incident.categoryISNOTEMPTY', 'ref_incident.categoryISEMPTY',
  'ref_incident.caller_id.vip!=true', 'sys_class_name=incident', 'assigned_to.active=true']);
