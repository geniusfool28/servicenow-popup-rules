/**
 * Client Script - onChange        Table: incident   Field: category
 * UI Type: All   Isolate script: UNCHECKED
 *
 * Works in the classic UI AND in workspaces (Service Operations Workspace etc.):
 *   - classic UI: SPPopup is a global (UI Script SPPopup_classic), opens as a GlideModal
 *   - workspace:  SPPopup comes from g_ui_scripts, opens as SPPopup's own overlay
 * (In workspace client scripts `window` is null, so never use window.SPPopup there.)
 */
function onChange(control, oldValue, newValue, isLoading, isTemplate) {
  if (isLoading) {
    return;
  }
  var popup = getSPPopup();
  if (!popup) {
    return;
  }

  popup.fieldNote(newValue, {

    'hardware': {
      type: 'reminder',
      title: '{label} incident',
      message: 'Remember to record the asset tag in the Configuration item field.'
    },

    'network': {
      type: 'warning',
      title: 'Network issue',
      message: 'Is this affecting more than one user?',
      buttons: [
        { label: 'Just me', value: 'single', style: 'default' },
        { label: 'Many users', value: 'many', style: 'danger',
          action: function () {
            g_form.setValue('impact', '1');
            g_form.setValue('urgency', '1');
            g_form.addInfoMessage('Impact and Urgency set to High.');
          } }
      ]
    },

    'software|database': 'Attach a screenshot of the error message if you have one.'

  }, { field: 'category', g_form: g_form, once: true });

  // SPPopup in any interface: the global (portal, classic UI) or g_ui_scripts (workspaces)
  function getSPPopup() {
    if (typeof SPPopup !== 'undefined' && SPPopup) { return SPPopup; }
    if (typeof g_ui_scripts !== 'undefined') { return g_ui_scripts.SPPopup; } // loads it the first time
    return null;
  }
}
