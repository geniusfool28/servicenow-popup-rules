// Record values and rule messages can't bring scripts into the page
const { ok, done, wait, page, library } = require('./helper');
(async () => {
  for (const ui of ['classic', 'overlay']) {
    const w = page({ url: 'https://example.com/', load: false });
    if (ui === 'classic')
      w.GlideModal = function () {
        this.setTitle = () => {};
        this.on = () => {};
        this.destroy = () => {};
        this.renderWithContent = (h) => {
          const e = w.document.createElement('div');
          e.innerHTML = h;
          w.document.body.appendChild(e);
        };
      };
    w.eval(library);
    const t = async (n, msg, data, re, want) => {
      w.document.body.innerHTML = '';
      w.SPPopup.open({ html: true, message: msg, data });
      await wait(30);
      const h = w.document.querySelector('.spp-body').innerHTML;
      ok(re.test(h) === want, ui + ': ' + n + ' -> ' + h);
    };
    await t('js link from field', '<a href="{u}">x</a>', { u: 'javascript:alert(1)' }, /javascript/i, false);
    await t('js link, tab trick', '<a href="{u}">x</a>', { u: 'java\tscript:alert(1)' }, /script:/i, false);
    await t('unquoted attribute', '<b title={u}>x</b>', { u: 'a onmouseover=alert(1)' }, / onmouseover=/i, false);
    await t('handler', '<img src=x onerror=alert(1)>', {}, /onerror/i, false);
    await t(
      'script/iframe/svg',
      'a<script>1</script><iframe srcdoc="x"></iframe><svg onload=1></svg><style>*{}</style>',
      {},
      /<(script|iframe|svg|style)/i,
      false,
    );
    await t(
      'normal html kept',
      '<p style="color:red">A <b>{l}</b> <a href="https://a.b/?x={l}" target="_blank">l</a><img src="data:image/png;base64,AA"></p>',
      { l: '<i>' },
      /<p style="color:\s*red;?">A <b>&lt;i&gt;<\/b> <a href="https:\/\/a\.b\/\?x=[^"]+" target="_blank">l<\/a><img src="data:image\/png;base64,AA"><\/p>/,
      true,
    );
    await t(
      'relative link kept',
      '<a href="kb_view.do?sys_kb_id={l}">l</a><ul><li>1</li></ul><table><tbody><tr><td>c</td></tr></tbody></table>',
      { l: '7' },
      /kb_view\.do\?sys_kb_id=7.*<td>c/,
      true,
    );
  }
  done();
})();
