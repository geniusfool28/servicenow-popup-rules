/**
 * Called from the browser (GlideAjax) by people who edit Popup Rules: the Preview button and the
 * "New from Template" and "Export / Import" pages. An ACL limits it to x_2363005_spp.admin, and every function checks the role again.
 */
var PopupRuleAdmin = Class.create();
PopupRuleAdmin.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    /**
     * What the Preview button can't read from the form: the buttons, and texts for the placeholders.
     *   sysparm_rule, sysparm_applies_to, sysparm_table, sysparm_field, sysparm_values,
     *   sysparm_fields (the fields used as ${field}, separated by commas)
     * Answer: JSON { value, label, buttons: [..], fields: { name: '[Label]' } }
     */
    preview: function () {
        if (!this._mayEdit()) {
            return '';
        }
        var gen = new PopupRuleGenerator();
        var isCatalog = this.getParameter('sysparm_applies_to') === 'catalog_item';
        var ruleId = String(this.getParameter('sysparm_rule') || '');
        var out = { value: '', label: '', buttons: [], fields: {} };

        out.buttons = gen
            ._buttons({ getUniqueValue: function () { return ruleId; } }, isCatalog)
            .map(function (b) {
                return { label: b.label, style: b.style, action: b.action, actionLabel: b._actionLabel, field: b.field, value: b.value };
            });

        var first = gen.parseValues(this.getParameter('sysparm_values'))[0] || '';
        out.value = first === '*' ? '' : first;
        out.label = out.value;

        var table = String(this.getParameter('sysparm_table') || '');
        var field = String(this.getParameter('sysparm_field') || '');
        if (!isCatalog && table && gs.tableExists(table)) {
            // An empty record: this shows the labels of the table's fields and choices, never real data
            var gr = new GlideRecord(table);
            gr.initialize();
            if (field && gr.isValidField(field)) {
                if (out.value) {
                    gr.setValue(field, out.value);
                    out.label = gr.getDisplayValue(field) || out.value;
                } else {
                    out.label = '[' + gr.getElement(field).getLabel() + ']';
                }
            }
            String(this.getParameter('sysparm_fields') || '').split(',').forEach(function (f) {
                if (f && gr.isValidField(f)) {
                    out.fields[f] = '[' + gr.getElement(f).getLabel() + ']';
                }
            });
        }
        return JSON.stringify(out);
    },

    /** The templates for the "New from Template" page (JSON). */
    templates: function () {
        return this._mayEdit() ? JSON.stringify(new PopupRuleTemplates().list()) : '';
    },

    /** Create a rule from the template sysparm_template. Returns the sys_id of the new rule, or ''. */
    createFromTemplate: function () {
        if (!this._mayEdit()) {
            return '';
        }
        return new PopupRuleTemplates().create(String(this.getParameter('sysparm_template') || ''));
    },

    /** The rules for the "Export / Import" page (JSON). */
    rules: function () {
        return this._mayEdit() ? JSON.stringify(new PopupRuleTransfer().list()) : '';
    },

    /** The rules sysparm_ids (sys_ids separated by commas) as the text of an export file. */
    exportRules: function () {
        return this._mayEdit() ? new PopupRuleTransfer().exportRules(String(this.getParameter('sysparm_ids') || '').split(',')) : '';
    },

    /**
     * Read an export file (sysparm_file). Only imports when sysparm_apply is 'true': without it the answer
     * tells what would happen. sysparm_keep_active 'true' turns on the rules that were on in the file.
     */
    importRules: function () {
        if (!this._mayEdit()) {
            return '';
        }
        return JSON.stringify(new PopupRuleTransfer().importRules(String(this.getParameter('sysparm_file') || ''),
            this.getParameter('sysparm_apply') === 'true', this.getParameter('sysparm_keep_active') === 'true'));
    },

    /** Generate the client scripts of all rules again. */
    rebuild: function () {
        return this._mayEdit() ? JSON.stringify(new PopupRuleGenerator().rebuildAll()) : '';
    },

    _mayEdit: function () {
        return gs.hasRole('x_2363005_spp.admin'); // also true for admin
    },

    type: 'PopupRuleAdmin',
});
