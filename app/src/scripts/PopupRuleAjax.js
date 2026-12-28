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
        // Rules of a catalog item are only for people who can open that item
        if (isCatalog && !this._canViewItem(rule.getValue('catalog_item'))) {
            return no;
        }
        if (!isCatalog) {
            var table = rule.getValue('table');
            if (!table || this.getParameter('sysparm_table') !== table) {
                return no;
            }
            // GlideRecordSecure: a user only gets answers about records they can read
            current = new GlideRecordSecure(table);
            var recordId = this.getParameter('sysparm_record');
            var saved = !!recordId && recordId !== '-1' && current.get(recordId);
            if (!saved) {
                // The form of an unsaved record can have a sys_id already. A record that does exist is one
                // this user may not read: no answer about it.
                if (recordId && recordId !== '-1' && new GlideRecord(table).get(recordId)) {
                    return no;
                }
                // newRecord() and not initialize(): it fills in the default values, so a
                // condition such as "Active is true" also holds on a record not saved yet
                current = new GlideRecordSecure(table);
                current.newRecord();
                // Not for people who have nothing to do with this table. (Create access alone would be too strict:
                // some tables only allow it once other fields, such as the parent, are filled in.)
                if (!current.canCreate() && !current.canRead()) {
                    return no;
                }
            }
            this._fill(current, values);

            var condition = rule.getValue('condition');
            if (condition && !this._conditionHolds(table, saved ? recordId : '', values, condition)) {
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

    _canViewItem: function (itemId) {
        if (!itemId) {
            return false;
        }
        // People who build the item try it out before others can see it
        var item = new GlideRecordSecure('sc_cat_item');
        if (item.get(itemId) && item.canWrite()) {
            return true;
        }
        try {
            var catItem = new sn_sc.CatItem(itemId);
            return catItem.canView() === true || catItem.canView(true) === true; // true: items for the mobile app only
        } catch (e) {
            gs.error('SPPopup Rules: could not check who may see the catalog item ' + itemId + ': ' + e);
            return false;
        }
    },

    // Put the form values on a record
    _fill: function (gr, values) {
        for (var f in values) {
            if (!gr.isValidField(f)) {
                continue;
            }
            // Forms hold dates in the user's format and time zone; setValue() would read them as UTC
            var kind = String(gr.getElement(f).getED().getInternalType());
            if (kind === 'glide_date_time' || kind === 'glide_date' || kind === 'due_date') {
                gr.getElement(f).setDisplayValue(values[f]); // (GlideRecord's own is not allowed in scoped apps)
            } else {
                gr.setValue(f, values[f]);
            }
        }
    },

    /**
     * Is the condition true for the record with the form values on it?
     * On a GlideRecordSecure, a field the user can't read looks empty, and "VIP is not true" would hold for
     * every VIP. So the real values are used, but only when the user may read all of them. Otherwise the
     * answer is always "no match", which tells nothing about the hidden value.
     */
    _conditionHolds: function (table, recordId, values, condition) {
        var real = new GlideRecord(table);
        if (!recordId) {
            real.newRecord();
        } else if (!real.get(recordId)) {
            return false;
        }
        this._fill(real, values);
        var hidden = new PopupRuleGenerator().conditionPaths(condition).filter(function (path) {
            return !this._canReadPath(real, path, !recordId);
        }, this);
        if (hidden.length) {
            gs.debug('SPPopup Rules: no pop-up, because the user can\'t read ' + hidden.join(', '));
            return false;
        }
        return GlideFilter.checkRecord(real, condition);
    },

    // May the user read each step of e.g. caller_id.manager.vip?
    // isNew: the first field of a new record holds what the user typed, or a default value. (On a saved record a
    // form value is no proof: when ServiceNow can't read it, for example a wrong date, the real value stays.)
    _canReadPath: function (gr, path, isNew) {
        var steps = path.split('.');
        var element = gr;
        for (var i = 0; i < steps.length; i++) {
            element = element[steps[i]];
            // (no "if (element)": an empty field counts as false here)
            if (element === undefined || element === null || typeof element.canRead !== 'function') {
                return steps.length === 1; // no such field: checkRecord() deals with it
            }
            if (!(i === 0 && isNew) && !element.canRead()) {
                return false;
            }
        }
        return true;
    },

    type: 'PopupRuleAjax',
});
