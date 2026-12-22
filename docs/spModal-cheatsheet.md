# spModal Cheat Sheet

`spModal` is an AngularJS service available in Service Portal widget client scripts. Inject it:

```js
api.controller = function (spModal) { ... };
```

Every method returns a **promise**.

## Shortcuts

```js
spModal.alert('Saved!').then(function () { /* closed */ });

spModal.confirm('Delete this?').then(function (ok) {
  if (ok) { /* OK */ } else { /* Cancel */ }
});

spModal.prompt('Your name?', 'default text').then(function (value) {
  /* value = text entered */
});
```

## spModal.open(options)

```js
spModal.open({
  title: 'Title',
  message: 'Plain text or <b>HTML</b>',
  size: 'lg',                       // 'sm' | 'md' | 'lg'
  buttons: [
    { label: 'Cancel', cancel: true },        // rejects the promise
    { label: 'Save', value: 'save', primary: true }
  ],
  widget: 'widget-id',              // embed a widget instead of a message
  widgetInput: { foo: 'bar' },      // -> `input` in the embedded widget's server script
  shared: sharedObj,                // two-way object with the embedded widget
  input: true, value: 'abc',        // show a text field (like prompt)
  backdrop: 'static',               // don't close on outside click
  keyboard: false,                  // don't close on Esc
  showCloseIcon: false              // hide the header X (noDismiss hides the WHOLE header)
}).then(function (button) {
  // resolved: button = the clicked button object
}, function () {
  // rejected: cancel button, X, Esc or backdrop click
});
```

| Option | Type | Notes |
|--------|------|-------|
| `title` | string | Header text (HTML allowed) |
| `message` | string | Body text (HTML allowed) |
| `buttons` | array | `{ label, value, primary, cancel, class }` |
| `size` | string | `sm`, `md`, `lg` |
| `widget` | string | Id or sys_id of the widget to embed |
| `widgetInput` | object | Sent to the embedded widget's server script as `input` |
| `shared` | object | Read inside embedded widget as `c.widget.options.shared` |
| `input` | boolean | Show a text input; value comes back in `options.value` |
| `value` | string | Default value for `input` |
| `backdrop` | bool/`'static'` | `'static'` prevents closing on outside click |
| `keyboard` | boolean | `false` disables Esc to close |
| `showCloseIcon` | boolean | Show/hide the X close icon |
| `noDismiss` | boolean | Hides the **whole header**, title included (tested on Brazil) |

## Tips

- Read values back from `shared` in the `.then()` of the opener, then call `c.server.get(...)` to save them.
- Always handle the rejected branch, or you'll see "Possibly unhandled rejection" in the console.
- Use `spUtil.addInfoMessage` / `addErrorMessage` for feedback after the modal closes.
