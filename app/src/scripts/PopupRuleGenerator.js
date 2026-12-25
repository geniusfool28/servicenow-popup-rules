/**
 * Turns a Popup Rule into a real client script (or catalog client script) that calls
 * SPPopup.runRule(). The platform then decides when it runs: table, field, view and UI type
 * work exactly like a hand-written client script, in the classic UI, workspaces and portals.
 *
 * Called by the business rules of the SPPopup Rules app.
 */
var PopupRuleGenerator = Class.create();
PopupRuleGenerator.prototype = {
    initialize: function () {
        this.AJAX = 'x_2363005_spp.PopupRuleAjax';
        this.PREFIX = 'SPPopup Rule: ';
    },

    /**
     * Check the rule and create / update its client script. Use from a before insert/update rule.
     * Returns an error message, or '' when everything is fine.
     */
    sync: function (rule) {
        var error = this.validate(rule);
        if (error) {
            return error;
        }
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var script = this.buildScript(rule);

        if (isCatalog) {
            this._remove('sys_script_client', rule.getValue('generated_client_script'), rule);
            rule.setValue('generated_client_script', '');
            var catId = this._upsertCatalogScript(rule, script);
            if (!catId) {
                return 'The catalog client script for this rule could not be saved.';
            }
            rule.setValue('generated_catalog_script', catId);
        } else {
            this._remove('catalog_script_client', rule.getValue('generated_catalog_script'), rule);
            rule.setValue('generated_catalog_script', '');
            var csId = this._upsertClientScript(rule, script);
            if (!csId) {
                return 'The client script for this rule could not be saved.';
            }
            rule.setValue('generated_client_script', csId);
        }
        // Rules meant for portals need the SPPopup library in the portal's theme
        if (rule.getValue('active') === '1' && (isCatalog || rule.getValue('ui_type') === '1')) {
            this._linkPortals();
        }
        return '';
    },

    /** Re-generate a rule after one of its buttons or field actions changed. */
    resync: function (ruleId) {
        var rule = new GlideRecord('x_2363005_spp_rule');
        if (!ruleId || !rule.get(ruleId)) {
            return;
        }
        var error = this.sync(rule);
        if (error) {
            gs.addErrorMessage(error);
            return;
        }
        rule.setWorkflow(false); // the references only; the rule's own business rule already ran sync()
        rule.update();
    },

    /** Keep the table / applies to of the rule's buttons and field actions in step (their field pickers use it). */
    copyToChildren: function (rule) {
        var table = rule.getValue('table') || '';
        var appliesTo = rule.getValue('applies_to') || '';
        ['x_2363005_spp_button', 'x_2363005_spp_field_action'].forEach(function (t) {
            var gr = new GlideRecord(t);
            gr.addQuery('rule', rule.getUniqueValue());
            gr.query();
            while (gr.next()) {
                if (gr.getValue('table') !== table || gr.getValue('applies_to') !== appliesTo) {
                    gr.setValue('table', table);
                    gr.setValue('applies_to', appliesTo);
                    gr.setWorkflow(false);
                    gr.update();
                }
            }
        });
    },

    /** Delete what was generated for a rule. Use from an after/before delete rule. */
    removeGenerated: function (rule) {
        this._remove('sys_script_client', rule.getValue('generated_client_script'), rule);
        this._remove('catalog_script_client', rule.getValue('generated_catalog_script'), rule);
    },

    validate: function (rule) {
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var type = rule.getValue('type');
        if (isCatalog) {
            if (!rule.getValue('catalog_item')) {
                return 'Select the catalog item this rule applies to.';
            }
            if (type === 'onChange' && !rule.getValue('variable')) {
                return 'Select the variable that triggers this onChange rule.';
            }
        } else {
            if (!rule.getValue('table')) {
                return 'Select the table this rule applies to.';
            }
            if (type === 'onChange' && !rule.getValue('field')) {
                return 'Select the field that triggers this onChange rule.';
            }
        }
        return '';
    },

    /** The rule definition the browser gets. */
    buildDefinition: function (rule) {
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var type = rule.getValue('type');
        var field = '';
        if (isCatalog) {
            var v = rule.variable.getRefRecord();
            field = v && v.isValidRecord() ? v.getValue('name') : '';
        } else {
            field = rule.getValue('field') || '';
        }

        var condition = isCatalog ? '' : rule.getValue('condition') || '';
        var advanced = rule.getValue('advanced') === '1';
        var serverScript = advanced ? this._trim(rule.getValue('server_script')) : '';
        var defaultServer = this._trim(this._columnDefault('server_script'));
        var hasServerScript = !!serverScript && serverScript !== defaultServer;

        var sendFields = this.sendFields(rule);

        return {
            id: rule.getUniqueValue(),
            name: rule.getValue('name'),
            event: type,
            field: field,
            values: this.parseValues(rule.getValue('values')),
            frequency: rule.getValue('frequency') || 'every',
            reverse: rule.getValue('reverse_if_false') === '1',
            server: !!condition || hasServerScript,
            ajax: this.AJAX,
            sendFields: sendFields,
            popup: {
                type: rule.getValue('popup_type') || 'info',
                title: rule.getValue('title') || '',
                message: rule.getValue('message') || '',
                size: rule.getValue('size') || 'md',
                allowDismiss: rule.getValue('allow_dismiss') === '1',
            },
            reply: this._reply(rule, isCatalog),
            fieldActions: this._fieldActions(rule, isCatalog),
            buttons: this._buttons(rule, isCatalog),
        };
    },

    /** The JavaScript of the generated client script. */
    buildScript: function (rule) {
        var def = this.buildDefinition(rule);
        var scripts = [];

        if (rule.getValue('use_script_condition') === '1' && this._trim(rule.getValue('condition_script'))) {
            scripts.push('rule.condition = ' + this._wrap(rule.getValue('condition_script'), 'condition') + ';');
        }
        if (rule.getValue('advanced') === '1' && this._trim(rule.getValue('before_show_script'))) {
            scripts.push('rule.beforeShow = ' + this._wrap(rule.getValue('before_show_script'), 'beforeShow') + ';');
        }
        var self = this;
        def.buttons.forEach(function (b, i) {
            if (b.action === 'run_script' && b._script) {
                scripts.push('rule.buttons[' + i + '].script = ' + self._wrap(b._script, 'onClick') + ';');
            }
            delete b._script;
            delete b._actionLabel;
        });

        var type = def.event;
        var head = {
            onLoad: 'function onLoad() {',
            onChange: 'function onChange(control, oldValue, newValue, isLoading, isTemplate) {',
            onSubmit: 'function onSubmit() {',
        }[type];
        var ctx = {
            onLoad: "{ g_form: g_form, GlideAjax: GA, event: 'onLoad' }",
            onChange: "{ g_form: g_form, GlideAjax: GA, event: 'onChange', oldValue: oldValue, newValue: newValue, isLoading: isLoading, isTemplate: isTemplate }",
            onSubmit: "{ g_form: g_form, GlideAjax: GA, event: 'onSubmit' }",
        }[type];
        var fail = type === 'onSubmit' ? 'return true;' : 'return;';

        return [
            '/* Generated by the SPPopup Rules app from the Popup Rule "' + this._comment(def.name) + '".',
            ' * Do not edit this script: change the rule instead. Saving the rule overwrites this script.',
            ' * Rule: x_2363005_spp_rule.do?sys_id=' + def.id + ' */',
            head,
            '    var P = (typeof SPPopup !== "undefined" && SPPopup) ? SPPopup :',
            '            (typeof g_ui_scripts !== "undefined" && g_ui_scripts ? g_ui_scripts.SPPopup : null);',
            '    if (!P || !P.runRule) { ' + fail + ' }',
            '    var GA = typeof GlideAjax !== "undefined" ? GlideAjax : null;',
            '    var rule = ' + this._json(def) + ';',
            this._indent(scripts.join('\n')),
            (type === 'onSubmit' ? '    return P.runRule(rule, ' : '    P.runRule(rule, ') + ctx + ');',
            '}',
        ].join('\n');
    },

    /** Fields whose form values the browser sends for a rule. PopupRuleAjax accepts no others. */
    sendFields: function (rule) {
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var field = '';
        if (isCatalog) {
            var v = rule.variable.getRefRecord();
            field = v && v.isValidRecord() ? v.getValue('name') : '';
        } else {
            field = rule.getValue('field') || '';
        }
        var list = this.conditionFields(isCatalog ? '' : rule.getValue('condition') || '');
        if (field && list.indexOf(field) === -1) {
            list.push(field);
        }
        return list;
    },

    /** Field names used in an encoded query, e.g. "priority=1^caller_id.vip=true" -> ["priority", "caller_id"]. */
    conditionFields: function (query) {
        var out = [];
        if (!query) {
            return out;
        }
        query.split('^').forEach(function (term) {
            term = term.replace(/^(OR|NQ)/, '');
            var m = term.match(/^[a-z0-9_.]+/); // operators are upper case or symbols
            if (!m) {
                return;
            }
            var f = m[0].split('.')[0];
            if (f && out.indexOf(f) === -1) {
                out.push(f);
            }
        });
        return out;
    },

    parseValues: function (text) {
        if (!text) {
            return [];
        }
        return String(text)
            .split(',')
            .map(function (s) {
                return s.trim();
            })
            .filter(function (s) {
                return s !== '';
            });
    },

    /** The typed reply a rule asks for, or null. */
    _reply: function (rule, isCatalog) {
        if (rule.getValue('ask_reply') !== '1') {
            return null;
        }
        var field = (isCatalog ? rule.getValue('reply_variable') : rule.getValue('reply_field')) || '';
        return {
            label: rule.getValue('reply_label') || '',
            required: rule.getValue('reply_required') === '1',
            field: field,
            text: rule.getValue('reply_text') || '',
            append: !isCatalog && !!field && this._isJournal(rule.getValue('table'), field),
        };
    },

    // Work notes, comments and other journal fields
    _isJournal: function (table, field) {
        try {
            var gr = new GlideRecord(table);
            gr.initialize();
            return gr.isValidField(field) && String(gr.getElement(field).getED().getInternalType()).indexOf('journal') === 0;
        } catch (e) {
            return false;
        }
    },

    /** True when a rule asks for a reply but neither saves it nor uses it in a button. */
    replyIsLost: function (rule) {
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var reply = this._reply(rule, isCatalog);
        if (!reply || reply.field) {
            return false;
        }
        return !this._buttons(rule, isCatalog).some(function (b) {
            return b.action === 'run_script' || (b.action === 'set_value' && b.value.indexOf('{reply}') > -1);
        });
    },

    _fieldActions: function (rule, isCatalog) {
        var list = [];
        var gr = new GlideRecord('x_2363005_spp_field_action');
        gr.addQuery('rule', rule.getUniqueValue());
        gr.orderBy('order');
        gr.query();
        while (gr.next()) {
            var f = isCatalog ? gr.getValue('variable_name') : gr.getValue('field');
            if (!f) {
                continue;
            }
            list.push({
                field: f,
                mandatory: gr.getValue('mandatory') || 'ignore',
                readOnly: gr.getValue('read_only') || 'ignore',
                visible: gr.getValue('visible') || 'ignore',
                clear: gr.getValue('clear_value') === '1',
                value: gr.getValue('value') || '',
            });
        }
        return list;
    },

    _buttons: function (rule, isCatalog) {
        var list = [];
        var gr = new GlideRecord('x_2363005_spp_button');
        gr.addQuery('rule', rule.getUniqueValue());
        gr.orderBy('order');
        gr.query();
        while (gr.next()) {
            list.push({
                label: gr.getValue('label') || 'OK',
                style: gr.getValue('style') || 'default',
                action: gr.getValue('action') || 'none',
                field: (isCatalog ? gr.getValue('variable_name') : gr.getValue('field')) || '',
                value: gr.getValue('value') || '',
                url: gr.getValue('url') || '',
                newTab: gr.getValue('new_tab') === '1',
                _actionLabel: gr.getDisplayValue('action'),
                _script: gr.getValue('action') === 'run_script' ? gr.getValue('script') : '',
            });
        }
        return list;
    },

    // The platform does not let a scoped app write sys_script_client / catalog_script_client,
    // so the global SPPopupRuleWriter (installed with the SPPopup UI Scripts) does the write.
    _writer: function () {
        if (typeof global === 'undefined' || typeof global.SPPopupRuleWriter === 'undefined') {
            gs.addErrorMessage('SPPopup Rules needs the global Script Include SPPopupRuleWriter. ' +
                'Import the Popup Rules update set again and commit the whole batch.');
            return null;
        }
        return new global.SPPopupRuleWriter();
    },

    _linkPortals: function () {
        var added = this._writer().linkPortals();
        if (added && added.length) {
            gs.addInfoMessage('SPPopup was added to these portal themes: ' + added.join(', ') +
                '. Reload the portal page to see the pop-up.');
        }
    },

    _upsertClientScript: function (rule, script) {
        var w = this._writer();
        if (!w) {
            return '';
        }
        var type = rule.getValue('type');
        var isGlobal = rule.getValue('global') === '1';
        return w.upsert('sys_script_client', rule.getValue('generated_client_script'), {
            name: this.PREFIX + rule.getValue('name'),
            table: rule.getValue('table'),
            type: type,
            field: type === 'onChange' ? rule.getValue('field') : '',
            ui_type: rule.getValue('ui_type') || '10',
            global: isGlobal ? 'true' : 'false',
            view: isGlobal ? '' : rule.getValue('view') || '',
            active: rule.getValue('active') === '1' ? 'true' : 'false',
            isolate_script: 'false', // needs the page's SPPopup object in the classic UI
            applies_extended: 'false',
            order: rule.getValue('order') || '100',
            description: this._description(rule),
            script: script,
        });
    },

    _upsertCatalogScript: function (rule, script) {
        var w = this._writer();
        if (!w) {
            return '';
        }
        var type = rule.getValue('type');
        return w.upsert('catalog_script_client', rule.getValue('generated_catalog_script'), {
            name: this.PREFIX + rule.getValue('name'),
            applies_to: 'item',
            cat_item: rule.getValue('catalog_item'),
            type: type,
            cat_variable: type === 'onChange' ? 'IO:' + rule.getValue('variable') : '',
            ui_type: rule.getValue('ui_type') || '10',
            active: rule.getValue('active') === '1' ? 'true' : 'false',
            order: rule.getValue('order') || '100',
            applies_catalog: 'true',
            applies_req_item: 'false',
            applies_sc_task: 'false',
            isolate_script: 'false',
            description: this._description(rule),
            script: script,
        });
    },

    _remove: function (table, id, rule) {
        if (!id) {
            return;
        }
        var w = this._writer();
        if (w) {
            w.remove(table, id, rule.getUniqueValue());
        }
    },

    _description: function (rule) {
        return 'Generated by the SPPopup Rules app from the Popup Rule "' + rule.getValue('name') +
            '". Edit the rule instead of this script: saving the rule overwrites it.';
    },

    _columnDefault: function (column) {
        var d = new GlideRecord('sys_dictionary');
        d.addQuery('name', 'x_2363005_spp_rule');
        d.addQuery('element', column);
        d.query();
        return d.next() ? d.getValue('default_value') || '' : '';
    },

    // Wrap a user script that declares function <name>(...) {...} so it stays private
    _wrap: function (code, name) {
        return '(function () {\n' + code + '\n;return typeof ' + name + ' === "function" ? ' + name + ' : null;\n})()';
    },

    // JSON that is safe inside a <script> tag: no "<" at all, so neither </script> nor <!-- can appear
    _json: function (obj) {
        return JSON.stringify(obj)
            .replace(/</g, '\\u003c')
            .replace(/\u2028/g, '\\u2028')
            .replace(/\u2029/g, '\\u2029');
    },

    _comment: function (text) {
        return String(text || '').replace(/\*\//g, '* /').replace(/[<>]/g, '');
    },

    _indent: function (text) {
        if (!text) {
            return '';
        }
        return text
            .split('\n')
            .map(function (l) {
                return '    ' + l;
            })
            .join('\n');
    },

    _trim: function (text) {
        return String(text || '').replace(/\r/g, '').trim();
    },

    type: 'PopupRuleGenerator',
};
