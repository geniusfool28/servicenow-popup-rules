// "New from Template" page: a card for each template, with Preview and Use template
(function () {
    var COLORS = { info: '#2563eb', success: '#16a34a', warning: '#d97706', error: '#dc2626', question: '#7c3aed', note: '#ca8a04', reminder: '#0d9488' };

    function ask(name, params, done) {
        var ga = new GlideAjax('x_2363005_spp.PopupRuleAdmin');
        ga.addParam('sysparm_name', name);
        Object.keys(params).forEach(function (k) { ga.addParam(k, params[k]); });
        ga.getXMLAnswer(done);
    }

    function el(tag, className, text) {
        var e = document.createElement(tag);
        e.className = className || '';
        if (text) { e.textContent = text; }
        return e;
    }

    function status(text) {
        document.getElementById('sppt_status').textContent = text;
    }

    function use(template, button) {
        button.disabled = true;
        status('Creating the rule...');
        ask('createFromTemplate', { sysparm_template: template.id }, function (id) {
            if (id) {
                window.location.href = 'x_2363005_spp_rule.do?sys_id=' + encodeURIComponent(id);
                return;
            }
            button.disabled = false;
            status('The rule could not be created. Check the system log for the reason.');
        });
    }

    function card(t) {
        var c = el('div', 'sppt-card');
        c.style.borderTopColor = COLORS[t.popupType] || COLORS.info;
        c.appendChild(el('h2', '', t.name));
        c.appendChild(el('p', 'sppt-where', t.table + ', ' + t.type));
        c.appendChild(el('p', 'sppt-summary', t.summary));
        var actions = el('div', 'sppt-actions');
        var preview = el('button', 'btn btn-default', 'Preview');
        preview.type = 'button';
        preview.setAttribute('aria-label', 'Preview ' + t.name);
        preview.onclick = function () {
            if (typeof SPPopup === 'undefined' || !SPPopup.previewRule) {
                status('The preview needs the current SPPopup script. Press Ctrl + Shift + R and try again.');
                return;
            }
            SPPopup.previewRule(t.definition, t.sample);
        };
        var create = el('button', 'btn btn-primary', 'Use template');
        create.type = 'button';
        create.setAttribute('aria-label', 'Use template ' + t.name);
        create.onclick = function () { use(t, create); };
        actions.appendChild(preview);
        actions.appendChild(create);
        c.appendChild(actions);
        return c;
    }

    function start() {
        ask('templates', {}, function (answer) {
            var list = null;
            try { list = JSON.parse(answer); } catch (e) { list = null; }
            if (!list) {
                status('The templates could not be loaded. You need the role x_2363005_spp.admin.');
                return;
            }
            status(list.length ? '' : 'None of the templates fit the tables on this instance.');
            var grid = document.getElementById('sppt_grid');
            list.forEach(function (t) { grid.appendChild(card(t)); });
        });
    }

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
