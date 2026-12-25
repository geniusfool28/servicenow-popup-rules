# SPPopup API

`SPPopup` is a global object provided by the [`ui_scripts/SPPopup.js`](../ui_scripts/SPPopup.js) UI Script. It wraps `spModal` (Service Portal / Employee Center) and `GlideModal` (classic UI), so every pop-up looks the same and is called the same way in both.

| | Service Portal | Classic UI | Workspaces |
|---|---|---|---|
| Renders with | `spModal` | `GlideModal` | SPPopup's own overlay |
| Icons | Font Awesome (`icon: 'fa-...'`) | ServiceNow icons (`classicIcon: 'icon-...'`) | built-in SVG icons |
| `widget()` | ✅ | ❌ (warns, returns `dismiss`) | ❌ (warns, returns `dismiss`) |
| `{label}` in `fieldNote` | from the choice list | from the `<option>` element | from `g_form.getOptions` / `getDisplayValue` |
| `confirmSubmit` re-submit | `g_form.submit()` | `g_form.submit(<same action>)` | `g_form.submit(<same action>)` |
| Get the library in a client script | global `SPPopup` | global `SPPopup` | `g_ui_scripts.SPPopup` (`window` is `null` there) |

`SPPopup.ui()` returns `'sp'`, `'classic'`, `'workspace'`, `'overlay'` (any other page) or `'basic'` (plain browser dialogs, when there is no page).

## Why not `alert()`?

| `alert()` / `confirm()` | `SPPopup` |
|---|---|
| Browser-styled grey box | Portal-styled modal with icon and colored header |
| One fixed message | Custom title, message, `{placeholders}`, HTML |
| OK (and Cancel) only | Any number of buttons, each mapped to an action |
| Freezes JavaScript | Blocks the page (user must click a button); your next step goes in `.then()` |

> A browser `alert()` stops JavaScript itself. No custom pop-up can do that. SPPopup blocks the **user** instead: they can't click or close anything else until they choose a button. Put the code that should run "after OK" inside `.then(...)`. For form submits, use `confirmSubmit`, which stops the submit and resubmits after OK.

## Look and feel: company theme and `SPPopup.config(options)`

