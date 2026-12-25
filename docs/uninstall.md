# Uninstalling Popup Rules

Deleting the app removes the rules, but not the global records outside its scope: the generated client scripts and the pop-up library. The scripts are harmless (forms keep working, no pop-up appears), but they stay active and log a warning each time a rule would have asked the server.

1. To keep your rules, export them first: **SPPopup Rules > Export / Import**.
2. Run [`install/uninstall.js`](../install/uninstall.js) in **System Definition > Scripts - Background**, scope **global**. The first run only lists what it would delete.
3. Check the list. It warns you when client scripts of your own use the library: set `REMOVE_LIBRARY` to `false` to keep it.
4. Set `DRY_RUN` to `false` and run it again. Set `REMOVE_DEMO_ITEMS` to `true` as well if you installed the gallery and the test catalog item.
5. Delete the app: open **System Applications > All Available Applications > All**, or its record in **Custom Applications** (`sys_app`), and delete **SPPopup Rules**.

You can also run the script after you deleted the app.

If you have catalog item rules, the script can end with `Cannot read property "catalog_item" from null`. That comes from a business rule of ServiceNow itself, which fails on every catalog client script that is deleted. The scripts are deleted all the same: run the dry run again to check.
