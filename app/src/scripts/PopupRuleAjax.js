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
 * When a server script fails, the answer is "no match": the pop-up is skipped and a form is never held up.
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

        // Only the values this rule needs: nobody can pretend other fields have other values
        var sent = values;
        values = {};
        new PopupRuleGenerator().sendFields(rule).forEach(function (name) {
            if (Object.prototype.hasOwnProperty.call(sent, name) && sent[name] !== null) {
                values[name] = String(sent[name]);
            }
        });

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
                // The form of an unsaved record can have a sys_id already. A record that does exist is one
                // this user may not read: no answer about it.
                if (recordId && recordId !== '-1' && new GlideRecord(table).get(recordId)) {
                    return no;
                }
                // newRecord() and not initialize(): it fills in the default values, so a
                // condition such as "Active is true" also holds on a record not saved yet
                current = new GlideRecordSecure(table);
                current.newRecord();
            }
            for (var f in values) {
                if (!current.isValidField(f)) {
                    continue;
                }
                // Forms hold dates in the user's format and time zone; setValue() would read them as UTC
                var kind = String(current.getElement(f).getED().getInternalType());
                if (kind === 'glide_date_time' || kind === 'glide_date' || kind === 'due_date') {
                    current.getElement(f).setDisplayValue(values[f]); // (GlideRecord's own is not allowed in scoped apps)
                } else {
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
            if (result === null) {
                // This is how GlideScopedEvaluator reports a script that failed: it logs the error and does not throw it
                gs.error('SPPopup Rules: the server script of "' + rule.getValue('name') +
                    '" failed or returned null, so the pop-up was skipped. See the error before this one.');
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
