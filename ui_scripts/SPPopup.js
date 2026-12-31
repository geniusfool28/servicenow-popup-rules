/**
 * UI Script: SPPopup
 * ------------------------------------------------------------------
 * One reusable library of styled pop-ups for ServiceNow.
 * Use it instead of alert() / confirm() / prompt(): it blocks the page
 * the same way (the user must click a button), and looks much better.
 *
 * Works in:
 *   - Service Portal / Employee Center  -> uses spModal
 *   - Classic UI (UI16 forms and lists)  -> uses GlideModal
 *   - Workspaces (Next Experience)       -> SPPopup's own overlay
 * The same calls work everywhere; SPPopup picks the right one at run time.
 * In workspace client scripts, get it with g_ui_scripts.SPPopup (window is null there).
 *
 * Install (only Desktop UI Scripts can be Global, so use two records with this same code):
 *   1. System UI > UI Scripts > New    (for Service Portal / Employee Center)
 *        Name: SPPopup          UI Type: All      Global: false   Script: this file
 *   2. Service Portal > Themes > (your portal's theme) > JS Includes > New
 *        Source: UI Script, UI Script: SPPopup
 *   3. System UI > UI Scripts > New    (for the classic UI)
 *        Name: SPPopup_classic  UI Type: Desktop  Global: true    Script: this file
 *
 * Then call from any widget, catalog client script or classic client script:
 *   SPPopup.alert('Saved!');
 *   SPPopup.confirm('Delete this?').then(function (r) { if (r.confirmed) { ... } });
 *
 * Every method returns a promise that ALWAYS resolves (never rejects)
 * with a result object:
 *   {
 *     button:    'ok' | 'cancel' | <your button value> | 'dismiss',
 *     label:     label of the clicked button,
 *     confirmed: true if a non-cancel button was clicked,
 *     cancelled: true if Cancel / X / Esc was used,
 *     value:     text typed (prompt only),
 *     shared:    data from an embedded widget (widget only, Service Portal only)
 *   }
 */
