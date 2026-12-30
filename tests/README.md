# Tests

## Without ServiceNow

GitHub runs these after every push and for every pull request, and also builds the app and the update set. You need Node.js 22 or newer.

```
cd tests
npm ci
npm test
```

They cover the pop-up library in all interfaces (Service Portal, classic UI, workspaces), the rule engine, every button action, keyboard use, themes, typed replies, protection against scripts in messages, and the script check of the rule generator.

## On a ServiceNow instance

Run these before a release, after installing the new version on a **developer instance with the demo data**. They take about a minute.

```
cd app
npm ci
npx now-sdk auth --add https://<your instance>.service-now.com --type basic --alias dev
cd ..
node tests/instance/run.js dev --test-instance
```

They check what an admin, an ITIL user and a user without roles get to know, compare the conditions with ServiceNow's own answers, and check what can be saved, exported and imported.

**Never run them on production.** They create rules and a catalog item named `SPPTEST ...`, impersonate two demo users, and remove what they created. While they run, the test rules are active. New rules are recorded in your current update set, so don't have one selected that you want to move.

## By hand

The setup guide has six tests for the real forms: [Popup-Rules-Setup-Guide.pdf](../docs/Popup-Rules-Setup-Guide.pdf).
