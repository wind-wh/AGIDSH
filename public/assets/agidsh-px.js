/* AGIDSH 第一方埋点：data-px 点击、页面事件、xsl:track 桥接；无 cookie、无第三方脚本、无提问原文。 */
(function () {
  if (window.__agidshPxLoaded) return;
  window.__agidshPxLoaded = true;

  function getSid() {
    try {
      var k = 'agidsh.sid.v1';
      var v = sessionStorage.getItem(k);
      if (!v) { v = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); sessionStorage.setItem(k, v); }
      return v;
    } catch (e) { return 's0'; }
  }

  var buf = [];
  function flush() {
    if (!buf.length) return;
    var body = JSON.stringify(buf.splice(0, buf.length));
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/px', new Blob([body], { type: 'application/json' }));
      } else if (window.fetch) {
        fetch('/api/px', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  function track(ev, props) {
    if (!ev) return;
    var loc = document.documentElement.lang || 'zh-CN';
    buf.push({ ev: String(ev), props: props || {}, sid: getSid(), path: location.pathname, locale: loc, ts: Date.now() });
    if (buf.length >= 10) flush();
  }
  window.agidshPx = { track: track, flush: flush };

  setTimeout(flush, 1200);
  setInterval(flush, 5000);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });

  // 通用点击埋点：任何带 data-px 的元素
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-px]') : null;
    if (!el) return;
    var ev = el.getAttribute('data-px');
    var props = {};
    try { var raw = el.getAttribute('data-px-props'); if (raw) props = JSON.parse(raw); } catch (err) {}
    track(ev, props);
  });

  // 曝光埋点（R-02）：data-px-view="事件名"，元素 ≥50% 进入可视区时上报一次（每会话每路径每事件一次）
  (function () {
    if (!('IntersectionObserver' in window)) return;
    var els = document.querySelectorAll('[data-px-view]');
    if (!els.length) return;
    var key = 'agidsh.v.' + location.pathname;
    var seen = {};
    try { seen = JSON.parse(sessionStorage.getItem(key) || '{}') || {}; } catch (e) { seen = {}; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (!en.isIntersecting || en.intersectionRatio < 0.5) continue;
        var el = en.target;
        var ev = el.getAttribute('data-px-view');
        if (!ev || seen[ev]) { io.unobserve(el); continue; }
        seen[ev] = 1;
        try { sessionStorage.setItem(key, JSON.stringify(seen)); } catch (e) {}
        var props = {};
        try { var raw = el.getAttribute('data-px-props'); if (raw) props = JSON.parse(raw); } catch (err) {}
        track(ev, props);
        io.unobserve(el);
      }
    }, { threshold: [0.5] });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  })();

  // 桥接小深蓝的内部事件（xsl:track）：只转发四个白名单事件，不带提问原文
  var MAP = { xsl_panel_open: 'fish_open', xsl_message_sent: 'fish_message_sent', xsl_ask: 'fish_answer_received', xsl_feedback: 'fish_feedback' };
  document.addEventListener('xsl:track', function (e) {
    var d = (e && e.detail) || {};
    var mapped = MAP[d.ev];
    if (!mapped) return;
    var props = {};
    for (var k in d) if (k !== 'ev' && k !== 'q') props[k] = d[k];
    if (mapped === 'fish_feedback' && d.rating != null) props.helpful = Number(d.rating) > 0 ? 'up' : 'down';
    track(mapped, props);
  });

  // 页面级事件：首页 / 插件详情页
  var p = location.pathname;
  if (p === '/' || p === '/zh-CN/') track('home_view', {});
  if (/^\/(?:zh-CN\/)?plugins\/[^/]+\/?$/.test(p)) track('plugin_view', {});
})();
