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
        // Comments and texts in a script
        this.NOT_CODE = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/g;
        this.ACTIONS = ['none', 'submit', 'cancel_submit', 'set_value', 'clear_value', 'revert_value', 'set_mandatory',
            'set_not_mandatory', 'set_readonly', 'set_editable', 'show_field', 'hide_field', 'info_message', 'error_message',
            'field_message', 'open_url', 'run_script'];
    },

    /** A text for gs.addErrorMessage / addInfoMessage, which show HTML: names in it come from rules and files. */
    messageText: function (text) {
        return String(text || '').replace(/[<>]/g, '');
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
        function refs() {
            return (rule.getValue('generated_client_script') || '') + '|' + (rule.getValue('generated_catalog_script') || '');
        }
        var before = refs();
        var error = this.sync(rule);
        if (error) {
            gs.addErrorMessage(this.messageText(error));
            return;
        }
        // Usually nothing changed on the rule itself. When its script had to be replaced, save the new
        // reference the normal way, so that an update set gets it too.
        if (refs() !== before) {
            rule.update();
        }
    },

    /**
     * Save every rule, button and field action again. Generates all client scripts anew (after an upgrade,
     * or when some were changed or deleted) and records the rules in the current update set.
     * Returns { done: number, failed: [names] }.
     */
    rebuildAll: function () {
        var out = { done: 0, failed: [] };
        ['x_2363005_spp_button', 'x_2363005_spp_field_action'].forEach(function (t) {
            var child = new GlideRecord(t);
            child.query();
            while (child.next()) {
                this._raiseRevision(child);
                if (!child.update()) {
                    out.failed.push(child.getDisplayValue('rule') + ' (' + child.getClassDisplayValue() + ' "' + child.getDisplayValue() + '")');
                }
            }
        }, this);
        var rule = new GlideRecord('x_2363005_spp_rule');
        rule.query();
        while (rule.next()) {
            this._raiseRevision(rule);
            if (rule.update()) {
                out.done++;
            } else {
                out.failed.push(rule.getValue('name'));
            }
        }
        return out;
    },

    // Saving a record without a change does nothing, and scoped apps may not use setForceUpdate()
    _raiseRevision: function (gr) {
        gr.setValue('revision', (parseInt(gr.getValue('revision'), 10) || 0) + 1);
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
        // The rest only matters once people can see the pop-up. A rule that is off can always be saved.
        return rule.getValue('active') === '1' ? this._validateActive(rule, isCatalog) : '';
    },

    _validateActive: function (rule, isCatalog) {
        var table = rule.getValue('table');
        if (!isCatalog) {
            if (!gs.tableExists(table)) {
                return 'The table "' + table + '" does not exist on this instance.';
            }
            if (rule.getValue('type') === 'onChange' && !this.fieldExists(table, rule.getValue('field'))) {
                return 'The table "' + table + '" has no field "' + rule.getValue('field') + '".';
            }
            if (rule.getValue('ask_reply') === '1' && rule.getValue('reply_field') &&
                !this.fieldExists(table, rule.getValue('reply_field'))) {
                return 'Save the reply in: the table "' + table + '" has no field "' + rule.getValue('reply_field') + '".';
            }
        }
        // An advanced rule can fill in the texts with a script
        if (rule.getValue('advanced') !== '1' && !this._plain(rule.getValue('title')) && !this._plain(rule.getValue('message'))) {
            return 'Enter a title or a message for the pop-up.';
        }
        var error = '';
        this._scriptsOf(rule).forEach(function (s) {
            error = error || this.scriptError(s.code, s.label, s.fn);
        }, this);
        this._buttons(rule, isCatalog).forEach(function (b) {
            if (b.action === 'run_script') {
                error = error || this.scriptError(b._script, 'Script of the button "' + b.label + '"', 'onClick');
            }
        }, this);
        return error;
    },

    /** Check a button before it is saved. Returns an error message or ''. */
    validateButton: function (gr) {
        var action = gr.getValue('action') || 'none';
        if (this.ACTIONS.indexOf(action) === -1) {
            return 'The button "' + gr.getValue('label') + '" has an unknown action: "' + action + '".';
        }
        var needsField = ['set_value', 'clear_value', 'set_mandatory', 'set_not_mandatory', 'set_readonly',
            'set_editable', 'show_field', 'hide_field', 'field_message'].indexOf(action) > -1;
        if (needsField) {
            return this._fieldError(gr, 'the action "' + gr.getDisplayValue('action') + '"');
        }
        if (action === 'open_url' && !this._trim(gr.getValue('url'))) {
            return 'Enter the URL this button opens.';
        }
        return action === 'run_script' ? this.scriptError(gr.getValue('script'), 'Script', 'onClick') : '';
    },

    /** Check a field action before it is saved. Returns an error message or ''. */
    validateFieldAction: function (gr) {
        return this._fieldError(gr, 'this field action');
    },

    _fieldError: function (gr, what) {
        if (gr.getValue('applies_to') === 'catalog_item') {
            return gr.getValue('variable_name') ? '' : 'Enter the variable name for ' + what + '.';
        }
        var field = gr.getValue('field');
        if (!field) {
            return 'Select the field for ' + what + '.';
        }
        return this.fieldExists(gr.getValue('table'), field) ? '' :
            'The table "' + gr.getValue('table') + '" has no field "' + field + '".';
    },

    fieldExists: function (table, field) {
        if (!table || !gs.tableExists(table) || String(field || '').indexOf('.') > -1) {
            return true; // reported elsewhere, or a dot-walked field that can't be checked here
        }
        return new GlideRecord(table).isValidField(String(field));
    },

    /** Things worth telling the person who saves the rule. They don't stop the save. */
    warnings: function (rule) {
        var list = [];
        var isCatalog = rule.getValue('applies_to') === 'catalog_item';
        var table = rule.getValue('table');
        if (this.replyIsLost(rule)) {
            list.push('This rule asks for a reply but does not save it yet. Choose a field in "Save the reply in", ' +
                'or use {reply} in the value of a "Set field value" button.');
        }
        if (rule.getValue('active') !== '1') {
            return list;
        }
        var left = (this._plain(rule.getValue('title')) + ' ' + this._plain(rule.getValue('message'))).match(/\[[a-z][a-z ]*\]/gi);
        if (left) {
            list.push('The pop-up still contains ' + left.join(' and ') + '. Replace it with your own text: users see it as it is.');
        }
        if (!isCatalog) {
            var unknown = this.conditionFields(rule.getValue('condition') || '').filter(function (f) {
                return f !== 'sys_tags' && !this.fieldExists(table, f);
            }, this);
            this._buttons(rule, false).concat(this._fieldActions(rule, false)).forEach(function (x) {
                if (x.field && unknown.indexOf(x.field) === -1 && !this.fieldExists(table, x.field)) {
                    unknown.push(x.field);
                }
            }, this);
            if (unknown.length) {
                list.push('The conditions, buttons or field actions use fields that the table "' + table + '" does not have: ' +
                    unknown.join(', ') + '.');
            }
        }
        return list;
    },

    // The rule's own browser and server scripts that are switched on
    _scriptsOf: function (rule) {
        var list = [];
        if (rule.getValue('use_script_condition') === '1') {
            list.push({ code: rule.getValue('condition_script'), label: 'Condition script', fn: 'condition' });
        }
        if (rule.getValue('advanced') === '1') {
            list.push({ code: rule.getValue('before_show_script'), label: 'Before show script', fn: 'beforeShow' });
            list.push({ code: rule.getValue('server_script'), label: 'Server script', fn: '' });
        }
        return list;
    },

    /** What is wrong with a script, or ''. fn: the function it has to contain. */
    scriptError: function (code, label, fn) {
        if (!this._trim(code)) {
            return '';
        }
        if (!(fn ? this.isValidBrowserScript(code) : this.isValidScript(code))) {
            return label + ': there is a typing mistake in this script, so it was not saved. ' +
                'Check the brackets, quotes and commas, and that no function is there twice. (A broken script would stop every client script on the form.)';
        }
        if (fn && !new RegExp('function\\s+' + fn + '\\b|\\b' + fn + '\\s*=').test(code)) {
            return label + ': the script has to contain "function ' + fn + '(...)".';
        }
        return '';
    },

    /**
     * Can JavaScript read this code? It is wrapped in a function that is never called, so it is not run.
     * GlideScopedEvaluator only takes the script from a saved record: this uses the record of this script
     * include, and changes it in memory only. Answers true when the check itself doesn't work.
     */
    isValidScript: function (code) {
        return this._parses(code) || !this._parses('var a = 1;');
    },

    /**
     * The same for a script that runs in the browser. Browsers and the server don't read exactly the same
     * JavaScript. The form asks the browser itself (rule-check-scripts in logic.now.ts); this is for rules that
     * come from a file, an update set or a list.
     */
    isValidBrowserScript: function (code) {
        code = String(code || '');
        var noComments = code.replace(this.NOT_CODE, function (m) {
            return m.charAt(0) === '/' ? ' ' : m;
        });
        // The server accepts these two, browsers don't: const without a value, and __proto__ twice in an object
        if (/\bconst\s+[A-Za-z_$][\w$]*\s*(?![\w$\s=])/.test(noComments.replace(this.NOT_CODE, '""')) ||
            /__proto__["']?\s*:[^{}]*__proto__["']?\s*:/.test(noComments)) {
            return false;
        }
        return this.isValidScript(code);
    },

    _parses: function (code) {
        try {
            var gr = new GlideRecord('sys_script_include');
            if (!gr.get('api_name', 'x_2363005_spp.PopupRuleGenerator')) {
                return true;
            }
            // The random label ties the end of the wrapper to its start. Without it, a script like
            // "}); doSomething(); (function () {" would close the wrapper and run right here.
            var label = 'spp_' + gs.generateGUID();
            gr.setValue('script', '(function () { ' + label + ': {\n' + code + '\nbreak ' + label + '; } });\n"SPP_OK";');
            return String(new GlideScopedEvaluator().evaluateScript(gr, 'script', null)) === 'SPP_OK';
        } catch (e) {
            return false;
        }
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

        // A script that JavaScript can't read must never get into a client script: it would stop all the
        // others on the form. Active rules with one are refused; here it is left out of a rule that is off.
        if (rule.getValue('use_script_condition') === '1' && this._usable(rule.getValue('condition_script'))) {
            scripts.push('rule.condition = ' + this._wrap(rule.getValue('condition_script'), 'condition') + ';');
        }
        if (rule.getValue('advanced') === '1' && this._usable(rule.getValue('before_show_script'))) {
            scripts.push('rule.beforeShow = ' + this._wrap(rule.getValue('before_show_script'), 'beforeShow') + ';');
        }
        var self = this;
        def.buttons.forEach(function (b, i) {
            if (b.action === 'run_script' && self._usable(b._script)) {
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
        return this.conditionPaths(query)
            .map(function (path) {
                return path.split('.')[0];
            })
            .filter(function (f, i, all) {
                return all.indexOf(f) === i;
            });
    },

    /** The same with the whole path: ["priority", "caller_id.vip"]. */
    conditionPaths: function (query) {
        var out = [];
        String(query || '').split('^').forEach(function (term) {
            // Operators are upper case or symbols. Some compare with a second field.
            var m = term.replace(/^(OR|NQ)/, '').match(
                /^([a-z0-9_.]+)(?:(?:N?SAMEAS|[GL]T_(?:OR_EQUALS_)?FIELD|MORETHAN|LESSTHAN)([a-z0-9_.]+))?/);
            (m ? [m[1], m[2]] : []).forEach(function (path) {
                if (path && path.charAt(0) !== '.' && out.indexOf(path) === -1) {
                    out.push(path);
                }
            });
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
        gr.orderBy('sys_created_on');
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
        gr.orderBy('sys_created_on');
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
            name: this._scriptName(rule),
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
            name: this._scriptName(rule),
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

    _usable: function (code) {
        return !!this._trim(code) && this.isValidBrowserScript(code);
    },

    // Text without tags: an empty HTML field can still hold <p></p>
    _plain: function (html) {
        return String(html || '').replace(/<(?!img)[^>]*>/gi, ' ').replace(/&nbsp;/g, ' ').trim();
    },

    // ServiceNow writes the name of a client script into the JavaScript of the form: a line break, a quote or a
    // backslash there could stop all scripts on that form
    _scriptName: function (rule) {
        var name = String(rule.getValue('name') || '').replace(/["'`\\<>\s\u0000-\u001f\u2028\u2029]+/g, ' ').trim();
        return this.PREFIX + (name || rule.getUniqueValue()); // never the prefix alone: the writer would not know the script again
    },

    _comment: function (text) {
        return String(text || '').replace(/\s+/g, ' ').replace(/\*\//g, '* /').replace(/[<>]/g, '');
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