(function (window) {
  'use strict';

  // In workspaces, g_ui_scripts.getUIScript() runs UI Scripts in a sandbox where
  // `window` and `document` are null. SPPopup needs the real page to draw its overlay,
  // so it uses the real global object here and its own `document`.
  var document = window.document;

  if (window.SPPopup) { return window.SPPopup; } // already loaded

  /* ---------------------------------------------------------------- */
  /* Pop-up types                                                      */
  /* ---------------------------------------------------------------- */
  // icon = Font Awesome (Service Portal), classicIcon = ServiceNow icon font (classic UI has no Font Awesome)
  var TYPES = {
    // (plain glyphs: the round badge around them is drawn by SPPopup)
    info:     { icon: 'fa-info',                 classicIcon: 'icon-info',              title: 'Information' },
    success:  { icon: 'fa-check',                classicIcon: 'icon-check',             title: 'Success' },
    warning:  { icon: 'fa-exclamation-triangle', classicIcon: 'icon-alert-triangle',    title: 'Warning' },
    error:    { icon: 'fa-times',                classicIcon: 'icon-cross',             title: 'Error' },
    question: { icon: 'fa-question',             classicIcon: 'icon-help',              title: 'Please confirm' },
    note:     { icon: 'fa-sticky-note-o',        classicIcon: 'icon-edit',              title: 'Note' },
    reminder: { icon: 'fa-bell-o',               classicIcon: 'icon-notification-bell', title: 'Reminder' }
  };

  var MODAL_WIDTHS = { sm: 400, md: 600, lg: 900 }; // classic UI widths in px

  // Remembers which field notes were already shown on this page (for once: true)
  var shownNotes = {};

  /* ---------------------------------------------------------------- */
  /* Helpers                                                           */
  /* ---------------------------------------------------------------- */
  function extend(target) {
    for (var i = 1; i < arguments.length; i++) {
      var src = arguments[i];
      if (!src) { continue; }
      for (var k in src) { if (Object.prototype.hasOwnProperty.call(src, k)) { target[k] = src[k]; } }
    }
    return target;
  }

  // The Service Portal Angular injector, or null outside Service Portal
  function spInjector() {
    var angular = window.angular;
    if (!angular || !angular.element) { return null; }
    try {
      var inj = angular.element(document.body).injector() ||
                angular.element(document.documentElement).injector();
      return inj && inj.has && inj.has('spModal') ? inj : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Which interface we are running in:
   *   'sp'        Service Portal / Employee Center (spModal)
   *   'classic'   classic UI (GlideModal)
   *   'workspace' Next Experience workspaces, /now/... (SPPopup's own overlay)
   *   'overlay'   any other page (SPPopup's own overlay)
   *   'basic'     no DOM available (plain browser dialogs)
   */
  function detectUI() {
    if (spInjector()) { return 'sp'; }
    if (typeof window.GlideModal === 'function') { return 'classic'; }
    if (typeof document !== 'undefined' && document.body) {
      return window.location && /^\/now\//.test(window.location.pathname) ? 'workspace' : 'overlay';
    }
    return 'basic';
  }

  function escapeHtml(text) {
    return String(text === undefined || text === null ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function escapeAll(data) {
    var out = {};
    for (var k in data) { if (Object.prototype.hasOwnProperty.call(data, k)) { out[k] = escapeHtml(data[k]); } }
    return out;
  }

  // Replace {placeholders} with values from opts.data
  function fillTemplate(text, data) {
    if (!data) { return String(text); }
    return String(text).replace(/\{(\w+)\}/g, function (match, key) {
      if (!Object.prototype.hasOwnProperty.call(data, key)) { return match; }
      return data[key] === null || data[key] === undefined ? '' : data[key];
    });
  }

  // Message HTML can hold values typed by users, for example <a href="{link}">. Escaping them is not enough
  // there, so everything that could run code is removed. (spModal does the same in Service Portal.)
  var UNSAFE_TAGS = 'script,style,iframe,frame,object,embed,applet,base,link,meta,svg,math,template,noscript,' +
    'form,input,button,textarea,select,xmp,noembed,noframes,plaintext';
  var URL_ATTRIBUTES = /^(href|src|srcset|action|formaction|xlink:href|poster|background|data|ping)$/i;

  // javascript: and friends, also when written with tabs, line breaks or spaces in between
  function isCodeUrl(url) {
    return /^(javascript|data|vbscript):/i.test(String(url).replace(/[\u0000-\u0020]/g, ''));
  }

  function cleanHtml(html) {
    if (!window.DOMParser) { return escapeHtml(html); }
    var body = new window.DOMParser().parseFromString('<!DOCTYPE html><body>' + html, 'text/html').body; // nothing runs in here
    Array.prototype.forEach.call(body.querySelectorAll(UNSAFE_TAGS), function (el) {
      if (el.parentNode) { el.parentNode.removeChild(el); }
    });
    Array.prototype.forEach.call(body.querySelectorAll('*'), function (el) {
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        var image = el.nodeName === 'IMG' && a.name === 'src' && /^\s*data:image\//i.test(a.value);
        if (/^on/i.test(a.name) || a.name === 'srcdoc' || (URL_ATTRIBUTES.test(a.name) && isCodeUrl(a.value) && !image)) {
          el.removeAttribute(a.name);
        }
      });
    });
    return body.innerHTML;
  }

  /* ---------------------------------------------------------------- */
  /* Look and feel                                                     */
  /* ---------------------------------------------------------------- */
  // Effective look = DEFAULTS, then the instance's own theme (matchTheme), then SPPopup.config() values.
  var DEFAULTS = {
    matchTheme: true,        // pick up the company theme of the portal / classic UI / workspace
    theme: 'host',           // 'host' (dark if the page is dark) | 'light' | 'dark' | 'auto' (operating system)
    primaryColor: '#4f46e5', // primary buttons, focus rings
    radius: 16,              // corner radius of the pop-up in px
    buttonRadius: 10,        // corner radius of buttons and inputs in px
    font: 'Inter, "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", Arial, sans-serif'
  };
  var USER_SETTINGS = {};    // what SPPopup.config() set explicitly
  var HOST_THEME = null;     // detected once per page

  function settings() {
    var s = extend({}, DEFAULTS);
    var match = USER_SETTINGS.matchTheme !== undefined ? USER_SETTINGS.matchTheme : DEFAULTS.matchTheme;
    if (match) { extend(s, hostTheme()); }
    return extend(s, USER_SETTINGS);
  }

  /* --- reading the instance's theme ------------------------------- */
  // Accepts '#0080a3', 'rgb(0, 128, 163)', 'rgba(...)' or a Next Experience triplet '0,128,163'.
  // Returns [r, g, b] or null (also null for fully transparent colors).
  function parseColor(v) {
    if (!v) { return null; }
    v = String(v).trim();
    var m;
    if (v.charAt(0) === '#') {
      var h = v.slice(1);
      if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
      if (!/^[0-9a-f]{6}$/i.test(h)) { return null; }
      var n = parseInt(h, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    if ((m = v.match(/^rgba?\(([^)]+)\)$/i))) {
      var parts = m[1].split(/[\s,\/]+/).filter(Boolean);
      if (parts.length > 3 && parseFloat(parts[3]) === 0) { return null; }
      return [parseFloat(parts[0]), parseFloat(parts[1]), parseFloat(parts[2])];
    }
    if ((m = v.match(/^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/))) {
      return [+m[1], +m[2], +m[3]];
    }
    return null;
  }
  function toHex(rgb) {
    return '#' + rgb.map(function (x) { var h = Math.round(x).toString(16); return h.length === 1 ? '0' + h : h; }).join('');
  }
  function luminance(rgb) {
    var c = rgb.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  // A color is usable as a brand color if it is not (near) white/black/grey
  function isBrandColor(rgb) {
    if (!rgb) { return false; }
    var max = Math.max.apply(null, rgb), min = Math.min.apply(null, rgb);
    var lum = luminance(rgb);
    return lum < 0.9 && (max - min > 18 || lum < 0.25);
  }

  // Styles of a hidden Bootstrap primary button: that is how the portal / classic theme styles actions
  function probePrimaryButton() {
    try {
      var b = document.createElement('button');
      b.className = 'btn btn-primary';
      b.type = 'button';
      b.textContent = 'x';
      b.setAttribute('aria-hidden', 'true');
      b.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;transition:none;animation:none';
      document.body.appendChild(b);
      var cs = window.getComputedStyle(b);
      var out = { bg: parseColor(cs.backgroundColor), radius: parseFloat(cs.borderTopLeftRadius), font: cs.fontFamily };
      b.parentNode.removeChild(b);
      return out;
    } catch (e) {
      return {};
    }
  }

  /**
   * Detects the company theme of the page:
   *   - Service Portal / Employee Center: the portal theme (Bootstrap .btn-primary, page font and background)
   *   - classic UI and workspaces: the Next Experience theme variables (--now-...), then .btn-primary
   * Returns only what it could detect.
   */
  function hostTheme() {
    if (HOST_THEME) { return HOST_THEME; }
    if (typeof document === 'undefined' || !document.body || !window.getComputedStyle) { return {}; } // try again later
    var t = {};
    try {
      var ui = detectUI();
      var root = window.getComputedStyle(document.documentElement);
      var body = window.getComputedStyle(document.body);
      var nowVar = function (name) { return root.getPropertyValue(name).trim(); };
      var btn = probePrimaryButton();

      var primary = null, radius = NaN, font = '', bg = null;
      if (ui === 'sp') {
        // Portal themes are compiled SCSS: the platform --now-* variables don't reflect them
        primary = btn.bg;
        radius = btn.radius;
        font = body.fontFamily || btn.font;
        bg = parseColor(body.backgroundColor);
      } else {
        primary = parseColor(nowVar('--now-actionable--primary--background-color')) ||
                  parseColor(nowVar('--now-color--primary-1')) || btn.bg;
        radius = parseFloat(nowVar('--now-button--border-radius') || nowVar('--now-actionable--border-radius'));
        if (isNaN(radius)) { radius = btn.radius; }
        font = nowVar('--now-font-family') || body.fontFamily;
        bg = parseColor(nowVar('--now-color_background--primary')) || parseColor(body.backgroundColor);
      }

      if (isBrandColor(primary)) { t.primaryColor = toHex(primary); }
      if (!isNaN(radius) && radius >= 0) {
        t.buttonRadius = Math.min(radius, 24);
        t.radius = Math.max(4, Math.min(24, Math.round(radius * 1.5 + 4)));
      }
      if (font) { t.font = font.indexOf('sans-serif') > -1 || font.indexOf('serif') > -1 ? font : font + ', sans-serif'; }
      if (bg) { t.hostDark = luminance(bg) < 0.25; }
      t.source = ui;
    } catch (e) { /* keep defaults */ }
    HOST_THEME = t;
    return t;
  }

  // Accent color per type (badge, callouts)
  var TYPE_COLORS = { info: '#2563eb', success: '#16a34a', warning: '#d97706', error: '#dc2626',
                      question: '#7c3aed', note: '#ca8a04', reminder: '#0d9488' };

  function isDark() {
    var s = settings();
    if (s.theme === 'dark') { return true; }
    if (s.theme === 'host') { return !!s.hostDark; }
    if (s.theme === 'auto') {
      try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
    }
    return false;
  }

  function buildMessage(type, message, opts, ui, title) {
    var t = TYPES[type] || TYPES.info;
    // html:true lets you pass your own HTML. The {placeholder} values are still escaped, because they
    // often hold text typed by users, and code (scripts, onclick, javascript: links) is removed.
    // Without html:true everything is escaped and \n becomes <br/>.
    var text = fillTemplate(message, opts.html ? escapeAll(opts.data) : opts.data);
    // Note: spModal sanitizes HTML, so use classes (not inline style="...") for styling.
    var body = opts.html ? cleanHtml(text) : escapeHtml(text).replace(/\n/g, '<br/>');
    var icon;
    if (opts.icon === false) {
      icon = '';
    } else if (ui === 'workspace' || ui === 'overlay' || ui === 'basic') {
      // No icon font is guaranteed outside the portal / classic UI: use built-in SVG icons
      icon = svgIcon(type);
    } else {
      var iconClass = ui === 'classic' ?
        (opts.classicIcon || t.classicIcon) :            // e.g. 'icon-star'
        'fa ' + (opts.icon || t.icon);                    // e.g. 'fa-rocket'
      icon = '<i class="' + iconClass + '" aria-hidden="true"></i>';
    }
    return '<div class="spp spp-' + type + (isDark() ? ' spp-dark' : '') + (icon ? '' : ' spp-no-icon') + '">' +
             (icon ? '<span class="spp-badge" aria-hidden="true">' + icon + '</span>' : '') +
             '<div class="spp-main">' +
               (title ? '<div class="spp-title">' + escapeHtml(title) + '</div>' : '') +
               '<div class="spp-body">' + body + '</div>' +
             '</div>' +
           '</div>';
  }

  // Outlined SVG icons drawn in the accent color (stroke = currentColor)
  function svgIcon(type) {
    var glyph = {
      info:     '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
      success:  '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
      warning:  '<path d="M10.3 4.2L2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4"/><path d="M12 17h.01"/>',
      error:    '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
      question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6"/><path d="M12 17h.01"/>',
      note:     '<path d="M14.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14.5 3.5V8H19"/><path d="M8.5 13h7M8.5 16.5h4.5"/>',
      reminder: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'
    }[type] || '';
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"' +
           ' stroke-linecap="round" stroke-linejoin="round" focusable="false">' + glyph + '</svg>';
  }

  function plainText(type, message, opts) {
    return fillTemplate(message, opts.data);
  }

  /**
   * Button definition:
   *   { label: 'Approve', value: 'approve', style: 'primary'|'success'|'danger'|'warning'|'info'|'default',
   *     cancel: false, action: function (result) { ... } }
   * A plain string is also accepted: 'Approve' -> { label: 'Approve', value: 'approve' }
   */
  function normalizeButtons(buttons) {
    return buttons.map(function (b, i) {
      if (typeof b === 'string') { b = { label: b }; }
      var value = b.value !== undefined ? b.value :
        String(b.label || 'button' + i).toLowerCase().replace(/\s+/g, '_');
      return {
        label: b.label || value,
        value: value,
        style: b.style || (b.primary ? 'primary' : 'default'),
        cancel: !!b.cancel,
        action: b.action
      };
    });
  }

  function toSpButton(b) {
    return {
      label: b.label,
      value: b.value,
      cancel: b.cancel,
      primary: b.style === 'primary',
      'class': 'btn-' + b.style
    };
  }

  function runAction(button, result, opts) {
    var fn = button && (button.action || (opts.actions && opts.actions[button.value]));
    if (typeof fn === 'function') {
      try { fn(result); } catch (e) { console.error('SPPopup action "' + button.value + '" failed:', e); }
    }
    if (typeof opts.onClose === 'function') {
      try { opts.onClose(result); } catch (e2) { console.error('SPPopup onClose failed:', e2); }
    }
  }

  function makeResult(button, extra) {
    var r = {
      button: button ? button.value : 'dismiss',
      label: button ? button.label : '',
      cancelled: !button || button.cancel,
      value: null,
      shared: null
    };
    r.confirmed = !r.cancelled;
    return extend(r, extra || {});
  }

  function cancelButtonOf(buttons) {
    return buttons.filter(function (x) { return x.cancel; })[0] || null;
  }

  function hexToRgb(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }

  // CSS custom properties: company theme and/or SPPopup.config()
  function variablesCss() {
    var s = settings();
    var rgb = parseColor(s.primaryColor) || parseColor(DEFAULTS.primaryColor);
    // readable text on the primary color: white or near-black, whichever has more contrast (WCAG ratio)
    var L = luminance(rgb);
    var onPrimary = (1.05 / (L + 0.05)) >= ((L + 0.05) / (luminance([16, 24, 40]) + 0.05)) ? '#ffffff' : '#101828';
    return ':root{--spp-primary:' + toHex(rgb) + ';--spp-primary-rgb:' + rgb.join(',') + ';--spp-on-primary:' + onPrimary +
           ';--spp-radius:' + s.radius + 'px;--spp-btn-radius:' + s.buttonRadius + 'px;--spp-font:' + s.font + '}';
  }

  var cssInjected = false;
  function injectCss() {
    if (cssInjected) { return; }
    cssInjected = true;

    // The pop-up "card": spModal / GlideModal content, or our own overlay dialog
    var CARD = '.modal-content:has(.spp)';
    var BTN = [CARD + ' .modal-footer .btn', '.spp-footer .btn', '.sppo-btn'];
    function sel(list, suffix) { return list.map(function (s) { return s + (suffix || ''); }).join(','); }
    var BTN_STYLES = { primary: 'var(--spp-primary)', danger: '#dc2626', success: '#16a34a', warning: '#d97706', info: '#0284c7' };
    var BTN_TEXT = { primary: 'var(--spp-on-primary)' };

    var css = [
      // (the theme variables live in their own style tag, see applySettings)
      // --- colors (light by default, .spp-dark for the dark theme)
      CARD + ',.sppo-dialog{--spp-bg:#ffffff;--spp-fg:#101828;--spp-muted:#475467;--spp-border:rgba(16,24,40,.08);' +
        '--spp-btn-border:#d0d5dd;--spp-btn-hover:#f9fafb;--spp-input-bg:#ffffff}',
      '.modal-content:has(.spp-dark),.sppo-dialog.spp-dark{--spp-bg:#161b26;--spp-fg:#f5f5f6;--spp-muted:#94969c;' +
        '--spp-border:rgba(255,255,255,.08);--spp-btn-border:#333741;--spp-btn-hover:#1f242f;--spp-input-bg:#0c111d}',
      // --- accent per type (badge + callouts)
      Object.keys(TYPE_COLORS).map(function (k) {
        return '.spp-' + k + '{--spp-accent:' + TYPE_COLORS[k] + ';--spp-accent-rgb:' + hexToRgb(TYPE_COLORS[k]) + '}';
      }).join(''),

      // --- the card
      CARD + ',.sppo-dialog{background:var(--spp-bg);color:var(--spp-fg);border:1px solid var(--spp-border);' +
        'border-radius:var(--spp-radius);overflow:hidden;font-family:var(--spp-font);' +
        'box-shadow:0 24px 48px -12px rgba(16,24,40,.25),0 0 0 1px rgba(16,24,40,.02);' +
        'animation:spp-pop .22s cubic-bezier(.16,1,.3,1)}',
      CARD + ' .modal-header{display:none}',  // our own title is in the body
      CARD + ' .modal-body,.sppo-content{padding:24px 24px 8px}',
      CARD + ' .modal-footer,.spp-classic .spp-footer,.sppo-footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px;' +
        'padding:20px 24px 24px;margin:0;border:0;background:transparent}',
      '.spp-classic .spp-footer{padding:20px 0 8px}',
      '@keyframes spp-pop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}',
      '@keyframes spp-fade{from{opacity:0}to{opacity:1}}',
      '@media (prefers-reduced-motion:reduce){' + CARD + ',.sppo-dialog,.sppo-backdrop{animation:none}}',

      // --- content: badge + title + message
      '.spp{display:flex;align-items:flex-start;gap:16px;font-family:var(--spp-font);color:var(--spp-fg);text-align:left}',
      '.spp-badge{flex:0 0 auto;width:48px;height:48px;margin:4px;border-radius:50%;display:flex;align-items:center;justify-content:center;' +
        'color:var(--spp-accent);background:rgba(var(--spp-accent-rgb),.12);box-shadow:0 0 0 8px rgba(var(--spp-accent-rgb),.06)}',
      '.spp-badge i{font-size:22px;line-height:1}.spp-badge svg{display:block}',
      '.spp-main{flex:1 1 auto;min-width:0;padding-top:4px}',
      '.spp-title{font-size:18px;font-weight:600;line-height:28px;letter-spacing:-.01em;color:var(--spp-fg);margin:0 0 4px}',
      '.spp-body{font-size:14px;line-height:22px;color:var(--spp-muted);word-break:break-word}',
      '.spp-body a{color:var(--spp-primary)}',
      '.spp-note .spp-body,.spp-reminder .spp-body{margin-top:8px;padding:12px 14px;border-radius:calc(var(--spp-btn-radius) + 2px);color:var(--spp-fg);' +
        'background:rgba(var(--spp-accent-rgb),.08);border:1px solid rgba(var(--spp-accent-rgb),.18)}',
      '.spp-no-icon .spp-main{padding-top:0}',

      // --- buttons
      sel(BTN) + '{display:inline-flex;align-items:center;justify-content:center;min-width:96px;height:40px;padding:0 18px;margin:0;' +
        'border-radius:var(--spp-btn-radius);border:1px solid var(--spp-btn-border);background:var(--spp-bg);color:var(--spp-fg);' +
        'font:600 14px/20px var(--spp-font);text-shadow:none;box-shadow:0 1px 2px rgba(16,24,40,.05);cursor:pointer;' +
        'transition:background-color .15s,box-shadow .15s,transform .05s,filter .15s}',
      sel(BTN, ':hover') + '{background:var(--spp-btn-hover);color:var(--spp-fg);border-color:var(--spp-btn-border)}',
      sel(BTN, ':active') + '{transform:translateY(1px)}',
      sel(BTN, ':focus') + '{outline:none}',
      sel(BTN, ':focus-visible') + '{outline:none;box-shadow:0 1px 2px rgba(16,24,40,.05),0 0 0 4px rgba(var(--spp-primary-rgb),.24)}'
    ];
    // colored buttons (spModal also adds btn-default to every button, so every state is re-asserted)
    Object.keys(BTN_STYLES).forEach(function (name) {
      var list = [CARD + ' .modal-footer .btn.btn-' + name, '.spp-footer .btn.btn-' + name, '.sppo-btn.sppo-btn-' + name];
      css.push(sel(list) + ',' + sel(list, ':hover') + ',' + sel(list, ':focus') + ',' + sel(list, ':active') +
               '{background:' + BTN_STYLES[name] + ';border-color:transparent;color:' + (BTN_TEXT[name] || '#fff') + '}');
      css.push(sel(list, ':hover') + '{filter:brightness(.92)}');
    });
    css = css.concat([
      // --- inputs (prompt)
      CARD + ' .modal-body input.form-control,.spp-classic .spp-input,.sppo-input{display:block;width:100%;box-sizing:border-box;height:44px;' +
        'margin-top:16px;padding:10px 14px;border-radius:var(--spp-btn-radius);border:1px solid var(--spp-btn-border);background:var(--spp-input-bg);' +
        'color:var(--spp-fg);font:400 15px/24px var(--spp-font);box-shadow:0 1px 2px rgba(16,24,40,.05);transition:border-color .15s,box-shadow .15s}',
      CARD + ' .modal-body input.form-control:focus,.spp-classic .spp-input:focus,.sppo-input:focus{outline:none;' +
        'border-color:var(--spp-primary);box-shadow:0 0 0 4px rgba(var(--spp-primary-rgb),.16)}',
      // line the input up with the text column (badge 48px + margins 8px + gap 16px)
      '.spp:not(.spp-no-icon)+.spp-input-wrap,.spp:not(.spp-no-icon)+.sppo-input-wrap{margin-left:72px}',
      '.modal-content:has(.spp:not(.spp-no-icon)) .modal-body input.form-control{margin-left:72px;width:calc(100% - 72px)}',
      '.spp-classic textarea.spp-input,textarea.sppo-input{height:auto;min-height:92px;resize:vertical}',
      '.spp-input-label{display:block;margin:16px 0 -8px;font:600 14px/20px var(--spp-font);color:var(--spp-fg);text-align:left}',
      '.spp-input-error,.sppo-error{display:none;color:#dc2626;font-size:13px;margin-top:6px}',
      '.spp-invalid .spp-input-error,.sppo-invalid .sppo-error{display:block}',
      '.spp-invalid .spp-input,.sppo-invalid .sppo-input{border-color:#dc2626;box-shadow:0 0 0 4px rgba(220,38,38,.12)}',
      '.spp-hide-close .modal-header .close,.spp-hide-close .modal-header .btn-icon,.spp-hide-close .modal-header button{display:none !important}',

      // --- backdrops: blurred
      // (:has() can't be nested, so match the .spp element directly)
      'body:has(.modal-content .spp) .modal-backdrop{background:rgb(12,17,29);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}',
      'body:has(.modal-content .spp) .modal-backdrop.in{opacity:.6}',
      '.sppo-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;display:flex;align-items:flex-start;justify-content:center;' +
        'padding:12vh 16px 16px;box-sizing:border-box;overflow:auto;background:rgba(12,17,29,.55);' +
        'backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:spp-fade .18s ease-out}',
      '.sppo-dialog{position:relative;width:520px;max-width:100%;text-align:left}',
      '.sppo-sm{width:400px}.sppo-lg{width:800px}',
      '.sppo-close{position:absolute;top:14px;right:14px;width:36px;height:36px;border:0;border-radius:var(--spp-btn-radius);background:transparent;' +
        'color:var(--spp-muted);font-size:22px;line-height:1;cursor:pointer}',
      '.sppo-close:hover{background:var(--spp-btn-hover);color:var(--spp-fg)}',

      // --- phones: full-width stacked buttons, primary on top
      '@media (max-width:540px){' +
        CARD + ' .modal-footer,.spp-classic .spp-footer,.sppo-footer{flex-direction:column-reverse}' +
        sel(BTN) + '{width:100%}' +
        '.spp{flex-direction:column;gap:12px}.spp-main{padding-top:0}' +
        '.spp:not(.spp-no-icon)+.spp-input-wrap,.spp:not(.spp-no-icon)+.sppo-input-wrap{margin-left:0}' +
        '.modal-content:has(.spp) .modal-body input.form-control{margin-left:0;width:100%}' +
      '}'
    ]);

    var style = document.createElement('style');
    style.id = 'sp-popup-styles';
    style.appendChild(document.createTextNode(css.join('\n')));
    document.head.appendChild(style);
    applySettings();
  }

  // Re-apply the CSS variables after SPPopup.config()
  function applySettings() {
    try {
      if (!document || !document.head) { return; }
      var el = document.getElementById('sp-popup-settings');
      if (!el) {
        el = document.createElement('style');
        el.id = 'sp-popup-settings';
        document.head.appendChild(el);
      }
      el.textContent = variablesCss();
    } catch (e) { /* styling must never stop a pop-up from opening */ }
  }


  /* ---------------------------------------------------------------- */
  /* Renderers                                                         */
  /* Each takes a prepared model and returns a promise that resolves   */
  /* with { button: <normalized button or null>, value, shared }.      */
  /* ---------------------------------------------------------------- */

  // Service Portal: spModal
  function renderSp(m) {
    var inj = spInjector();
    var $q = inj.get('$q'), $timeout = inj.get('$timeout'), spModal = inj.get('spModal');

    if (m.input) {
      // spModal.prompt gives OK / Cancel and a text box; required is enforced by re-asking
      return $q(function (resolve) {
        function ask() {
          $timeout(function () {
            spModal.prompt(m.html, m.input.value || '').then(function (value) {
              if (m.input.required && !String(value || '').trim()) { ask(); return; }
              resolve({ button: m.buttons[1], value: value });
            }, function () {
              resolve({ button: m.buttons[0], value: null });
            });
          });
        }
        ask();
      });
    }

    var modalOpts = {
      title: escapeHtml(m.title),
      buttons: m.buttons.map(toSpButton),
      size: m.size,
      backdrop: m.allowDismiss ? true : 'static',
      keyboard: !!m.allowDismiss,
      // Note: spModal's noDismiss option hides the WHOLE header (title included),
      // so only the X icon is controlled here.
      showCloseIcon: !!m.allowDismiss
    };
    modalOpts.message = m.html;
    if (m.widget) {
      modalOpts.widget = m.widget;
      modalOpts.widgetInput = m.widgetInput || {};
      modalOpts.shared = m.shared || {};
    }

    return $q(function (resolve) {
      // $timeout makes sure the modal opens inside an Angular digest,
      // even when called from a catalog client script.
      $timeout(function () {
        spModal.open(modalOpts).then(function (clicked) {
          resolve({ button: findButton(m.buttons, clicked), shared: modalOpts.shared || null });
        }, function () {
          // Cancel button, X, Esc or backdrop
          resolve({ button: cancelButtonOf(m.buttons), dismissed: true, shared: modalOpts.shared || null });
        });
      });
    });
  }

  // The text box of a prompt: one line, or a larger box with its own label (m.input.multiline / label)
  function inputBox(m, id, cls) {
    var name = escapeHtml(m.input.label || m.title);
    var attrs = ' id="' + id + '_in" class="' + cls + '" aria-label="' + name + '"' + (m.input.required ? ' aria-required="true"' : '');
    return (m.input.label ? '<label class="spp-input-label" for="' + id + '_in">' + name + (m.input.required ? ' *' : '') + '</label>' : '') +
      (m.input.multiline ? '<textarea rows="3"' + attrs + '></textarea>' : '<input type="text"' + attrs + '/>');
  }

  // Classic UI: GlideModal with our own body and footer
  var modalSeq = 0;
  var openModals = []; // ids, the last one is on top
  function renderClassic(m) {
    return new Promise(function (resolve) {
      if (m.widget) {
        console.warn('SPPopup: widget pop-ups only work in Service Portal.');
        resolve({ button: null });
        return;
      }
      var id = 'spp_modal_' + (++modalSeq) + '_' + new Date().getTime();
      var gm = new window.GlideModal(id, false, MODAL_WIDTHS[m.size] || MODAL_WIDTHS.md);
      gm.setTitle(escapeHtml(m.title));
      if (!m.allowDismiss && typeof gm.setBackdropStatic === 'function') { gm.setBackdropStatic(true); }

      // Like alert(): Esc must not close the pop-up unless allowDismiss is set.
      // GlideModal closes on Esc by itself, so swallow the key while this pop-up is open.
      function blockEsc(e) {
        if (e.key === 'Escape' || e.keyCode === 27) { e.stopImmediatePropagation(); e.preventDefault(); }
      }
      if (!m.allowDismiss) { window.addEventListener('keydown', blockEsc, true); }

      // Tab stays inside the pop-up, so the form behind it can't be used with the keyboard
      function trapTab(e) {
        if ((e.key !== 'Tab' && e.keyCode !== 9) || openModals[openModals.length - 1] !== id) { return; }
        var box = document.getElementById(id + '_c');
        if (!box) { return; }
        var modal = box.closest('.modal') || box;
        var active = document.activeElement;
        var other = active && active.closest ? active.closest('.modal') : null;
        if (other && other !== modal && !other.querySelector('.spp-classic')) { return; } // a dialog of ServiceNow on top of ours
        var all = Array.prototype.filter.call(modal.querySelectorAll('a[href], button, input, select, textarea'), function (el) {
          return !el.disabled && el.getClientRects().length > 0;
        });
        if (!all.length) { return; }
        var at = all.indexOf(active);
        var next = at === -1 ? (e.shiftKey ? all.length - 1 : 0) : (at + (e.shiftKey ? -1 : 1) + all.length) % all.length;
        e.preventDefault();
        e.stopImmediatePropagation();
        all[next].focus();
      }
      window.addEventListener('keydown', trapTab, true);
      openModals.push(id);

      function cleanup() {
        window.removeEventListener('keydown', blockEsc, true);
        window.removeEventListener('keydown', trapTab, true);
        openModals = openModals.filter(function (x) { return x !== id; });
      }

      var done = false;
      function finish(button, value) {
        if (done) { return; }
        done = true;
        cleanup();
        try { gm.destroy(); } catch (e) { /* already closed */ }
        resolve({ button: button, value: value === undefined ? null : value, dismissed: !button });
      }

      var buttonsHtml = m.buttons.map(function (b, i) {
        return '<button type="button" class="btn btn-' + escapeHtml(b.style) + '" data-spp-i="' + i + '">' +
               escapeHtml(b.label) + '</button>';
      }).join('');
      var inputHtml = m.input ?
        '<div class="spp-input-wrap">' + inputBox(m, id, 'form-control spp-input') +
        '<div class="spp-input-error" role="alert">Please enter a value.</div></div>' : '';
      gm.renderWithContent('<div class="spp-classic" id="' + id + '_c">' + m.html + inputHtml +
                           '<div class="spp-footer">' + buttonsHtml + '</div></div>');

      // X / Esc / programmatic close -> treat like the cancel button
      if (typeof gm.on === 'function') {
        try { gm.on('beforeclose', function () { if (!done) { done = true; cleanup(); resolve({ button: cancelButtonOf(m.buttons), value: null, dismissed: true }); } }); } catch (e) { /* older releases */ }
      }

      var tries = 0;
      (function wire() {
        var box = document.getElementById(id + '_c');
        if (!box) { if (++tries < 100) { setTimeout(wire, 20); } return; }

        var modalEl = box.closest ? box.closest('.modal') : null;
        if (modalEl && !m.allowDismiss) { modalEl.classList.add('spp-hide-close'); }
        var dialogEl = box.closest ? box.closest('[role="dialog"]') : null;
        if (dialogEl) { dialogEl.setAttribute('aria-modal', 'true'); }

        var input = box.querySelector('.spp-input');
        if (input) { input.value = m.input.value || ''; }

        function primaryIndex() {
          for (var i = 0; i < m.buttons.length; i++) { if (m.buttons[i].style === 'primary' && !m.buttons[i].cancel) { return i; } }
          return m.buttons.length - 1;
        }
        function click(i) {
          var b = m.buttons[i];
          var value = input ? input.value : null;
          if (input && !b.cancel && m.input.required && !String(value).trim()) {
            input.parentNode.classList.add('spp-invalid');
            input.focus();
            return;
          }
          finish(b, b.cancel ? null : value);
        }

        Array.prototype.forEach.call(box.querySelectorAll('[data-spp-i]'), function (el) {
          el.addEventListener('click', function () { click(parseInt(el.getAttribute('data-spp-i'), 10)); });
        });
        if (input) {
          input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && (!m.input.multiline || e.ctrlKey || e.metaKey)) { e.preventDefault(); click(primaryIndex()); }
          });
          input.addEventListener('input', function () { input.parentNode.classList.remove('spp-invalid'); });
          input.focus();
        } else {
          var p = box.querySelector('[data-spp-i="' + primaryIndex() + '"]');
          if (p) { p.focus(); }
        }
      })();
    });
  }

  // Workspaces and any other page: SPPopup's own modal overlay
  var overlaySeq = 0;
  function renderOverlay(m) {
    return new Promise(function (resolve) {
      if (m.widget) {
        console.warn('SPPopup: widget pop-ups only work in Service Portal.');
        resolve({ button: null });
        return;
      }
      var id = 'sppo_' + (++overlaySeq) + '_' + new Date().getTime();
      var previousFocus = document.activeElement;

      var backdrop = document.createElement('div');
      backdrop.className = 'sppo-backdrop';
      backdrop.innerHTML =
        '<div class="sppo-dialog sppo-' + escapeHtml(m.size) + (isDark() ? ' spp-dark' : '') + '" role="dialog" aria-modal="true"' +
        ' aria-label="' + escapeHtml(m.title) + '">' +
          (m.allowDismiss ? '<button type="button" class="sppo-close" aria-label="Close">&times;</button>' : '') +
          '<div class="sppo-content">' + m.html +
            (m.input ? '<div class="sppo-input-wrap">' + inputBox(m, id, 'sppo-input') +
                       '<div class="sppo-error" role="alert">Please enter a value.</div></div>' : '') +
          '</div>' +
          '<div class="sppo-footer">' + m.buttons.map(function (b, i) {
            return '<button type="button" class="sppo-btn sppo-btn-' + escapeHtml(b.style) + '" data-spp-i="' + i + '">' +
                   escapeHtml(b.label) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      document.body.appendChild(backdrop);

      var dialog = backdrop.firstChild;
      var input = dialog.querySelector('.sppo-input');
      if (input) { input.value = m.input.value || ''; }

      var done = false;
      function finish(button, value, dismissed) {
        if (done) { return; }
        done = true;
        document.removeEventListener('keydown', onKey, true);
        if (backdrop.parentNode) { backdrop.parentNode.removeChild(backdrop); }
        try { if (previousFocus && previousFocus.focus) { previousFocus.focus(); } } catch (e) { /* ignore */ }
        resolve({ button: button, value: value === undefined ? null : value, dismissed: !!dismissed });
      }
      function primaryIndex() {
        for (var i = 0; i < m.buttons.length; i++) { if (m.buttons[i].style === 'primary' && !m.buttons[i].cancel) { return i; } }
        return m.buttons.length - 1;
      }
      function click(i) {
        var b = m.buttons[i];
        var value = input ? input.value : null;
        if (input && !b.cancel && m.input.required && !String(value).trim()) {
          input.parentNode.classList.add('sppo-invalid');
          input.focus();
          return;
        }
        finish(b, b.cancel ? null : value);
      }
      function dismiss() { finish(cancelButtonOf(m.buttons), null, true); }

      // Keyboard: Esc only closes with allowDismiss; Tab stays inside the dialog; Enter in the input = primary
      function onKey(e) {
        var all = document.querySelectorAll('.sppo-backdrop');
        if (all.length && all[all.length - 1] !== backdrop) { return; } // another pop-up is on top of this one
        if (e.key === 'Escape' || e.keyCode === 27) {
          e.stopImmediatePropagation();
          e.preventDefault();
          if (m.allowDismiss) { dismiss(); }
          return;
        }
        if (e.key === 'Tab') {
          var f = dialog.querySelectorAll('a[href], button, input, textarea');
          if (!f.length) { return; }
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          else if (!dialog.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        }
      }
      document.addEventListener('keydown', onKey, true);

      Array.prototype.forEach.call(dialog.querySelectorAll('[data-spp-i]'), function (el) {
        el.addEventListener('click', function () { click(parseInt(el.getAttribute('data-spp-i'), 10)); });
      });
      var closeBtn = dialog.querySelector('.sppo-close');
      if (closeBtn) { closeBtn.addEventListener('click', dismiss); }
      backdrop.addEventListener('mousedown', function (e) {
        if (e.target === backdrop && m.allowDismiss) { dismiss(); }
      });
      if (input) {
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && (!m.input.multiline || e.ctrlKey || e.metaKey)) { e.preventDefault(); click(primaryIndex()); }
        });
        input.addEventListener('input', function () { input.parentNode.classList.remove('sppo-invalid'); });
        input.focus();
      } else {
        var p = dialog.querySelector('[data-spp-i="' + primaryIndex() + '"]');
        if (p) { p.focus(); }
      }
    });
  }

  // Fallback: plain browser dialogs (no styling, max 2 choices)
  function renderBasic(m) {
    return new Promise(function (resolve) {
      var text = (m.title ? m.title + '\n\n' : '') + m.text;
      if (m.input) {
        var v = window.prompt(text, m.input.value || '');
        resolve({ button: v === null ? m.buttons[0] : m.buttons[1], value: v });
        return;
      }
      if (m.buttons.length === 1) { window.alert(text); resolve({ button: m.buttons[0] }); return; }
      var cancel = cancelButtonOf(m.buttons);
      var ok = m.buttons.filter(function (b) { return !b.cancel; })[0];
      resolve({ button: window.confirm(text) ? ok : cancel });
    });
  }

  var RENDERERS = { sp: renderSp, classic: renderClassic, workspace: renderOverlay, overlay: renderOverlay, basic: renderBasic };

  /* ---------------------------------------------------------------- */
  /* Core: open any pop-up                                             */
  /* ---------------------------------------------------------------- */
  /**
   * opts:
   *   type        'info'|'success'|'warning'|'error'|'question'|'note'|'reminder'   (default 'info')
   *   title       header text (default depends on type)
   *   message     body text; supports {placeholders} filled from opts.data
   *   data        values for {placeholders}; always shown as text, never as HTML
   *   html        true = message is HTML; scripts, event handlers and form fields are removed
   *   icon        Font Awesome class to override the icon (portal), or false for none
   *   classicIcon ServiceNow icon class to override the icon in the classic UI (e.g. 'icon-star')
   *   buttons     array of button definitions (see normalizeButtons)
   *   actions     map of button value -> function(result), an alternative to button.action
   *   onClose     function(result) called after any button
   *   size        'sm'|'md'|'lg'
   *   allowDismiss  true = allow closing with X / Esc / clicking outside (default false, like alert())
   *   widget, widgetInput, shared  embed a widget instead of a message (Service Portal only)
   */
  function open(opts) {
    opts = opts || {};
    var type = TYPES[opts.type] ? opts.type : 'info';
    var buttons = normalizeButtons(opts.buttons && opts.buttons.length ?
      opts.buttons : [{ label: 'OK', value: 'ok', style: 'primary' }]);
    injectCss();

    var ui = detectUI();
    // spModal can't say which button was clicked when it has a text box: use our own overlay for those
    var inPortal = ui === 'sp';
    if (inPortal && opts._input && opts._input.multiline) { ui = 'overlay'; }
    var title = fillTemplate(opts.title || TYPES[type].title, opts.data);
    var model = {
      type: type,
      title: title,
      // Widget pop-ups get the same title block (no icon) above the embedded widget
      html: opts.widget ? buildMessage(type, '', extend({}, opts, { icon: false, html: true }), ui, title) :
                          buildMessage(type, opts.message || '', opts, ui, title),
      text: plainText(type, opts.message || '', opts),
      buttons: buttons,
      size: opts.size || 'md',
      allowDismiss: !!opts.allowDismiss,
      input: opts._input || null,
      widget: opts.widget,
      widgetInput: opts.widgetInput,
      shared: opts.shared
    };

    return RENDERERS[ui](model).then(function (out) {
      var b = out.button;
      var result = makeResult(b, {
        value: out.value === undefined ? null : out.value,
        shared: out.shared || null
      });
      if (out.dismissed) { result.cancelled = true; result.confirmed = false; }
      runAction(b, result, opts);
      if (inPortal && ui !== 'sp') {
        // The overlay runs outside Angular: let the portal notice what the action changed on the form
        safe(function () { spInjector().get('$rootScope').$evalAsync(); }, 'portal refresh');
      }
      return result;
    });
  }

  function findButton(buttons, clicked) {
    if (!clicked) { return null; }
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].value === clicked.value && buttons[i].label === clicked.label) { return buttons[i]; }
    }
    return null;
  }

  // Display text of a choice value. Service Portal: the field's choice list or getDisplayValue.
  // Classic UI: the <option> element. Falls back to the value itself.
  function choiceLabel(g_form, field, value) {
    if (!g_form || !field) { return value; }
    try {
      var f = typeof g_form.getField === 'function' ? g_form.getField(field) : null;
      var choices = f && f.choices;
      if (choices) {
        for (var i = 0; i < choices.length; i++) {
          if (String(choices[i].value) === value) { return choices[i].label; }
        }
      }
    } catch (e) { /* fall through */ }
    try {
      // Workspaces: getOptions(field) lists the choices
      if (typeof g_form.getOptions === 'function') {
        var opts = g_form.getOptions(field);
        if (opts && opts.length) {
          for (var j = 0; j < opts.length; j++) {
            var o = opts[j];
            if (o && String(o.value) === value) {
              var text = o.label || o.displayValue || o.text;
              if (text) { return text; }
            }
          }
        }
      }
    } catch (e4) { /* fall through */ }
    try {
      if (typeof g_form.getOption === 'function') {
        var opt = g_form.getOption(field, value);
        if (opt && opt.text) { return opt.text; }
      }
    } catch (e2) { /* fall through */ }
    try {
      if (typeof g_form.getDisplayValue === 'function') {
        var dv = g_form.getDisplayValue(field);
        if (dv && typeof dv === 'string') { return dv; }
      }
    } catch (e3) { /* fall through */ }
    return value;
  }

  // Merge simple (message, options) calls into one options object
  function withDefaults(type, message, opts, defaults) {
    return extend({}, defaults || {}, opts || {}, { type: (opts && opts.type) || type, message: message });
  }

  /* ---------------------------------------------------------------- */
  /* Popup Rules (the "SPPopup Rules" app)                              */
  /* ---------------------------------------------------------------- */
  // A Popup Rule record is turned into a client script that calls SPPopup.runRule(rule, ctx).
  // rule (built by the app's generator):
  //   id, name, event ('onLoad'|'onChange'|'onSubmit'), field, values [..], frequency ('every'|'once_form'|'once_session'),
  //   reverse, server (true = ask the server: condition builder / server script), ajax (script include name),
  //   sendFields [..], popup { type, title, message, size, allowDismiss },
  //   fieldActions [{ field, mandatory, readOnly, visible ('true'|'false'|'ignore'), clear, value }],
  //   buttons [{ label, style, action, field, value, url, newTab, script(g_form, SPPopup, result, ctx) }],
  //   reply { label, required, field, text, append } = ask for a typed reply and save it in a field,
  //   condition(g_form, ctx) -> boolean, beforeShow(g_form, popup, ctx) -> false to skip
  var RULE_STATE = { shown: {}, confirmed: {}, reverted: {}, latest: {}, pending: {}, last: {},
    resent: {} }; // all per rule and form, resent per form
  var CONFIRM_MS = 15000; // a confirmed onSubmit rule lets the next submits of that form through for this long
  var RESEND_MS = 5000;   // a submit this soon after our own one belongs to the same save
  var REVERT_MS = 3000;   // how long to wait for the onChange that a revert causes
  var PENDING_MS = 10000; // ignore further submits for this long while the server is deciding

  function safe(fn, label) {
    try { return fn(); } catch (e) { console.error('SPPopup rule: ' + label + ' failed:', e); return undefined; }
  }

  function formKey(g_form) {
    return safe(function () {
      return (g_form.getTableName ? g_form.getTableName() : '') + ':' + (g_form.getUniqueValue ? g_form.getUniqueValue() : '');
    }, 'formKey') || '';
  }

  function stateKey(rule, g_form) { return rule.id + '|' + formKey(g_form); }

  function getValue(g_form, field) {
    var v = safe(function () { return g_form.getValue(field); }, 'getValue(' + field + ')');
    return v === undefined || v === null ? '' : String(v);
  }

  // Display text of a field: choice label, reference display value, or the value
  function displayText(g_form, field) {
    var v = getValue(g_form, field);
    var box = safe(function () { return typeof g_form.getDisplayBox === 'function' ? g_form.getDisplayBox(field) : null; }, 'getDisplayBox');
    if (box && box.value) { return String(box.value); }
    var label = choiceLabel(g_form, field, v);
    return label === undefined || label === null ? '' : String(label);
  }

  function alreadyShown(rule, g_form) {
    if (rule.frequency === 'once_form') { return !!RULE_STATE.shown[rule.id + '|' + formKey(g_form)]; }
    if (rule.frequency === 'once_session') {
      return !!safe(function () { return window.sessionStorage.getItem('spp_rule_' + rule.id); }, 'sessionStorage');
    }
    return false;
  }

  function markShown(rule, g_form) {
    RULE_STATE.shown[rule.id + '|' + formKey(g_form)] = true;
    if (rule.frequency === 'once_session') {
      safe(function () { window.sessionStorage.setItem('spp_rule_' + rule.id, '1'); }, 'sessionStorage');
    }
  }

  function valuesMatch(rule, ctx) {
    if (!rule.values || !rule.values.length) { return true; }
    var v = ctx.event === 'onChange' ? String(ctx.newValue === undefined || ctx.newValue === null ? '' : ctx.newValue) :
                                       getValue(ctx.g_form, rule.field);
    for (var i = 0; i < rule.values.length; i++) {
      var want = String(rule.values[i]);
      if (want === v || (want === '*' && v !== '')) { return true; }
    }
    return false;
  }

  // Ask the server (condition builder, server script). cb({ match, popup })
  function serverCheck(rule, ctx, cb) {
    if (!rule.server) { cb({ match: true }); return; }
    var GA = ctx.GlideAjax || window.GlideAjax;
    if (typeof GA !== 'function') {
      console.warn('SPPopup rule "' + rule.name + '": GlideAjax is not available here, so the rule is skipped.');
      cb({ match: false });
      return;
    }
    var g_form = ctx.g_form;
    var values = {};
    // Only fields that are on the form: for the others the server uses the saved record
    (rule.sendFields || []).forEach(function (f) {
      var onForm = safe(function () { return typeof g_form.hasField === 'function' ? g_form.hasField(f) : true; }, 'hasField');
      if (onForm !== false) { values[f] = getValue(g_form, f); }
    });
    if (ctx.event === 'onChange' && rule.field) { values[rule.field] = ctx.newValue === undefined || ctx.newValue === null ? '' : String(ctx.newValue); }
    var ga = new GA(rule.ajax);
    ga.addParam('sysparm_name', 'evaluate');
    ga.addParam('sysparm_rule', rule.id);
    ga.addParam('sysparm_table', safe(function () { return g_form.getTableName(); }, 'getTableName') || '');
    ga.addParam('sysparm_record', safe(function () { return g_form.getUniqueValue(); }, 'getUniqueValue') || '');
    ga.addParam('sysparm_values', JSON.stringify(values));
    var answered = false;
    function reply(r) { if (!answered) { answered = true; cb(r); } }
    // Without this a failed request would hold an onSubmit form forever
    if (typeof ga.setErrorCallback === 'function') {
      safe(function () {
        ga.setErrorCallback(function () {
          console.warn('SPPopup rule "' + rule.name + '": the server check failed, so the rule is skipped.');
          reply({ match: false });
        });
      }, 'setErrorCallback');
    }
    ga.getXMLAnswer(function (answer) {
      var out = safe(function () { return JSON.parse(answer || '{}'); }, 'parse server answer') || {};
      reply({ match: !!out.match, popup: out.popup || null });
    });
  }

  function applyFieldActions(rule, g_form, conditionTrue) {
    var list = rule.fieldActions || [];
    if (!list.length || (!conditionTrue && !rule.reverse)) { return; }
    list.forEach(function (a) {
      var f = a.field;
      if (!f) { return; }
      function flag(v) { return conditionTrue ? v === 'true' : v !== 'true'; }
      function set(kind, v) {
        if (v !== 'true' && v !== 'false') { return; }
        safe(function () {
          if (kind === 'mandatory') { g_form.setMandatory(f, flag(v)); }
          if (kind === 'readOnly') { g_form.setReadOnly(f, flag(v)); }
          if (kind === 'visible') { g_form.setDisplay(f, flag(v)); }
        }, kind + ' ' + f);
      }
      set('readOnly', a.readOnly);
      // A mandatory empty field can't be hidden: drop mandatory first when it goes away
      if (flag(a.mandatory) === false) { set('mandatory', a.mandatory); set('visible', a.visible); } else { set('visible', a.visible); set('mandatory', a.mandatory); }
      if (conditionTrue && a.clear) { safe(function () { g_form.clearValue(f); }, 'clearValue ' + f); }
      if (conditionTrue && a.value !== undefined && a.value !== null && a.value !== '') {
        safe(function () { g_form.setValue(f, a.value); }, 'setValue ' + f);
      }
    });
  }

  function resubmit(ctx) {
    var g_form = ctx.g_form;
    RULE_STATE.resent[formKey(g_form)] = Date.now();
    if (ctx.actionName && detectUI() !== 'sp') { g_form.submit(ctx.actionName); } else { g_form.submit(); }
  }

  // The form values a rule looks at (a script condition can look at more, those are not known here)
  function checkedValues(rule, g_form) {
    return JSON.stringify((rule.sendFields || []).concat(rule.field || []).map(function (f) { return getValue(g_form, f); }));
  }

  // The rule was answered, or had nothing to say: let the save through
  function confirmRule(rule, g_form) {
    RULE_STATE.confirmed[stateKey(rule, g_form)] = { at: Date.now(), values: checkedValues(rule, g_form) };
  }

  function isConfirmed(rule, g_form) {
    var ok = RULE_STATE.confirmed[stateKey(rule, g_form)];
    if (!ok || Date.now() - ok.at >= CONFIRM_MS) { return false; }
    // Other values: check again. But not when this submit is our own: a script that changes a field
    // on every submit would send the form round in circles.
    return ok.values === checkedValues(rule, g_form) ||
      Date.now() - (RULE_STATE.resent[formKey(g_form)] || 0) < RESEND_MS;
  }

  // The save was stopped and the user is back on the form: the next save starts from the beginning
  function forgetConfirmed(g_form) {
    var end = '|' + formKey(g_form);
    Object.keys(RULE_STATE.confirmed).forEach(function (key) {
      if (key.slice(-end.length) === end) { delete RULE_STATE.confirmed[key]; }
    });
  }

  function openUrl(b) {
    var url = String(b.url || '');
    // Links only: javascript: and data: URLs would run code (that is what "Run a script" is for)
    if (!url || isCodeUrl(url)) { return; }
    safe(function () {
      // noopener: the opened site must not be able to redirect the ServiceNow tab
      if (b.newTab) { window.open(url, '_blank', 'noopener'); } else { window.open(url, '_self'); }
    }, 'open_url');
  }

  function doButton(rule, ctx, b, result) {
    var g_form = ctx.g_form;
    var f = b.field;
    switch (b.action) {
      case 'set_value':
        safe(function () {
          g_form.setValue(f, rule.reply ? fillTemplate(b.value || '', { reply: replyOf(result) }) : b.value || '');
        }, 'set_value');
        break;
      case 'clear_value':   safe(function () { g_form.clearValue(f); }, 'clear_value'); break;
      case 'revert_value':
        if (ctx.event === 'onChange' && rule.field) {
          var old = ctx.oldValue === undefined || ctx.oldValue === null ? '' : ctx.oldValue;
          // The revert fires onChange again: don't pop up for it
          RULE_STATE.reverted[stateKey(rule, g_form)] = { value: String(old), at: Date.now() };
          safe(function () { g_form.setValue(rule.field, old); }, 'revert_value');
        }
        break;
      case 'set_mandatory':     safe(function () { g_form.setMandatory(f, true); }, 'set_mandatory'); break;
      case 'set_not_mandatory': safe(function () { g_form.setMandatory(f, false); }, 'set_not_mandatory'); break;
      case 'set_readonly':      safe(function () { g_form.setReadOnly(f, true); }, 'set_readonly'); break;
      case 'set_editable':      safe(function () { g_form.setReadOnly(f, false); }, 'set_editable'); break;
      case 'show_field':        safe(function () { g_form.setDisplay(f, true); }, 'show_field'); break;
      case 'hide_field':        safe(function () { g_form.setMandatory(f, false); g_form.setDisplay(f, false); }, 'hide_field'); break;
      case 'info_message':      safe(function () { g_form.addInfoMessage(b.value || ''); }, 'info_message'); break;
      case 'error_message':     safe(function () { g_form.addErrorMessage(b.value || ''); }, 'error_message'); break;
      case 'field_message':     safe(function () { g_form.showFieldMsg(f, b.value || '', 'info'); }, 'field_message'); break;
      case 'submit':
        confirmRule(rule, g_form);
        if (ctx.event === 'onSubmit') { resubmit(ctx); } else { safe(function () { resubmit(ctx); }, 'submit'); }
        break;
      case 'open_url':
        openUrl(b);
        break;
      case 'run_script':
        if (typeof b.script === 'function') { safe(function () { b.script(g_form, SPPopup, result, ctx); }, 'button script "' + b.label + '"'); }
        break;
      default: break; // 'none' / 'cancel_submit': just close
    }
  }

  /* --- typed replies ---------------------------------------------- */
  function replyOf(result) { return String(result && result.value || '').trim(); }

  // Buttons that take the user back don't need a reply and don't save one
  function skipsReply(b) { return b.action === 'cancel_submit' || b.action === 'revert_value'; }

  // Put the reply in its field. False when that field is not on the form (the reply would be lost).
  function saveReply(reply, g_form, text) {
    var f = reply.field;
    if (!f) { return true; }
    var there = safe(function () { return typeof g_form.hasField === 'function' ? g_form.hasField(f) : true; }, 'hasField');
    if (there === false) { return false; }
    // Work notes and comments: keep what the user has already typed there
    var before = reply.append ? getValue(g_form, f) : '';
    if (before.slice(-text.length) === text) { return true; } // the last save was stopped: the reply is still there
    safe(function () { g_form.setValue(f, before ? before + '\n' + text : text); }, 'save reply');
    return true;
  }

  function showRulePopup(rule, ctx, serverPopup) {
    var g_form = ctx.g_form;
    var reply = rule.reply || null;
    var p = extend({}, rule.popup || {}, serverPopup || {});
    var field = rule.field || '';
    var value = ctx.event === 'onChange' ? (ctx.newValue === undefined || ctx.newValue === null ? '' : String(ctx.newValue)) :
                (field ? getValue(g_form, field) : '');
    var popup = {
      type: p.type || 'info',
      title: p.title || '',
      message: p.message || '',
      size: p.size || 'md',
      allowDismiss: !!p.allowDismiss,
      buttons: (rule.buttons && rule.buttons.length ? rule.buttons :
        (ctx.event === 'onSubmit' ?
          [{ label: 'Cancel', style: 'default', action: 'cancel_submit' }, { label: 'Continue', style: 'primary', action: 'submit' }] :
          reply && ctx.event === 'onChange' ?
          [{ label: 'Undo', style: 'default', action: 'revert_value' }, { label: 'Save', style: 'primary', action: 'none' }] :
          [{ label: 'OK', style: 'primary', action: 'none' }])).slice(),
      data: extend({ value: value, label: field ? choiceLabel(g_form, field, value) : value, field: field,
        oldValue: ctx.oldValue === undefined || ctx.oldValue === null ? '' : String(ctx.oldValue) }, p.data || {})
    };
    if (typeof rule.beforeShow === 'function') {
      var go = safe(function () { return rule.beforeShow(g_form, popup, ctx); }, 'before show script');
      if (go === false) { return false; }
    }
    // ${field_name} = display text of any field on the form; {value} {label} {field} {oldValue} + data
    // ${field} becomes one more {placeholder}, so all values are filled in (and escaped) in a single pass
    // and text typed by a user is never read as a placeholder itself.
    var data = extend({}, popup.data);
    var n = 0;
    function fields(text) {
      return String(text || '').replace(/\$\{([\w.]+)\}/g, function (m, f) {
        var key = '__field' + (n++);
        data[key] = displayText(g_form, f);
        return '{' + key + '}';
      });
    }
    // The saved text can use the same placeholders, plus {reply}. It goes into a field, so it is plain text.
    function replyText(typed) {
      var template = fields(reply.text || '{reply}');
      return fillTemplate(template, extend({}, data, { reply: typed }));
    }
    function answer(b, result) {
      if (!rule.preview && ctx.event === 'onSubmit' && b.action !== 'submit') { forgetConfirmed(g_form); }
      if (rule.preview) { rule.preview(b, result, reply && !skipsReply(b) ? replyText(replyOf(result)) : ''); return; }
      if (reply && !skipsReply(b) && replyOf(result) && !saveReply(reply, g_form, replyText(replyOf(result)))) {
        // Tell the user instead of losing the text. Saving again goes through, so a wrong setup never locks a form.
        safe(function () {
          g_form.addErrorMessage('Your reply was not saved, because the field "' + reply.field + '" is not on this form.' +
            (ctx.event === 'onSubmit' ? ' Save again to continue without it.' : ''));
        }, 'addErrorMessage');
        if (b.action === 'submit') { confirmRule(rule, g_form); return; }
      }
      doButton(rule, ctx, b, result);
    }
    if (!rule.preview) { markShown(rule, g_form); }
    open({
      type: popup.type,
      title: fields(popup.title),
      message: fields(popup.message),
      html: true,
      data: data,
      size: popup.size,
      allowDismiss: popup.allowDismiss,
      // Closed with X or Esc: no button was chosen
      onClose: function (result) {
        if (result.button === 'dismiss' && !rule.preview && ctx.event === 'onSubmit') { forgetConfirmed(g_form); }
      },
      buttons: popup.buttons.map(function (b, i) {
        return {
          label: b.label || 'OK',
          value: 'b' + i,
          style: b.style || 'default',
          cancel: b.action === 'cancel_submit' || (!!reply && skipsReply(b)),
          action: function (result) { answer(b, result); }
        };
      }),
      _input: reply ? { value: '', required: !!reply.required, multiline: true, label: fillTemplate(fields(reply.label), data) } : null
    });
    return true;
  }

  // Evaluate the rule. Calls done(matched, serverPopup).
  function evaluateRule(rule, ctx, finished) {
    // The field can change again before the server answers: only the latest check counts
    var key = stateKey(rule, ctx.g_form);
    var turn = RULE_STATE.latest[key] = (RULE_STATE.latest[key] || 0) + 1;
    function done(matched, serverPopup) {
      if (RULE_STATE.latest[key] === turn) { finished(matched, serverPopup); }
    }
    if (!valuesMatch(rule, ctx)) { done(false); return; }
    if (typeof rule.condition === 'function') {
      var ok = safe(function () { return rule.condition(ctx.g_form, ctx); }, 'condition script');
      if (!ok) { done(false); return; }
    }
    serverCheck(rule, ctx, function (r) { done(r.match, r.popup); });
  }

  /**
   * Show a Popup Rule without a form behind it: nothing is changed and its scripts don't run.
   * sample: { value, label, oldValue, fields: { name: 'text for ${name}' } }
   * onAnswer(button, result, savedReplyText) is called when a button is clicked.
   */
  function previewRule(rule, sample, onAnswer) {
    sample = sample || {};
    var fieldText = sample.fields || {};
    var copy = extend({}, rule, { beforeShow: null, condition: null });
    copy.preview = typeof onAnswer === 'function' ? onAnswer : function () {};
    var value = sample.value === undefined ? '' : String(sample.value);
    var fakeForm = {
      getTableName: function () { return ''; },
      getUniqueValue: function () { return ''; },
      getValue: function (f) { return f === rule.field ? value : ''; },
      getDisplayBox: function (f) { return { value: fieldText[f] || '[' + f + ']' }; },
      getOption: function () { return { text: sample.label || value }; }
    };
    showRulePopup(copy, { g_form: fakeForm, event: rule.event || 'onChange', newValue: value,
      oldValue: sample.oldValue === undefined ? '' : sample.oldValue }, null);
  }

  // oldValue of a client script is the value the form was loaded or saved with, also after several changes.
  // Remember the field's last value, so that {oldValue}, Undo and script conditions get the previous one.
  function trackOldValue(key, ctx) {
    function text(v) { return v === undefined || v === null ? '' : String(v); }
    var now = text(ctx.newValue), base = text(ctx.oldValue), seen = RULE_STATE.last[key];
    RULE_STATE.last[key] = { value: now, base: base };
    // Another starting value: the record was loaded or saved again, or this form already gives the previous value
    if (!ctx.isLoading && seen && seen.base === base && seen.value !== now) { ctx.oldValue = seen.value; }
  }

  /**
   * Run a Popup Rule. Called by the client scripts the SPPopup Rules app generates.
   * For onSubmit it returns true (let the submit go on) or false (wait for the pop-up).
   */
  function runRule(rule, ctx) {
    ctx = ctx || {};
    var g_form = ctx.g_form;
    if (!rule || !g_form) { return true; }
    // The classic UI renames onSubmit / onLoad in client scripts to onSubmit<sys_id>, also inside strings
    ctx.event = String(ctx.event || rule.event || '').replace(/^(onLoad|onChange|onSubmit).*$/, '$1');

    var key = stateKey(rule, g_form);
    var isRevert = false;
    if (ctx.event === 'onChange') {
      trackOldValue(key, ctx);
      if (ctx.isTemplate) { return true; }
      var rev = RULE_STATE.reverted[key];
      if (rev) {
        delete RULE_STATE.reverted[key];
        isRevert = Date.now() - rev.at < REVERT_MS &&
          String(ctx.newValue === undefined || ctx.newValue === null ? '' : ctx.newValue) === rev.value;
      }
    }

    if (ctx.event === 'onSubmit') {
      if (isConfirmed(rule, g_form)) { return true; }
      if (RULE_STATE.pending[key] && Date.now() - RULE_STATE.pending[key] < PENDING_MS) { return false; } // second click
      ctx.actionName = safe(function () { return typeof g_form.getActionName === 'function' ? g_form.getActionName() : null; }, 'getActionName') || null;
      if (alreadyShown(rule, g_form)) { return true; }
      if (!valuesMatch(rule, ctx)) { return true; }
      if (typeof rule.condition === 'function' && !safe(function () { return rule.condition(g_form, ctx); }, 'condition script')) { return true; }
      if (!rule.server) {
        applyFieldActions(rule, g_form, true);
        return showRulePopup(rule, ctx, null) ? false : true;
      }
      // The server has to decide: hold the submit, then show the pop-up or submit again
      RULE_STATE.pending[key] = Date.now();
      serverCheck(rule, ctx, function (r) {
        delete RULE_STATE.pending[key];
        if (r.match) {
          applyFieldActions(rule, g_form, true);
          if (showRulePopup(rule, ctx, r.popup)) { return; }
        }
        confirmRule(rule, g_form);
        resubmit(ctx);
      });
      return false;
    }

    evaluateRule(rule, ctx, function (matched, serverPopup) {
      applyFieldActions(rule, g_form, matched);
      // While the form loads (onChange isLoading) only the field actions run, like a UI policy
      // After a revert too: they must follow the old value, but the pop-up was just answered
      if (!matched || ctx.isLoading || isRevert || alreadyShown(rule, g_form)) { return; }
      showRulePopup(rule, ctx, serverPopup);
    });
    return true;
  }

  /* ---------------------------------------------------------------- */
  /* Public API                                                        */
  /* ---------------------------------------------------------------- */
  var SPPopup = {
    open: open,

    /** Runs a Popup Rule (used by the client scripts that the SPPopup Rules app generates). */
    runRule: runRule,

    /** Shows a Popup Rule with sample values and changes nothing (the Preview button of the app). */
    previewRule: previewRule,

    /** 'sp' (Service Portal), 'classic' (UI16), 'workspace', 'overlay' or 'basic' (plain browser dialogs). */
    ui: detectUI,

    /**
     * By default SPPopup matches the company theme of the page (brand color, font, corner radius,
     * dark/light). Anything set here wins over the detected theme:
     *   SPPopup.config({ primaryColor: '#0f766e' });       // primary buttons and focus rings
     *   SPPopup.config({ theme: 'dark' });                 // 'host' (default) | 'light' | 'dark' | 'auto'
     *   SPPopup.config({ radius: 12, buttonRadius: 6, font: 'Lato, sans-serif' });
     *   SPPopup.config({ matchTheme: false });             // ignore the company theme, use SPPopup's own look
     * Returns the effective settings (detected values included).
     */
    config: function (options) {
      if (options) {
        ['matchTheme', 'theme', 'primaryColor', 'radius', 'buttonRadius', 'font'].forEach(function (k) {
          if (options[k] !== undefined) {
            if (options[k] === null) { delete USER_SETTINGS[k]; } else { USER_SETTINGS[k] = options[k]; }
          }
        });
        applySettings();
      }
      return settings();
    },

    /**
     * The company theme SPPopup detected on this page (for troubleshooting).
     * SPPopup.hostTheme(true) detects it again, e.g. after the user switched themes.
     */
    hostTheme: function (refresh) {
      if (refresh) { HOST_THEME = null; applySettings(); }
      return extend({}, hostTheme());
    },

    /** Single OK button. Like window.alert(). */
    alert: function (message, opts) { return open(withDefaults('info', message, opts)); },

    info:    function (message, opts) { return open(withDefaults('info', message, opts)); },
    success: function (message, opts) { return open(withDefaults('success', message, opts)); },
    warning: function (message, opts) { return open(withDefaults('warning', message, opts)); },
    error:   function (message, opts) { return open(withDefaults('error', message, opts)); },

    /** Yellow sticky-note style pop-up, title "Note". */
    note:     function (message, opts) { return open(withDefaults('note', message, opts)); },
    /** Teal bell style pop-up, title "Reminder". */
    reminder: function (message, opts) { return open(withDefaults('reminder', message, opts)); },

    /**
     * Show a note / reminder when a field gets a particular value.
     * Call it from an onChange client script:
     *
     *   function onChange(control, oldValue, newValue, isLoading) {
     *     SPPopup.fieldNote(newValue, {
     *       'home':          { type: 'reminder', message: 'Someone must be home to sign for the delivery.' },
     *       'office|branch': 'Pick-up is at reception, 9am-5pm.',      // several values, plain text = note
     *       '*':             null                                       // any other value: nothing
     *     }, { isLoading: isLoading, field: 'delivery_location', g_form: g_form, once: true });
     *   }
     *
     * rules:  map of value -> rule. A rule is a message string (shown as a note) or any open() options
     *         ({ type, title, message, buttons, actions, data, ... }). Keys may list several values
     *         separated by "|". "*" matches any value that has no rule of its own. "" matches an empty value.
     * opts:   isLoading  pass the onChange isLoading flag; nothing is shown while the form loads
     *         field      field name; used for once, {label} and {field}
     *         once       true = show each field/value note only once per page
     *         type       default type for string rules ('note')
     *         g_form     pass g_form to get {label}: the display text of the selected choice
     *         data       extra {placeholder} values. {value}, {label} and {field} are always available
     *                    ({label} falls back to the value when g_form is not passed).
     * Returns the SPPopup promise, or null when no note was shown.
     */
    fieldNote: function (newValue, rules, opts) {
      opts = opts || {};
      if (opts.isLoading) { return null; }
      var value = newValue === undefined || newValue === null ? '' : String(newValue);

      var rule;
      for (var key in rules) {
        if (key !== '*' && Object.prototype.hasOwnProperty.call(rules, key) && key.split('|').indexOf(value) > -1) { rule = rules[key]; break; }
      }
      if (rule === undefined && Object.prototype.hasOwnProperty.call(rules, '*') && value !== '') { rule = rules['*']; }
      if (!rule) { return null; }

      var onceKey = (opts.field || 'field') + '=' + value;
      if (opts.once && shownNotes[onceKey]) { return null; }
      shownNotes[onceKey] = true;

      if (typeof rule === 'string') { rule = { message: rule }; }
      var o = extend({ type: opts.type || 'note' }, rule);
      o.data = extend({ value: value, label: choiceLabel(opts.g_form, opts.field, value), field: opts.field || '' },
        opts.data || {}, rule.data || {});
      return open(o);
    },

    /** OK / Cancel. result.confirmed is true for OK. Like window.confirm(). */
    confirm: function (message, opts) {
      opts = opts || {};
      return open(withDefaults('question', message, opts, {
        buttons: [
          { label: opts.cancelLabel || 'Cancel', value: 'cancel', cancel: true },
          { label: opts.okLabel || 'OK', value: 'ok', style: opts.okStyle || 'primary' }
        ]
      }));
    },

    /** Yes / No. result.button is 'yes' or 'no'. */
    yesNo: function (message, opts) {
      opts = opts || {};
      return open(withDefaults('question', message, opts, {
        buttons: [
          { label: opts.noLabel || 'No', value: 'no', cancel: true },
          { label: opts.yesLabel || 'Yes', value: 'yes', style: 'primary' }
        ]
      }));
    },

    /** Red "danger" confirmation for destructive actions. */
    confirmDelete: function (message, opts) {
      opts = opts || {};
      return open(withDefaults('error', message, opts, {
        title: 'Are you sure?',
        buttons: [
          { label: 'Cancel', value: 'cancel', cancel: true },
          { label: opts.okLabel || 'Delete', value: 'ok', style: 'danger' }
        ]
      }));
    },

    /**
     * Any number of buttons, each mapped to its own action.
     *   SPPopup.choice('What next?', [
     *     { label: 'Escalate', value: 'escalate', style: 'danger',  action: fnA },
     *     { label: 'Assign to me', value: 'mine', style: 'primary', action: fnB },
     *     { label: 'Close', cancel: true }
     *   ], { title: 'Incident' });
     */
    choice: function (message, buttons, opts) {
      return open(withDefaults('question', message, opts, { buttons: buttons }));
    },

    /**
     * Text input. Like window.prompt(). result.value holds the text.
     * Buttons are always Cancel / OK.
     * opts.required = true keeps the pop-up open until something is entered.
     */
    prompt: function (message, defaultValue, opts) {
      opts = opts || {};
      return open(withDefaults(opts.type || 'question', message, opts, {
        buttons: [
          { label: opts.cancelLabel || 'Cancel', value: 'cancel', cancel: true },
          { label: opts.okLabel || 'OK', value: 'ok', style: 'primary' }
        ],
        _input: { value: defaultValue || '', required: !!opts.required }
      }));
    },

    /**
     * Show another widget inside the pop-up (e.g. a small form). Service Portal only.
     * Whatever that widget writes into c.widget.options.shared comes back as result.shared.
     */
    widget: function (widgetId, opts) {
      opts = extend({ buttons: [
        { label: 'Cancel', value: 'cancel', cancel: true },
        { label: 'Submit', value: 'submit', style: 'primary' }
      ] }, opts || {}, { widget: widgetId });
      return open(opts);
    },

    /**
     * Pause a catalog / record form submit until the user confirms.
     * Use it as the WHOLE body of an onSubmit client script:
     *
     *   function onSubmit() {
     *     return SPPopup.confirmSubmit(g_form, 'Submit this request?');
     *   }
     *
     * First call: shows the pop-up and blocks the submit (returns false).
     * On OK: submits again (with the same action in classic UI, e.g. Save or Update),
     * and this time returns true.
     * opts accepts everything confirm() does, plus opts.popup = a function
     * returning your own SPPopup promise (to use any pop-up type).
     */
    confirmSubmit: function (g_form, message, opts) {
      opts = opts || {};
      var key = '__sppSubmitOk_' + (opts.key || 'default');
      // The confirmation counts once, for this form only, and not for a submit that comes much later
      var ok = window[key];
      window[key] = null;
      if (ok && ok.form === formKey(g_form) && Date.now() - ok.at < CONFIRM_MS) { return true; }
      // Classic UI: remember which button was used (Save, Update, Submit, a UI action...)
      var action = null;
      try { action = typeof g_form.getActionName === 'function' ? g_form.getActionName() : null; } catch (e) { action = null; }

      var p = typeof opts.popup === 'function' ? opts.popup() : SPPopup.confirm(message, opts);
      p.then(function (r) {
        if (r.confirmed) {
          window[key] = { form: formKey(g_form), at: Date.now() };
          // Classic UI and workspaces: re-submit with the same action (Save, Update, Submit, UI action...)
          if (action && detectUI() !== 'sp') { g_form.submit(action); } else { g_form.submit(); }
        }
      });
      return false;
    }
  };

  window.SPPopup = SPPopup;
  return SPPopup; // returned value is what g_ui_scripts.getUIScript() resolves with in workspaces
})(typeof window !== 'undefined' && window && window.document ? window :
   (typeof globalThis !== 'undefined' ? globalThis : this));
