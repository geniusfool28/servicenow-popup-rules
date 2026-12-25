/**
 * The ready-made Popup Rules behind "New from Template".
 * A new rule from a template is not active, so nobody sees it before you have checked it.
 */
var PopupRuleTemplates = Class.create();
PopupRuleTemplates.prototype = {
    initialize: function () {
        // rule: field values of the Popup Rule. sample: what the preview shows for the placeholders.
        this.TEMPLATES = [
            {
                id: 'major_incident',
                summary: 'Warns when Impact is set to High, makes the description mandatory and offers to raise the urgency.',
                sample: { value: '1', label: '1 - High' },
                rule: {
                    name: 'Major incident warning', table: 'incident', type: 'onChange', field: 'impact', values: '1',
                    condition: 'active=true', popup_type: 'warning', title: 'Is this a major incident?',
                    message: '<p>Impact <b>{label}</b> means many users are affected.</p>' +
                        '<p>Describe who is affected, and raise the urgency if work has stopped.</p>',
                },
                buttons: [
                    { label: 'Undo', action: 'revert_value' },
                    { label: 'Set Urgency to High', style: 'primary', action: 'set_value', field: 'urgency', value: '1' },
                ],
                fieldActions: [{ field: 'description', mandatory: 'true' }],
            },
            {
                id: 'lower_urgency_reason',
                summary: 'Asks for a reason when someone lowers the urgency of a saved incident, and adds it to the work notes.',
                sample: { value: '3', label: '3 - Low', oldValue: '1' },
                rule: {
                    name: 'Reason for lowering the urgency', table: 'incident', type: 'onChange', field: 'urgency',
                    use_script_condition: true,
                    condition_script: 'function condition(g_form, ctx) {\n' +
                        '    // 1 is High and 3 is Low, so a higher number is a lower urgency\n' +
                        '    return !g_form.isNewRecord() && Number(ctx.newValue) > Number(ctx.oldValue);\n}',
                    popup_type: 'question', title: 'Why are you lowering the urgency?',
                    message: '<p>The new urgency is <b>{label}</b>. Your reason is added to the work notes.</p>',
                    ask_reply: true, reply_label: 'Reason', reply_required: true, reply_field: 'work_notes',
                    reply_text: 'Urgency lowered to {label}: {reply}',
                },
                buttons: [
                    { label: 'Undo', action: 'revert_value' },
                    { label: 'Save reason', style: 'primary', action: 'none' },
                ],
            },
            {
                id: 'unassigned_p1',
                summary: 'Asks before saving a Priority 1 incident that nobody is assigned to.',
                sample: { fields: { number: 'INC0010001' } },
                rule: {
                    name: 'Unassigned P1 check', table: 'incident', type: 'onSubmit',
                    condition: 'priority=1^assigned_toISEMPTY', popup_type: 'error', title: 'Nobody is assigned to this P1',
                    message: '<p>${number} is <b>Priority 1</b> but has no assignee, so nobody will be paged.</p>' +
                        '<p>Assign it now, or save anyway if the assignment group will pick it up.</p>',
                },
                buttons: [
                    { label: 'Go back and assign', action: 'cancel_submit' },
                    { label: 'Save anyway', style: 'danger', action: 'submit' },
                ],
            },
            {
                id: 'before_resolving',
                summary: 'Asks whether the caller has confirmed the fix when an incident is set to Resolved.',
                sample: { value: '6', label: 'Resolved', oldValue: '2' },
                rule: {
                    name: 'Check before resolving', table: 'incident', type: 'onChange', field: 'state', values: '6',
                    popup_type: 'question', title: 'Has the caller confirmed the fix?',
                    message: '<p>Resolving the incident tells the caller that the problem is solved.</p>',
                },
                buttons: [
                    { label: 'Not yet', action: 'revert_value' },
                    { label: 'Yes, confirmed', style: 'primary', action: 'none' },
                ],
            },
            {
                id: 'vip_caller',
                summary: 'Shows a note when the selected caller is marked as VIP. A good example of the condition builder.',
                sample: { value: 'x', label: 'Abel Tuter' },
                rule: {
                    name: 'VIP caller note', table: 'incident', type: 'onChange', field: 'caller_id',
                    condition: 'caller_id.vip=true', popup_type: 'note', title: 'VIP caller',
                    message: '<p><b>{label}</b> is a VIP. Check the priority before you save.</p>',
                },
            },
            {
                id: 'change_freeze',
                summary: 'A reminder when someone opens a change request during a change freeze, once per session. Fill in your own dates.',
                rule: {
                    name: 'Change freeze reminder', table: 'change_request', type: 'onLoad', frequency: 'once_session',
                    condition: 'active=true', popup_type: 'reminder', title: 'Change freeze',
                    message: '<p>Only emergency changes are allowed from <b>[start date]</b> to <b>[end date]</b>.</p>',
                },
                buttons: [{ label: 'Got it', style: 'primary', action: 'none' }],
            },
        ];
    },

    /** The templates that fit this instance, with what the browser needs for the card and the preview. */
    list: function () {
        return this.TEMPLATES.filter(function (t) {
            return gs.tableExists(t.rule.table);
        }).map(function (t) {
            var r = t.rule;
            return {
                id: t.id,
                name: r.name,
                summary: t.summary,
                table: new GlideRecord(r.table).getClassDisplayValue() || r.table,
                type: r.type,
                popupType: r.popup_type,
                sample: t.sample || {},
                definition: {
                    id: '',
                    name: r.name,
                    event: r.type,
                    field: r.field || '',
                    popup: { type: r.popup_type, title: r.title, message: r.message, size: 'md' },
                    reply: r.ask_reply
                        ? { label: r.reply_label, required: !!r.reply_required, field: r.reply_field, text: r.reply_text }
                        : null,
                    buttons: (t.buttons || []).map(function (b) {
                        return { label: b.label, style: b.style || 'default', action: b.action };
                    }),
                },
            };
        });
    },

    /** Create a Popup Rule from a template. Returns its sys_id, or ''. */
    create: function (id) {
        var t = this.TEMPLATES.filter(function (x) {
            return x.id === id;
        })[0];
        if (!t || !gs.tableExists(t.rule.table)) {
            return '';
        }
        var rule = new GlideRecord('x_2363005_spp_rule');
        rule.initialize();
        rule.setValue('applies_to', 'table');
        this._fill(rule, t.rule);
        rule.setValue('name', this._freeName(t.rule.name));
        rule.setValue('description', t.summary);
        rule.setValue('active', false);
        var ruleId = rule.insert();
        if (!ruleId) {
            return '';
        }
        this._children('x_2363005_spp_button', ruleId, t.buttons);
        this._children('x_2363005_spp_field_action', ruleId, t.fieldActions);
        return String(ruleId);
    },

    _children: function (table, ruleId, list) {
        var self = this;
        (list || []).forEach(function (values, i) {
            var gr = new GlideRecord(table);
            gr.initialize();
            gr.setValue('rule', ruleId);
            gr.setValue('order', (i + 1) * 10);
            self._fill(gr, values);
            gr.insert();
        });
    },

    _fill: function (gr, values) {
        Object.keys(values).forEach(function (k) {
            gr.setValue(k, values[k]);
        });
    },

    // "Unassigned P1 check", then "Unassigned P1 check (2)", ...
    _freeName: function (name) {
        for (var n = 1; n < 100; n++) {
            var candidate = n === 1 ? name : name + ' (' + n + ')';
            var gr = new GlideRecord('x_2363005_spp_rule');
            gr.addQuery('name', candidate);
            gr.setLimit(1);
            gr.query();
            if (!gr.hasNext()) {
                return candidate;
            }
        }
        return name;
    },

    type: 'PopupRuleTemplates',
};
