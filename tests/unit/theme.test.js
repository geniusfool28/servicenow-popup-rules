// The pop-ups take over the company theme
const { ok, equal, done, wait, page } = require('./helper');

const HOME = 'https://example.service-now.com/now/sow/home';
const settings = (w) => w.document.getElementById('sp-popup-settings').textContent;

(async () => {
  const w = page({ url: HOME, visual: true, css: ':root{--now-actionable--primary--background-color:200,16,46;--now-button--border-radius:2px;' +
    '--now-font-family:"Acme Sans";--now-color_background--primary:20,22,30}' });
  const c = w.SPPopup.config();
  equal(c.primaryColor, '#c8102e', 'brand colour');
  equal(c.buttonRadius, 2, 'button corners');
  ok(/Acme Sans/.test(c.font), 'font');
  equal(c.hostDark, true, 'dark background is noticed');
  w.SPPopup.info('x');
  await wait();
  ok($dark(w), 'the pop-up is dark too');
  ok(/#c8102e/i.test(settings(w)), 'the colour is in the page styles');

  w.SPPopup.config({ primaryColor: '#0f766e', theme: 'light' });
  equal([w.SPPopup.config().primaryColor, w.SPPopup.config().theme], ['#0f766e', 'light'], 'own settings win');

  const yellow = page({ url: HOME, visual: true, css: ':root{--now-actionable--primary--background-color:250,204,21}' });
  yellow.SPPopup.info('x');
  await wait();
  const text = settings(yellow).match(/--spp-on-primary:\s*([^;]+)/)[1].trim();
  ok(!/^(#fff(fff)?|white)$/i.test(text), 'dark text on a light brand colour: ' + text);

  const plain = page({ url: 'https://example.com/', visual: true });
  const standard = plain.SPPopup.config().primaryColor;
  ok(/^#[0-9a-f]{6}$/i.test(standard), 'default colour without a theme');
  const off = page({ url: HOME, visual: true, css: ':root{--now-actionable--primary--background-color:200,16,46}' });
  off.SPPopup.config({ matchTheme: false });
  equal(off.SPPopup.config().primaryColor, standard, 'matchTheme: false uses the default colour');
  done();
})();

function $dark(w) { return w.document.querySelector('.sppo-dialog').className.includes('spp-dark'); }