By default SPPopup **matches the company theme** of the page: brand color, font, corner radius and dark mode (portal: the portal theme's `.btn-primary` and page font; classic UI and workspaces: the `--now-*` theme variables). Values set with `config()` win over the detected theme. Returns the effective settings.

| Option | Default | Notes |
|---|---|---|
| `matchTheme` | `true` | `false` = ignore the company theme |
| `theme` | `'host'` | `'host'` (dark when the page is dark), `'light'`, `'dark'`, `'auto'` (operating system) |
| `primaryColor` | company brand, else `'#4f46e5'` | Primary buttons and focus rings |
| `radius` | scaled from the company button radius, else `16` | Corner radius of the pop-up in px |
| `buttonRadius` | company button radius, else `10` | Buttons and inputs |
| `font` | company font, else a system font stack | Any CSS `font-family` |

Pass `null` for an option to remove your override. `SPPopup.hostTheme()` returns what was detected; `SPPopup.hostTheme(true)` detects again.

## Result object

Every method returns a promise that **always resolves** (it never rejects), so you never get "unhandled rejection" errors:

```js
{
  button:    'ok',        // value of the clicked button ('cancel', 'dismiss', or your own value)
  label:     'OK',        // label of the clicked button
  confirmed: true,        // true = a non-cancel button was clicked
  cancelled: false,       // true = Cancel / No / X / Esc
  value:     null,        // the typed text (prompt only)
  shared:    null         // data from an embedded widget (widget only)
}
```

## Methods

| Method | Buttons | Example |
|---|---|---|
| `alert(message, opts)` | OK | `SPPopup.alert('Saved')` |
| `info / success / warning / error(message, opts)` | OK | `SPPopup.error('Failed')` |
| `note(message, opts)` | OK (yellow sticky note, title "Note") | `SPPopup.note('VPN needs approval')` |
| `reminder(message, opts)` | OK (teal bell, title "Reminder") | `SPPopup.reminder('Return in 5 days')` |
| `fieldNote(newValue, rules, opts)` | per rule | note/reminder when a field gets a value; see below |
| `confirm(message, opts)` | Cancel, OK | `SPPopup.confirm('Continue?').then(r => r.confirmed)` |
| `yesNo(message, opts)` | No, Yes | `r.button === 'yes'` |
| `confirmDelete(message, opts)` | Cancel, Delete (red) | `SPPopup.confirmDelete('Remove file?')` |
| `choice(message, buttons, opts)` | your buttons | see below |
| `prompt(message, default, opts)` | Cancel, OK + text box | `r.value` |
| `widget(widgetId, opts)` | Cancel, Submit | `r.shared` |
| `open(opts)` | anything | the full-control version all of the above use |
| `confirmSubmit(g_form, message, opts)` | Cancel, OK | `return SPPopup.confirmSubmit(g_form, 'Submit?')` in `onSubmit` |
| `runRule(rule, ctx)` | from the rule | Used by the client scripts that the [SPPopup Rules app](../app/README.md) generates; you don't call it yourself |
| `previewRule(rule, sample, onAnswer)` | from the rule | Shows a rule with sample values and changes nothing; used by the app's Preview button |

## Options (`opts`)

| Option | Default | Notes |
|---|---|---|
| `type` | depends on method | `info`, `success`, `warning`, `error`, `question`: sets icon and color |
| `title` | depends on type | Supports `{placeholders}` |
| `message` | | Text; `\n` becomes a new line; supports `{placeholders}` |
| `data` | | `{ name: 'Ana' }` fills `{name}` in title and message |
| `html` | `false` | `true` = message is HTML. Scripts, `onclick` and similar attributes, `javascript:` links, embedded pages and form fields are removed everywhere. In Service Portal spModal also removes inline `style=`: use classes. `{placeholder}` values from `data` are still shown as text |
| `icon` | per type | Any Font Awesome class, e.g. `'fa-rocket'`, or `false` for none |
| `buttons` | `[OK]` | See button definition below |
| `actions` | | `{ buttonValue: function (result) {} }`: actions mapped by button value |
| `onClose` | | `function (result)` called after any button |
| `size` | `'md'` | `sm`, `md`, `lg` |
| `allowDismiss` | `false` | `true` = X, Esc and outside click can close it |
| `okLabel`, `cancelLabel`, `okStyle` | | For `confirm` / `confirmDelete` |
| `yesLabel`, `noLabel` | | For `yesNo` |
| `required` | `false` | For `prompt`: asks again if left empty |
| `widgetInput`, `shared` | | For `widget` |
| `key`, `popup` | | For `confirmSubmit`: `key` if you have more than one; `popup` = function returning any SPPopup promise |

## Button definition

```js
{
  label:  'Escalate',            // text on the button
  value:  'escalate',            // what comes back in result.button (default: label in snake_case)
  style:  'danger',              // primary | success | danger | warning | info | default
  cancel: false,                 // true = acts as Cancel (result.cancelled = true)
  action: function (result) {}   // runs when clicked
}
```

A plain string works too: `['Approve', 'Reject']` becomes values `approve` and `reject`.

## Field notes: a pop-up when a field gets a value

`fieldNote` shows a note or reminder when a field changes to a particular value. Put it in an **onChange** client script for that field:

```js
function onChange(control, oldValue, newValue, isLoading) {
  SPPopup.fieldNote(newValue, {
    'office':           'Office deliveries go to reception.',                 // text = yellow Note
    'home':             { type: 'reminder', message: 'Someone must be home to sign.' },
    'branch|warehouse': { message: 'Deliveries to the {label} take 2 extra days.' }, // several values
    '*':                null                                                  // anything else: nothing
  }, { isLoading: isLoading, field: 'delivery_location', g_form: g_form, once: true });
}
```

| Rule key | Matches |
|---|---|
| `'home'` | exactly that value |
| `'branch\|warehouse'` | any of the listed values |
| `''` | an empty value (field cleared) |
| `'*'` | any other non-empty value |

A rule is either a **string** (shown as a Note) or **any `open()` options**: `type`, `title`, `message`, `buttons`, `actions`, `data`, `size`… So a note can have its own buttons that change the form.

| Option | Notes |
|---|---|
| `isLoading` | Pass the onChange `isLoading`; nothing shows while the form loads |
| `field` | Field name; used by `once`, `{label}` and as `{field}` in messages |
| `g_form` | Pass `g_form` so `{label}` shows the choice's display text (e.g. *Warehouse*) |
| `once` | `true` = each field/value note shows only once per page |
| `type` | Type for string rules (default `'note'`) |
| `data` | Extra `{placeholders}`. Always available: `{value}` (raw value, e.g. `warehouse`), `{label}` (display text, e.g. `Warehouse`; equals the value without `g_form`), `{field}` |

Returns the pop-up's promise, or `null` when nothing was shown.

## Recipes

**Many buttons, each doing something different**

```js
SPPopup.choice('How should we handle this?', [
  { label: 'Escalate',     style: 'danger',  action: function () { g_form.setValue('priority', '1'); } },
  { label: 'Assign to me', style: 'primary', action: function () { g_form.setValue('assigned_to', g_user.userID); } },
  { label: 'Cancel', cancel: true }
], { title: 'Incident triage', type: 'warning' });
```

**Pause the submit until confirmed (onSubmit)**

```js
function onSubmit() {
  return SPPopup.confirmSubmit(g_form, 'Submit this request?', { okLabel: 'Submit' });
}
```

**Use any pop-up type to guard the submit**

```js
function onSubmit() {
  return SPPopup.confirmSubmit(g_form, null, {
    popup: function () {
      return SPPopup.choice('Pick a delivery option', [
        { label: 'Standard', value: 'std',  action: function () { g_form.setValue('delivery', 'standard'); } },
        { label: 'Express',  value: 'exp',  style: 'primary', action: function () { g_form.setValue('delivery', 'express'); } },
        { label: 'Back', cancel: true }
      ]);
    }
  });
}
```

**One pop-up after another**

```js
SPPopup.info('Step 1 of 2')
  .then(function () { return SPPopup.prompt('Your name?'); })
  .then(function (r) { if (r.confirmed) { SPPopup.success('Hi {n}', { data: { n: r.value } }); } });
```
