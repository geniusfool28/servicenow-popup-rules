import {
    Table,
    StringColumn,
    ChoiceColumn,
    BooleanColumn,
    IntegerColumn,
    MultiLineTextColumn,
    TableNameColumn,
    FieldNameColumn,
    ReferenceColumn,
    ConditionsColumn,
    ScriptColumn,
    HtmlColumn,
} from '@servicenow/sdk/core'

// Script templates shown in a new rule / button
const CONDITION_SCRIPT = `function condition(g_form) {
    // Runs in the browser before the pop-up is shown.
    // Return true to show the pop-up, false to skip it.
    return true;
}`

const BEFORE_SHOW_SCRIPT = `function beforeShow(g_form, popup) {
    // Runs in the browser just before the pop-up opens.
    // Change popup.title, popup.message, popup.type or popup.buttons here,
    // or return false to skip the pop-up.
}`

const SERVER_SCRIPT = `(function (current, values, popup) {
    // Runs on the server after the conditions match.
    //   current: the record with the values on the form (null for catalog items)
    //   values:  the form values that were sent to the server
    //   popup:   set popup.title, popup.message or popup.type to change the pop-up
    // Return false to skip the pop-up.
    return true;
})(current, values, popup);`

const BUTTON_SCRIPT = `function onClick(g_form, SPPopup, result) {
    // Runs in the browser when this button is clicked.
    //   result.value holds the text typed into a prompt.
}`

const POPUP_TYPES = {
    info: { label: 'Info', sequence: 0 },
    success: { label: 'Success', sequence: 1 },
    warning: { label: 'Warning', sequence: 2 },
    error: { label: 'Error', sequence: 3 },
    question: { label: 'Question', sequence: 4 },
    note: { label: 'Note', sequence: 5 },
    reminder: { label: 'Reminder', sequence: 6 },
}

const APPLIES_TO = {
    table: { label: 'A table', sequence: 0 },
    catalog_item: { label: 'A catalog item', sequence: 1 },
}

