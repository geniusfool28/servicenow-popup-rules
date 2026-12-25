/**
 * Moves Popup Rules to another instance in a JSON file: the rules with their buttons and field actions.
 * The sys_ids are kept, so importing a newer file replaces the same rules.
 * Tables, fields, catalog items and variables are not in the file: they have to exist on the other instance.
 */
var PopupRuleTransfer = Class.create();
PopupRuleTransfer.prototype = {
    initialize: function () {
        this.FORMAT = 'servicenow-popup-rules';
        this.MAX_RULES = 500;
        this.RULE = 'x_2363005_spp_rule';
        this.CHILDREN = { buttons: 'x_2363005_spp_button', fieldActions: 'x_2363005_spp_field_action' };
        // Only these fields are written, whatever else a file contains
        this.FIELDS = {
            rule: ['name', 'active', 'order', 'description', 'applies_to', 'table', 'catalog_item', 'ui_type', 'global', 'view',
                'type', 'field', 'variable', 'values', 'condition', 'use_script_condition', 'condition_script', 'frequency',
                'reverse_if_false', 'popup_type', 'title', 'message', 'size', 'allow_dismiss', 'ask_reply', 'reply_label',
                'reply_required', 'reply_field', 'reply_variable', 'reply_text', 'advanced', 'before_show_script', 'server_script'],
            buttons: ['label', 'order', 'style', 'action', 'field', 'variable_name', 'value', 'url', 'new_tab', 'script'],
            fieldActions: ['order', 'field', 'variable_name', 'mandatory', 'read_only', 'visible', 'clear_value', 'value'],
        };
    },

    /** All rules, for the list on the page. */
    list: function () {
        var out = [];
        var gr = new GlideRecord(this.RULE);
        gr.orderBy('name');
        gr.query();
        while (gr.next()) {
            out.push({
                id: gr.getUniqueValue(),
                name: gr.getValue('name'),
                active: gr.getValue('active') === '1',
                where: gr.getValue('applies_to') === 'catalog_item' ? gr.getDisplayValue('catalog_item') : gr.getValue('table'),
                type: gr.getValue('type'),
            });
        }
        return out;
    },

    /** The text of an export file with these rules. */
    exportRules: function (ids) {
        var self = this;
        var rules = [];
        (ids || []).forEach(function (id) {
            var gr = new GlideRecord(self.RULE);
            if (!self._isId(id) || !gr.get(id)) {
                return;
            }
            var rule = self._read(gr, self.FIELDS.rule);
            Object.keys(self.CHILDREN).forEach(function (kind) {
                rule[kind] = [];
                var child = new GlideRecord(self.CHILDREN[kind]);
                child.addQuery('rule', id);
                child.orderBy('order');
                child.orderBy('sys_created_on');
                child.query();
                while (child.next()) {
                    rule[kind].push(self._read(child, self.FIELDS[kind]));
                }
            });
            rules.push(rule);
        });
        return JSON.stringify({ format: this.FORMAT, version: 1, rules: rules }, null, 2);
    },

    /**
     * Read an export file. With apply = false nothing is changed.
     * Returns { error, rules: [{ name, id, state: 'new' | 'replace', problem }] }.
     */
    importRules: function (text, apply, keepActive) {
        var data = null;
        try {
            data = JSON.parse(text);
        } catch (e) {
            data = null;
        }
        if (!data || data.format !== this.FORMAT || !Array.isArray(data.rules)) {
            return { error: 'This is not a file that was exported from Popup Rules.', rules: [] };
        }
        if (data.version !== 1) {
            return { error: 'This file was made by a newer version of Popup Rules. Upgrade this instance first.', rules: [] };
        }
        if (data.rules.length > this.MAX_RULES) {
            return { error: 'The file has more than ' + this.MAX_RULES + ' rules. Export them in parts.', rules: [] };
        }
        var self = this;
        return {
            error: '',
            rules: data.rules.map(function (rule) {
                return self._importOne(rule || {}, apply, keepActive);
            }),
        };
    },

    _importOne: function (data, apply, keepActive) {
        var gr = new GlideRecord(this.RULE);
        var exists = this._isId(data.sys_id) && gr.get(data.sys_id);
        var out = { name: String(data.name || '(no name)'), id: '', state: exists ? 'replace' : 'new', problem: this._missing(data) };
        if (!apply || out.problem) {
            return out;
        }
        if (!exists) {
            gr = new GlideRecord(this.RULE);
            gr.initialize();
            if (this._isId(data.sys_id)) {
                gr.setNewGuidValue(data.sys_id);
            }
        }
        this._write(gr, data, this.FIELDS.rule);
        // Off while its buttons are replaced, so that nobody sees half a rule
        gr.setValue('active', false);
        var id = exists ? (gr.update() ? gr.getUniqueValue() : '') : gr.insert();
        if (!id) {
            out.problem = 'The rule could not be saved.';
            return out;
        }
        out.id = String(id);

        var lost = 0;
        Object.keys(this.CHILDREN).forEach(function (kind) {
            var old = new GlideRecord(this.CHILDREN[kind]);
            old.addQuery('rule', id);
            old.query();
            while (old.next()) {
                old.deleteRecord();
            }
            var last = -1;
            (Array.isArray(data[kind]) ? data[kind] : []).forEach(function (values) {
                var child = new GlideRecord(this.CHILDREN[kind]);
                child.initialize();
                child.setValue('rule', id);
                this._write(child, values || {}, this.FIELDS[kind]);
                // Records with the same order would come back in any order: keep the one of the file
                last = Math.max(last + 1, parseInt(child.getValue('order'), 10) || 0);
                child.setValue('order', last);
                if (!child.insert()) {
                    lost++;
                }
            }, this);
        }, this);
        if (lost) {
            out.problem = lost + ' of its buttons or field actions could not be saved, so the rule is off. Check it.';
        } else if (keepActive && this._isTrue(data.active)) {
            gr = new GlideRecord(this.RULE);
            gr.get(id);
            gr.setValue('active', true);
            var error = new PopupRuleGenerator().validate(gr);
            if (error || !gr.update()) {
                out.problem = 'Imported, but not turned on. ' + error;
            }
        }
        return out;
    },

    // What this instance doesn't have, or ''
    _missing: function (data) {
        if (!data.name) {
            return 'The rule has no name.';
        }
        if (['onLoad', 'onChange', 'onSubmit'].indexOf(data.type) === -1 || ['table', 'catalog_item'].indexOf(data.applies_to) === -1) {
            return 'Its type is unknown. Was the file edited by hand?';
        }
        if (data.applies_to === 'catalog_item') {
            if (!this._isId(data.catalog_item) || !new GlideRecord('sc_cat_item').get(data.catalog_item)) {
                return 'Its catalog item does not exist on this instance. Move the catalog item first.';
            }
            if (data.type === 'onChange' && (!this._isId(data.variable) || !new GlideRecord('item_option_new').get(data.variable))) {
                return 'Its variable does not exist on this instance. Move the catalog item first.';
            }
            return '';
        }
        if (!data.table || !gs.tableExists(String(data.table))) {
            return 'The table "' + (data.table || '') + '" does not exist on this instance.';
        }
        return data.type === 'onChange' && !new PopupRuleGenerator().fieldExists(String(data.table), data.field)
            ? 'The table "' + data.table + '" has no field "' + data.field + '".' : '';
    },

    _read: function (gr, fields) {
        var out = { sys_id: gr.getUniqueValue() };
        fields.forEach(function (f) {
            out[f] = gr.getValue(f) || '';
        });
        return out;
    },

    _write: function (gr, values, fields) {
        fields.forEach(function (f) {
            if (values[f] !== undefined && values[f] !== null && typeof values[f] !== 'object') {
                gr.setValue(f, values[f]);
            }
        });
    },

    _isId: function (id) {
        return /^[0-9a-f]{32}$/.test(String(id || ''));
    },

    _isTrue: function (v) {
        return v === true || v === '1' || v === 'true';
    },

    type: 'PopupRuleTransfer',
};
