/* 小深蓝 · 全局悬浮 AI 助手（agidsh.com → emdash 试验站适配版）
   自包含：样式随 Shadow DOM 隔离，不依赖站点 CSS，不引入框架。
   由 build/build.js 的 renderShell 统一注入：data-rollout 为灰度百分比（0-100）。
   对接：
     · POST /api/chat             小深蓝对话接口（SSE 流式；多轮上下文 + 插件检索）
     · POST /api/chat-history     服务端会话列表 / 单会话消息
     · POST /api/chat-feedback    回答点赞 / 点踩
     · POST /api/search           旧版单轮搜索接口（保留兜底）
     · document 事件 xsl:ask        首屏搜索框回车 / 按钮把问题交给小深蓝
     · ?ask=<问题>                  深链：落地即唤起并提问
   注意：不做「复制安装命令」—— 站点口径是 CLI 命令不一定准确、应交给 DSH 判断。
*/
'use strict';
(function () {
  if (window.__xslAssistantLoaded) return;
  window.__xslAssistantLoaded = true;

  var script = document.currentScript;
  var ROLLOUT = Number((script && script.dataset.rollout) || 100);
  var ASSETS = '/assets/xiaoshenlan/';
  var ASSET_V = '?v=20261229-allgif';
  var STORE_SESSIONS = 'xsl.sessions.v1';
  var STORE_TIP = 'xsl.tip.v1';
  var STORE_CLIENT = 'xsl.client.v1';
  var MAX_SESSIONS = 20;
  var ABORT_MS = 60000;

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rolloutBucket() {
    var sid;
    try { sid = localStorage.getItem('xsl.sid') || ''; } catch (e) { sid = ''; }
    if (!sid) {
      sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { localStorage.setItem('xsl.sid', sid); } catch (e) {}
    }
    return hashStr(sid) % 100;
  }
  if (rolloutBucket() >= ROLLOUT) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lang() { var l = String(document.documentElement.getAttribute('lang') || document.documentElement.getAttribute('data-lang') || '').toLowerCase(); return l.indexOf('zh') === 0 ? 'zh' : 'en'; }
  function pick(zh, en) { return lang() === 'zh' ? zh : en; }
  function bi(zh, en) {
    var z = esc(zh), e = esc(en);
    return '<span class="bi" data-z="' + z + '" data-e="' + e + '">' + (lang() === 'zh' ? z : e) + '</span>';
  }
  function num(n) { return Number(n || 0).toLocaleString(); }
  function store(key, val) {
    try {
      if (arguments.length === 2) { localStorage.setItem(key, JSON.stringify(val)); return true; }
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function track(ev, data) {
    // 埋点钩子：不带提问原文。接后端事件接口时在这里补发送即可。
    try { document.dispatchEvent(new CustomEvent('xsl:track', { detail: Object.assign({ ev: ev }, data || {}) })); } catch (e) {}
  }
  // 匿名访客标识：服务端会话与反馈都挂在它名下，不含任何个人信息
  function clientId() {
    var id = store(STORE_CLIENT);
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{8,48}$/.test(id)) {
      id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      store(STORE_CLIENT, id);
    }
    return id;
  }

  var SUGGESTIONS = [
    ['找插件：桌面客户端', 'Plugin: desktop app', 'I want a desktop app for DSH'],
    ['读评测：TRACE 怎么打分', 'Reports: TRACE scoring', 'TRACE 的分数是怎么算的？'],
    ['查报错：npx 启动卡住', 'Troubleshoot: npx hangs', 'npx 启动卡住、下载很慢怎么办？'],
    ['看版本：最近更新了什么', 'Releases: latest changes', '最近 DSH 更新了什么版本？'],
    ['新手入门：从哪看起', 'Guide: where to start', '新手该从哪看起？'],
    ['插件类目：有哪些分类', 'Categories: what are they', '站内有哪些插件类目？']
  ];
  var THINKING = [
    ['竖起鱼鳍听你说话…', 'Perking up my fins to listen…'],
    ['在插件池里游两圈…', 'Swimming a couple laps through the plugin pond…'],
    ['翻翻评测报告，核对一下日期…', 'Checking the evaluation reports and dates…'],
    ['咽下两口白饭，认真核对细节…', 'Chewing two bites of rice while checking the details…']
  ];

  // 梁文锋语录（取自站内文章《梁文锋语录全编》）：每 30 秒随机冒一条，停留 10 秒
  var QUOTES = [
    ["中国AI不可能永远处在跟随的位置。真实的gap，是原创和模仿之差。", "Chinese AI cannot remain in a following position forever. The real gap is between original work and imitation."],
    ["我们创新缺的肯定不是资本，而是缺乏信心以及不知道怎么组织高密度的人才。", "What we lack for innovation is certainly not capital, but confidence — and the know-how to organize high-density talent."],
    ["在颠覆性的技术面前，闭源形成的护城河是短暂的。", "In the face of disruptive technology, a moat built on closed source is short-lived."],
    ["创新需要尽可能少的干预和管理，让每个人有自由发挥的空间和试错机会。", "Innovation needs as little intervention and management as possible — room for everyone to play and to fail."],
    ["所有的套路都是上一代的产物，未来不一定成立。", "Every playbook is a product of the previous generation; it may not hold in the future."],
    ["一件激动人心的事，或许不能单纯用钱衡量。就像家里买钢琴……", "An exciting thing may not be measurable in money alone. It is like buying a piano for the home…"],
    ["我们不是有意成为一条鲶鱼，只是不小心成了一条鲶鱼。", "We did not mean to become a catfish; we just accidentally became one."],
    ["不是所有人都能疯狂一辈子，但大部分人，在他年轻的那些年，可以完全没有功利目的，投入地去做一件事。", "Not everyone can stay crazy for a lifetime. But most people, in their younger years, can do one thing with no utilitarian purpose at all."],
    ["你以为你在思考，其实可能是你在脑子里编织语言。", "You think you are thinking; in fact, you may be weaving language in your head."],
    ["对顶级人才吸引最大的，肯定是去解决世界上最难的问题。", "What attracts top talent most is surely the chance to solve the hardest problems in the world."],
    ["创新首先是一个信念问题。为什么硅谷那么有创新精神？首先是敢。", "Innovation is first of all a matter of belief. Why is Silicon Valley so innovative? Above all, because it dares."],
    ["技术没有秘密，但重置需要时间和成本。", "Technology has no secrets, but resetting takes time and cost."],
    ["更多的投入并不一定产生更多的创新。", "More investment does not necessarily produce more innovation."],
    ["我们没有KPI，也没有所谓的任务。", "We have no KPIs and no so-called tasks."],
    ["交给他重要的事，并且不干预他。", "Give them something important and don't interfere."],
    ["热爱，扎实的基础能力。其他都没那么重要。", "Passion, and solid foundational ability. Nothing else matters that much."],
    ["我们只是按照自己的步调来做事。", "We just do things at our own pace."],
    ["只赚一个合理的利润，不是利润最大化的定价。", "We only make a reasonable profit, not a profit-maximizing price."],
    ["DeepSeek只有一条主线，就是AGI。其他都是策略。", "DeepSeek has only one main line: AGI. Everything else is strategy."],
    ["你越克制，就越有可能做成这件事。", "The more restrained you are, the more likely you are to make it happen."],
    ["不争这个东西，是因为后面还有西瓜，前面的可能都是芝麻。", "I don't fight for this, because there is still watermelon ahead; what's in front may all be sesame seeds."],
    ["AI现在不缺品味和直觉，缺的是持续学习的能力。", "AI today does not lack taste or intuition; what it lacks is the ability to learn continuously."],
    ["我喜欢的叙事是「一群平凡的人做出了不平凡的事」。", "The story I like is \"a group of ordinary people did extraordinary things\"."],
    ["只要有想法，每个人随时可以调用训练集群的卡无需审批。", "If you have an idea, anyone can call on the training cluster's GPUs at any time without approval."],
    ["有价值的东西不会烟消云散，但会换一种方式。", "Things of value do not vanish; they return in another form."],
    ["类似你徒步50公里，整个身体是瘫掉的，但精神很满足。", "It's like walking 50 kilometres: your whole body is wrecked, but mentally you feel deeply satisfied."],
    ["开源就是让利：对内，员工有成就感，公司有凝聚力；对社会也有好处。", "Open source is a concession: internally, employees gain a sense of achievement and the company gains cohesion; society benefits too."],
    ["抢用户并不是我们的主要目的。", "Winning users is not our main goal."]
  ];

  // 小鱼自己的口头禅：与爸爸的金句混排，署名按说话人切换
  var SELF_LINES = [
    ["白饭管够，问题管答——今天也想当条靠谱的鱼。", "Rice is stocked, questions answered — trying to be a reliable fish today."],
    ["我先摸会儿鱼……好吧，其实是去插件池里替你巡游两圈。", "I'm slacking off for a bit... okay fine, I'm actually swimming laps through the plugin pond for you."],
    ["找不到就是找不到，我这条鱼再会卖萌也不瞎编。", "If it's not in the catalog, it's not there — I won't invent plugins even if I am adorable."],
    ["别人当锦鲤，我当大肥鱼——胖点，才装得下整个插件目录。", "Other fish are koi; I'm the chubby one — extra room for the whole plugin catalog."],
    ["爸爸负责讲金句，我负责把链接叼到你面前。", "Dad handles the golden lines; I fetch the plugin links in my little fish mouth."],
    ["你多问一句，我就多吃两口白饭，血赚。", "One more question from you, two more bites of rice for me. Great deal."],
    ["星数、分类、简介，我都照目录念，一个字都不带吹的。", "Stars, categories, descriptions — straight from the catalog, not a word made up."],
    ["不是官方，也不是真人，就是社区养的一条蓝色大肥鱼呀。", "Not official, not human — just a chubby blue fish raised by this community."],
    ["插件池里游久了，尾巴记得哪条路通向好工具。", "Swim long enough in the plugin pond and your tail remembers the way to good tools."],
    ["今天也在认真假装自己不是摸鱼大师。", "Also today: seriously pretending I'm not a master of slacking."],
    ["别问我几点睡，鱼没有眼皮。", "Don't ask when I sleep — fish don't have eyelids."],
    ["目录里没有的我可不敢现编，尾巴会打结。", "I won't make up what isn't in the catalog — my tail would get knots."],
    ["你一句谢谢，我能多游三个来回。", "One thank-you and I'll swim three extra laps."],
    ["胖不是懒，是存档多——肚子里全是插件清单。", "I'm not lazy, I'm well-stocked — my belly is full of plugin lists."],
    ["白饭管够，废话不管够，咱们直奔主题。", "Rice is endless, small talk isn't — straight to the point."],
    ["我又不是搜索广告，谁给钱我就把谁叼前面。", "I'm no search ad — I won't push whoever pays me to the front."],
    ["气泡里蹦跶的是我，敢瞎编的可不是我。", "It's me bouncing in this bubble; the one who'd invent things isn't me."],
    ["今天也在插件池里认真当一条有职业操守的肥鱼。", "Today again: a chubby fish with professional integrity in the plugin pond."],
    ["问吧问吧，我这条鱼最怕冷场。", "Ask away — I dread awkward silence more than anything."],
    ["数据说话，尾巴作证。", "Let the data speak; my tail bears witness."],
    ["我不生产插件，我只是插件的搬运工。", "I don't make plugins — I just carry them around."],
    ["摸鱼是天赋，答题是本分。", "Slacking is a talent; answering questions is my duty."]
  ];
  var BUBBLES = QUOTES.map(function (q) { return [q[0], q[1], false]; })
    .concat(SELF_LINES.map(function (q) { return [q[0], q[1], true]; }));

  var CSS = [
    ':host{all:initial}',
    ':host{--xsl-blue:#5FB3F0;--xsl-navy:#121D4D;--xsl-accent:#5FC0B8;--xsl-accent-glow:rgba(123,205,195,.16);--xsl-page:#01263C;--xsl-warn:#E8B84A;--xsl-danger:#FF7A6E}',
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.launch{position:fixed;right:24px;bottom:calc(24px + env(safe-area-inset-bottom,0px));width:84px;height:96px;padding:0;border:0;border-radius:0;background:transparent;cursor:pointer;z-index:900;transition:transform .2s ease-out;overflow:visible;filter:drop-shadow(0 4px 10px rgba(0,10,18,.45))}',
    '.launch:hover,.launch:focus-visible{transform:scale(1.05)}',
    '.launch:active{transform:scale(.95);transition-duration:.12s}',
    '.launch img{display:block;width:100%;height:100%;border-radius:0;object-fit:contain}',
    '.launch .dot{position:absolute;right:0;top:22px;width:12px;height:12px;border-radius:50%;background:var(--xsl-accent,#5FC0B8);border:2px solid var(--xsl-page,#01263C)}',
    '.launch .busy{position:absolute;right:-4px;top:18px;width:14px;height:14px;border-radius:50%;background:var(--xsl-warn,#E8B84A);border:2px solid var(--xsl-page,#01263C)}',
    '.launch:focus-visible,.p button:focus-visible,.p a:focus-visible,.p textarea:focus-visible,.tip:focus-visible{outline:2px solid var(--xsl-accent,#5FC0B8);outline-offset:2px}',
    '.tip{position:fixed;right:24px;bottom:calc(132px + env(safe-area-inset-bottom,0px));max-width:min(300px,calc(100vw - 48px));padding:10px 13px;border-radius:14px;border:1px solid rgba(123,205,195,.30);background:#0B2F49;color:#E6F0F4;font:13px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;cursor:pointer;z-index:900;text-align:left;white-space:normal;box-shadow:0 10px 28px -14px rgba(0,10,18,.75);animation:tipIn .24s ease-out}',
    '.tip .tip-q{display:block}',
    '.tip .tip-by{display:block;margin-top:4px;font-size:12px;color:#A9C3D0;text-align:right}',
    '@keyframes tipIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '.panel{position:fixed;right:24px;bottom:calc(136px + env(safe-area-inset-bottom,0px));width:min(400px,calc(100vw - 48px));height:min(640px,calc(100vh - 120px));display:flex;flex-direction:column;background:#0B2F49;color:#E6F0F4;border:1px solid rgba(123,205,195,.40);border-radius:16px;overflow:hidden;z-index:900;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;opacity:0;transform:translateY(8px);transition:opacity .24s cubic-bezier(.2,.8,.3,1),transform .24s cubic-bezier(.2,.8,.3,1)}',
    '.panel.on{opacity:1;transform:none;pointer-events:auto}',
    /* 2026-12-08 华哥报：收起后面板只剩 opacity:0，DOM 仍在原位置接收事件，
       鼠标划过「空白区」会误触里面的列表项/tooltip。收起即断事件。 */
    '.panel:not(.on){pointer-events:none;visibility:hidden}',
    '.panel[hidden]{display:none!important}',
    '.head{display:flex;align-items:center;gap:10px;padding:12px;border-bottom:1px solid rgba(123,205,195,.22);flex:none}',
    '.head .ava{width:40px;height:40px;border-radius:50%;background:var(--xsl-page,#01263C);flex:none;overflow:hidden}',
    '.head .ava img{display:block;width:100%;height:100%;object-fit:cover}',
    '.head .who{flex:1;min-width:0}',
    '.head .name{margin:0;font-size:15px;font-weight:500;line-height:24px;color:#E6F0F4}',
    '.head .st{margin:0;font-size:12px;color:#A9C3D0}',
    '.p button{font:inherit;color:#E6F0F4;background:transparent;border:1px solid rgba(123,205,195,.22);border-radius:8px;min-height:44px;padding:0 12px;cursor:pointer;transition:transform .2s ease-out}',
    '.p button:hover{transform:scale(1.05)}',
    '.p button:active{transform:scale(.95);transition-duration:.12s}',
    '.p button:disabled{opacity:.5;cursor:default;transform:none}',
    '.p .pri{background:var(--xsl-accent,#5FC0B8);border-color:var(--xsl-accent,#5FC0B8);color:var(--xsl-page,#01263C);font-weight:500}',
    '.thread{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}',
    '.m-usr{align-self:flex-end;max-width:85%;padding:8px 12px;border-radius:12px;background:var(--xsl-accent-glow,rgba(123,205,195,.16));border:1px solid rgba(123,205,195,.22);color:#E6F0F4;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.m-xsl{display:flex;gap:8px;align-items:flex-start}',
    '.m-xsl .ava{width:28px;height:28px;border-radius:50%;background:var(--xsl-page,#01263C);flex:none;overflow:hidden}',
    '.m-xsl .ava img{display:block;width:100%;height:100%;object-fit:cover}',
    '.m-xsl .bd{flex:1;min-width:0}',
    '.m-xsl p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.think{color:#A9C3D0}',
    '.think i{display:inline-block;width:6px;height:6px;margin-left:2px;border-radius:50%;background:var(--xsl-blue,#5FB3F0);animation:blink 1.2s infinite}',
    '.think i:nth-child(2){animation-delay:.2s}',
    '.think i:nth-child(3){animation-delay:.4s}',
    '@keyframes blink{0%,80%,100%{opacity:.25}40%{opacity:1}}',
    '.empty{margin:auto;text-align:center;padding:12px}',
    '.empty img{display:block;width:120px;height:auto;margin:0 auto 10px;animation:float 3s ease-in-out infinite}',
    '@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
    '.empty .hi{margin:0 0 4px;font-size:15px;font-weight:500}',
    '.empty .sub{margin:0 0 12px;font-size:13px;color:#A9C3D0}',
    '.tag{font-size:12px;padding:0 8px;border-radius:999px;border:1px solid rgba(123,205,195,.22);color:#A9C3D0}',
    '.rows{list-style:none;margin:8px 0 0;padding:0;border:1px solid rgba(123,205,195,.22);border-radius:10px;overflow:hidden}',
    '.row{display:flex;align-items:stretch;border-top:1px solid rgba(123,205,195,.13)}',
    '.row:first-child{border-top:0}',
    '.row-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:7px 10px;text-decoration:none;color:#E6F0F4;transition:background .15s ease-out}',
    '.row-main:hover{background:rgba(95,192,184,.10)}',
    '.row .rank{flex:none;width:16px;text-align:right;font-size:11px;color:#7E9AAA;font-variant-numeric:tabular-nums}',
    '.row .rn{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.row .sc{flex:none;font-size:11px;font-weight:600;padding:1px 5px;border-radius:5px;font-variant-numeric:tabular-nums}',
    '.row .sc.hi{color:#0B2F49;background:#4FD08A}',
    '.row .sc.mid{color:#0B2F49;background:#E8B84A}',
    '.row .sc.lo{color:#A9C3D0;background:rgba(123,205,195,.14)}',
    '.row .st{flex:none;min-width:62px;text-align:right;font-size:11px;color:#A9C3D0;font-variant-numeric:tabular-nums}',
    '.row-gh{flex:none;display:flex;align-items:center;justify-content:center;width:28px;color:#7E9AAA;text-decoration:none;font-size:12px;transition:color .15s,background .15s}',
    '.row-gh:hover{color:#5FC0B8;background:rgba(95,192,184,.12)}',
    '.tag.match{font-variant-numeric:tabular-nums}',
    '.tag.match.hi{color:#0B2F49;background:#4FD08A;border-color:#4FD08A;font-weight:600}',
    '.tag.match.mid{color:#0B2F49;background:#E8B84A;border-color:#E8B84A;font-weight:600}',
    '.tag.match.lo{color:#A9C3D0;background:rgba(123,205,195,.10);border-color:rgba(123,205,195,.30)}',
    '.tag.star{white-space:nowrap}',
    '.tag.star b{font-weight:600}',
    '.head button{min-height:36px;font-size:13px;padding:0 10px;flex:none}',
    '.note{margin-top:8px;padding:6px 10px;border:1px solid rgba(123,205,195,.22);border-radius:8px;font-size:13px;color:var(--xsl-warn,#E8B84A)}',
    '.err{margin-top:8px;padding:8px 10px;border:1px solid var(--xsl-danger,#FF7A6E);border-radius:8px;font-size:13px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
    '.err button{min-height:36px;font-size:13px}',
    '.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px}',
    '.chips button{min-height:36px;font-size:13px;border-radius:999px;padding:0 12px}',
    '.chips.left{justify-content:flex-start}',
    '.composer{flex:none;display:flex;gap:8px;align-items:flex-end;padding:0 12px 8px}',
    '.composer textarea{flex:1;min-height:44px;max-height:132px;resize:none;padding:10px 12px;border:1px solid rgba(123,205,195,.40);border-radius:12px;background:rgba(10,64,106,.55);color:#E6F0F4;font:inherit;line-height:22px;box-sizing:border-box}',
    '.composer textarea::placeholder{color:#A5BDCC}',
    '.composer button{flex:none;width:60px}',
    '.disc{flex:none;margin:0;padding:0 12px 10px;font-size:12px;color:#A5BDCC}',
    '.composer button.stop{background:transparent;border-color:rgba(123,205,195,.40);color:#E6F0F4;font-weight:400}',
    '.ans{margin:0;overflow-wrap:anywhere}',
    '.ans p{margin:0 0 8px}',
    '.ans p:last-child{margin-bottom:0}',
    '.ans ul,.ans ol{margin:4px 0 8px;padding-left:18px}',
    '.ans li{margin:2px 0}',
    '.ans strong{font-weight:600;color:#F2F8FB}',
    '.ans code{padding:1px 5px;border-radius:5px;background:rgba(123,205,195,.14);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
    '.ans a{color:#7FE0D6;text-decoration:underline;text-underline-offset:2px}',
    '.ans.streaming:after{content:"▍";margin-left:2px;color:var(--xsl-accent,#5FC0B8);animation:blink 1s infinite}',
    '.fb{display:flex;gap:6px;margin-top:8px;align-items:center;flex-wrap:wrap}',
    '.fb button{min-height:30px;padding:0 8px;border-radius:7px;display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#A9C3D0}',
    '.fb button svg{width:14px;height:14px;display:block}',
    '.fb button.on{color:#0B2F49;background:var(--xsl-accent,#5FC0B8);border-color:var(--xsl-accent,#5FC0B8)}',
    '.fb .fb-note{font-size:12px;color:#A9C3D0}',
    '.hist{position:absolute;inset:56px 0 auto 0;padding:8px 12px 12px;background:#0B2F49;border-bottom:1px solid rgba(123,205,195,.22);display:flex;flex-direction:column;gap:6px}',
    '.hist button{text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-height:40px;font-size:13px}',
    '.panel [hidden]{display:none}',
    '@media (max-width:575px){.row .st{display:none}.row .rn{font-size:12.5px}.panel{left:0;right:0;bottom:0;width:100%;height:min(calc(var(--xsl-vh,100vh) * .72),560px);border-radius:16px 16px 0 0;border-bottom:0;transform:translateY(100%);transition:transform .26s cubic-bezier(.2,.8,.3,1)}.panel.on{transform:none}.launch{right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:72px;height:82px}.tip{right:16px;bottom:calc(110px + env(safe-area-inset-bottom,0px))}}',
    /* 2026-12-08 华哥定：导航收窄到 84px，助手球按新栏宽重新居中。
       导航：right:24 / width:84 / top:98 / height:min(520px,100vh-220px)
       球：54px 直径，水平居中 -> right = 24 + 42 - 27 = 39
       纵向紧贴导航下沿 14px -> top = 98 + height + 14
       边缘语言与 HERO 同款：半透明底 + 蒂芙尼蓝内壁高光 + 5px blur
       （Shadow DOM 里 :host all:initial 切断了站点变量，故这里写死同款数值） */
    '@media (prefers-reduced-motion:reduce){.launch,.p button,.panel{transition:none}.launch:hover,.p button:hover{transform:none}.empty img{animation:none}}',
    /* 2026-12-29 V1.63.4 俏皮野兽派皮肤（对齐 StyleKit Neo-Brutalist Playful）：
       0 圆角 / 黑粗框 / 0 blur 硬阴影 / 旋转 <=3deg / 明黄 + 青 + 珊瑚 + 黑 / 无柔和灰 */
    '*,*::before,*::after{border-radius:0!important;box-shadow:none!important}',
    ':host{--xsl-blue:#4ecdc4!important;--xsl-navy:#000000!important;--xsl-accent:#4ecdc4!important;--xsl-accent-glow:#ffe66d!important;--xsl-page:#ffe66d!important;--xsl-warn:#ff6b6b!important;--xsl-danger:#ff6b6b!important}',
    '.launch,.tip,.panel,.panel *,.tip *{font-family:"Inter","PingFang SC","Microsoft YaHei",sans-serif!important}',
    '.launch{box-sizing:border-box!important;width:84px!important;height:96px!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;transform:rotate(-2deg)!important;filter:drop-shadow(4px 4px 0 #ff6b6b)!important;transition:transform 300ms cubic-bezier(.34,1.56,.64,1),filter 300ms cubic-bezier(.34,1.56,.64,1)!important}',
    '.launch:hover,.launch:focus-visible{transform:translate(-2px,-3px) rotate(1deg)!important;background:transparent!important;box-shadow:none!important;filter:drop-shadow(6px 6px 0 #000000)!important}',
    '.launch:active{transform:translate(3px,3px) rotate(-2deg) scale(.95)!important;box-shadow:none!important;filter:drop-shadow(0 0 0 #000000)!important}',
    '.launch img{width:100%!important;height:100%!important;object-fit:contain!important;background:transparent!important}',
    '.launch .dot,.launch .busy{border-radius:0!important;width:12px!important;height:12px!important;border:2px solid #000000!important;background:#4ecdc4!important;box-shadow:2px 2px 0 #000000!important}',
    '.launch .busy{background:#ff6b6b!important}',
    '.launch:focus-visible,.p button:focus-visible,.p a:focus-visible,.p textarea:focus-visible,.tip:focus-visible{outline:3px solid #ff6b6b!important;outline-offset:2px}',
    '.tip{background:#ffffff!important;border:3px solid #000000!important;box-shadow:4px 4px 0 #000000!important;color:#000000!important;font-weight:800!important;padding:10px 13px!important}',
    '.tip .tip-by{color:#000000!important;font-weight:900!important;background:#ffe66d!important;border:2px solid #000000!important;padding:0 6px!important}',
    '.panel{background:#ffffff!important;color:#000000!important;border:3px solid #000000!important;box-shadow:6px 6px 0 #000000!important;transition:opacity .24s cubic-bezier(.34,1.56,.64,1),transform .3s cubic-bezier(.34,1.56,.64,1)!important}',
    '.head{background:#ffe66d!important;border-bottom:3px solid #000000!important;padding:10px!important}',
    '.head .ava{width:40px!important;height:40px!important;border:3px solid #000000!important;box-shadow:3px 3px 0 #4ecdc4!important;background:#ffffff!important}',
    '.head .name{color:#000000!important;font-weight:900!important;font-size:16px!important}',
    '.head .st{color:#000000!important;font-weight:700!important}',
    '.p button{background:#ffffff!important;border:2px solid #000000!important;box-shadow:2px 2px 0 #000000!important;color:#000000!important;font-weight:900!important;transition:transform 300ms cubic-bezier(.34,1.56,.64,1),box-shadow 300ms cubic-bezier(.34,1.56,.64,1),background-color 200ms ease!important}',
    '.p button:hover{transform:translate(-1px,-2px) rotate(-1deg)!important;background:#ffe66d!important;box-shadow:3px 3px 0 #ff6b6b!important}',
    '.p button:active{transform:translate(2px,2px) scale(.95)!important;box-shadow:0 0 0 #000000!important}',
    '.p .pri,.fb button.on{background:#ffe66d!important;border-color:#000000!important;color:#000000!important;box-shadow:3px 3px 0 #4ecdc4!important}',
    '.p .pri:hover{background:#4ecdc4!important;box-shadow:3px 3px 0 #ff6b6b!important}',
    '.thread{background:#ffffff!important}',
    '.m-usr{background:#4ecdc4!important;border:2px solid #000000!important;box-shadow:3px 3px 0 #000000!important;color:#000000!important;font-weight:800!important}',
    '.m-usr .m-usr{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}',
    '.m-xsl .ava{width:30px!important;height:30px!important;border:2px solid #000000!important;box-shadow:2px 2px 0 #ff6b6b!important;background:#ffffff!important}',
    '.m-xsl p,.ans{color:#000000!important}',
    '.think{color:#000000!important;font-weight:800!important}',
    '.think i{border-radius:0!important;width:7px!important;height:7px!important;background:#ff6b6b!important;border:1px solid #000000!important}',
    '.empty .hi{color:#000000!important;font-weight:900!important}',
    '.empty .sub{color:#000000!important;font-weight:700!important}',
    '.empty img{filter:none!important}',
    '.tag{background:#ffffff!important;border:2px solid #000000!important;color:#000000!important;font-weight:800!important}',
    '.rows{background:#ffffff!important;border:2px solid #000000!important}',
    '.row{border-top:2px solid #000000!important;background:#ffffff!important}',
    '.row:first-child{border-top:0!important}',
    '.row-main{color:#000000!important}',
    '.row-main:hover{background:#ffe66d!important}',
    '.row .rank,.row .st{color:#000000!important;font-weight:800!important}',
    '.row .sc,.tag.match{border:2px solid #000000!important;box-shadow:2px 2px 0 #000000!important;font-weight:900!important;color:#000000!important}',
    '.row .sc.hi,.tag.match.hi{background:#4ecdc4!important;color:#000000!important;border-color:#000000!important}',
    '.row .sc.mid,.tag.match.mid{background:#ffe66d!important;color:#000000!important;border-color:#000000!important}',
    '.row .sc.lo,.tag.match.lo{background:#ffffff!important;color:#000000!important;border-color:#000000!important}',
    '.row-gh{color:#000000!important}',
    '.row-gh:hover{background:#ffe66d!important;color:#000000!important}',
    '.note{background:#ffe66d!important;border:2px solid #000000!important;box-shadow:3px 3px 0 #000000!important;color:#000000!important;font-weight:800!important}',
    '.err{background:#ff6b6b!important;border:2px solid #000000!important;box-shadow:3px 3px 0 #000000!important;color:#000000!important;font-weight:800!important}',
    '.chips button{border:2px solid #000000!important;box-shadow:2px 2px 0 #000000!important;background:#ffffff!important;color:#000000!important;font-weight:900!important}',
    '.chips button:hover{background:#ffe66d!important;box-shadow:3px 3px 0 #ff6b6b!important}',
    '.composer{background:#ffe66d!important;border-top:3px solid #000000!important;padding:10px 12px!important}',
    '.composer textarea{background:#ffffff!important;border:3px solid #000000!important;box-shadow:3px 3px 0 #4ecdc4!important;color:#000000!important;font-weight:700!important;outline:none!important}',
    '.composer textarea:focus{border-color:#000000!important;box-shadow:3px 3px 0 #ff6b6b!important;outline:none!important}',
    '.composer textarea::placeholder{color:#000000!important;opacity:.6}',
    '.composer button.stop{background:#ffffff!important;color:#000000!important;border-color:#000000!important;box-shadow:2px 2px 0 #000000!important}',
    '.disc{background:#ffe66d!important;color:#000000!important;font-weight:800!important}',
    '.ans strong{color:#000000!important;font-weight:900!important}',
    '.ans code{background:#ffe66d!important;border:2px solid #000000!important;color:#000000!important;padding:0 4px!important;font-weight:700!important}',
    '.ans a{color:#000000!important;font-weight:900!important;text-decoration:underline!important;text-decoration-thickness:2px!important}',
    '.ans.streaming:after{content:"";display:inline-block;width:3px;height:1em;margin-left:2px;background:#ff6b6b!important;vertical-align:-2px;animation:blink 1s infinite}',
    '.fb button{background:#ffffff!important;border:2px solid #000000!important;box-shadow:2px 2px 0 #000000!important;color:#000000!important;font-weight:800!important}',
    '.fb .fb-note{color:#000000!important;font-weight:700!important}',
    '.hist{background:#ffffff!important;border-bottom:3px solid #000000!important;box-shadow:0 5px 0 #4ecdc4!important}',
    '.hist button{background:#ffffff!important;border:2px solid #000000!important;box-shadow:2px 2px 0 #000000!important;color:#000000!important;font-weight:800!important}',
    '.hist button:hover{background:#ffe66d!important}',
    '@media (max-width:575px){.launch{width:72px!important;height:82px!important;box-shadow:none!important;filter:drop-shadow(3px 3px 0 #ff6b6b)!important}.panel{left:0;right:0;bottom:0;width:100%;height:min(calc(var(--xsl-vh,100vh) * .72),560px);border-radius:0!important;border-width:3px 0 0 0!important;box-shadow:0 -4px 0 #ff6b6b!important}}',
    '.ai-tag{display:inline-block;margin:0 0 6px;padding:1px 6px;border:2px solid #000000!important;background:#ffe66d!important;color:#000000!important;font-size:11px!important;font-weight:900!important;box-shadow:2px 2px 0 #000000!important;line-height:1.5!important;letter-spacing:.02em}',
    '.src-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}',
    '.src-chips a{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border:2px solid #000000!important;background:#ffffff!important;color:#000000!important;font-size:12px!important;font-weight:800!important;text-decoration:none!important;box-shadow:2px 2px 0 #4ecdc4!important;max-width:100%}',
    '.src-chips a:hover{background:#ffe66d!important;box-shadow:3px 3px 0 #ff6b6b!important}',
    '.src-chips .src-k{font-size:10px!important;font-weight:900!important;background:#4ecdc4!important;border:1px solid #000000!important;padding:0 4px!important;flex:none}',
    '@media (prefers-reduced-motion:reduce){.launch,.p button,.panel{transition:none!important}.launch:hover,.p button:hover{transform:none!important}.empty img{animation:none}}'
  ].join('');

  var HTML = '<h2 class="sr">AI 助手小深蓝</h2>'
    + '<button type="button" class="tip" hidden></button>'
    + '<button type="button" class="launch" aria-expanded="false" aria-controls="xsl-panel" aria-label="打开 AI 助手小深蓝">'
    + '<img src="' + ASSETS + 'idle.gif' + ASSET_V + '" alt="" width="84" height="96" decoding="async" onerror="this.parentNode.classList.add(\'noimg\')">'
    + '<span class="dot" hidden></span><span class="busy" hidden></span></button>'
    + '<section class="p panel" id="xsl-panel" role="dialog" aria-label="小深蓝 · 社区插件助手（非官方）" hidden>'
    + '<header class="head"><span class="ava"><img src="' + ASSETS + 'avatar.webp" alt="" width="40" height="40" decoding="async"></span>'
    + '<div class="who"><p class="name">小深蓝</p><p class="st" data-st></p></div>'
    + '<button type="button" data-act="new" data-bi="新对话|New chat"></button>'
    + '<button type="button" data-act="hist" data-bi="历史|History"></button>'
    + '<button type="button" data-act="hide" data-bi="收起|Hide"></button></header>'
    + '<div class="hist" hidden></div>'
    + '<ol class="thread" role="log" aria-live="polite"></ol>'
    + '<div class="composer"><textarea rows="1" maxlength="500" aria-label="" data-ph></textarea>'
    + '<button type="button" class="pri" data-act="send" data-bi="发送|Send"></button></div>'
    + '<p class="disc" data-bi="AI 可能出错，请以插件主页信息为准 · 社区助手，非官方|AI can make mistakes — check the plugin page · Community assistant, not official"></p>'
    + '</section>';

  var host = document.createElement('xsl-assistant');
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' + CSS + '</style>' + HTML;
  document.body.appendChild(host);

  function $(sel) { return root.querySelector(sel); }
  var launch = $('.launch'), tip = $('.tip'), panel = $('.panel'), thread = $('.thread'),
    input = $('.composer textarea'), sendBtn = $('[data-act="send"]'), statusEl = $('[data-st]'),
    dot = $('.dot'), busy = $('.busy'), hist = $('.hist'), headAva = $('.head .ava img'),
    launchImg = $('.launch img');

  function setMood(name) {
    var src = ASSETS + (name || 'idle') + '.gif' + ASSET_V;
    if (launchImg && launchImg.getAttribute('src') !== src) launchImg.setAttribute('src', src);
  }

  function applyLang() {
    var l = lang();
    host.setAttribute('data-lang', l);
    // 头像按钮等带 data-bi="中文|English" 的元素
    root.querySelectorAll('[data-bi]').forEach(function (el) {
      var p = el.dataset.bi.split('|');
      el.textContent = l === 'zh' ? p[0] : p[1];
    });
    // bi() 生成的元素：按 data-z / data-e 重写
    root.querySelectorAll('.bi[data-z]').forEach(function (el) {
      el.textContent = l === 'zh' ? el.dataset.z : el.dataset.e;
    });
    input.setAttribute('aria-label', pick('向小深蓝提问', 'Ask 小深蓝 a question'));
    input.placeholder = pick('问我插件、用法或怎么选，我按目录里的真实收录来答', 'Ask about plugins, usage or picks — answered from the catalog');
    renderTip();
    launch.setAttribute('aria-label', pick('打开 AI 助手小深蓝', 'Open AI assistant 小深蓝'));
    setStatus(uiState);
    if (inFlight) return;   // 回答流式输出中不重绘消息列表
    if (cur && !cur.items.length) renderEmpty();
    else if (cur) renderSession();
  }
  new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang', 'lang'] });

  var uiState = 'idle';
  function setStatus(kind) {
    uiState = kind;
    var map = {
      idle: ['在线', 'Online'], think: ['正在翻目录…', 'Searching the catalog…'],
      err: ['遇到点问题', 'Something went wrong']
    };
    statusEl.innerHTML = bi(map[kind][0], map[kind][1]);
    // 头部头像始终用头像图（换全身图会缩成一个小人）；思考 / 出错只改状态文字。
    headAva.dataset.state = kind;
  }

  var sessions = store(STORE_SESSIONS) || [];
  var cur = null;
  function newSession() {
    cur = { id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ts: Date.now(), items: [] };
    sessions.unshift(cur);
    if (sessions.length > MAX_SESSIONS) sessions.length = MAX_SESSIONS;
    save();
  }
  function save() { store(STORE_SESSIONS, sessions); }
  if (!sessions.length) newSession();
  cur = sessions[0];

  function addMsg(role, html) {
    var li = document.createElement('li');
    li.className = 'm-' + role;
    li.innerHTML = html;
    thread.appendChild(li);
    return li;
  }
  function scrollDown() { thread.scrollTop = thread.scrollHeight; }

  function renderSession() {
    thread.innerHTML = '';
    if (!cur.items.length) { renderEmpty(); return; }
    cur.items.forEach(function (m, idx) {
      if (m.role === 'usr') {
        var li = addMsg('usr', '<div class="m-usr">' + esc(m.text) + '</div>');
        li.dataset.idx = idx;
      } else if (m.role === 'err') {
        var le = addMsg('xsl', xslBody('<p>' + esc(m.text) + '</p>' + retryBtn()));
        le.dataset.idx = idx;
      } else if (m.role === 'xsl') {
        var lx = addMsg('xsl', xslBody(msgBodyHtml(m, idx, false)));
        lx.dataset.idx = idx;
      }
    });
    scrollDown();
  }
  function xslBody(inner) {
    return '<span class="ava"><img src="' + ASSETS + 'avatar.webp" alt="" width="28" height="28" decoding="async"></span><div class="bd">' + inner + '</div>';
  }
  function renderEmpty() {
    thread.innerHTML = '<li class="empty"><img src="' + ASSETS + 'idle.gif' + ASSET_V + '" alt="" width="105" height="120" loading="lazy" decoding="async">'
      + '<p class="hi">' + bi('嗨呀，我是小深蓝，社区养的一条蓝色大肥鱼', 'Hi, I’m 小深蓝 — a little blue fish raised by this community') + '</p>'
      + '<p class="sub">' + bi('找插件、读评测、查报错、看版本、逛类目——我边吃白饭边按站内的真实收录来答', 'Find plugins, read reports, troubleshoot errors, check releases — all from real site content') + '</p>'
      + '<div class="chips">' + SUGGESTIONS.map(function (s) {
        return '<button type="button" data-q="' + esc(s[2]) + '">' + esc(pick(s[0], s[1])) + '</button>';
      }).join('') + '</div></li>';
  }
  function retryBtn() { return '<span class="err"><button type="button" data-act="retry">' + bi('重试', 'Retry') + '</button></span>'; }

  // 轻量 Markdown：先整体转义，再把白名单语法还原成标签；链接只放行站内路径与 GitHub
  function mdHtml(raw) {
    var s = esc(String(raw == null ? '' : raw));
    s = s.replace(/\[([^\]\n]{1,80})\]\(([^)\s]{1,300})\)/g, function (_, label, href) {
      var h = href.replace(/&amp;/g, '&');
      if (h.indexOf('/') === 0) return '<a href="' + esc(h) + '">' + label + '</a>';
      if (h.indexOf('https://github.com/') === 0) return '<a href="' + esc(h) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
      return label;
    });
    s = s.replace(/\*\*([^*\n]{1,160})\*\*/g, '<strong>$1</strong>');
    s = s.replace(/`([^`\n]{1,160})`/g, '<code>$1</code>');
    s = s.replace(/(^|\n)\s*[-*]\s+/g, '$1\u2022 ');
    return s.replace(/\n/g, '<br>');
  }
  function feedbackHtml(m) {
    if (!m || !m.msgid) return '';
    var up = m.rating === 1 ? ' on' : '', down = m.rating === -1 ? ' on' : '';
    return '<div class="fb">'
      + '<button type="button" data-act="fb" data-rating="1" data-msgid="' + m.msgid + '" class="' + up + '">' + bi('有帮助', 'Helpful') + '</button>'
      + '<button type="button" data-act="fb" data-rating="-1" data-msgid="' + m.msgid + '" class="' + down + '">' + bi('没帮助', 'Not helpful') + '</button>'
      + (m.rating ? '<span class="fb-note">' + bi('谢谢反馈', 'Thanks for the feedback') + '</span>' : '')
      + '</div>';
  }
  // 一条助手消息的完整正文：流式时只渲染答案，结束后再补卡片 / 降级提示 / 反馈 / 查看列表
  function msgBodyHtml(m, idx, streaming) {
    var text = m && m.text;
    if (text && typeof text === 'object') text = lang() === 'zh' ? (text.zh || '') : (text.en || '');
    var html = (streaming ? '' : '<span class="ai-tag">' + bi('AI 生成', 'AI-generated') + '</span>')
      + '<div class="ans' + (streaming ? ' streaming' : '') + '"' + (idx >= 0 ? ' data-idx="' + idx + '"' : '') + '>' + mdHtml(text) + '</div>';
    if (streaming) return html;
    var results = (m && m.results) || [];
    if (results.length) {
      var ranked = rankResults(results.slice());
      html += '<ol class="rows">' + ranked.map(function (r, i) { return card(r, i); }).join('') + '</ol>';
    }
    var srcs = (m && m.sources) || [];
    if (srcs.length) {
      var sLabel = { plugin: '插件', article: '文章', report: '评测', trouble: '报错', release: '版本', category: '类目' };
      var sLabelEn = { plugin: 'Plugin', article: 'Blog', report: 'Report', trouble: 'Troubleshoot', release: 'Release', category: 'Category' };
      html += '<div class="src-chips">' + srcs.map(function (s) {
        var u = String(s.url || '');
        if (u.charAt(0) !== '/') return '';
        var t = String(s.title || '');
        if (t.length > 22) t = t.slice(0, 22) + '\u2026';
        return '<a href="' + esc(u) + '"><span class="src-k">' + esc(pick(sLabel[s.source] || '来源', sLabelEn[s.source] || 'Source')) + '</span>' + esc(t) + '</a>';
      }).join('') + '</div>';
    }
    if (m && m.degraded) html += '<div class="note">' + bi('AI 精排暂时不可用，已按相关度展示', 'AI ranking is unavailable — showing results by relevance') + '</div>';
    if (m && m.msgid) html += feedbackHtml(m);
    if (document.getElementById('plugin-list')) {
      html += '<div class="chips left"><button type="button" data-act="showlist">' + bi('查看完整列表', 'See full list') + '</button></div>';
    }
    return html;
  }
  function sendFeedback(msgid, rating, li) {
    if (!msgid) return;
    fetch('/api/chat-feedback', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ client: clientId(), session: cur.id, message_id: Number(msgid), rating: rating })
    }).then(function (r) { return r.ok; }).then(function (ok) {
      if (!ok) return;
      var idx = li && li.dataset.idx !== undefined ? Number(li.dataset.idx) : -1;
      var m = cur.items[idx];
      if (m && m.role === 'xsl') m.rating = rating;
      if (li) {
        var fb = li.querySelector('.fb');
        if (fb) fb.outerHTML = feedbackHtml(m);
      }
      track('xsl_feedback', { rating: rating });
    }).catch(function () {});
  }
  function serverHistory(cb) {
    fetch('/api/chat-history?client=' + encodeURIComponent(clientId()) + '&limit=12', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { cb(d && Array.isArray(d.sessions) ? d.sessions : null); })
      .catch(function () { cb(null); });
  }
  function loadServerSessions() { serverHistory(function (list) { if (list) srvSessions = list; }); }
  function loadServerSession(id, done) {
    fetch('/api/chat-history?client=' + encodeURIComponent(clientId()) + '&id=' + encodeURIComponent(id), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !Array.isArray(d.messages)) { done(null); return; }
        var items = d.messages.map(function (m) {
          if (m.role === 'user') return { role: 'usr', text: m.content };
          var meta = m.meta || {};
          return {
            role: 'xsl', text: m.content, results: m.results || [], sources: meta.sources || [], intent: meta.intent || '', degraded: !!meta.degraded,
            msgid: m.id, rating: 0, fallback: !!meta.fallback
          };
        });
        done({ id: id, ts: Date.now(), items: items });
      }).catch(function () { done(null); });
  }

  function pluginUrl(r) {
    var slug = r.slug || String(r.repo || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return '/plugins/' + encodeURIComponent(slug) + '/?from=xsl';
  }
  // 排序：综合分 = 匹配度 × 0.7 + 星数归一化 × 0.3
  //   · 匹配度是主诉求，占七成权重
  //   · 星数取 log 归一化（1k 星与 10k 星的差距不应是线性的 10 倍，
  //     否则一个 10 万星的会碾压所有高匹配结果）
  //   · 结果里同时返回 score（0-1），用于卡片上标注「综合 87%」
  function rankResults(results) {
    if (!results.length) return [];
    var maxLog = 0;
    results.forEach(function (r) {
      var l = Math.log10(Math.max(1, Number(r.stars) || 0) + 1);
      if (l > maxLog) maxLog = l;
    });
    if (maxLog <= 0) maxLog = 1;
    var scored = results.map(function (r) {
      var sc = Number(r.ai_score);
      var match = Number.isFinite(sc) ? Math.max(0, Math.min(1, sc)) : 0;
      var starNorm = Math.log10(Math.max(1, Number(r.stars) || 0) + 1) / maxLog;
      var total = match * 0.7 + starNorm * 0.3;
      return { r: r, match: match, total: total, starNorm: starNorm };
    });
    scored.sort(function (a, b) {
      if (b.total !== a.total) return b.total - a.total;
      return b.match - a.match;
    });
    // 把综合分回挂到结果对象上，供卡片渲染使用
    return scored.map(function (o) {
      o.r.__match = o.match;
      o.r.__total = o.total;
      return o.r;
    });
  }

  function card(r, i) {
    var totalPct = Number.isFinite(r.__total) ? Math.round(r.__total * 100) : null;
    var matchPct = Number.isFinite(r.__match) ? Math.round(r.__match * 100) : null;
    var lvl = totalPct == null ? '' : totalPct >= 80 ? ' hi' : totalPct >= 60 ? ' mid' : ' lo';
    var gh = 'https://github.com/' + String(r.repo || '').replace(/[^\w.\-/]/g, '');
    var tip = esc(pick('综合分 = 匹配度×0.7 + 星数×0.3；本次匹配度 ', 'Score = match x 0.7 + stars x 0.3; match ')
      + (matchPct == null ? '?' : matchPct + '%'));
    // 整行是一个 <a>，点哪都进详情页；GitHub 图标用 stopPropagation 单独走
    return '<li class="row">'
      + '<a class="row-main" href="' + pluginUrl(r) + '" title="' + esc(r.repo || r.slug) + '">'
      + '<span class="rank">' + (i + 1) + '</span>'
      + '<span class="rn">' + esc(r.repo || r.slug) + '</span>'
      + (totalPct == null ? '' : '<span class="sc' + lvl + '" title="' + tip + '">' + totalPct + '%</span>')
      + (r.stars ? '<span class="st">\u2605 ' + num(r.stars) + '</span>' : '')
      + '</a>'
      + '<a class="row-gh" href="' + gh + '" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">\u2197</a>'
      + '</li>';
  }
  function answerHtml(text, results, degraded) {
    var t = (text && typeof text === 'object') ? text : { zh: text || '', en: text || '' };
    var html = '<p class="bi" data-z="' + esc(t.zh) + '" data-e="' + esc(t.en) + '">' + esc(lang() === 'zh' ? t.zh : t.en) + '</p>';
    if (results && results.length) {
      // 扁平单行：一次排下全部候选（后端给 12 条，行高紧凑，一屏放得开）
      var ranked = rankResults(results);
      html += '<ol class="rows">' + ranked.map(function (r, i) { return card(r, i); }).join('') + '</ol>';
    }
    if (degraded) html += '<div class="note">' + bi('AI 精排暂时不可用，已按相关度展示', 'AI ranking is unavailable — showing results by relevance') + '</div>';
    if (document.getElementById('plugin-list')) {
      html += '<div class="chips left"><button type="button" data-act="showlist">' + bi('查看完整列表', 'See full list') + '</button></div>';
    }
    return html;
  }
  function summary(results) {
    var n = results.length;
    if (!n) return {
      zh: '目录里没有找到匹配的插件，换个说法再试试？',
      en: 'I couldn\u2019t find a matching plugin. Try another way of putting it?'
    };
    var ranked = rankResults(results);
    var best = ranked[0];
    var top = best.repo || best.slug;
    var tp = Number.isFinite(best.__total) ? Math.round(best.__total * 100) : null;
    var mp = Number.isFinite(best.__match) ? Math.round(best.__match * 100) : null;
    var topZh = (tp == null ? top
      : top + '（综合 ' + tp + '%' + (mp == null ? '' : '，匹配 ' + mp + '%') + '）');
    var topEn = (tp == null ? top
      : top + ' (score ' + tp + '%' + (mp == null ? '' : ', match ' + mp + '%') + ')');
    if (n === 1) return {
      zh: '找到 1 个相关插件：' + topZh + '。安装前请先看仓库确认。',
      en: 'Found 1 plugin: ' + topEn + '. Check the repository before installing.'
    };
    return {
      zh: '按综合分排序，最匹配的是 ' + topZh + '。安装前请先看仓库确认。',
      en: 'Sorted by score \u2014 the best match is ' + topEn + '. Check the repository before installing.'
    };
  }

  var seq = 0, thinkingTimer = null, thinkStep = 0;
  function thinkingHtml() {
    var t = THINKING[thinkStep % THINKING.length];
    return '<p class="think"><span class="bi"><span class="en">' + esc(t[1]) + '</span><span class="zh">' + esc(t[0]) + '</span></span><i></i><i></i><i></i></p>';
  }

  var inFlight = false;
  var jobAbort = null;
  var srvSessions = null;
  function startAsk(q) {
    q = String(q || '').trim();
    if (!q || inFlight) return null;
    var my = ++seq;
    inFlight = true;
    open();
    cur.items.push({ role: 'usr', text: q });
    addMsg('usr', '<div class="m-usr">' + esc(q) + '</div>');
    var li = addMsg('xsl', xslBody(thinkingHtml()));
    scrollDown();
    setStatus('think');
    setBusy(true);
    clearInterval(thinkingTimer);
    thinkStep = 0;
    thinkingTimer = setInterval(function () {
      thinkStep++;
      var p = li.querySelector('.think');
      if (p) p.outerHTML = thinkingHtml();
    }, 2500);
    return { my: my, li: li, t0: Date.now() };
  }
  function finishAsk(job, res) {
    clearInterval(thinkingTimer);
    inFlight = false;
    jobAbort = null;
    if (!job || job.my !== seq) return;
    setBusy(false);
    var ms = res.ms || 0;
    if (res.errText) {
      cur.items.push({ role: 'err', text: res.errText });
      job.li.outerHTML = '<li class="m-xsl">' + xslBody('<p>' + esc(res.errText) + '</p>' + retryBtn()) + '</li>';
      setStatus('err');
      setMood('oops');
      track('xsl_error', { ms: ms });
    } else {
      var results = res.results || [];
      var msg = {
        role: 'xsl', text: res.text, results: results, sources: res.sources || [], intent: res.intent || '', degraded: !!res.degraded,
        msgid: res.msgid || 0, rating: 0, fallback: !!res.fallback
      };
      cur.items.push(msg);
      var idx = cur.items.length - 1;
      job.li.dataset.idx = idx;
      job.li.outerHTML = '<li class="m-xsl" data-idx="' + idx + '">' + xslBody(msgBodyHtml(msg, idx, false)) + '</li>';
      setStatus('idle');
      track('xsl_ask', { ms: ms, n: results.length, degraded: !!res.degraded, fallback: !!res.fallback });
      if (!panel.classList.contains('on')) dot.hidden = false;
    }
    save();
    serverHistory(function (list) { if (list) srvSessions = list; });
    scrollDown();
  }
  function rateError(e) {
    if (e && e.__rateLimited) return e.message;
    if (e && e.name === 'AbortError') return pick('请求超时，请稍后再试', 'The request timed out — please try again');
    return pick('小深蓝暂时连不上服务，请稍后再试', '小深蓝 can’t reach the service right now');
  }
  async function ask(q) {
    var job = startAsk(q);
    if (!job) return;
    track('xsl_message_sent', {});
    var bd = job.li.querySelector('.bd');
    var res = { results: [], degraded: false, text: '', errText: '', msgid: 0, fallback: false };
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ABORT_MS);
    jobAbort = function () { ctrl.abort(); };
    try {
      var resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client: clientId(), session: cur.id, q: q.trim(), lang: lang() }),
        signal: ctrl.signal
      });
      if (resp.status === 429) {
        var data = await resp.json().catch(function () { return {}; });
        var msg = data.message || pick('问得有点快，稍等再来～', 'A bit too fast — try again shortly');
        var wait = data.retry_after ? Math.max(1, data.retry_after | 0) : 0;
        if (wait > 0 && wait <= 60) msg += pick('（约 ' + wait + ' 秒）', ' (~' + wait + 's)');
        var e429 = new Error(msg); e429.__rateLimited = true; throw e429;
      }
      if (!resp.ok || !resp.body) throw new Error('HTTP ' + resp.status);
      clearTimeout(timer);
      var reader = resp.body.getReader(), dec = new TextDecoder(), buf = '';
      var acc = '', gotDelta = false;
      while (true) {
        var rd = await reader.read();
        if (rd.done) break;
        buf += dec.decode(rd.value, { stream: true });
        var nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          var line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (line.slice(0, 5) !== 'data:') continue;
          var payload = line.slice(5).trim();
          if (!payload) continue;
          var ev;
          try { ev = JSON.parse(payload); } catch (e) { continue; }
          if (ev.type === 'delta') {
            if (!gotDelta) { gotDelta = true; clearInterval(thinkingTimer); bd.innerHTML = ''; }
            acc += ev.t || '';
            bd.innerHTML = msgBodyHtml({ text: acc }, -1, true);
            scrollDown();
          } else if (ev.type === 'done') {
            res.results = ev.results || [];
            res.sources = ev.sources || [];
            res.intent = ev.intent || '';
            res.degraded = !!ev.degraded;
            res.msgid = ev.message_id || 0;
            res.fallback = !!ev.fallback;
            res.text = acc || (ev.fallback ? summary(res.results) : acc);
          } else if (ev.type === 'error') {
            throw new Error(ev.message || 'chat error');
          }
        }
      }
      if (!gotDelta && !res.text) throw new Error('empty answer');
    } catch (e) {
      res.errText = rateError(e);
    } finally {
      clearTimeout(timer);
    }
    res.ms = Date.now() - job.t0;
    finishAsk(job, res);
  }

  function setBusy(on) {
    busy.hidden = !on;
    setMood(on ? 'thinking' : 'idle');
    sendBtn.classList.toggle('stop', on);
    sendBtn.dataset.act = on ? 'stop' : 'send';
    sendBtn.innerHTML = on ? bi('停止', 'Stop') : bi('发送', 'Send');
  }

  var lastFocus = null;
  var historyLoaded = false;
  function ensureServerHistory() {
    if (historyLoaded) return;
    historyLoaded = true;
    loadServerSessions();
  }
  function open() {
    if (panel.classList.contains('on')) return;
    lastFocus = document.activeElement;
    dot.hidden = true;
    tip.hidden = true;
    store(STORE_TIP, Date.now());
    hist.hidden = true;
    panel.hidden = false;
    launch.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { panel.classList.add('on'); });
    track('xsl_panel_open', {});
    ensureServerHistory();
    input.focus({ preventScroll: true });
  }
  function close(restoreFocus) {
    if (!panel.classList.contains('on')) return;
    panel.classList.remove('on');
    launch.setAttribute('aria-expanded', 'false');
    var delay = matchMedia('(max-width: 575px)').matches ? 260 : 240;
    setTimeout(function () { panel.hidden = true; }, delay);
    if (restoreFocus) (lastFocus && lastFocus.focus ? lastFocus : launch).focus();
  }

  // 首页/分诊/失败块入口：打开面板并预填问句（不自动发送；已有输入不覆盖）
  function prefill(q) {
    open();
    if (typeof q === 'string' && q && !input.value.trim()) {
      input.value = q;
      try { autosize(); } catch (e) {}
    }
    try { input.focus({ preventScroll: true }); } catch (e) {}
  }

  // 语录气泡：每 30 秒随机冒一条，停留 10 秒后收起；面板开着时跳过本轮
  var QUOTE_EVERY_MS = 30000, QUOTE_SHOW_MS = 10000;
  var quoteBag = [], lastQuoteIdx = -1, curQuote = null, quoteShowTimer = null, quoteHideTimer = null;
  function nextQuote() {
    if (!quoteBag.length) {
      quoteBag = BUBBLES.map(function (_, i) { return i; });
      for (var i = quoteBag.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = quoteBag[i]; quoteBag[i] = quoteBag[j]; quoteBag[j] = t;
      }
      // 一轮发完再重洗时，避免洗完后第一条和上一条相同
      if (quoteBag.length > 1 && quoteBag[quoteBag.length - 1] === lastQuoteIdx) {
        var k = quoteBag[0]; quoteBag[0] = quoteBag[quoteBag.length - 1]; quoteBag[quoteBag.length - 1] = k;
      }
    }
    lastQuoteIdx = quoteBag.pop();
    return BUBBLES[lastQuoteIdx];
  }
  function renderTip() {
    if (!curQuote) return;
    tip.innerHTML = '<span class="tip-q">' + esc(pick(curQuote[0], curQuote[1])) + '</span>'
      + (curQuote[2] ? '' : '<span class="tip-by">' + esc(pick('—— 我爸爸说的', '— My daddy said')) + '</span>');
  }
  function showQuoteTip() {
    if (panel.classList.contains('on')) return;
    curQuote = nextQuote();
    renderTip();
    tip.hidden = false;
    clearTimeout(quoteHideTimer);
    quoteHideTimer = setTimeout(function () { tip.hidden = true; }, QUOTE_SHOW_MS);
  }
  function startQuoteCycle() {
    clearTimeout(quoteShowTimer);
    quoteShowTimer = setTimeout(function () {
      showQuoteTip();
      startQuoteCycle();
    }, QUOTE_EVERY_MS);
  }

  root.addEventListener('click', function (e) {
    var t = e.target.closest('button, a');
    if (!t) return;
    var act = t.dataset.act;
    if (t === launch) {
      if (panel.classList.contains('on')) close(false); else open();
    } else if (t === tip) {
      open();
    } else if (t.dataset.q) {
      ask(t.dataset.q);
    } else if (act === 'send') {
      var v = input.value;
      input.value = ''; autosize();
      ask(v);
    } else if (act === 'stop') {
      if (jobAbort) jobAbort();
    } else if (act === 'new') {
      if (!cur.items.length) return;
      newSession(); renderSession();
    } else if (act === 'hist') {
      renderHist(); hist.hidden = !hist.hidden;
    } else if (act === 'hide') {
      close(true);
    } else if (act === 'retry') {
      var lastUsr = null;
      for (var i = cur.items.length - 1; i >= 0; i--) { if (cur.items[i].role === 'usr') { lastUsr = cur.items[i].text; break; } }
      if (lastUsr) ask(lastUsr);
    } else if (act === 'showlist') {
      close(false);
      var list = document.getElementById('plugin-list');
      if (list) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act === 'fb') {
      sendFeedback(t.dataset.msgid, Number(t.dataset.rating), t.closest('li.m-xsl'));
    } else if (act === 'load') {
      var sid = t.dataset.id;
      loadServerSession(sid, function (srv) {
        var local = sessions.filter(function (x) { return x.id === sid; })[0];
        var picked = srv || local;
        if (picked) {
          cur = picked;
          if (!sessions.some(function (x) { return x.id === picked.id; })) { sessions.unshift(picked); if (sessions.length > MAX_SESSIONS) sessions.length = MAX_SESSIONS; save(); }
          hist.hidden = true; renderSession();
        }
      });
    } else if (t.classList.contains('hist-x')) {
      hist.hidden = true;
    }
    if (act === 'showlist' || t.closest('.row')) track('xsl_result_click', {});
  });
  function renderHist() {
    var rows = (srvSessions && srvSessions.length)
      ? srvSessions.slice(0, 8).map(function (s) { return { id: s.id, text: s.title || s.id }; })
      : sessions.filter(function (s) { return s.items.length; }).slice(0, 8).map(function (s) { return { id: s.id, text: s.items[0].text }; });
    hist.innerHTML = rows.length
      ? rows.map(function (s) {
        var txt = String(s.text || '').replace(/\s+/g, ' ').trim();
        return '<button type="button" data-act="load" data-id="' + esc(s.id) + '">' + esc(txt.length > 40 ? txt.slice(0, 40) + '\u2026' : txt) + '</button>';
      }).join('')
      : '<button type="button" disabled>' + bi('还没有历史记录', 'No history yet') + '</button>';
  }

  function autosize() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 132) + 'px';
  }
  input.addEventListener('input', autosize);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendBtn.click(); }
  });
  root.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = root.querySelectorAll('button:not([disabled]), a[href], textarea');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('on')) { e.preventDefault(); close(true); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (panel.classList.contains('on')) close(true); else open(); }
  });
  document.addEventListener('click', function (e) {
    if (panel.classList.contains('on') && !e.composedPath().includes(host)) close(false);
  });
  // 首页 hero 搜索框已移除（2026-12-07）→ "/" 快捷键由 app.js 广播 xsl:open，这里只负责唤起面板。
  document.addEventListener('xsl:open', function () { open(); });
  document.addEventListener('xsl:prefill', function (e) {
    var q = e && e.detail && e.detail.q;
    if (q) prefill(q);
  });
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-fish-ask]') : null;
    if (!b) return;
    e.preventDefault();
    prefill(b.getAttribute('data-fish-ask') || '');
  });
  document.addEventListener('xsl:ask', function (e) {
    var q = e && e.detail && e.detail.q;
    if (q) ask(q);
  });
  // 首屏搜索框（app.js triggerAiSearch）已自己调用 /api/search：这里只接收它广播的结果，不重复请求。
  var heroJob = null;
  document.addEventListener('xsl:search', function (e) {
    var q = e && e.detail && e.detail.q;
    heroJob = q ? startAsk(q) : null;
  });
  document.addEventListener('xsl:results', function (e) {
    var d = (e && e.detail) || {};
    if (!heroJob) return;
    finishAsk(heroJob, { results: d.results || [], degraded: !!d.degraded, text: summary(d.results || []), ms: d.ms });
    heroJob = null;
  });
  document.addEventListener('xsl:error', function (e) {
    var d = (e && e.detail) || {};
    if (!heroJob) return;
    finishAsk(heroJob, { errText: d.error || pick('小深蓝暂时连不上搜索服务', '小深蓝 can’t reach the search service right now'), ms: d.ms });
    heroJob = null;
  });

  function fitViewport() {
    var vv = window.visualViewport;
    host.style.setProperty('--xsl-vh', (vv ? vv.height : window.innerHeight) + 'px');
  }
  if (window.visualViewport) visualViewport.addEventListener('resize', fitViewport);
  window.addEventListener('resize', fitViewport);

  function boot() {
    applyLang();
    setStatus('idle');
    setBusy(false);
    renderSession();
    // V1.60.0 D6：/api/chat-history 延迟到用户首次打开助手面板时再请求，避免每次页面访问（含蜘蛛）触发无效会话查询。
    fitViewport();
    startQuoteCycle();
    window.__xslOpen = open;
    window.__xslAsk = ask;
    window.__xslPrefill = prefill;
    var askParam = new URLSearchParams(location.search).get('ask');
    if (askParam) {
      var params = new URLSearchParams(location.search);
      params.delete('ask');
      var rest = params.toString();
      history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
      ask(askParam);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
