/* Costicle官网 · 全站导航。
   每个页面在 <body data-root="..."> 声明「到站点根」的相对路径
   （根页面 data-root="."，二级 "../.."，三级 "../../.."），这里读它拼链接，
   本地 file:// 双击打开与任意子目录部署都可用。 */
(function () {
  var root = (document.body && document.body.dataset.root) || '.';
  var LINKS = [
    { href: 'index.html', label: '首页', home: true },
    { href: 'docs/', label: '功能文档' },
    { href: 'film/', label: '短片' },
    { href: 'member/', label: '会员' },
    { href: 'support/', label: '联系' },
  ];
  var THEME_KEY = 'dada-theme';

  var css = [
    '.sk-nav{position:fixed;top:0;left:0;right:0;z-index:9990;height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 max(24px, calc((100vw - 1180px)/2));',
    'background:rgba(250,251,252,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);',
    'font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Helvetica Neue",Arial,sans-serif;',
    'transform:translateY(0);transition:transform .28s ease,background-color .18s ease;}',
    '[data-theme="dark"] .sk-nav{background:rgba(0,0,0,.78);}',
    '.sk-nav a{text-decoration:none;}',
    '.sk-brand{display:flex;align-items:center;gap:9px;color:inherit;min-width:0;}',
    '.sk-brand img{width:26px;height:26px;border-radius:7px;display:block;}',
    '.sk-brand b{font-size:15.5px;font-weight:700;color:var(--text,#0c0d10);white-space:nowrap;}',
    '.sk-links{display:flex;align-items:center;gap:2px;overflow-x:auto;scrollbar-width:none;flex:1 1 auto;min-width:0;justify-content:flex-end;}',
    '.sk-links::-webkit-scrollbar{display:none;}',
    '.sk-links a{padding:8px 12px;border-radius:8px;font-size:14px;color:var(--muted,#5e5f66);white-space:nowrap;}',
    '.sk-links a:hover{color:var(--text,#0c0d10);background:var(--fill,rgba(12,13,16,.04));}',
    '.sk-links a.on{color:var(--text,#0c0d10);font-weight:700;}',
    '.sk-theme{flex:none;width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;margin-left:2px;',
    'border:none;border-radius:50%;background:transparent;color:var(--muted,#5e5f66);cursor:pointer;padding:0;}',
    '.sk-theme svg{width:16px;height:16px;display:block;}',
    '.sk-theme:hover{background:var(--fill,rgba(12,13,16,.04));color:var(--text,#0c0d10);}',
    '.sk-nav--hidden{transform:translateY(-100%);}',
    'body{padding-top:64px !important;}',
    '@media (max-width:640px){.sk-brand b{font-size:14px;}.sk-links{justify-content:flex-start;}.sk-links a{padding:8px 6px;font-size:13px;}.sk-nav{gap:8px;padding:0 16px;}.sk-theme{margin-left:2px;}}',
    '@media (max-width:400px){.sk-brand b{display:none;}}',,
  ].join('');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var nav = document.createElement('header');
  nav.className = 'sk-nav';
  // 当前页面对站点根的相对目录（如 docs/bills/record/ → "../../"）
  var hereDir = location.pathname.replace(/[^/]*$/, '');
  var rootDir = (root === '.') ? hereDir : hereDir.replace(root.replace(/^\.\//, ''), '');
  // data-root="." 表示当前目录即站点根；其余值是从当前目录到根的相对路径
  function toSiteRoot(rel) {
    return (root === '.' || root === './') ? hereDir : root.replace(/\/?$/, '/');
  }
  var siteRoot = toSiteRoot(root);
  var linksHtml = LINKS.map(function (l) {
    var full = siteRoot + l.href;
    var pathname = location.pathname;
    var on = l.home
      ? !['/docs/', '/film/', '/member/', '/support/', '/terms/', '/privacy/'].some(function (p) { return pathname.indexOf(p) !== -1; })
      : pathname.indexOf('/' + l.href) !== -1;
    return '<a href="' + full + '"' + (on ? ' class="on"' : '') + '>' + l.label + '</a>';
  }).join('');
  nav.innerHTML =
    '<a class="sk-brand" aria-label="Costicle 首页" href="' + siteRoot + 'index.html"><img alt="" src="' + siteRoot + 'assets/brand/appicon.png"><b>Costicle</b></a>' +
    '<div class="sk-links">' + linksHtml + '</div>' +
    '<button class="sk-theme" type="button" aria-label="切换深色模式">深色</button>';
  document.body.prepend(nav);

  var rootEl = document.documentElement;
  var btn = nav.querySelector('.sk-theme');
  var saved = localStorage.getItem(THEME_KEY);
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function resolve() { return saved || (prefersDark.matches ? 'dark' : 'light'); }
  function apply(t) {
    rootEl.dataset.theme = t;
    btn.innerHTML = t === 'dark' ? ICON_SUN : ICON_MOON;
    btn.setAttribute('aria-label', t === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    btn.setAttribute('aria-pressed', String(t === 'dark'));
  }
  apply(resolve());
  btn.addEventListener('click', function () {
    var next = rootEl.dataset.theme === 'dark' ? 'light' : 'dark';
    saved = next;
    localStorage.setItem(THEME_KEY, next);
    apply(next);
  });
  prefersDark.addEventListener('change', function () {
    if (!localStorage.getItem(THEME_KEY)) apply(resolve());
  });

  var lastY = window.scrollY;
  // 页内锚点跳转（含平滑滚动）期间保持导航可见，滚动静止 250ms 后恢复自动收起
  var anchorHold = 0, anchorTimer = 0;
  function holdNav() {
    anchorHold = 1;
    clearTimeout(anchorTimer);
    anchorTimer = setTimeout(function () { anchorHold = 0; }, 250);
    nav.classList.remove('sk-nav--hidden');
  }
  window.addEventListener('hashchange', holdNav);
  // 页内锚点：显式平滑滚动（全局 scroll-behavior 已收回 auto，避免脚本 scrollTo(0,0) 被拖慢）
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var raw = a.getAttribute('href');
    var id = raw.slice(1);
    var target = id && document.getElementById(decodeURIComponent(id));
    if (!target) return;
    e.preventDefault();
    holdNav();
    try { history.pushState(null, '', raw); } catch (err) { location.hash = raw; }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (anchorHold) { holdNav(); lastY = y; return; }
    if (y < 16 || y < lastY - 2) nav.classList.remove('sk-nav--hidden');
    else if (y > lastY + 4 && y > 56) nav.classList.add('sk-nav--hidden');
    lastY = y;
  }, { passive: true });
})();
