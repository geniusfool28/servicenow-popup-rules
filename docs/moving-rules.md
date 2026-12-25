# Moving rules to another instance

Install the same version of Popup Rules on the other instance first. The tables, fields, catalog items and variables that the rules use must exist there too.

## With an update set

Since version 1.1.1, rules, buttons and field actions are recorded in your current update set, together with the client scripts they generate. Create or change the rules with the right update set selected, then move the update set as usual.

- **Rules made with an older version** are not in any update set yet. Select your update set, open **SPPopup Rules > Export / Import** and click **Rebuild all**: that records every rule.
- Move the rules and their client scripts together. A client script without its rule does nothing when the rule has conditions or a server script.
- A rule for a catalog item adds the `SPPopup` JS include to the portal themes when it is **saved**. On the other instance, open one of these rules and save it, or add the JS include to the theme yourself.

## With a file

**SPPopup Rules > Export / Import** works without update sets.

1. On the first instance, choose the rules and click **Export to a file**.
2. On the other instance, choose that file. You see which rules are new, which replace a rule, and which can't be imported and why.
3. Click **Import**. Imported rules start switched off, unless you select **Turn on the rules that were active in the file**.

A rule keeps its sys_id, so importing a newer file replaces the same rule with all its buttons and field actions. Rules can contain scripts: only import files you trust.
