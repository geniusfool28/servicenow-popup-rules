// "Export / Import" page of Popup Rules
(function () {
    var NO_ACCESS = 'That did not work. You need the role x_2363005_spp.admin. Check the system log if you have it.';
    var fileText = '';
    var reading = 0; // the last file that was chosen counts

    function byId(id) { return document.getElementById(id); }

    function ask(name, params, done) {
        var ga = new GlideAjax('x_2363005_spp.PopupRuleAdmin');
        ga.addParam('sysparm_name', name);
        Object.keys(params).forEach(function (k) { ga.addParam(k, params[k]); });
        ga.getXMLAnswer(done);
    }

    function parse(answer) {
        try { return JSON.parse(answer); } catch (e) { return null; }
    }

    // Names come from rules and files: always as text, never as HTML
    function item(list, text, problem) {
        var li = document.createElement('li');
        li.appendChild(document.createTextNode(text));
        if (problem) {
            var span = document.createElement('span');
            span.className = 'sppx-bad';
            span.textContent = ' ' + problem;
            li.appendChild(span);
        }
        list.appendChild(li);
        return li;
    }

    function loadRules() {
        ask('rules', {}, function (answer) {
            var rules = parse(answer);
            var list = byId('sppx_rules');
            list.textContent = '';
            byId('sppx_export_status').textContent = !rules ? NO_ACCESS : rules.length ? '' : 'There are no rules yet.';
            byId('sppx_export').disabled = !rules || !rules.length;
            (rules || []).forEach(function (r) {
                var li = document.createElement('li');
                var label = document.createElement('label');
                var box = document.createElement('input');
                box.type = 'checkbox';
                box.checked = true;
                box.value = r.id;
                label.appendChild(box);
                label.appendChild(document.createTextNode(r.name + ' (' + r.where + ', ' + r.type + (r.active ? '' : ', not active') + ')'));
                li.appendChild(label);
                list.appendChild(li);
            });
        });
    }

    function doExport() {
        var ids = Array.prototype.map.call(document.querySelectorAll('#sppx_rules input:checked'), function (b) { return b.value; });
        var status = byId('sppx_export_status');
        if (!ids.length) { status.textContent = 'Choose at least one rule.'; return; }
        ask('exportRules', { sysparm_ids: ids.join(',') }, function (text) {
            if (!parse(text)) { status.textContent = NO_ACCESS; return; }
            var url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
            var a = document.createElement('a');
            a.href = url;
            a.download = 'popup-rules-export.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
            status.textContent = ids.length + (ids.length === 1 ? ' rule' : ' rules') + ' exported to popup-rules-export.json.';
        });
    }

    function send(apply, done) {
        ask('importRules', { sysparm_file: fileText, sysparm_apply: String(apply), sysparm_keep_active: String(byId('sppx_keep').checked) },
            function (answer) { done(parse(answer) || { error: NO_ACCESS, rules: [] }); });
    }

    function readFile() {
        var file = byId('sppx_file').files[0];
        var status = byId('sppx_import_status');
        byId('sppx_plan').textContent = '';
        byId('sppx_import').disabled = true;
        status.textContent = '';
        fileText = '';
        var mine = ++reading;
        if (!file) { return; }
        var reader = new FileReader();
        reader.onerror = function () { status.textContent = 'The file could not be read.'; };
        reader.onload = function () {
            if (mine !== reading) { return; }
            fileText = String(reader.result);
            send(false, function (plan) {
                if (mine !== reading) { return; }
                if (plan.error) { status.textContent = plan.error; return; }
                var good = plan.rules.filter(function (r) { return !r.problem; }).length;
                plan.rules.forEach(function (r) {
                    item(byId('sppx_plan'), r.name + ': ' + (r.problem ? 'will be skipped.' : r.state === 'new' ? 'new rule' : 'replaces the rule on this instance'), r.problem);
                });
                byId('sppx_import').disabled = !good;
                status.textContent = good ? 'Nothing has changed yet. Click Import to continue.' : 'There is nothing to import in this file.';
            });
        };
        reader.readAsText(file);
    }

    function doImport() {
        var status = byId('sppx_import_status');
        byId('sppx_import').disabled = true;
        status.textContent = 'Importing...';
        send(true, function (result) {
            var list = byId('sppx_plan');
            list.textContent = '';
            result.rules.forEach(function (r) {
                item(list, r.name + ': ' + (r.id ? 'imported.' : 'skipped.'), r.problem);
            });
            var done = result.rules.filter(function (r) { return r.id; }).length;
            status.textContent = result.error || done + ' of ' + result.rules.length + ' imported.';
            byId('sppx_file').value = ''; // so that the same file can be chosen again
            loadRules();
        });
    }

    function doRebuild() {
        var button = byId('sppx_rebuild');
        button.disabled = true;
        byId('sppx_rebuild_status').textContent = 'Working...';
        ask('rebuild', {}, function (answer) {
            var r = parse(answer);
            button.disabled = false;
            byId('sppx_rebuild_status').textContent = !r ? NO_ACCESS : r.done + ' rules rebuilt.' +
                (r.failed.length ? ' These could not be saved, open them to see why: ' + r.failed.join(', ') + '.' : '');
        });
    }

    function start() {
        byId('sppx_export').onclick = doExport;
        byId('sppx_file').onchange = readFile;
        byId('sppx_import').onclick = doImport;
        byId('sppx_rebuild').onclick = doRebuild;
        loadRules();
    }

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
