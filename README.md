# ServiceNow Popup Rules

**Modern, on-brand pop-ups for ServiceNow, configured from a form instead of client scripts.**

Create a *Popup Rule* the way you create a UI policy: pick the table, the field, the conditions, the message and the buttons. Save it, and the pop-up works in the **classic UI**, **workspaces** (Service Operations Workspace and others) and the **Service Portal / Employee Center**. It matches your instance's theme automatically.

![Demo: a pop-up rule for Incident, Category = Network is set up on a form, then the pop-up opens in the classic UI and in Service Operations Workspace](docs/screenshots/popup-rules-demo.gif)

| Classic UI | Workspace | Service Portal |
|---|---|---|
| ![Major incident warning in the classic UI](docs/screenshots/01-classic-major-incident.png) | ![Unassigned P1 check in Service Operations Workspace](docs/screenshots/02-workspace-unassigned-p1.png) | ![Home delivery reminder on a catalog item](docs/screenshots/03-portal-home-delivery.png) |
| *Impact set to High: a warning, Description becomes mandatory, one click raises Urgency* | *Saving a P1 with no assignee: asks first (onSubmit)* | *Home delivery chosen: a reminder with a "Deliver to the office instead" button* |

All three are Popup Rules: no client script was written for them. [How they are set up](samples/README.md).

**More to try:** the [rule gallery](gallery/README.md) has ten ready-made rules to import, such as a check for passwords in the text and a warning for changes in a freeze window.

## Why

`alert()`, `confirm()` and `g_form.addInfoMessage()` are easy to miss and can't offer choices. Writing a styled modal by hand means a different API in each interface (`spModal`, `GlideModal`, `g_modal`) and a client script for every case. Popup Rules gives admins one form for all of it, and gives developers one library (`SPPopup`) when they do want code.

## Features

**The Popup Rule form**

![The Popup Rule form](docs/screenshots/04-popup-rule-form.png)

| The pop-up | Conditions, buttons and their actions |
|---|---|
| ![Pop-up tab: type, title, message](docs/screenshots/05-popup-tab.png) | ![Condition builder and the Popup Rule Buttons related list](docs/screenshots/06-conditions-and-buttons.png) |

- **Where**: a table or a catalog item, UI Type (All / Desktop / Mobile and Service Portal), all views or one view
- **When**: onLoad, onChange (pick the field or variable) or onSubmit
- **Conditions**: "only when the value is", the standard condition builder, or a script condition when it gets complex
- **Active** flag, order, and how often to show it (every time, once per form, once per session)
- **The pop-up**: type (info, success, warning, error, question, note, reminder), title, HTML message with placeholders (`{label}`, `{value}`, `{oldValue}`, `${any_field}`), size, whether it can be closed with X or Esc
- **Buttons** (related list), each with an **action** from a dropdown: none (just close), submit / save, cancel the submit, set / clear / revert a value, make a field mandatory, read-only, visible or hidden, show a message, open a URL, run a script
- **Field actions** (related list), like UI policy actions, with **Reverse if false**
- **Typed replies**: ask for a reason or a comment, and save it in a field such as Work notes
- **Preview**: see the pop-up from the form before you save it. Nothing is changed.
- **Templates**: start from one of six ready-made pop-ups (**SPPopup Rules > New from Template**)
- **Export / Import**: move rules to another instance with a file or an update set ([how](docs/moving-rules.md))
- **Checks when you save**: typing mistakes in scripts, fields and tables that don't exist, empty pop-ups
- **Advanced**: a before-show script (browser) and a server script (look up data, change the message, skip the pop-up)

**The pop-ups**

- Block the form like `alert()`: the user has to choose a button
- Pick up the instance's **brand color, font, corner radius and dark mode** automatically
- Any number of buttons, keyboard accessible, Esc blocked unless allowed, stacked buttons on phones

## How it works

```mermaid
flowchart LR
    A[Admin saves a<br/>Popup Rule] --> B[Business rule generates<br/>a client script]
    B --> C[Form loads / field changes /<br/>form is submitted]
    C --> D{Conditions}
    D -- values or script --> E[Checked in the browser]
    D -- condition builder or<br/>server script --> F[GlideAjax:<br/>checked on the server]
    E --> G[SPPopup shows the pop-up<br/>and runs the button actions]
    F --> G
```

Saving a rule writes a real client script (or catalog client script) named `SPPopup Rule: <name>`, so the platform decides when it runs, exactly like a hand-written one. Details: [docs/how-it-works.md](docs/how-it-works.md).

## Install

**New here?** The [setup guide (PDF)](docs/Popup-Rules-Setup-Guide.pdf) shows every step with pictures and has six short tests to check that it works. There is a [Word version](docs/Popup-Rules-Setup-Guide.docx) too.

You need the admin role. No Node.js, no scripts to paste.