export const x_2363005_spp_rule = Table({
    name: 'x_2363005_spp_rule',
    label: 'Popup Rule',
    display: 'name',
    audit: true,
    // Rules are configuration: record them in update sets, together with the client scripts they generate
    attributes: { update_synch: true },
    // Written out because update sets do not fill in the platform's defaults
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        order: IntegerColumn({ label: 'Order', default: 100 }),
        description: MultiLineTextColumn({ label: 'Description', maxLength: 4000 }),

        applies_to: ChoiceColumn({
            label: 'Applies to',
            choices: APPLIES_TO,
            default: 'table',
            dropdown: 'dropdown_without_none',
            mandatory: true,
        }),
        table: TableNameColumn({ label: 'Table' }),
        catalog_item: ReferenceColumn({ label: 'Catalog item', referenceTable: 'sc_cat_item' }),
        ui_type: ChoiceColumn({
            label: 'UI Type',
            choices: {
                '10': { label: 'All', sequence: 0 },
                '0': { label: 'Desktop', sequence: 1 },
                '1': { label: 'Mobile / Service Portal', sequence: 2 },
            },
            default: '10',
            dropdown: 'dropdown_without_none',
        }),
        global: BooleanColumn({ label: 'Global', default: true, hint: 'Run in every view of the form' }),
        view: StringColumn({ label: 'View', maxLength: 100, hint: 'The view name, for example "ess"' }),

        type: ChoiceColumn({
            label: 'Type',
            choices: {
                onLoad: { label: 'onLoad', sequence: 0 },
                onChange: { label: 'onChange', sequence: 1 },
                onSubmit: { label: 'onSubmit', sequence: 2 },
            },
            default: 'onChange',
            dropdown: 'dropdown_without_none',
            mandatory: true,
        }),
        field: FieldNameColumn({ label: 'Field name', dependent: 'table' }),
        variable: ReferenceColumn({
            label: 'Variable',
            referenceTable: 'item_option_new',
            referenceQual: "javascript:'cat_item=' + (current ? current.catalog_item : '')",
            useReferenceQualifier: 'advanced',
        }),
        values: StringColumn({
            label: 'Only when the value is',
            maxLength: 255,
            hint: 'Values separated by commas. * means any value that is not empty. Leave empty for any value.',
        }),
        condition: ConditionsColumn({ label: 'Conditions', dependent: 'table', maxLength: 4000 }),
        use_script_condition: BooleanColumn({ label: 'Use a script condition', default: false }),
        condition_script: ScriptColumn({ label: 'Condition script', default: CONDITION_SCRIPT, maxLength: 8000 }),
        frequency: ChoiceColumn({
            label: 'Show the pop-up',
            choices: {
                every: { label: 'Every time', sequence: 0 },
                once_form: { label: 'Once per form', sequence: 1 },
                once_session: { label: 'Once per session', sequence: 2 },
            },
            default: 'every',
            dropdown: 'dropdown_without_none',
        }),
        reverse_if_false: BooleanColumn({
            label: 'Reverse if false',
            default: true,
            hint: 'Undo the field actions when the conditions are no longer true',
        }),

        popup_type: ChoiceColumn({
            label: 'Pop-up type',
            choices: POPUP_TYPES,
            default: 'info',
            dropdown: 'dropdown_without_none',
        }),
        title: StringColumn({ label: 'Title', maxLength: 200 }),
        message: HtmlColumn({
            label: 'Message',
            maxLength: 65000,
            hint: 'Placeholders: {value} {label} {field} {oldValue} and ${field_name} for any field on the form',
        }),
        size: ChoiceColumn({
            label: 'Size',
            choices: {
                sm: { label: 'Small', sequence: 0 },
                md: { label: 'Medium', sequence: 1 },
                lg: { label: 'Large', sequence: 2 },
            },
            default: 'md',
            dropdown: 'dropdown_without_none',
        }),
        allow_dismiss: BooleanColumn({ label: 'Allow closing with X or Esc', default: false }),
        ask_reply: BooleanColumn({
            label: 'Ask for a typed reply',
            default: false,
            hint: 'Adds a text box to the pop-up, for example to ask for a reason',
        }),
        reply_label: StringColumn({ label: 'Question', maxLength: 200, hint: 'Shown above the text box. Can use the same placeholders as the message.' }),
        reply_required: BooleanColumn({ label: 'Reply is mandatory', default: true }),
        reply_field: FieldNameColumn({
            label: 'Save the reply in',
            dependent: 'table',
            hint: 'The field must be on the form. Work notes and comments are added to, other fields are replaced.',
        }),
        reply_variable: StringColumn({ label: 'Save the reply in (variable name)', maxLength: 100 }),
        reply_text: StringColumn({
            label: 'Text to save',
            maxLength: 1000,
            hint: '{reply} is what the user typed, for example "Urgency lowered: {reply}". Leave empty to save only the reply.',
        }),

        advanced: BooleanColumn({ label: 'Advanced', default: false }),
        before_show_script: ScriptColumn({ label: 'Before show script', default: BEFORE_SHOW_SCRIPT, maxLength: 8000 }),
        server_script: ScriptColumn({ label: 'Server script', default: SERVER_SCRIPT, maxLength: 8000 }),

        generated_client_script: ReferenceColumn({
            label: 'Generated client script',
            referenceTable: 'sys_script_client',
            readOnly: true,
        }),
        generated_catalog_script: ReferenceColumn({
            label: 'Generated catalog client script',
            referenceTable: 'catalog_script_client',
            readOnly: true,
        }),
        // Raised by "Rebuild all" to save a record that has not changed
        revision: IntegerColumn({ label: 'Revision', readOnly: true }),
    },
})

