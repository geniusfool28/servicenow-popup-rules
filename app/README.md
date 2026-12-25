# SPPopup Rules (scoped app `x_2363005_spp`)

Configure SPPopup pop-ups from a form instead of writing client scripts. Built with the ServiceNow SDK (Fluent).
What the form offers is described in the [main README](../README.md#features).

## What's in it

```
src/fluent/
  tables.now.ts       Popup Rule, Popup Rule Button, Popup Rule Field Action
  forms.now.ts        forms, lists, related lists, UI policies that show only the fields that matter
  logic.now.ts        script includes, business rules, the GlideAjax ACL, navigator menu
  roles.now.ts        x_2363005_spp.admin
  acls.now.ts         who can read and edit rules
  privileges.now.ts   cross-scope privileges the app uses
  generated/keys.ts   record identities (keep it in git)
src/scripts/
  PopupRuleGenerator.js   rule -> client script (JavaScript that calls SPPopup.runRule)
  PopupRuleAjax.js        server side check: condition builder + server script
  PopupRuleAdmin.js       GlideAjax for the Preview button, the template page and the Export / Import page
  PopupRuleTransfer.js    export and import of rules
  PopupRuleTemplates.js   the ready-made rules: add your own template here
src/client/
  preview-rule.js         the Preview button
  templates.*             the "New from Template" page
  transfer.*              the "Export / Import" page
```

Outside this folder, the app relies on:

- `ui_scripts/SPPopup.js`: the browser side (`SPPopup.runRule`).
- `server/SPPopupRuleWriter.js`: a global Script Include. ServiceNow does not let a scoped app create records in `sys_script_client` / `catalog_script_client`, so the app hands that write to this helper. It only writes scripts named `SPPopup Rule: ...` that start with the app's generated header.

Both are in the release update set (`tools/build-update-set.js` packs them with the app), or can be installed with `install/install_background_script.js`.

To just use the app, install the [release file](https://github.com/geniusfool28/servicenow-popup-rules/releases/latest) instead of building it.

## Build and install

```powershell
npm install
npx now-sdk auth --add https://<instance>.service-now.com --type basic --alias myinstance
npx now-sdk build
npx now-sdk install -a myinstance
```

Update sets don't fill in the platform's default values the way an SDK install does. When you add a table or a record, set such values (access flags, ACLs) explicitly.

The scope prefix `2363005` is the vendor prefix of the PDI the app was created on. An app keeps its scope wherever it is installed.

## Notes

- `{oldValue}` is the value just before this change. ServiceNow passes the value from when the form loaded; `SPPopup.runRule` keeps track of the previous one itself.
- Catalog client script names are limited to 40 characters, so long rule names are cut in the generated catalog script's name.
- Catalog item rules can't use the condition builder (variables are not table fields): use "Only when the value is", a script condition or a server script.
- `PopupRuleAjax` reads the rule's table with the user's own access (GlideRecordSecure). On instances that enforce cross-scope access, approve the read of each table you write rules for.
