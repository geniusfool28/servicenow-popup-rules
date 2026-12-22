(function () {
  /* Widget: spModal Demo - server script
   * Handles the values returned from the embedded form pop-up.
   * Replace the demo logic below with your own record creation/update.
   */
  if (input && input.action === 'submit' && input.form) {
    var form = input.form;

    // Example: log only. Uncomment to actually create a record.
    // var gr = new GlideRecord('incident');
    // gr.initialize();
    // gr.short_description = form.shortDescription;
    // gr.priority = form.priority;
    // gr.description = form.details;
    // var sysId = gr.insert();

    data.message = 'Received: "' + form.shortDescription + '" (priority ' + form.priority + ')';
  }
})();
