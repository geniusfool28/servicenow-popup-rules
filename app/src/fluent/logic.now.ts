import { ScriptInclude, BusinessRule, Acl, ApplicationMenu, Record, UiAction, UiPage, ClientScript } from '@servicenow/sdk/core'
import { spp_admin } from './roles.now'

/* ------------------------------------------------------------------ */
/* Script includes                                                     */
/* ------------------------------------------------------------------ */
ScriptInclude({
    $id: Now.ID['PopupRuleGenerator'],
    name: 'PopupRuleGenerator',
    script: Now.include('../scripts/PopupRuleGenerator.js'),
    description: 'Turns Popup Rules into client scripts that call SPPopup.runRule()',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['PopupRuleAjax'],
    name: 'PopupRuleAjax',
    script: Now.include('../scripts/PopupRuleAjax.js'),
    description: 'Checks the server side conditions of a Popup Rule for the browser (GlideAjax)',
    clientCallable: true,
    accessibleFrom: 'public',
})

// Any signed-in user may ask whether a rule applies to the form they are on
Acl({
    $id: Now.ID['PopupRuleAjax-execute'],
    type: 'client_callable_script_include',
    operation: 'execute',
    name: 'x_2363005_spp.PopupRuleAjax',
    securityAttribute: 'user_is_authenticated',
    description: 'Lets signed-in users evaluate Popup Rules from their forms',
})

ScriptInclude({
    $id: Now.ID['PopupRuleTemplates'],
    name: 'PopupRuleTemplates',
    script: Now.include('../scripts/PopupRuleTemplates.js'),
    description: 'The ready-made Popup Rules behind "New from Template"',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['PopupRuleTransfer'],
    name: 'PopupRuleTransfer',
    script: Now.include('../scripts/PopupRuleTransfer.js'),
    description: 'Exports Popup Rules to a file and imports them on another instance',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['PopupRuleAdmin'],
    name: 'PopupRuleAdmin',
    script: Now.include('../scripts/PopupRuleAdmin.js'),
    description: 'Preview and templates for people who edit Popup Rules (GlideAjax)',
    clientCallable: true,
    accessibleFrom: 'public',
})

Acl({
    $id: Now.ID['PopupRuleAdmin-execute'],
    type: 'client_callable_script_include',
    operation: 'execute',
    name: 'x_2363005_spp.PopupRuleAdmin',
    roles: [spp_admin],
    adminOverrides: true,
    description: 'Only people who edit Popup Rules',
})

/* ------------------------------------------------------------------ */
/* Preview and templates                                               */
/* ------------------------------------------------------------------ */
UiAction({
    $id: Now.ID['rule-preview'],
    name: 'Preview',
    actionName: 'spp_preview',
    table: 'x_2363005_spp_rule',
    hint: 'Show the pop-up as it is on the form now. Nothing is saved or changed.',
    order: 50,
    active: true,
    showInsert: true,
    showUpdate: true,
    // Both "list compatible" flags off: with only one of them on, the classic form hides the button
    client: { isClient: true, isUi11Compatible: false, isUi16Compatible: false, onClick: 'sppPreviewRule()' },
    isolateScript: false,
    form: { showButton: true },
    script: Now.include('../client/preview-rule.js'),
})

ClientScript({
    $id: Now.ID['rule-inactive-note'],
    name: 'Popup Rule: not active yet',
    table: 'x_2363005_spp_rule',
    type: 'onLoad',
    uiType: 'all',
    global: true,
    active: true,
    script: `function onLoad() {
    if (!g_form.isNewRecord() && g_form.getValue('active') === 'false') {
        g_form.addInfoMessage('This rule is not active, so nobody sees the pop-up. Click Preview to check it. To turn it on, select Active and click Update.');
    }
}`,
})

// The browser knows best which JavaScript it can read. "new Function" only reads the script, it doesn't run it.
const CHECK_SCRIPTS = `function sppMistake(field, label) {
    try {
        new Function(g_form.getValue(field) || '');
        return false;
    } catch (e) {
        if (!e || e.name !== 'SyntaxError') { return false; }
        g_form.addErrorMessage(label + ': there is a typing mistake in this script, so it was not saved. The browser says: ' +
            String(e.message).replace(/&/g, '&amp;').replace(/</g, '&lt;'));
        return true;
    }
}`

