import { Form, List, UiPolicy, Record, AnnotationType, default_view } from '@servicenow/sdk/core'

/* ------------------------------------------------------------------ */
/* Popup Rule form                                                     */
/* ------------------------------------------------------------------ */
Form({
    table: 'x_2363005_spp_rule',
    view: default_view,
    sections: [
        {
            caption: 'Popup Rule',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['rule-intro'],
                            text:
                                'Saving this rule creates a client script that shows the pop-up. It works in the classic UI, workspaces and portals, like any client script. The SPPopup UI Scripts must be installed on the instance.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'applies_to', type: 'table_field' },
                        { field: 'table', type: 'table_field' },
                        { field: 'catalog_item', type: 'table_field' },
                        { field: 'type', type: 'table_field' },
                        { field: 'field', type: 'table_field' },
                        { field: 'variable', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'active', type: 'table_field' },
                        { field: 'order', type: 'table_field' },
                        { field: 'ui_type', type: 'table_field' },
                        { field: 'global', type: 'table_field' },
                        { field: 'view', type: 'table_field' },
                        { field: 'frequency', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'description', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'When to show',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'values', type: 'table_field' },
                        { field: 'condition', type: 'table_field' },
                        { field: 'use_script_condition', type: 'table_field' },
                        { field: 'condition_script', type: 'table_field' },
                        { field: 'reverse_if_false', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Pop-up',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'popup_type', type: 'table_field' },
                        { field: 'title', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'size', type: 'table_field' },
                        { field: 'allow_dismiss', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'message', type: 'table_field' },
                        { field: 'ask_reply', type: 'table_field' },
                        { field: 'reply_label', type: 'table_field' },
                        { field: 'reply_required', type: 'table_field' },
                        { field: 'reply_field', type: 'table_field' },
                        { field: 'reply_variable', type: 'table_field' },
                        { field: 'reply_text', type: 'table_field' },
                        {
                            type: 'annotation',
                            annotationId: Now.ID['rule-buttons-note'],
                            text:
                                'Add the buttons in the Popup Rule Buttons list below. With no buttons the pop-up shows OK (onSubmit rules show Cancel and Continue). Click Preview at the top of the form to see the pop-up without saving. Field Actions work like UI policy actions: they run when the conditions are true and are undone when they are false (Reverse if false).',
                            isPlainText: true,
                            annotationType: AnnotationType.Section_Plain_Text,
                        },
                    ],
                },
            ],
        },
        {
            caption: 'Advanced',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'advanced', type: 'table_field' },
                        { field: 'before_show_script', type: 'table_field' },
                        { field: 'server_script', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Generated',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'generated_client_script', type: 'table_field' },
                        { field: 'generated_catalog_script', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

/* ------------------------------------------------------------------ */
/* Button and field action forms                                       */
/* ------------------------------------------------------------------ */
Form({
    table: 'x_2363005_spp_button',
    view: default_view,
    sections: [
        {
            caption: 'Popup Rule Button',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'rule', type: 'table_field' },
                        { field: 'label', type: 'table_field' },
                        { field: 'style', type: 'table_field' },
                        { field: 'action', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'order', type: 'table_field' },
                        { field: 'table', type: 'table_field' },
                        { field: 'applies_to', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'field', type: 'table_field' },
                        { field: 'variable_name', type: 'table_field' },
                        { field: 'value', type: 'table_field' },
                        { field: 'url', type: 'table_field' },
                        { field: 'new_tab', type: 'table_field' },
                        { field: 'script', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

Form({
    table: 'x_2363005_spp_field_action',
    view: default_view,
    sections: [
        {
            caption: 'Popup Rule Field Action',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'rule', type: 'table_field' },
                        { field: 'field', type: 'table_field' },
                        { field: 'variable_name', type: 'table_field' },
                        { field: 'mandatory', type: 'table_field' },
                        { field: 'read_only', type: 'table_field' },
                        { field: 'visible', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'order', type: 'table_field' },
                        { field: 'table', type: 'table_field' },
                        { field: 'applies_to', type: 'table_field' },
                        { field: 'clear_value', type: 'table_field' },
                        { field: 'value', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

/* ------------------------------------------------------------------ */
/* Lists                                                               */
/* ------------------------------------------------------------------ */
List({
    table: 'x_2363005_spp_rule',
    view: default_view,
    columns: ['name', 'active', 'applies_to', 'table', 'catalog_item', 'type', 'field', 'popup_type', 'order'],
})

List({
    table: 'x_2363005_spp_button',
    view: default_view,
    columns: ['label', 'order', 'style', 'action', 'field', 'variable_name', 'value'],
})

List({
    table: 'x_2363005_spp_field_action',
    view: default_view,
    columns: ['field', 'variable_name', 'mandatory', 'read_only', 'visible', 'clear_value', 'value', 'order'],
})

// Buttons and Field Actions as related lists at the bottom of the rule form
const ruleRelatedLists = Record({
    $id: Now.ID['rule-related-lists'],
    table: 'sys_ui_related_list',
    data: { name: 'x_2363005_spp_rule', view: default_view },
})
Record({
    $id: Now.ID['rule-related-buttons'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: ruleRelatedLists, related_list: 'x_2363005_spp_button.rule', position: 0 },
})
Record({
    $id: Now.ID['rule-related-field-actions'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: ruleRelatedLists, related_list: 'x_2363005_spp_field_action.rule', position: 1 },
})

/* ------------------------------------------------------------------ */
/* UI policies: show only the fields that matter                       */
/* ------------------------------------------------------------------ */
UiPolicy({
    $id: Now.ID['rule-policy-table'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: table fields',
    conditions: 'applies_to=table',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [
        { field: 'table', visible: true, mandatory: true },
        { field: 'catalog_item', visible: false, mandatory: false },
        { field: 'condition', visible: true },
        { field: 'global', visible: true },
    ],
})

UiPolicy({
    $id: Now.ID['rule-policy-field'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: onChange field (table)',
    conditions: 'applies_to=table^type=onChange',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'field', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-variable'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: onChange variable (catalog item)',
    conditions: 'applies_to=catalog_item^type=onChange',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'variable', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-values'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: values (onChange)',
    conditions: 'type=onChange',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'values', visible: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-view'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: view',
    conditions: 'applies_to=table^global=false',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'view', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-script-condition'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: script condition',
    conditions: 'use_script_condition=true',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'condition_script', visible: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-reply'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: typed reply',
    conditions: 'ask_reply=true',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [
        { field: 'reply_label', visible: true },
        { field: 'reply_required', visible: true },
        { field: 'reply_text', visible: true },
    ],
})

UiPolicy({
    $id: Now.ID['rule-policy-reply-field'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: save the reply in a field',
    conditions: 'ask_reply=true^applies_to=table',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'reply_field', visible: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-reply-variable'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: save the reply in a variable',
    conditions: 'ask_reply=true^applies_to=catalog_item',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'reply_variable', visible: true }],
})

UiPolicy({
    $id: Now.ID['rule-policy-advanced'],
    table: 'x_2363005_spp_rule',
    shortDescription: 'Popup Rule: advanced scripts',
    conditions: 'advanced=true',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [
        { field: 'before_show_script', visible: true },
        { field: 'server_script', visible: true },
    ],
})


UiPolicy({
    $id: Now.ID['button-policy-field'],
    table: 'x_2363005_spp_button',
    shortDescription: 'Popup Rule Button: field (table)',
    conditions: 'actionINset_value,clear_value,set_mandatory,set_not_mandatory,set_readonly,set_editable,show_field,hide_field,field_message^applies_to!=catalog_item',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'field', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['button-policy-variable'],
    table: 'x_2363005_spp_button',
    shortDescription: 'Popup Rule Button: variable (catalog item)',
    conditions: 'actionINset_value,clear_value,set_mandatory,set_not_mandatory,set_readonly,set_editable,show_field,hide_field,field_message^applies_to=catalog_item',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'variable_name', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['button-policy-value'],
    table: 'x_2363005_spp_button',
    shortDescription: 'Popup Rule Button: value / message',
    conditions: 'actionINset_value,info_message,error_message,field_message',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'value', visible: true }],
})

UiPolicy({
    $id: Now.ID['button-policy-url'],
    table: 'x_2363005_spp_button',
    shortDescription: 'Popup Rule Button: URL',
    conditions: 'action=open_url',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [
        { field: 'url', visible: true, mandatory: true },
        { field: 'new_tab', visible: true },
    ],
})

UiPolicy({
    $id: Now.ID['button-policy-script'],
    table: 'x_2363005_spp_button',
    shortDescription: 'Popup Rule Button: script',
    conditions: 'action=run_script',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [{ field: 'script', visible: true }],
})

UiPolicy({
    $id: Now.ID['field-action-policy-table'],
    table: 'x_2363005_spp_field_action',
    shortDescription: 'Popup Rule Field Action: field or variable',
    conditions: 'applies_to!=catalog_item',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    actions: [
        { field: 'field', visible: true, mandatory: true },
        { field: 'variable_name', visible: false, mandatory: false },
    ],
})
