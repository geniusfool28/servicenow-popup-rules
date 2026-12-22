/*
 * Runs install_background_script.js after you attach it to any record.
 * Use this when the installer is too big to paste into Scripts - Background.
 *
 *   1. Open any record you can attach files to (for example an incident).
 *   2. Click the paperclip and attach install/install_background_script.js.
 *   3. Run THIS script in Scripts - Background (scope: global).
 *
 * The attachment is deleted after a successful install.
 */
(function () {
  var att = new GlideRecord('sys_attachment');
  att.addQuery('file_name', 'install_background_script.js');
  // Only a file you attached yourself: this script runs its content as admin
  att.addQuery('sys_created_by', gs.getUserName());
  att.orderByDesc('sys_created_on');
  att.setLimit(1);
  att.query();
  if (!att.next()) { gs.info('SPPopup runner: attachment not found'); return; }
  var attId = att.getUniqueValue();
  var gsa = new GlideSysAttachment();

  // getContent() returns nothing in the global scope, so read the raw bytes.
  var code = '';
  try { code = String(new Packages.java.lang.String(gsa.getBytes(att), 'UTF-8')); } catch (e1) { gs.info('getBytes failed: ' + e1); }
  if (code.length < 1000) {
    try { code = String(GlideStringUtil.base64Decode(gsa.getContentBase64(att))); } catch (e2) { gs.info('base64 failed: ' + e2); }
  }
  gs.info('SPPopup runner: loaded ' + code.length + ' chars');
  if (code.length < 1000) { return; }

  try {
    eval(code);
    gsa.deleteAttachment(attId);
    gs.info('SPPopup runner: attachment deleted');
  } catch (e) {
    gs.info('SPPopup runner ERROR: ' + e);
  }
})();
