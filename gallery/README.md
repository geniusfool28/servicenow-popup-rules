# Rule gallery

Ten ready-made Popup Rules for common situations. Import the ones you like, change the text, and turn them on. They need [Popup Rules](../README.md#install) 1.1.2 or newer.

| Rule | Table | When |
|---|---|---|
| [Password in the text](#password-in-the-text) | Incident | Saving |
| [Comment is visible to the caller](#comment-is-visible-to-the-caller) | Incident | Saving |
| [What do you need from the caller?](#what-do-you-need-from-the-caller) | Incident | On hold reason = Awaiting Caller |
| [Reason for reassigning](#reason-for-reassigning) | Incident | Assignment group changes |
| [Caller already has open incidents](#caller-already-has-open-incidents) | Incident | Caller is selected |
| [Retired configuration item](#retired-configuration-item) | Incident | Configuration item is selected |
| [Nothing happened for 14 days](#nothing-happened-for-14-days) | Incident | Opening |
| [Change planned in a freeze window](#change-planned-in-a-freeze-window) | Change request | Saving |
| [High risk change without a backout plan](#high-risk-change-without-a-backout-plan) | Change request | Saving |
| [Catalog task not completed](#catalog-task-not-completed) | Catalog task | State = Closed Incomplete or Skipped |

## How to import

1. Open the file of a rule below, or [all-rules.json](all-rules.json) for all ten, and click **Download raw file** (the arrow at the top right of the file).
2. In ServiceNow, open **SPPopup Rules > Export / Import**, choose the file and click **Import**.
3. The rules are switched off. Open one, click **Preview**, change what you want, select **Active** and save.

Try them on a developer or test instance first. Importing the same file twice gives you the rule twice: it never overwrites a rule you have changed. The rules use the choices ServiceNow comes with, for example State 6 = Resolved. If your company changed them, change the values in the rule too.

**Rules that run on saving** run with Save, Update and the other form buttons. The **Post** button next to comments and work notes sends the text without saving the form, so ServiceNow does not run any onSubmit script then, and the pop-up does not appear.

Not here: the six templates that are already in the app under **SPPopup Rules > New from Template** (major incident, lowering the urgency, unassigned P1, before resolving, VIP caller, change freeze reminder).

## Incident

### Password in the text

<img src="images/password-in-text.png" alt="Pop-up: Is there a password in the text?" width="560">

Stops the save when the short description, description, comments or work notes seem to contain a password, such as `password: Summer2027`. It is a simple check on English words: it catches common mistakes, but it is not a security control. Add words in your own language to the condition script. It does not see text sent with the **Post** button.

**File:** [password-in-text.json](rules/password-in-text.json) · onSubmit · script condition

### Comment is visible to the caller

<img src="images/comment-visible-to-caller.png" alt="Pop-up: The caller will see this comment" width="560">

Asks once more before a comment goes to the caller, so that internal notes don't end up in the wrong box. Works when the comment is saved with the form, not with the **Post** button.

**File:** [comment-visible-to-caller.json](rules/comment-visible-to-caller.json) · onSubmit · script condition

### What do you need from the caller?

<img src="images/on-hold-awaiting-caller.png" alt="Pop-up: What do you need from the caller?" width="560">

When an incident is put on hold for the caller, asks for the question and adds it to the comments. **Undo** puts the old on hold reason back.

**File:** [on-hold-awaiting-caller.json](rules/on-hold-awaiting-caller.json) · onChange of On hold reason · typed reply

### Reason for reassigning

<img src="images/reason-for-reassigning.png" alt="Pop-up: Why does it go to another group?" width="560">

Asks why a saved incident goes to another group and adds "Reassigned to Hardware: ..." to the work notes. Stays quiet when the first group is filled in.

**File:** [reason-for-reassigning.json](rules/reason-for-reassigning.json) · onChange of Assignment group · script condition, typed reply

### Caller already has open incidents

<img src="images/caller-has-open-incidents.png" alt="Pop-up: the caller already has open incidents" width="560">

Counts the caller's other open incidents and shows the newest one, to prevent duplicates. Only counts incidents the user may read. A good example of a server script.

**File:** [caller-has-open-incidents.json](rules/caller-has-open-incidents.json) · onChange of Caller · server script

### Retired configuration item

<img src="images/retired-configuration-item.png" alt="Pop-up: This item is retired" width="560">

Warns when the selected configuration item has the status Retired. **Choose another** empties the field.

**File:** [retired-configuration-item.json](rules/retired-configuration-item.json) · onChange of Configuration item · condition builder

### Nothing happened for 14 days

<img src="images/nothing-happened-for-14-days.png" alt="Pop-up: Nothing happened here for 14 days" width="560">

Reminds you when you open an incident that is assigned to you and was not updated for 14 days. Shown once per session, so it does not come back for every incident you open.

**File:** [nothing-happened-for-14-days.json](rules/nothing-happened-for-14-days.json) · onLoad · condition builder

## Change request

### Change planned in a freeze window

<img src="images/change-freeze-window.png" alt="Pop-up: This change is planned in a freeze window" width="560">

Asks before saving a change whose planned dates touch the freeze window. Emergency changes are left alone. **Set your own dates first**: the file contains 18 December 2027 to 3 January 2028 as an example. In the conditions, *Planned start date* has to be before the end of the freeze, and *Planned end date* after its start.

**File:** [change-freeze-window.json](rules/change-freeze-window.json) · onSubmit · condition builder

### High risk change without a backout plan

<img src="images/high-risk-without-backout-plan.png" alt="Pop-up: There is no backout plan" width="560">

Asks before saving a change with the risk High and an empty backout plan. Remove the button **Save for now** if nobody should get past it.

**File:** [high-risk-without-backout-plan.json](rules/high-risk-without-backout-plan.json) · onSubmit · condition builder

## Catalog task

### Catalog task not completed

<img src="images/task-not-completed.png" alt="Pop-up: Why was this task not done?" width="560">

Asks for a reason when a catalog task is set to Closed Incomplete or Closed Skipped, and adds it to the work notes.

**File:** [task-not-completed.json](rules/task-not-completed.json) · onChange of State · typed reply

---

All ten were imported and tried on a developer instance with the demo data, in the classic UI. *Password in the text*, *Reason for reassigning* and *Caller already has open incidents* were also tried in Service Operations Workspace.

Have a rule that others could use? Export it with **SPPopup Rules > Export / Import** and open a pull request or an issue. Take names, links and other company details out first.
