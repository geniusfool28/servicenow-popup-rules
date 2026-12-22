import { ScriptInclude, BusinessRule, Acl, ApplicationMenu, Record } from '@servicenow/sdk/core'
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
        gs.addErrorMessage(error);
        current.setAbortAction(true);
        return;
    }
    gen.copyToChildren(current);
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
