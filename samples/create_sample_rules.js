/**
 * Creates the three sample Popup Rules shown in the README screenshots.
 * Run in System Definition > Scripts - Background with the scope set to "SPPopup Rules" (x_2363005_spp).
 * Safe to run again: samples made by this script are replaced, your own rules with the same name are kept.
 *
 * 1. Major incident warning  (incident, onChange Impact, classic UI + workspaces)
 * 2. Unassigned P1 check     (incident, onSubmit, classic UI + workspaces)
 * 3. Home delivery reminder  (catalog item "SPPopup Test Item", portal). Needs the demo items of the installer.
 */
(function () {
    function rule(v) {
        var old = new GlideRecord('x_2363005_spp_rule');
        old.addQuery('name', v.name);
        old.addQuery('description', 'STARTSWITH', 'Sample: ');
        old.query();
        while (old.next()) { old.deleteRecord(); }
        var r = new GlideRecord('x_2363005_spp_rule');
        r.initialize();
        for (var k in v) { r.setValue(k, v[k]); }
        var id = r.insert();
        gs.info('Popup Rule "' + v.name + '": ' + (id || 'NOT created, see the messages above'));
        return id;
    }
    function child(table, ruleId, v) {
        var g = new GlideRecord(table);
        g.initialize();
        g.setValue('rule', ruleId);
        for (var k in v) { g.setValue(k, v[k]); }
        g.insert();
    }
    function button(ruleId, v) { child('x_2363005_spp_button', ruleId, v); }
    function fieldAction(ruleId, v) { child('x_2363005_spp_field_action', ruleId, v); }

    // 1. A warning when Impact is set to High on an active incident
    var r1 = rule({
        name: 'Major incident warning', applies_to: 'table', table: 'incident', type: 'onChange', field: 'impact',
        values: '1', condition: 'active=true', popup_type: 'warning', title: 'Is this a major incident?',
        message: '<p>Impact <b>{label}</b> means many users are affected.</p>' +
                 '<p>Describe who is affected, and raise the Urgency if work has stopped.</p>',
        description: 'Sample: warns when Impact is set to High on an active incident.'
    });
    if (r1) {
        button(r1, { label: 'Undo', order: 10, style: 'default', action: 'revert_value' });
        button(r1, { label: 'Set Urgency to High', order: 20, style: 'primary', action: 'set_value', field: 'urgency', value: '1' });
        fieldAction(r1, { field: 'description', mandatory: 'true' });
    }

    // 2. Ask before saving a P1 incident that nobody is assigned to
    var r2 = rule({
        name: 'Unassigned P1 check', applies_to: 'table', table: 'incident', type: 'onSubmit',
        condition: 'priority=1^assigned_toISEMPTY', popup_type: 'error', title: 'Nobody is assigned to this P1',
        message: '<p>${number} is <b>Priority 1</b> but has no assignee, so nobody will be paged.</p>' +
                 '<p>Assign it now, or save anyway if the assignment group will pick it up.</p>',
        description: 'Sample: asks before saving a P1 incident with no assignee.'
    });
    if (r2) {
        button(r2, { label: 'Go back and assign', order: 10, style: 'default', action: 'cancel_submit' });
        button(r2, { label: 'Save anyway', order: 20, style: 'danger', action: 'submit' });
    }

    // 3. A reminder in the portal when home delivery is chosen on a catalog item
    var item = new GlideRecord('sc_cat_item');
    var variable = new GlideRecord('item_option_new');
    if (item.get('name', 'SPPopup Test Item')) {
        variable.addQuery('cat_item', item.getUniqueValue());
        variable.addQuery('name', 'delivery_location');
        variable.query();
    }
    if (item.isValidRecord() && variable.next()) {
        var r3 = rule({
            name: 'Home delivery reminder', applies_to: 'catalog_item', catalog_item: item.getUniqueValue(),
            type: 'onChange', variable: variable.getUniqueValue(), values: 'home', popup_type: 'reminder',
            title: 'Delivery to your home',
            message: '<p>Someone must be at home to <b>sign for the laptop</b>. The courier comes between 9:00 and 17:00.</p>',
            description: 'Sample: reminder when home delivery is chosen.'
        });
        if (r3) {
            button(r3, { label: 'Deliver to the office instead', order: 10, style: 'default', action: 'set_value',
                variable_name: 'delivery_location', value: 'office' });
            button(r3, { label: 'Got it', order: 20, style: 'primary', action: 'none' });
        }
    } else {
        gs.info('Skipped "Home delivery reminder": catalog item "SPPopup Test Item" not found (run the installer with INSTALL_DEMO_ITEMS = true).');
    }
})();
