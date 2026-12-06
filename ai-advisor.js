/* 自在小站 · AI 省钱与工具参谋（Amazon Bedrock us-east-2 Serverless 驱动） */
(function () {
  'use strict';

  var ENDPOINT = 'https://r9o4xetuj7.execute-api.us-east-2.amazonaws.com/api/site-assistant';
  var ROUTE_LABELS = {
    '/tools/subsidy-calc/': '打开 2026 个税退税与国补计算器',
    '/tools/id-photo/': '打开证件照裁剪与换底色工具',
    '/tools/pdf-merge/': '打开多图合拼转 PDF 工具',
    '/tools/calculator/': '打开组合房贷与提前还贷计算器',
    '/tools/watermark/': '打开身份证防盗水印工具',
    '/tools/image-compress/': '打开图片无损压缩工具',
    '/tools/text-cleaner/': '打开 PDF 断行合并工具',
    '/tools/qrcode/': '打开二维码生成工具',
    '/deals/china-gov-subsidies/': '查看国家补贴与退税攻略',
    '/deals/china-life-perks/': '查看国内生活与出行羊毛',
    '/deals/ai-free-api/': '查看免费大模型 API 横评',
    '/deals/twitter-dev-stack/': '查看开发者零元购全家桶',
    '/deals/ai-media-free/': '查看 AI 视频生图音乐福利',
    '/deals/free-courses-books/': '查看名校公开课与电子书',
    '/deals/free-alternatives/': '查看商用素材与大牌平替',
    '/deals/free-cloud-hosting/': '查看永久免费云基建攻略',
    '/deals/': '浏览全部 106 项羊毛百科'
  };

  var form = document.getElementById('aiAdvisorForm');
  var input = document.getElementById('aiAdvisorInput');
  var sendBtn = document.getElementById('aiAdvisorSubmit');
  var clearBtn = document.getElementById('aiAdvisorClear');
  var logEl = document.getElementById('aiAdvisorLog');
  var quotaEl = document.getElementById('aiAdvisorQuota');
  var chipsWrap = document.getElementById('aiAdvisorChips');

  if (!form || !input || !logEl) return;

  var history = [];
  var busy = false;

  function setBusy(state) {
    busy = state;
    if (sendBtn) {
      sendBtn.disabled = state;
      sendBtn.textContent = state ? '思考中…' : '提问';
    }
    input.disabled = state;
  }

  function extractRoutes(text) {
    var found = [];
    var seen = {};
    var re = /(\/(?:tools|deals|guide)\/[a-z0-9\-/]*)/gi;
    var m;
    while ((m = re.exec(text)) !== null) {
      var raw = m[1].replace(/[.,;:)）\]"'`]+$/, '');
      if (raw.charAt(raw.length - 1) !== '/') raw += '/';
      if (!seen[raw]) {
        seen[raw] = true;
        found.push(raw);
      }
    }
    return found.slice(0, 4);
  }

  function appendFormattedText(container, text) {
    var lines = String(text || '').split('\n');
    lines.forEach(function (line, idx) {
      if (idx > 0) container.appendChild(document.createElement('br'));
      // Render **bold** and `code` safely via DOM nodes (zero innerHTML)
      var parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      parts.forEach(function (part) {
        if (!part) return;
        if (part.indexOf('**') === 0 && part.slice(-2) === '**' && part.length > 4) {
          var strong = document.createElement('strong');
          strong.textContent = part.slice(2, -2);
          container.appendChild(strong);
        } else if (part.charAt(0) === '`' && part.slice(-1) === '`' && part.length > 2) {
          var code = document.createElement('code');
          code.className = 'ai-inline-code';
          code.textContent = part.slice(1, -1);
          container.appendChild(code);
        } else {
          container.appendChild(document.createTextNode(part));
        }
      });
    });
  }

  function addMessage(role, text, isError) {
    var item = document.createElement('div');
    item.className = 'ai-msg ' + (role === 'user' ? 'is-user' : 'is-assistant') + (isError ? ' is-error' : '');

    var label = document.createElement('span');
    label.className = 'ai-msg-role';
    label.textContent = role === 'user' ? '你' : 'AI 参谋';
    item.appendChild(label);

    var bubble = document.createElement('div');
    bubble.className = 'ai-msg-body';
    appendFormattedText(bubble, text);

    if (role === 'assistant' && !isError) {
      var routes = extractRoutes(text);
      if (routes.length) {
        var linksRow = document.createElement('div');
        linksRow.className = 'ai-route-links';
        routes.forEach(function (route) {
          var a = document.createElement('a');
          a.className = 'ai-route-link';
          a.href = route;
          a.textContent = (ROUTE_LABELS[route] || ('直达 ' + route)) + ' ↗';
          linksRow.appendChild(a);
        });
        bubble.appendChild(linksRow);
      }
    }

    item.appendChild(bubble);
    logEl.appendChild(item);
    logEl.scrollTop = logEl.scrollHeight;
    if (clearBtn) clearBtn.hidden = false;
    return item;
  }

  function addPendingBubble() {
    var item = document.createElement('div');
    item.className = 'ai-msg is-assistant is-pending';
    var label = document.createElement('span');
    label.className = 'ai-msg-role';
    label.textContent = 'AI 参谋';
    var bubble = document.createElement('div');
    bubble.className = 'ai-msg-body';
    bubble.textContent = '正在结合站内 106 项补贴与工具为你整理方案…';
    item.appendChild(label);
    item.appendChild(bubble);
    logEl.appendChild(item);
    logEl.scrollTop = logEl.scrollHeight;
    return item;
  }

  async function ask(question) {
    var q = String(question || '').trim();
    if (!q || busy) return;

    logEl.hidden = false;
    addMessage('user', q, false);
    input.value = '';
    setBusy(true);
    var pending = addPendingBubble();

    try {
      var res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          history: history.slice(-4)
        })
      });
      var data = await res.json().catch(function () { return {}; });
      pending.remove();

      if (!res.ok) {
        addMessage('assistant', data.error || 'AI 参谋暂时繁忙，请稍后再试。', true);
      } else {
        var reply = data.reply || '暂未生成回答，请换一种说法试试。';
        addMessage('assistant', reply, false);
        history.push({ role: 'user', text: q });
        history.push({ role: 'assistant', text: reply });
        if (history.length > 8) history = history.slice(-8);
        if (quotaEl && typeof data.remainingToday === 'number') {
          quotaEl.textContent = '免登录直用 · 今日剩余 ' + data.remainingToday + ' / 20 次';
        }
      }
    } catch (err) {
      pending.remove();
      addMessage('assistant', '网络连接异常，未能连上云端 AI 参谋；站内 106 项羊毛百科和 13 款本地工具依然可离线使用。', true);
    } finally {
      setBusy(false);
      input.focus();
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
  });

  if (chipsWrap) {
    chipsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-prompt]');
      if (!btn || busy) return;
      ask(btn.getAttribute('data-prompt'));
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      history = [];
      logEl.innerHTML = '';
      logEl.hidden = true;
      clearBtn.hidden = true;
      input.focus();
    });
  }
})();
