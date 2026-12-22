/**
 * Widget: spModal Form Content (id: spmodal-form-content)
 * Meant to be opened INSIDE a modal via spModal.open({ widget: 'spmodal-form-content', shared: {...} }).
 * Whatever is written to `shared` is visible to the widget that opened the modal.
 */
api.controller = function ($scope) {
  var c = this;

  // spModal passes the `shared` object through the widget options
  c.shared = (c.widget.options && c.widget.options.shared) || {};

  // Default values come from the server script (which received widgetInput as `input`)
  c.shared.priority = c.shared.priority || c.data.defaultPriority;
};
