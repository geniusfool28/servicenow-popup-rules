// The Preview button of the Popup Rule form: shows the pop-up with the values that are on the form now.
function sppPreviewRule() {
    if (typeof SPPopup === 'undefined' || !SPPopup.previewRule) {
        g_form.addErrorMessage('The preview needs the current SPPopup script. Press Ctrl + Shift + R and try again.');
        return;
    }
    function v(field) {
        var value = g_form.getValue(field);
        return value === null || value === undefined ? '' : String(value);
    }
    var isCatalog = v('applies_to') === 'catalog_item';
    var field = isCatalog ? (g_form.getDisplayBox('variable') || {}).value || '' : v('field');

    var used = [];
    [v('title'), v('message'), v('reply_label'), v('reply_text')].join(' ').replace(/\$\{([\w.]+)\}/g, function (m, f) {
        if (used.indexOf(f) === -1) { used.push(f); }
        return m;
    });

    var ga = new GlideAjax('x_2363005_spp.PopupRuleAdmin');
    ga.addParam('sysparm_name', 'preview');
    ga.addParam('sysparm_rule', g_form.getUniqueValue());
    ga.addParam('sysparm_applies_to', v('applies_to'));
    ga.addParam('sysparm_table', v('table'));
    ga.addParam('sysparm_field', field);
    ga.addParam('sysparm_values', v('values'));
    ga.addParam('sysparm_fields', used.join(','));
    ga.getXMLAnswer(function (answer) {
        var info = null;
        try { info = JSON.parse(answer); } catch (e) { info = null; }
        if (!info) {
            g_form.addErrorMessage('The preview could not be loaded. You need the role x_2363005_spp.admin.');
            return;
        }
        var reply = v('ask_reply') === 'true' ? {
            label: v('reply_label'),
            required: v('reply_required') === 'true',
            field: isCatalog ? v('reply_variable') : v('reply_field'),
            text: v('reply_text')
        } : null;

        SPPopup.previewRule({
            id: '',
            name: v('name'),
            event: v('type'),
            field: field,
            popup: { type: v('popup_type'), title: v('title'), message: v('message'), size: v('size'), allowDismiss: v('allow_dismiss') === 'true' },
            reply: reply,
            buttons: info.buttons
        }, { value: info.value, label: info.label, oldValue: '[old value]', fields: info.fields }, function (b, result, saved) {
            var defaults = { revert_value: 'Revert to the previous value', submit: 'Submit / save the form', cancel_submit: 'Cancel the submit' };
            var text = 'Preview only, nothing was changed. On a real form, "' + b.label + '" would ' + (b.action === 'none' ? 'close the pop-up.' :
                'run "' + (b.actionLabel || defaults[b.action] || b.action) + '"' + (b.field ? ' (' + b.field + (b.value ? ' = ' + b.value : '') + ')' : '') + '.');
            if (saved && reply.field) { text += ' The text saved in ' + reply.field + ' would be: "' + saved + '"'; }
            g_form.clearMessages();
            // Info messages can show HTML, and the reply is typed text
            g_form.addInfoMessage(text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
        });
    });
}