export const x_2363005_spp_button = Table({
    name: 'x_2363005_spp_button',
    label: 'Popup Rule Button',
    display: 'label',
    audit: true,
    // Rules are configuration: record them in update sets, together with the client scripts they generate
    attributes: { update_synch: true },
    // Written out because update sets do not fill in the platform's defaults
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    schema: {
        rule: ReferenceColumn({
            label: 'Popup rule',
            referenceTable: 'x_2363005_spp_rule',
            mandatory: true,
            cascadeRule: 'delete',
        }),
        label: StringColumn({ label: 'Label', mandatory: true, maxLength: 80 }),
        order: IntegerColumn({ label: 'Order', default: 100 }),
        style: ChoiceColumn({
            label: 'Style',
            choices: {
                default: { label: 'Default', sequence: 0 },
                primary: { label: 'Primary', sequence: 1 },
                success: { label: 'Success (green)', sequence: 2 },
                danger: { label: 'Danger (red)', sequence: 3 },
                warning: { label: 'Warning (amber)', sequence: 4 },
                info: { label: 'Info (blue)', sequence: 5 },
            },
            default: 'default',
            dropdown: 'dropdown_without_none',
        }),
        action: ChoiceColumn({
            label: 'Action',
            choices: {
                none: { label: '-- None -- (just close)', sequence: 0 },
                submit: { label: 'Submit / save the form', sequence: 1 },
                cancel_submit: { label: 'Cancel the submit', sequence: 2 },
                set_value: { label: 'Set field value', sequence: 3 },
                clear_value: { label: 'Clear field value', sequence: 4 },
                revert_value: { label: 'Revert to the previous value', sequence: 5 },
                set_mandatory: { label: 'Make field mandatory', sequence: 6 },
                set_not_mandatory: { label: 'Make field not mandatory', sequence: 7 },
                set_readonly: { label: 'Make field read-only', sequence: 8 },
                set_editable: { label: 'Make field editable', sequence: 9 },
                show_field: { label: 'Show field', sequence: 10 },
                hide_field: { label: 'Hide field', sequence: 11 },
                info_message: { label: 'Show an info message at the top', sequence: 12 },
                error_message: { label: 'Show an error message at the top', sequence: 13 },
                field_message: { label: 'Show a message under a field', sequence: 14 },
                open_url: { label: 'Open a URL', sequence: 15 },
                run_script: { label: 'Run a script', sequence: 16 },
            },
            default: 'none',
            dropdown: 'dropdown_without_none',
            mandatory: true,
        }),
        // Copied from the rule, so the field picker knows the table
        table: TableNameColumn({ label: 'Table', readOnly: true }),
        applies_to: ChoiceColumn({ label: 'Applies to', choices: APPLIES_TO, readOnly: true }),
        field: FieldNameColumn({ label: 'Field', dependent: 'table' }),
        variable_name: StringColumn({ label: 'Variable name', maxLength: 100 }),
        value: StringColumn({ label: 'Value / message', maxLength: 4000 }),
        url: StringColumn({ label: 'URL', maxLength: 1000 }),
        new_tab: BooleanColumn({ label: 'Open in a new tab', default: true }),
        script: ScriptColumn({ label: 'Script', default: BUTTON_SCRIPT, maxLength: 8000 }),
        // Raised by "Rebuild all" to save a record that has not changed
        revision: IntegerColumn({ label: 'Revision', readOnly: true }),
    },
})

const STATE = {
    ignore: { label: 'Leave alone', sequence: 0 },
    true: { label: 'True', sequence: 1 },
    false: { label: 'False', sequence: 2 },
}

export const x_2363005_spp_field_action = Table({
    name: 'x_2363005_spp_field_action',
    label: 'Popup Rule Field Action',
    display: 'field',
    audit: true,
    // Rules are configuration: record them in update sets, together with the client scripts they generate
    attributes: { update_synch: true },
    // Written out because update sets do not fill in the platform's defaults
    actions: { read: true, create: false, update: false, delete: false },
    allowWebServiceAccess: true,
    schema: {
        rule: ReferenceColumn({
            label: 'Popup rule',
            referenceTable: 'x_2363005_spp_rule',
            mandatory: true,
            cascadeRule: 'delete',
        }),
        order: IntegerColumn({ label: 'Order', default: 100 }),
        table: TableNameColumn({ label: 'Table', readOnly: true }),
        applies_to: ChoiceColumn({ label: 'Applies to', choices: APPLIES_TO, readOnly: true }),
        field: FieldNameColumn({ label: 'Field', dependent: 'table' }),
        variable_name: StringColumn({ label: 'Variable name', maxLength: 100 }),
        mandatory: ChoiceColumn({ label: 'Mandatory', choices: STATE, default: 'ignore', dropdown: 'dropdown_without_none' }),
        read_only: ChoiceColumn({ label: 'Read only', choices: STATE, default: 'ignore', dropdown: 'dropdown_without_none' }),
        visible: ChoiceColumn({ label: 'Visible', choices: STATE, default: 'ignore', dropdown: 'dropdown_without_none' }),
        clear_value: BooleanColumn({ label: 'Clear the value', default: false }),
        value: StringColumn({ label: 'Set value to', maxLength: 4000 }),
        // Raised by "Rebuild all" to save a record that has not changed
        revision: IntegerColumn({ label: 'Revision', readOnly: true }),
    },
})
