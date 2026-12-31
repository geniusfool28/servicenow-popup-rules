# Sample Popup Rules

These are the rules in the README screenshots. Create them all at once with [`create_sample_rules.js`](create_sample_rules.js) (Scripts - Background, scope **x_2363005_spp**), or fill in the form yourself with the values below.

## 1. Major incident warning (classic UI and workspaces)

![Major incident warning](../docs/screenshots/01-classic-major-incident.png)

| Field | Value |
|---|---|
| Applies to / Table | A table / Incident |
| Type / Field name | onChange / Impact |
| Only when the value is | `1` |
| Conditions | Active is true |
| Pop-up type / Title | Warning / Is this a major incident? |
| Message | `Impact <b>{label}</b> means many users are affected. Describe who is affected, and raise the Urgency if work has stopped.` |

| Button | Style | Action |
|---|---|---|
| Undo | Default | Revert to the previous value |
| Set Urgency to High | Primary | Set field value: Urgency = 1 |

| Field action | |
|---|---|
| Description | Mandatory = True (undone when Impact changes again, because Reverse if false is on) |

## 2. Unassigned P1 check (onSubmit)

![Unassigned P1 check](../docs/screenshots/02-workspace-unassigned-p1.png)

| Field | Value |
|---|---|
| Applies to / Table | A table / Incident |
| Type | onSubmit |
| Conditions | Priority is 1 - Critical AND Assigned to is empty |
| Pop-up type / Title | Error / Nobody is assigned to this P1 |
| Message | `${number} is <b>Priority 1</b> but has no assignee, so nobody will be paged. Assign it now, or save anyway if the assignment group will pick it up.` |

| Button | Style | Action |
|---|---|---|
| Go back and assign | Default | Cancel the submit |
| Save anyway | Danger | Submit / save the form |

The conditions use the condition builder, so they are checked on the server with the values on the form.

## 3. Home delivery reminder (catalog item, portal)

![Home delivery reminder](../docs/screenshots/03-portal-home-delivery.png)

| Field | Value |
|---|---|
| Applies to / Catalog item | A catalog item / SPPopup Test Item |
| Type / Variable | onChange / Delivery location |
| Only when the value is | `home` |
| Pop-up type / Title | Reminder / Delivery to your home |
| Message | `Someone must be at home to <b>sign for the laptop</b>. The courier comes between 9:00 and 17:00.` |

| Button | Style | Action |
|---|---|---|
| Deliver to the office instead | Default | Set field value: variable `delivery_location` = `office` |
| Got it | Primary | None (just close) |

## More ideas

Ready-made rules to import: see the [rule gallery](../gallery/README.md).

- **onLoad notice**: a note when someone opens a record in a given state ("This change is frozen until Monday").
- **Script condition**: show a reminder only for VIP callers (`return g_form.getReference('caller_id').vip == 'true';`).
- **Server script**: look up the caller's open P1s and put the count in the message (`popup.message = ...`).
- **Prompt-like flow**: a button with *Run a script* that asks for a reason with `SPPopup.prompt()` and writes it to work notes.
