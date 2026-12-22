/**
 * Client Script - onSubmit        Table: incident
 * UI Type: All   Isolate script: UNCHECKED
 *
 * Asks for confirmation before saving a Priority 1 incident, in the classic UI
 * and in workspaces. After "Yes, save" the form is saved with the same button
 * the user clicked (Save, Update, Submit...).
 */
function onSubmit() {
  if (g_form.getValue('priority') !== '1') {
    return true;
  }
  var popup = getSPPopup();
  if (!popup) {
    return true; // library not available: don't block the save
  }
  return popup.confirmSubmit(g_form, 'This is a Priority 1 - Critical incident.\nThe on-call team will be paged.', {
    title: 'Save critical incident?',
    type: 'warning',
    okLabel: 'Yes, save',
    okStyle: 'danger',
    cancelLabel: 'Go back'
  });

  // SPPopup in any interface: the global (portal, classic UI) or g_ui_scripts (workspaces)
  function getSPPopup() {
    if (typeof SPPopup !== 'undefined' && SPPopup) { return SPPopup; }
    if (typeof g_ui_scripts !== 'undefined') { return g_ui_scripts.SPPopup; } // loads it synchronously
    return null;
  }
}
