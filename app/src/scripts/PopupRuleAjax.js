/**
 * Called from the browser (GlideAjax) by rules that need the server:
 * a condition built with the condition builder, or a server script.
 *
 *   sysparm_name    'evaluate'
 *   sysparm_rule    sys_id of the Popup Rule
 *   sysparm_table   table of the form
 *   sysparm_record  sys_id of the record on the form ('-1' for a new record)
 *   sysparm_values  JSON of the form values the rule needs
 *
 * Answer: JSON { match: true|false, popup: { title, message, type, data } }
 */
var PopupRuleAjax = Class.create();
PopupRuleAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    evaluate: function () {
        var no = JSON.stringify({ match: false });

        var rule = new GlideRecord('x_2363005_spp_rule');
        var ruleId = this.getParameter('sysparm_rule');
        if (!ruleId || !rule.get(ruleId) || rule.getValue('active') !== '1') {
            return no;
        }

        var values = {};
        try {
            values = JSON.parse(this.getParameter('sysparm_values') || '{}') || {};
        } catch (e) {
            values = {};
        }

        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var current = null;
        if (!isCatalog) {
            var table = rule.getValue('table');
            if (!table || this.getParameter('sysparm_table') !== table) {
                return no;
            }
            // GlideRecordSecure: a user only gets answers about records they can read
            current = new GlideRecordSecure(table);
            var recordId = this.getParameter('sysparm_record');
            if (!(recordId && recordId !== '-1' && current.get(recordId))) {
                // newRecord() and not initialize(): it fills in the default values, so a
                // condition such as "Active is true" also holds on a record not saved yet
                current = new GlideRecordSecure(table);
                current.newRecord();
            }
            for (var f in values) {
                if (Object.prototype.hasOwnProperty.call(values, f) && current.isValidField(f)) {
                    current.setValue(f, values[f]);
                }
            }
            var condition = rule.getValue('condition');
            if (condition && !GlideFilter.checkRecord(current, condition)) {
                return no;
            }
        }

        var popup = {};
        if (rule.getValue('advanced') === '1' && rule.getValue('server_script')) {
            var evaluator = new GlideScopedEvaluator();
            evaluator.putVariable('current', current);
            evaluator.putVariable('values', values);
            evaluator.putVariable('popup', popup);
            var result;
            try {
                result = evaluator.evaluateScript(rule, 'server_script', null);
            } catch (e2) {
                gs.error('SPPopup Rules: the server script of "' + rule.getValue('name') + '" failed: ' + e2);
                return no;
            }
            if (result === false || String(result) === 'false') {
                return no;
            }
        }

        var out = {};
        ['title', 'message', 'type'].forEach(function (k) {
            if (popup[k] !== undefined && popup[k] !== null) {
                out[k] = String(popup[k]);
            }
        });
        if (popup.data && typeof popup.data === 'object') {
            out.data = {};
            for (var d in popup.data) {
                if (Object.prototype.hasOwnProperty.call(popup.data, d)) {
                    out.data[d] = String(popup.data[d]);
                }
            }
        }
        return JSON.stringify({ match: true, popup: out });
    },

    type: 'PopupRuleAjax',
});