ClientScript({
    $id: Now.ID['rule-check-scripts'],
    name: 'Popup Rule: check the scripts',
    table: 'x_2363005_spp_rule',
    type: 'onSubmit',
    uiType: 'all',
    global: true,
    active: true,
    script: `function onSubmit() {
    // As on the server: a rule that is off can always be saved
    if (g_form.getValue('active') !== 'true') { return true; }
    if (g_form.getValue('use_script_condition') === 'true' && sppMistake('condition_script', 'Condition script')) { return false; }
    if (g_form.getValue('advanced') === 'true' && sppMistake('before_show_script', 'Before show script')) { return false; }
    return true;
}
${CHECK_SCRIPTS}`,
})

ClientScript({
    $id: Now.ID['button-check-script'],
    name: 'Popup Rule Button: check the script',
    table: 'x_2363005_spp_button',
    type: 'onSubmit',
    uiType: 'all',
    global: true,
    active: true,
    script: `function onSubmit() {
    return !(g_form.getValue('action') === 'run_script' && sppMistake('script', 'Script'));
}
${CHECK_SCRIPTS}`,
})

UiAction({
    $id: Now.ID['rule-from-template'],
    name: 'New from Template',
    actionName: 'spp_from_template',
    table: 'x_2363005_spp_rule',
    hint: 'Start from a ready-made pop-up',
    order: 50,
    active: true,
    roles: [spp_admin],
    list: { showBannerButton: true },
    script: "action.setRedirectURL('x_2363005_spp_templates.do');",
})

UiPage({
    $id: Now.ID['templates-page'],
    endpoint: 'x_2363005_spp_templates.do',
    category: 'general',
    description: 'Popup Rules: pick a template',
    html: Now.include('../client/templates.jelly.xml'),
    clientScript: Now.include('../client/templates.js'),
})

Acl({
    $id: Now.ID['templates-page-read'],
    type: 'ui_page',
    operation: 'read',
    name: 'x_2363005_spp_templates',
    roles: [spp_admin],
    adminOverrides: true,
    description: 'Only people who edit Popup Rules',
})

UiAction({
    $id: Now.ID['rule-transfer'],
    name: 'Export / Import',
    actionName: 'spp_transfer',
    table: 'x_2363005_spp_rule',
    hint: 'Move rules to another instance, or generate all client scripts again',
    order: 60,
    active: true,
    roles: [spp_admin],
    list: { showBannerButton: true },
    script: "action.setRedirectURL('x_2363005_spp_transfer.do');",
})

UiPage({
    $id: Now.ID['transfer-page'],
    endpoint: 'x_2363005_spp_transfer.do',
    category: 'general',
    description: 'Popup Rules: export, import and rebuild',
    html: Now.include('../client/transfer.jelly.xml'),
    clientScript: Now.include('../client/transfer.js'),
})

Acl({
    $id: Now.ID['transfer-page-read'],
    type: 'ui_page',
    operation: 'read',
    name: 'x_2363005_spp_transfer',
    roles: [spp_admin],
    adminOverrides: true,
    description: 'Only people who edit Popup Rules',
})

