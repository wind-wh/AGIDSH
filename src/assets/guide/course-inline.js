
(function () {
  var DATA = JSON.parse(document.getElementById('unit-json').textContent);
  var screens = DATA.screens;
  var root = document.documentElement;
  var visited = {};
  var curIdx = 0;

  // ---- Mode tabs ----
  var modeTabs = Array.prototype.slice.call(document.querySelectorAll('.mode-tab'));
  function setMode(m, persist) {
    root.classList.remove('mode-course', 'mode-doc');
    root.classList.add('mode-' + m);
    modeTabs.forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-mode') === m ? 'true' : 'false');
    });
    if (persist !== false) {
      try { localStorage.setItem('agidsh:guide-mode', m); } catch (e) {}
    }
  }
  modeTabs.forEach(function (b, i) {
    b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
    b.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
        ev.preventDefault();
        var next = modeTabs[(i + (ev.key === 'ArrowRight' ? 1 : 2)) % modeTabs.length];
        next.focus();
        setMode(next.getAttribute('data-mode'));
      }
    });
  });

  // ---- Screen navigation ----
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.stab'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.screen-card'));
  var progBar = document.querySelector('.screen-progress-bar');
  var progText = document.querySelector('[data-progress-text]');
  function showScreen(idx, focusCard) {
    curIdx = Math.max(0, Math.min(screens.length - 1, idx));
    visited[curIdx] = true;
    cards.forEach(function (c, i) { c.hidden = i !== curIdx; });
    tabs.forEach(function (t, i) {
      t.setAttribute('aria-selected', i === curIdx ? 'true' : 'false');
      if (visited[i]) t.classList.add('stab-visited');
    });
    if (progBar) progBar.style.width = (((curIdx + 1) / screens.length) * 100) + '%';
    if (progText) progText.textContent = '第 ' + (curIdx + 1) + ' / ' + screens.length + ' 屏（已浏览 ' + Object.keys(visited).length + ' 屏）';
    if (focusCard) cards[curIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.__showScreen = showScreen;
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { showScreen(i, false); });
    t.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
        ev.preventDefault();
        var ni = (i + (ev.key === 'ArrowRight' ? 1 : screens.length - 1)) % screens.length;
        tabs[ni].focus();
        showScreen(ni, false);
      }
    });
  });
  document.querySelectorAll('[data-prev]').forEach(function (b) {
    b.addEventListener('click', function () { showScreen(Number(b.getAttribute('data-prev')), true); });
  });
  document.querySelectorAll('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () { showScreen(Number(b.getAttribute('data-next')), true); });
  });

  // ---- Q1 ----
  document.querySelectorAll('.tpl-q1').forEach(function (rootEl) {
    var qBlocks = Array.prototype.slice.call(rootEl.querySelectorAll('.q-block'));
    var scCfg = screens[Number(rootEl.closest('.screen-card').getAttribute('data-screen-card'))];
    function refreshProg() {
      var done = qBlocks.filter(function (qb) { return qb.getAttribute('data-solved') === '1'; }).length;
      var p = rootEl.querySelector('[data-q1-progress]');
      if (p) p.textContent = '已答对 ' + done + ' / ' + qBlocks.length + ' 题';
    }
    qBlocks.forEach(function (qb, qi) {
      var q = scCfg.body.questions[qi];
      var opts = Array.prototype.slice.call(qb.querySelectorAll('.opt-btn'));
      var fb = qb.querySelector('.q-feedback');
      opts.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var oi = Number(btn.getAttribute('data-opt-idx'));
          var ok = oi === q.correctIndex;
          opts.forEach(function (o, i) {
            o.classList.toggle('is-correct', i === q.correctIndex);
            o.classList.remove('is-wrong');
          });
          if (!ok) btn.classList.add('is-wrong');
          qb.setAttribute('data-answered', '1');
          qb.setAttribute('data-solved', ok ? '1' : qb.getAttribute('data-solved') || '0');
          // Solved means currently selected correct (stricter & clearer):
          qb.setAttribute('data-solved', ok ? '1' : '0');
          fb.hidden = false;
          fb.className = 'q-feedback ' + (ok ? 'fb-ok' : 'fb-bad');
          fb.innerHTML = '';
          var head = document.createElement('strong');
          head.textContent = ok ? '回答正确。' : '与实测记录不符，再对照一下：';
          fb.appendChild(head);
          fb.appendChild(document.createTextNode(q.explanation + ' '));
          var a = document.createElement('a');
          a.href = '#fact-' + q.factId;
          a.className = 'fact-chip';
          a.textContent = '事实 ' + q.factId;
          fb.appendChild(a);
          refreshProg();
        });
      });
      var rst = qb.querySelector('.q-reset-btn');
      if (rst) rst.addEventListener('click', function () {
        opts.forEach(function (o) { o.classList.remove('is-correct', 'is-wrong'); });
        fb.hidden = true;
        qb.setAttribute('data-solved', '0');
        refreshProg();
      });
    });
  });

  // ---- T3 ----
  document.querySelectorAll('.tpl-t3').forEach(function (rootEl) {
    var items = Array.prototype.slice.call(rootEl.querySelectorAll('.t3-item'));
    var scCfg = screens[Number(rootEl.closest('.screen-card').getAttribute('data-screen-card'))];
    var groupLabel = {};
    scCfg.body.groups.forEach(function (g) { groupLabel[g.id] = g.label; });
    function refresh() {
      var n = items.filter(function (it) { return it.classList.contains('done-ok'); }).length;
      rootEl.querySelector('[data-t3-progress]').textContent = '已正确归类 ' + n + ' / ' + items.length + ' 项';
    }
    items.forEach(function (it) {
      var correctG = it.getAttribute('data-correct-group');
      var fb = it.querySelector('.t3-feedback');
      it.querySelectorAll('[data-t3-group]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (it.classList.contains('done-ok')) return;
          var g = btn.getAttribute('data-t3-group');
          if (g === correctG) {
            it.classList.remove('has-err');
            it.classList.add('done-ok');
            fb.textContent = '归类正确：' + groupLabel[correctG];
          } else {
            it.classList.add('has-err');
            fb.textContent = '不属于「' + groupLabel[g] + '」，换个类别再试。';
          }
          refresh();
        });
      });
    });
    rootEl.querySelector('.t3-reset-btn').addEventListener('click', function () {
      items.forEach(function (it) {
        it.classList.remove('done-ok', 'has-err');
        it.querySelector('.t3-feedback').textContent = '待归类';
      });
      refresh();
    });
  });

  // ---- T2 ----
  document.querySelectorAll('.tpl-t2').forEach(function (rootEl) {
    var scCfg = screens[Number(rootEl.closest('.screen-card').getAttribute('data-screen-card'))];
    var labels = scCfg.body.optionLabels || {};
    var selects = Array.prototype.slice.call(rootEl.querySelectorAll('.ctrl-select'));
    var resBox = rootEl.querySelector('.t2-result');

    function syncChildren() {
      var vals = {};
      selects.forEach(function (s) { vals[s.getAttribute('data-ctrl-id')] = s.value; });
      scCfg.body.controls.forEach(function (c) {
        if (c.parentControlId && c.optionsByParent) {
          var childSel = selects.filter(function (s) { return s.getAttribute('data-ctrl-id') === c.id; })[0];
          var parentVal = vals[c.parentControlId];
          var allowed = c.optionsByParent[parentVal] || [];
          var curVals = Array.prototype.map.call(childSel.options, function (o) { return o.value; });
          if (curVals.join('|') !== allowed.join('|')) {
            childSel.innerHTML = '';
            allowed.forEach(function (v) {
              var o = document.createElement('option');
              o.value = v;
              o.textContent = labels[v] || v;
              childSel.appendChild(o);
            });
          }
          if (allowed.indexOf(childSel.value) === -1 && allowed.length) childSel.value = allowed[0];
          vals[c.id] = childSel.value;
        }
      });
      return vals;
    }
    function renderResult() {
      var vals = syncChildren();
      var rule = scCfg.body.rules.find(function (r) {
        return Object.keys(r.when).every(function (k) { return r.when[k] === vals[k]; });
      });
      if (!rule) {
        resBox.innerHTML = '<p>未找到对应规则组合。</p>';
        resBox.className = 't2-result';
        return;
      }
      resBox.setAttribute('data-rule-id', rule.id);
      resBox.className = 't2-result ' + (rule.available ? 'res-ok' : (rule.resultZh.indexOf('高风险') !== -1 ? 'res-off bad' : 'res-off'));
      resBox.innerHTML = '';
      var badge = document.createElement('span');
      badge.className = 't2-badge';
      badge.textContent = rule.available ? '当前组合：可按此方案处理' : (rule.resultZh.indexOf('高风险') !== -1 ? '当前组合：不可逆高风险分支' : '当前组合：注意限制条件');
      resBox.appendChild(badge);
      var p1 = document.createElement('p'); p1.textContent = rule.resultZh; p1.style.fontWeight = '600';
      var p2 = document.createElement('p'); p2.textContent = rule.actionZh;
      resBox.appendChild(p1); resBox.appendChild(p2);
      if (rule.factRef) {
        var a = document.createElement('a');
        a.className = 'fact-chip'; a.href = '#fact-' + rule.factRef; a.textContent = '依据 ' + rule.factRef;
        resBox.appendChild(a);
      }
    }
    selects.forEach(function (s) { s.addEventListener('change', renderResult); });
    renderResult();
  });

  // ---- T1 ----
  document.querySelectorAll('.tpl-t1').forEach(function (rootEl) {
    var scCfg = screens[Number(rootEl.closest('.screen-card').getAttribute('data-screen-card'))];
    var b = scCfg.body;
    var stateMap = {}, actMap = {};
    b.states.forEach(function (s) { stateMap[s.id] = s; });
    b.actions.forEach(function (a) { actMap[a.id] = a; });
    var goals = b.goalStateIds || [];
    var terminals = b.terminalStates || [];
    var cur = b.initialStateId;
    var history = [];
    var logItems = [];

    var labelEl = rootEl.querySelector('[data-t1-label]');
    var descEl = rootEl.querySelector('[data-t1-desc]');
    var metEl = rootEl.querySelector('[data-t1-metrics]');
    var bannerEl = rootEl.querySelector('[data-t1-banner]');
    var emptyEl = rootEl.querySelector('[data-t1-empty]');
    var logEl = rootEl.querySelector('[data-t1-log]');
    var backBtn = rootEl.querySelector('.t1-back-btn');
    var actBtns = Array.prototype.slice.call(rootEl.querySelectorAll('.t1-act-btn'));

    function availableActs(stateId) {
      return b.actions.filter(function (a) {
        return Array.isArray(a.from) ? a.from.indexOf(stateId) !== -1 : a.from === stateId;
      });
    }
    function render() {
      rootEl.setAttribute('data-current-state', cur);
      var st = stateMap[cur];
      labelEl.textContent = st.label;
      descEl.textContent = st.desc || '';
      if (st.metrics) {
        metEl.innerHTML = '';
        var grid = document.createElement('div');
        grid.className = 'metric-grid';
        Object.keys(st.metrics).forEach(function (k) {
          var cell = document.createElement('div'); cell.className = 'metric-cell';
          var kk = document.createElement('span'); kk.className = 'metric-k'; kk.textContent = k;
          var vv = document.createElement('span'); vv.className = 'metric-v'; vv.textContent = st.metrics[k];
          cell.appendChild(kk); cell.appendChild(vv); grid.appendChild(cell);
        });
        metEl.appendChild(grid);
      } else {
        metEl.innerHTML = '';
      }
      var isTerm = terminals.indexOf(cur) !== -1;
      var isGoal = goals.indexOf(cur) !== -1;
      bannerEl.hidden = !(isTerm || isGoal);
      bannerEl.className = 't1-banner' + (isTerm ? ' is-terminal' : '');
      if (isTerm) bannerEl.textContent = b.terminalNoteZh || '已到达终态，可点击「重置沙盘」重新开始。';
      else if (isGoal) bannerEl.textContent = '已到达本沙盘目标状态：' + st.label + '。可重置沙盘继续尝试其他路径。';

      var avail = availableActs(cur);
      actBtns.forEach(function (btn) {
        var id = btn.getAttribute('data-act-id');
        btn.hidden = !avail.some(function (a) { return a.id === id; });
      });
      emptyEl.hidden = avail.length !== 0;
      backBtn.disabled = history.length === 0;

      logEl.innerHTML = '';
      logItems.forEach(function (t) {
        var li = document.createElement('li'); li.textContent = t; logEl.appendChild(li);
      });
    }
    actBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var a = actMap[btn.getAttribute('data-act-id')];
        var valid = Array.isArray(a.from) ? a.from.indexOf(cur) !== -1 : a.from === cur;
        if (!valid) return;
        history.push(cur);
        var fromLabel = stateMap[cur].label;
        cur = a.to;
        logItems.push(a.label + '（' + fromLabel + ' → ' + stateMap[cur].label + '）' + (a.noteZh ? ' ' + a.noteZh : ''));
        render();
      });
    });
    backBtn.addEventListener('click', function () {
      if (history.length) { cur = history.pop(); render(); }
    });
    rootEl.querySelector('.t1-reset-btn').addEventListener('click', function () {
      cur = b.initialStateId; history = []; logItems = []; render();
    });
    render();
  });

  // ---- T4 ----
  document.querySelectorAll('.tpl-t4').forEach(function (rootEl) {
    var scs = Array.prototype.slice.call(rootEl.querySelectorAll('.t4-sc'));
    function refresh() {
      var n = scs.filter(function (s) { return s.getAttribute('data-solved') === '1'; }).length;
      rootEl.querySelector('[data-t4-progress]').textContent = '已选对第一步的场景：' + n + ' / ' + scs.length;
    }
    scs.forEach(function (sc) {
      var fb = sc.querySelector('.t4-feedback');
      var opts = Array.prototype.slice.call(sc.querySelectorAll('.t4-opt'));
      opts.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var ok = btn.getAttribute('data-correct') === '1';
          opts.forEach(function (o) { o.classList.remove('is-correct', 'is-wrong'); });
          btn.classList.add(ok ? 'is-correct' : 'is-wrong');
          sc.setAttribute('data-solved', ok ? '1' : '0');
          fb.className = 't4-feedback q-feedback ' + (ok ? 'fb-ok' : 'fb-bad');
          fb.textContent = (ok ? '判断正确：' : '这个第一步风险偏高：') + btn.getAttribute('data-explain');
          refresh();
        });
      });
    });
  });

  // ---- T5 ----
  document.querySelectorAll('.tpl-t5').forEach(function (rootEl) {
    var scCfg = screens[Number(rootEl.closest('.screen-card').getAttribute('data-screen-card'))];
    var pMap = {};
    scCfg.body.points.forEach(function (p) { pMap[p.id] = p; });
    var seen = {};
    var allBtns = Array.prototype.slice.call(rootEl.querySelectorAll('[data-point-id]'));
    var detail = rootEl.querySelector('[data-hotspot-detail]');
    function select(id) {
      var p = pMap[id];
      if (!p) return;
      seen[id] = true;
      rootEl.setAttribute('data-active-point', id);
      allBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-point-id') === id ? 'true' : 'false'); });
      detail.innerHTML = '';
      var h = document.createElement('p'); h.className = 'hd-label'; h.textContent = p.n + '. ' + p.label;
      var t = document.createElement('p'); t.className = 'hd-text'; t.textContent = p.text;
      var a = document.createElement('a'); a.className = 'fact-chip'; a.href = '#fact-' + p.factRef; a.textContent = '查看事实 ' + p.factRef;
      detail.appendChild(h); detail.appendChild(t); detail.appendChild(a);
      rootEl.querySelector('[data-t5-progress]').textContent = '已查看热点 ' + Object.keys(seen).length + ' / ' + scCfg.body.points.length;
    }
    allBtns.forEach(function (b) { b.addEventListener('click', function () { select(b.getAttribute('data-point-id')); }); });
  });

  // ---- Fact links highlight & search filter ----
  var filterInput = document.querySelector('.search-input');
  var clearBtn = document.querySelector('.fact-clear-btn');
  var factRows = Array.prototype.slice.call(document.querySelectorAll('.fact-row'));
  var filterCount = document.querySelector('[data-fact-count]');
  function applyFilter() {
    if (!filterInput) return;
    var q = filterInput.value.trim().toLowerCase();
    var shown = 0;
    factRows.forEach(function (r) {
      var ok = !q || r.getAttribute('data-fact-text').indexOf(q) !== -1 || r.id.toLowerCase() === q;
      r.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (filterCount) filterCount.textContent = '显示 ' + shown + ' / ' + factRows.length + ' 条事实';
  }
  if (filterInput) {
    filterInput.addEventListener('input', applyFilter);
    clearBtn.addEventListener('click', function () { filterInput.value = ''; applyFilter(); filterInput.focus(); });
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[href^="#fact-"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(6);
    var row = document.getElementById('fact-' + id);
    if (row) {
      if (filterInput && row.style.display === 'none') { filterInput.value = ''; applyFilter(); }
      ev.preventDefault();
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      row.classList.add('flash');
      setTimeout(function () { row.classList.remove('flash'); }, 2200);
    }
  });

  // ---- Jump between doc and interactive ----
  var anchorToScreen = JSON.parse(document.getElementById('anchor-map').textContent);
  document.querySelectorAll('.goto-doc-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var anchor = b.getAttribute('data-doc-anchor');
      setMode('doc');
      var el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  document.querySelectorAll('.jump-screen-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var anchor = b.getAttribute('data-anchor');
      var list = anchorToScreen[anchor];
      if (list && list.length) {
        setMode('course');
        showScreen(list[0], true);
      }
    });
  });

  // glossary filter & copy buttons
  var gInput = document.getElementById('glossary-filter');
  if (gInput) {
    var gRows = Array.prototype.slice.call(document.querySelectorAll('.glossary-row'));
    var gCount = document.querySelector('[data-glossary-count]');
    var applyG = function () {
      var q = gInput.value.trim().toLowerCase();
      var n = 0;
      gRows.forEach(function (r) {
        var ok = !q || r.getAttribute('data-gtext').indexOf(q) !== -1;
        r.style.display = ok ? '' : 'none';
        if (ok) n++;
      });
      if (gCount) gCount.textContent = '显示 ' + n + ' / ' + gRows.length + ' 条术语';
    };
    gInput.addEventListener('input', applyG);
    var gClear = document.querySelector('[data-glossary-clear]');
    if (gClear) gClear.addEventListener('click', function () { gInput.value = ''; applyG(); gInput.focus(); });
  }
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy-text') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          var old = btn.textContent;
          btn.textContent = '已复制';
          setTimeout(function () { btn.textContent = old; }, 1600);
        });
      }
    });
  });


  // ---- V1.34.0: 折叠块（<details class="cu-fold">）内的锚点定位自动展开 ----
  function openFoldAncestors(el) {
    var p = el;
    while (p) {
      if (p.tagName === "DETAILS" && p.classList && p.classList.contains("cu-fold") && !p.open) p.open = true;
      p = p.parentElement;
    }
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id && document.getElementById(id);
    if (target) openFoldAncestors(target);
  });
  window.addEventListener("hashchange", function () {
    var id = location.hash ? location.hash.slice(1) : "";
    var target = id && document.getElementById(id);
    if (target) openFoldAncestors(target);
  });
  if (location.hash) {
    var h0 = document.getElementById(location.hash.slice(1));
    if (h0) openFoldAncestors(h0);
  }

  var courseOn = window.__COURSE_ENABLED__ !== false;
  setMode(!courseOn || root.classList.contains('mode-doc') ? 'doc' : 'course', false);
  showScreen(0, false);
})();