1. Download **`popup-rules-1.1.2.xml`** from the [latest release](https://github.com/geniusfool28/servicenow-popup-rules/releases/latest).
2. In ServiceNow, open **System Update Sets > Retrieved Update Sets** and click **Import Update Set from XML**. Choose the file and upload it.
3. Open **Popup Rules 1.1.2** (the one without "- app"), click **Preview Update Set Batch**, then **Commit Update Set Batch**. It installs the app and the pop-up library together.
4. Hard refresh the browser (**Ctrl + Shift + R**, Mac: **Cmd + Shift + R**), then open **SPPopup Rules > Popup Rules** in the navigator. Browsers keep the old scripts otherwise.

Try it on a developer or test instance first. Admins and users with the `x_2363005_spp.admin` role can create rules.

**Checking the file** (optional): in PowerShell, `Get-FileHash popup-rules-1.1.2.xml` has to show the same SHA-256 value as GitHub lists next to the file on the release page.

**Portals.** When you save an active rule for a catalog item (or with UI Type *Mobile / Service Portal*), the app adds the library to the theme of every portal that has a catalog, and of Employee Center, and tells you which themes it changed. For any other portal, add the JS include **SPPopup** to its theme yourself.

**First pop-up**: open **SPPopup Rules > New from Template**, click **Preview** on a card, then **Use template**. The new rule is not active: check it, select **Active** and click **Update**.

**Samples from the screenshots** (optional): run [`samples/create_sample_rules.js`](samples/create_sample_rules.js) in Scripts - Background with the scope set to **x_2363005_spp**. The third sample needs the demo catalog item from [`install/install_from_github.js`](install/install_from_github.js) and is skipped without it.

**Upgrading**: import the newer file the same way. Your rules stay. Then open **SPPopup Rules > Export / Import** and click **Rebuild all** once: it repairs client scripts that 1.1.0 or older created in the wrong application. If you installed the library earlier with one of the scripts in `install/`, delete the UI Scripts `SPPopup` and `SPPopup_classic`, the JS include `SPPopup` and the Script Include `SPPopupRuleWriter` first, so you don't end up with two copies. Installing the file over an app that was installed with the SDK is not tested.

**Uninstalling**: see [docs/uninstall.md](docs/uninstall.md). Deleting the app alone leaves its client scripts behind.

<details>
<summary>Install from source with the ServiceNow SDK</summary>

First run [`install/install_from_github.js`](install/install_from_github.js) in Scripts - Background (scope **global**) for the library, then:

```powershell
cd app
npm install
npx now-sdk auth --add https://<instance>.service-now.com --type basic --alias myinstance
npx now-sdk build
npx now-sdk install -a myinstance
```

To build the update set file yourself: `npx now-sdk build` in `app/`, then `node tools/build-update-set.js` in the root. It writes `dist/popup-rules-<version>.xml`.
</details>

## Prefer code? Use the library directly

```js
SPPopup.choice('How should we handle this incident?', [
  { label: 'Escalate',     style: 'danger',  action: escalate },
  { label: 'Assign to me', style: 'primary', action: assignToMe },
  { label: 'Close', cancel: true }
], { title: 'INC0012345', type: 'warning' });

function onSubmit() {
  return SPPopup.confirmSubmit(g_form, 'Submit this request?');
}
```

`alert`, `confirm`, `prompt`, `info`, `success`, `warning`, `error`, `note`, `reminder`, `yesNo`, `confirmDelete`, `choice`, `fieldNote`, `confirmSubmit`, `widget` (portal) and `open`. Full reference: [docs/SPPopup-API.md](docs/SPPopup-API.md). Examples: [`examples/`](examples).

In workspace client scripts `window` is `null` and the library comes from `g_ui_scripts`, so get it like this:

```js
function getSPPopup() {
  if (typeof SPPopup !== 'undefined' && SPPopup) { return SPPopup; }        // portal, classic UI
  if (typeof g_ui_scripts !== 'undefined') { return g_ui_scripts.SPPopup; } // workspaces
  return null;
}
```

## Where it works

| Interface | Drawn with | |
|---|---|---|
| Service Portal / Employee Center | `spModal` (SPPopup's own overlay for typed replies) | ✅ |
| Classic UI | `GlideModal` | ✅ |
| Workspaces (Next Experience, `/now/...`) | SPPopup's own overlay | ✅ |

Tested on a Brazil personal developer instance, installed from the release file: the three samples above in the classic UI, Service Operations Workspace, Service Portal and Employee Center. Also tested: every library pop-up type, the catalog examples and `confirmSubmit` through a real checkout.

## Repository

```
app/            SPPopup Rules scoped app (ServiceNow SDK / Fluent): tables, form, UI policies, generator
ui_scripts/     SPPopup.js: the browser library (pop-ups, theme matching, rule engine)
server/         SPPopupRuleWriter.js: global helper that writes the generated client scripts
samples/        the sample rules from the screenshots
examples/       hand-written client scripts that use the library directly
widgets/        a portal gallery widget with every pop-up type
install/        script installers for the library alone, with demo items, and the uninstall script
tools/          builds the update set file and the inlined installer
tests/          unit tests, and checks for a developer instance
docs/           how it works, moving rules, uninstalling, API reference, screenshots
```

## Good to know

- The app's scope is `x_2363005_spp` (the vendor prefix of the instance it was built on). It installs under that scope anywhere.
- Scoped apps can't create client scripts, so the app hands that one write to a small global Script Include, `SPPopupRuleWriter`. It only writes scripts named `SPPopup Rule: ...` that start with the app's generated header, and only for users who may edit Popup Rules.
- Users with the role `x_2363005_spp.admin` can write scripts that run for everyone. Give it only to people you would trust with client scripts and business rules.
- Rules with conditions or a server script don't work for visitors who are not signed in (public portal pages): the server check needs a signed-in user, and the pop-up is skipped without one.
- A rule's conditions only work for users who can read the fields in them. Other users never see that pop-up, so use fields that everyone who opens the form can read.
- Don't edit the generated client scripts: saving the rule overwrites them. Deactivating or deleting the rule does the same to its script.
- In workspaces, SPPopup draws its own overlay because `g_modal` only offers OK / Cancel style dialogs. Workspaces run UI Scripts in a sandbox; SPPopup reaches the page through `globalThis`. A future ServiceNow release could restrict that.

## Tests

[![Tests](https://github.com/geniusfool28/servicenow-popup-rules/actions/workflows/test.yml/badge.svg)](https://github.com/geniusfool28/servicenow-popup-rules/actions/workflows/test.yml)

GitHub runs the unit tests and builds the app after every change. More checks run on a developer instance before a release: see [tests](tests/README.md).

## Security

Found a security problem? See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