/* ------------------------------------------------------------------ */
/* Business rules                                                      */
/* ------------------------------------------------------------------ */
BusinessRule({
    $id: Now.ID['rule-generate'],
    name: 'Popup Rule: generate client script',
    table: 'x_2363005_spp_rule',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: `(function executeRule(current, previous) {
    var gen = new PopupRuleGenerator();
    var error = gen.sync(current);
    if (error) {
        gs.addErrorMessage(gen.messageText(error));
        current.setAbortAction(true);
        return;
    }
    gen.copyToChildren(current);
    gen.warnings(current).forEach(function (text) {
        gs.addInfoMessage(gen.messageText(text));
    });
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['rule-remove'],
    name: 'Popup Rule: remove client script',
    table: 'x_2363005_spp_rule',
    when: 'after',
    action: ['delete'],
    order: 100,
    script: `(function executeRule(current, previous) {
    new PopupRuleGenerator().removeGenerated(current);
})(current, previous);`,
})

const COPY_FROM_RULE = `(function executeRule(current, previous) {
    var rule = current.rule.getRefRecord();
    if (rule && rule.isValidRecord()) {
        current.setValue('table', rule.getValue('table'));
        current.setValue('applies_to', rule.getValue('applies_to'));
    }
})(current, previous);`

const CHECK_BUTTON = `(function executeRule(current, previous) {
    var gen = new PopupRuleGenerator();
    var error = gen.validateButton(current);
    if (error) {
        gs.addErrorMessage(gen.messageText(error));
        current.setAbortAction(true);
    }
})(current, previous);`

const CHECK_FIELD_ACTION = `(function executeRule(current, previous) {
    var gen = new PopupRuleGenerator();
    var error = gen.validateFieldAction(current);
    if (error) {
        gs.addErrorMessage(gen.messageText(error));
        current.setAbortAction(true);
    }
})(current, previous);`

const RESYNC_RULE = `(function executeRule(current, previous) {
    var gen = new PopupRuleGenerator();
    gen.resync(current.getValue('rule'));
    // Moved to another rule: the old rule's script still has it
    if (current.operation() === 'update' && previous.getValue('rule') !== current.getValue('rule')) {
        gen.resync(previous.getValue('rule'));
    }
})(current, previous);`

BusinessRule({
    $id: Now.ID['button-copy-rule-display'],
    name: "Popup Rule Button: show the rule's table",
    table: 'x_2363005_spp_button',
    when: 'display',
    order: 100,
    condition: 'current.isNewRecord()',
    script: COPY_FROM_RULE,
})

BusinessRule({
    $id: Now.ID['button-copy-rule'],
    name: "Popup Rule Button: copy the rule's table",
    table: 'x_2363005_spp_button',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: COPY_FROM_RULE,
})

BusinessRule({
    $id: Now.ID['button-check'],
    name: 'Popup Rule Button: check the button',
    table: 'x_2363005_spp_button',
    when: 'before',
    action: ['insert', 'update'],
    order: 200, // after the rule's table was copied
    script: CHECK_BUTTON,
})

BusinessRule({
    $id: Now.ID['button-resync'],
    name: 'Popup Rule Button: update the client script',
    table: 'x_2363005_spp_button',
    when: 'after',
    action: ['insert', 'update', 'delete'],
    order: 100,
    script: RESYNC_RULE,
})

BusinessRule({
    $id: Now.ID['field_action-copy-rule-display'],
    name: "Popup Rule Field Action: show the rule's table",
    table: 'x_2363005_spp_field_action',
    when: 'display',
    order: 100,
    condition: 'current.isNewRecord()',
    script: COPY_FROM_RULE,
})

BusinessRule({
    $id: Now.ID['field_action-copy-rule'],
    name: "Popup Rule Field Action: copy the rule's table",
    table: 'x_2363005_spp_field_action',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: COPY_FROM_RULE,
})

BusinessRule({
    $id: Now.ID['field_action-check'],
    name: 'Popup Rule Field Action: check the field',
    table: 'x_2363005_spp_field_action',
    when: 'before',
    action: ['insert', 'update'],
    order: 200, // after the rule's table was copied
    script: CHECK_FIELD_ACTION,
})

BusinessRule({
    $id: Now.ID['field_action-resync'],
    name: 'Popup Rule Field Action: update the client script',
    table: 'x_2363005_spp_field_action',
    when: 'after',
    action: ['insert', 'update', 'delete'],
    order: 100,
    script: RESYNC_RULE,
})

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const menu = ApplicationMenu({
    $id: Now.ID['menu'],
    title: 'SPPopup Rules',
    hint: 'Pop-ups configured from a form',
    description: 'Configure SPPopup pop-ups without writing client scripts',
    roles: [spp_admin],
    active: true,
})

Record({
    $id: Now.ID['module-rules'],
    table: 'sys_app_module',
    data: {
        title: 'Popup Rules',
        application: menu,
        name: 'x_2363005_spp_rule',
        link_type: 'LIST',
        order: 100,
        active: true,
        roles: [spp_admin],
    },
})

Record({
    $id: Now.ID['module-new-rule'],
    table: 'sys_app_module',
    data: {
        title: 'Create New',
        application: menu,
        name: 'x_2363005_spp_rule',
        link_type: 'NEW',
        order: 200,
        active: true,
        roles: [spp_admin],
    },
})

Record({
    $id: Now.ID['module-template'],
    table: 'sys_app_module',
    data: {
        title: 'New from Template',
        application: menu,
        link_type: 'DIRECT',
        query: 'x_2363005_spp_templates.do',
        order: 250,
        active: true,
        roles: [spp_admin],
    },
})

Record({
    $id: Now.ID['module-transfer'],
    table: 'sys_app_module',
    data: {
        title: 'Export / Import',
        application: menu,
        link_type: 'DIRECT',
        query: 'x_2363005_spp_transfer.do',
        order: 275,
        active: true,
        roles: [spp_admin],
    },
})

Record({
    $id: Now.ID['module-generated'],
    table: 'sys_app_module',
    data: {
        title: 'Generated Client Scripts',
        application: menu,
        name: 'sys_script_client',
        link_type: 'LIST',
        filter: 'nameSTARTSWITHSPPopup Rule: ',
        order: 300,
        active: true,
        roles: [spp_admin],
    },
})
