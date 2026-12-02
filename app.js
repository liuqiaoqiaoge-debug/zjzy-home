(function () {
  'use strict';

  var STORAGE_KEYS = {
    theme: 'zjzy_theme',
    bookmarks: 'zjzy_bookmarks_v2',
    todos: 'zjzy_todos_v2',
    pomo: 'zjzy_pomo_v2',
    notes: 'zjzy_notes_v2'
  };

  var CATEGORY_LABELS = {
    ai: 'AI 助手',
    create: '创作效率',
    dev: '开发工具',
    learn: '学习资讯'
  };

  var DEFAULT_BOOKMARKS = [
    { id: 'bm-chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', desc: '通用对话、资料整理与多模态提问', cat: 'ai', pinned: true },
    { id: 'bm-claude', name: 'Claude', url: 'https://claude.ai/', desc: '长文本精读、写作润色与代码协作', cat: 'ai', pinned: true },
    { id: 'bm-deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com/', desc: '中文深度思考与逻辑推理助手', cat: 'ai', pinned: true },
    { id: 'bm-gemini', name: 'Gemini', url: 'https://gemini.google.com/', desc: '多模态理解、资料检索与灵感探索', cat: 'ai', pinned: false },
    { id: 'bm-kimi', name: 'Kimi', url: 'https://kimi.moonshot.cn/', desc: '长文档解析、网页摘要与中文检索', cat: 'ai', pinned: false },
    { id: 'bm-notion', name: 'Notion', url: 'https://www.notion.so/', desc: '个人知识库、项目文档与信息归档', cat: 'create', pinned: false },
    { id: 'bm-canva', name: 'Canva', url: 'https://www.canva.cn/', desc: '海报、配图与演示文稿快速排版', cat: 'create', pinned: false },
    { id: 'bm-excalidraw', name: 'Excalidraw', url: 'https://excalidraw.com/', desc: '手绘风流程图、架构草图与白板', cat: 'create', pinned: false },
    { id: 'bm-github', name: 'GitHub', url: 'https://github.com/', desc: '开源项目、代码托管与技术检索', cat: 'dev', pinned: true },
    { id: 'bm-kiro', name: 'Kiro', url: 'https://kiro.dev/', desc: '面向规格驱动开发的 AI 编程工具', cat: 'dev', pinned: false },
    { id: 'bm-mdn', name: 'MDN Web Docs', url: 'https://developer.mozilla.org/zh-CN/', desc: '权威前端 HTML、CSS 与 JS 文档', cat: 'dev', pinned: false },
    { id: 'bm-bilibili', name: '哔哩哔哩', url: 'https://www.bilibili.com/', desc: '课程教程、科普视频与技术分享', cat: 'learn', pinned: false }
  ];

  var SEARCH_ENGINES = {
    local: { label: '筛选', placeholder: '输入关键词即时筛选收藏、提示词与笔记（按 / 聚焦，Tab 切换引擎）' },
    baidu: { label: '百度搜索', placeholder: '在百度中搜索内容，按回车新标签页打开', url: 'https://www.baidu.com/s?wd=' },
    google: { label: 'Google 搜索', placeholder: '在 Google 中搜索内容，按回车新标签页打开', url: 'https://www.google.com/search?q=' },
    github: { label: '搜 GitHub', placeholder: '搜索开源仓库与代码，按回车新标签页打开', url: 'https://github.com/search?q=' },
    bilibili: { label: '搜 B 站', placeholder: '在哔哩哔哩搜索教程与视频，按回车新标签页打开', url: 'https://search.bilibili.com/all?keyword=' },
    zhihu: { label: '搜知乎', placeholder: '在知乎搜索经验与讨论，按回车新标签页打开', url: 'https://www.zhihu.com/search?type=content&q=' },
    metaso: { label: '秘塔 AI 搜', placeholder: '使用秘塔 AI 搜索问答，按回车新标签页打开', url: 'https://metaso.cn/?q=' }
  };

  var PROMPT_SCENES = [
    {
      id: 'read',
      name: '文章精读',
      role: '你是一位擅长信息提炼的资深研究编辑。请帮我彻底读懂下面这篇资料：',
      tasks: [
        '先用 3 句话概括核心结论与作者真正想解决的问题。',
        '拆解文章的论证主线、关键论据与最容易被忽略的前提假设。',
        '列出 3 个值得继续追问或落地的思考题。'
      ]
    },
    {
      id: 'subtitle',
      name: '视频字幕提纲',
      role: '你是一位擅长整理学习笔记的课程助教。请将下面这段视频字幕整理为可直接复习的知识提纲：',
      tasks: [
        '去掉口语冗余与重复内容，按主题逻辑重新分节。',
        '提炼关键概念定义、核心步骤、实用案例和避坑要点。',
        '在文末生成 5 道自测小问题（附简要参考答案）帮助巩固记忆。'
      ]
    },
    {
      id: 'doc',
      name: '会议与文件重点',
      role: '你是一位高效的项目助理。请快速梳理下面这份文档或会议记录里的关键信息：',
      tasks: [
        '提取已经达成的结论、待确认的争议点与潜在风险。',
        '按「事项 / 负责方向 / 优先级 / 截止节点」整理行动清单。',
        '如果信息有缺失或含糊之处，单独列出需要补问的清单。'
      ]
    },
    {
      id: 'polish',
      name: '周报与文案润色',
      role: '你是一位表达清晰克制的文字编辑。请帮我优化下面的草稿，让它更专业、好读、重点突出：',
      tasks: [
        '保留原意与事实数据，删去空话套话，理顺因果和先后顺序。',
        '先给出精修后的成稿，再附一个更简短的版本方便发消息或汇报。',
        '简要点出你最关键的 2 处修改思路。'
      ]
    },
    {
      id: 'debug',
      name: '代码排错优化',
      role: '你是一位经验丰富的全栈工程师。请帮我定位并解决下面这段代码或报错的问题：',
      tasks: [
        '先指出最可能的根本原因，而不是只给表面绕过方案。',
        '给出可直接替换的最小修复代码，并标注改动位置。',
        '说明如何验证修复生效，以及是否有边界条件需要注意。'
      ]
    },
    {
      id: 'translate',
      name: '中英地道互译',
      role: '你是一位母语级双语译者。请将下面的内容进行准确、自然、地道的中英互译（中文译英文，英文译中文）：',
      tasks: [
        '提供「自然流畅版」和「偏正式书面版」两个译文供选择。',
        '遇到专业术语或文化表达，保留准确含义，不生硬直译。',
        '对 2-3 处关键措辞做一句简短注释。'
      ]
    },
    {
      id: 'social',
      name: '小红书与公众号改写',
      role: '你是一位擅长做实用干货传播的新媒体编辑。请把下面的内容改写成适合小红书或公众号分享的高打开率干货帖：',
      tasks: [
        '先给 5 个不标题党、但有具体数字或痛点钩子的备选标题。',
        '正文按「痛点开场 → 3-5 步清晰方法 → 结尾互动提问」排版，段落短小易读。',
        '在文末补充 5-8 个精准检索标签。'
      ]
    },
    {
      id: 'resume',
      name: '简历 STAR 精修',
      role: '你是一位资深招聘官与简历顾问。请按 STAR 法则帮我重写下面这段工作或项目经历：',
      tasks: [
        '去掉流水账描述，突出动作动词、关键难点与可量化结果（缺失数据时标出建议补充的指标）。',
        '提炼 3 条可直接贴进简历的高密度要点。',
        '列出面试官最可能针对这段经历追问的 3 个问题。'
      ]
    },
    {
      id: 'excel',
      name: 'Excel 与 SQL 公式',
      role: '你是一位数据分析师。请根据我描述的数据结构与需求，直接给出可靠的 Excel 公式或 SQL 查询：',
      tasks: [
        '先直接给出可复制粘贴的公式或 SQL 代码块。',
        '逐段解释每个函数或子句的作用，方便我按实际列名微调。',
        '补充 1 个边界情况提醒（如空值、重复行或兼容旧版 Excel）。'
      ]
    },
    {
      id: 'study',
      name: '零基础学习路线',
      role: '你是一位擅长把复杂知识拆简单的私人教练。请围绕下面的目标制定一份能坚持落地的学习计划：',
      tasks: [
        '按 4 周拆解每周学习目标、核心知识点和每天 30 分钟可执行任务。',
        '每阶段给出 1 个检验学会与否的实战小作业。',
        '提醒初学者最容易踩的 3 个弯路。'
      ]
    },
    {
      id: 'decision',
      name: '方案对比决策',
      role: '你是一位理性务实的商业顾问。请帮我客观对比下面几个备选方案，做出更稳妥的选择：',
      tasks: [
        '从成本、时间、效果上限、试错风险 4 个维度进行横向对比。',
        '指出每个方案最适合的前提条件和最致命的短板。',
        '给出明确的推荐排序以及下一步最小验证动作。'
      ]
    },
    {
      id: 'email',
      name: '高情商沟通回复',
      role: '你是一位懂职场分寸的沟通专家。请帮我针对下面的场景起草得体、清晰、不卑不亢的回复：',
      tasks: [
        '提供「简短微信消息版」和「正式邮件版」两个版本。',
        '既清楚表达核心诉求或边界，又照顾对方感受、推动事情落地。',
        '如果对方可能提出反对，附带一句温和的备选应对话术。'
      ]
    }
  ];

  var FORMAT_MAP = {
    bullets: '请使用清晰的分层要点清单排版，每个要点先给加粗小标题。',
    table: '请优先使用 Markdown 表格呈现核心对比、维度或行动项。',
    feynman: '请用通俗易懂的大白话与生活类比讲解，确保外行也能一次看懂。',
    actions: '请按时间或依赖顺序拆解为可直接照做的分步清单。'
  };

  var TONE_MAP = {
    concise: '表达风格要求：简洁直给，少客套，直接输出高密度干货。',
    deep: '表达风格要求：深入透彻，补充背后的底层逻辑、权衡与常见误区。',
    gentle: '表达风格要求：温和自然、有条理，适合直接分享给同事或朋友阅读。'
  };

  // Helpers
  function $(id) { return document.getElementById(id); }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('本地存储空间不足，建议先导出备份');
    }
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (!text) {
      showToast('没有可复制的内容');
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || '已复制到剪贴板');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || '已复制到剪贴板');
    } catch (e) {
      showToast('复制失败，请手动选中复制');
    }
    document.body.removeChild(ta);
  }

  function normalizeUrl(raw) {
    var s = (raw || '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    try {
      var u = new URL(s);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      return u.href;
    } catch (e) {
      return '';
    }
  }

  function getHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return url;
    }
  }

  function formatDateKey(d) {
    var dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function formatClock(d) {
    var dt = d || new Date();
    return String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0') + ':' + String(dt.getSeconds()).padStart(2, '0');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // State
  var state = {
    engine: 'local',
    query: '',
    bookmarkCat: 'all',
    bookmarks: loadJson(STORAGE_KEYS.bookmarks, null) || DEFAULT_BOOKMARKS.slice(),
    todos: loadJson(STORAGE_KEYS.todos, []),
    pomo: loadJson(STORAGE_KEYS.pomo, { date: formatDateKey(), count: 0 }),
    promptScene: 'read',
    notes: [],
    activeNoteId: null,
    noteView: 'edit'
  };

  if (state.pomo.date !== formatDateKey()) {
    state.pomo = { date: formatDateKey(), count: 0 };
    saveJson(STORAGE_KEYS.pomo, state.pomo);
  }

  function initNotesState() {
    var saved = loadJson(STORAGE_KEYS.notes, null);
    if (Array.isArray(saved) && saved.length > 0) {
      state.notes = saved;
    } else {
      // Check legacy v1 localStorage keys if user had previous note
      var legacy = '';
      try {
        legacy = localStorage.getItem('zjzy_private_note') || localStorage.getItem('privateNote') || localStorage.getItem('zjzy_note') || '';
      } catch (e) {}
      state.notes = [
        {
          id: 'note-welcome',
          title: legacy ? '之前的随手记' : '欢迎使用多篇灵感本',
          body: legacy || '# 今日记录\n\n这里支持**自动保存**与轻量 Markdown 预览：\n\n- 随时记下文章摘录、待查资料或会议要点\n- 按 `/` 可快速在顶部检索站内收藏与笔记\n- 点击右上角「备份」可将所有书签、待办和笔记导出为 JSON',
          updatedAt: Date.now()
        }
      ];
      saveJson(STORAGE_KEYS.notes, state.notes);
    }
    state.activeNoteId = state.notes[0].id;
  }

  // Theme
  function initTheme() {
    var btn = $('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_KEYS.theme, next); } catch (e) {}
      showToast(next === 'dark' ? '已切换至深色模式' : '已切换至浅色模式');
    });
  }

  // Greeting & Today Summary
  function updateTodaySummary() {
    var el = $('todaySummary');
    if (!el) return;
    var now = new Date();
    var weeks = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    var pending = state.todos.filter(function (t) { return !t.done; }).length;
    var dateText = (now.getMonth() + 1) + ' 月 ' + now.getDate() + ' 日 ' + weeks[now.getDay()];
    el.textContent = dateText + ' · 待办 ' + pending + ' 项 · 专注 ' + state.pomo.count + ' 个番茄';
  }

  // Aggregate Search
  function initSearch() {
    var form = $('globalSearchForm');
    if (!form) return;
    var engineBtns = Array.from(document.querySelectorAll('#engineGroup .engine-tab'));
    var input = $('globalSearchInput');
    var submitBtn = $('searchSubmitBtn');
    var clearBtn = $('clearSearchBtn');

    function setEngine(engineKey) {
      state.engine = engineKey;
      var conf = SEARCH_ENGINES[engineKey];
      engineBtns.forEach(function (btn) {
        var active = btn.dataset.engine === engineKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });
      input.placeholder = conf.placeholder;
      submitBtn.textContent = conf.label;
      if (engineKey === 'local') {
        state.query = input.value.trim().toLowerCase();
        renderBookmarks();
        renderNoteList();
      } else {
        state.query = '';
        renderBookmarks();
        renderNoteList();
      }
    }

    engineBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setEngine(btn.dataset.engine);
        input.focus();
      });
    });

    input.addEventListener('input', function () {
      clearBtn.hidden = input.value.length === 0;
      if (state.engine === 'local') {
        state.query = input.value.trim().toLowerCase();
        renderBookmarks();
        renderNoteList();
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        var keys = Object.keys(SEARCH_ENGINES);
        var nextIdx = (keys.indexOf(state.engine) + 1) % keys.length;
        setEngine(keys[nextIdx]);
      }
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      clearBtn.hidden = true;
      state.query = '';
      renderBookmarks();
      renderNoteList();
      input.focus();
    });

    $('globalSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (state.engine === 'local') {
        state.query = q.toLowerCase();
        renderBookmarks();
        renderNoteList();
        if (q) $('bookmarks').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (!q) {
        showToast('请先输入要搜索的关键词');
        input.focus();
        return;
      }
      var target = SEARCH_ENGINES[state.engine].url + encodeURIComponent(q);
      window.open(target, '_blank', 'noopener,noreferrer');
    });

    // Global keyboard shortcut: '/' focuses search
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var tag = document.activeElement && document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          input.focus();
          input.select();
        }
      }
    });
  }

  // Bookmarks
  function renderBookmarks() {
    var grid = $('bookmarkGrid');
    if (!grid) return;
    var empty = $('bookmarkEmpty');
    var q = state.query;

    var list = state.bookmarks.filter(function (bm) {
      if (state.bookmarkCat === 'pinned' && !bm.pinned) return false;
      if (state.bookmarkCat !== 'all' && state.bookmarkCat !== 'pinned' && bm.cat !== state.bookmarkCat) return false;
      if (q) {
        var hay = (bm.name + ' ' + bm.desc + ' ' + bm.url + ' ' + (CATEGORY_LABELS[bm.cat] || '')).toLowerCase();
        return hay.indexOf(q) !== -1;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      return 0;
    });

    $('bookmarkCount').textContent = '当前显示 ' + list.length + ' / 共 ' + state.bookmarks.length + ' 个站点，可自由增删、置顶与导出备份';

    grid.innerHTML = '';
    empty.hidden = list.length > 0;

    list.forEach(function (bm) {
      var card = document.createElement('article');
      card.className = 'bm-card' + (bm.pinned ? ' is-pinned' : '');
      var host = getHost(bm.url);
      var glyph = (bm.name || '?').trim().slice(0, 2);

      card.innerHTML =
        '<div class="bm-top">' +
          '<a class="bm-link-main" href="' + escapeHtml(bm.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="bm-glyph" aria-hidden="true">' + escapeHtml(glyph) + '</span>' +
            '<span class="bm-titles">' +
              '<span class="bm-name">' + escapeHtml(bm.name) + '</span>' +
              '<span class="bm-host">' + escapeHtml(host) + '</span>' +
            '</span>' +
          '</a>' +
          '<div class="bm-actions">' +
            '<button type="button" class="bm-mini-btn' + (bm.pinned ? ' is-active' : '') + '" data-bm-pin="' + escapeHtml(bm.id) + '" aria-label="' + (bm.pinned ? '取消置顶' : '置顶该站点') + '" title="' + (bm.pinned ? '取消置顶' : '置顶') + '">' +
              '<svg viewBox="0 0 16 16" width="14" height="14" fill="' + (bm.pinned ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.2 9.8 5.8l4 .6-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4-2.9-2.8 4-.6L8 2.2Z"/></svg>' +
            '</button>' +
            '<button type="button" class="bm-mini-btn" data-bm-edit="' + escapeHtml(bm.id) + '" aria-label="编辑该站点" title="编辑">' +
              '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.3 2.5 13.5 4.7 5.5 12.7H3.3v-2.2l8-8Z"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<p class="bm-desc">' + escapeHtml(bm.desc || '常用在线工具与参考网站') + '</p>' +
        '<div class="bm-foot">' +
          '<span>' + escapeHtml(CATEGORY_LABELS[bm.cat] || '其他') + '</span>' +
          '<a class="bm-open" href="' + escapeHtml(bm.url) + '" target="_blank" rel="noopener noreferrer">前往 ↗</a>' +
        '</div>';

      grid.appendChild(card);
    });
  }

  function initBookmarks() {
    if (!$('bookmarkGrid')) return;
    var tabs = Array.from(document.querySelectorAll('#bookmarkCategoryTabs .seg-item'));
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.bookmarkCat = tab.dataset.cat;
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderBookmarks();
      });
    });

    var dialog = $('bookmarkDialog');
    var form = $('bookmarkForm');
    var delBtn = $('bmDeleteBtn');

    function openBookmarkModal(existing) {
      $('bookmarkDialogTitle').textContent = existing ? '编辑常用网站' : '添加常用网站';
      $('bmId').value = existing ? existing.id : '';
      $('bmName').value = existing ? existing.name : '';
      $('bmUrl').value = existing ? existing.url : '';
      $('bmDesc').value = existing ? existing.desc : '';
      $('bmCat').value = existing ? existing.cat : 'ai';
      $('bmPinned').checked = existing ? !!existing.pinned : false;
      delBtn.hidden = !existing;
      dialog.showModal();
      $('bmName').focus();
    }

    $('openAddBookmarkBtn').addEventListener('click', function () {
      openBookmarkModal(null);
    });

    $('bookmarkGrid').addEventListener('click', function (e) {
      var pinBtn = e.target.closest('[data-bm-pin]');
      if (pinBtn) {
        var id = pinBtn.dataset.bmPin;
        var item = state.bookmarks.find(function (b) { return b.id === id; });
        if (item) {
          item.pinned = !item.pinned;
          saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
          renderBookmarks();
          showToast(item.pinned ? '已置顶「' + item.name + '」' : '已取消置顶');
        }
        return;
      }
      var editBtn = e.target.closest('[data-bm-edit]');
      if (editBtn) {
        var target = state.bookmarks.find(function (b) { return b.id === editBtn.dataset.bmEdit; });
        if (target) openBookmarkModal(target);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('bmName').value.trim();
      var url = normalizeUrl($('bmUrl').value);
      var desc = $('bmDesc').value.trim();
      var cat = $('bmCat').value;
      var pinned = $('bmPinned').checked;
      var id = $('bmId').value;

      if (!name || !url) {
        showToast('请填写有效的网站名称和 http/https 网址');
        return;
      }

      if (id) {
        var idx = state.bookmarks.findIndex(function (b) { return b.id === id; });
        if (idx !== -1) {
          state.bookmarks[idx] = { id: id, name: name, url: url, desc: desc, cat: cat, pinned: pinned };
        }
        showToast('已更新「' + name + '」');
      } else {
        state.bookmarks.unshift({
          id: 'bm-' + Date.now(),
          name: name,
          url: url,
          desc: desc,
          cat: cat,
          pinned: pinned
        });
        showToast('已添加「' + name + '」');
      }

      saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
      renderBookmarks();
      dialog.close();
    });

    delBtn.addEventListener('click', function () {
      var id = $('bmId').value;
      if (!id) return;
      state.bookmarks = state.bookmarks.filter(function (b) { return b.id !== id; });
      saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
      renderBookmarks();
      dialog.close();
      showToast('已删除该站点');
    });

    renderBookmarks();
  }

  // Toolbox Tabs & Tools (each module initializes independently if present in DOM)
  function initToolbox() {
    var tabs = Array.from(document.querySelectorAll('#toolboxTabs .seg-item'));
    var panels = {
      text: $('panel-text'),
      image: $('panel-image'),
      qr: $('panel-qr'),
      focus: $('panel-focus'),
      convert: $('panel-convert')
    };

    if (window.ZizaiExtra) {
      document.querySelectorAll('[data-img-root]').forEach(function (root) {
        window.ZizaiExtra.mountImageCompressor(root, showToast);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.dataset.tool;
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].hidden = k !== key;
        });
        if (key === 'qr') renderQrCode();
      });
    });

    // 1. Text Cleaner & Stats
    var textInput = $('textCleanerInput');
    function updateTextStats() {
      if (!textInput) return;
      var s = textInput.value;
      var zhMatches = s.match(/[\u4e00-\u9fff]/g);
      var enMatches = s.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
      var zhCount = zhMatches ? zhMatches.length : 0;
      var enCount = enMatches ? enMatches.length : 0;
      var lines = s.length === 0 ? 0 : s.split(/\r?\n/).length;
      var readMin = (zhCount + enCount) === 0 ? 0 : Math.max(1, Math.ceil((zhCount / 380) + (enCount / 220)));

      $('statChars').textContent = String(s.length);
      $('statZh').textContent = String(zhCount);
      $('statWords').textContent = String(enCount);
      $('statLines').textContent = String(lines);
      $('statRead').textContent = readMin + ' 分钟';
    }

    if (textInput) {
      textInput.addEventListener('input', updateTextStats);

      document.querySelectorAll('[data-text-op]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = textInput.value;
          if (!s.trim()) {
            showToast('请先粘贴需要处理的文本');
            return;
          }
          var op = btn.dataset.textOp;
          if (op === 'mergePdf') {
            s = s.replace(/\r\n/g, '\n')
                 .replace(/\n{3,}/g, '\n\n')
                 .split('\n\n')
                 .map(function (para) {
                   return para.replace(/([^\n])\n([^\n])/g, function (_, a, b) {
                     var isCjk = /[\u4e00-\u9fff，。！？；：、]/.test(a) || /[\u4e00-\u9fff]/.test(b);
                     return isCjk ? a + b : a + ' ' + b;
                   });
                 })
                 .join('\n\n');
            showToast('已合并 PDF 断行');
          } else if (op === 'trimEmpty') {
            s = s.replace(/\r\n/g, '\n').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).join('\n');
            showToast('已清理多余空行与首尾空格');
          } else if (op === 'dedupe') {
            var seen = Object.create(null);
            s = s.replace(/\r\n/g, '\n').split('\n').filter(function (line) {
              if (seen[line]) return false;
              seen[line] = true;
              return true;
            }).join('\n');
            showToast('已完成按行去重');
          } else if (op === 'stripMd') {
            s = s.replace(/^#{1,6}\s+/gm, '')
                 .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
                 .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
                 .replace(/(`{1,3})([^`]+)\1/g, '$2')
                 .replace(/(\*\*|__)(.*?)\1/g, '$2')
                 .replace(/(\*|_)(.*?)\1/g, '$2')
                 .replace(/^>\s?/gm, '')
                 .replace(/^[-*+]\s+/gm, '');
            showToast('已去除常见 Markdown 标记');
          } else if (op === 'halfWidth') {
            var map = { '，': ',', '。': '.', '！': '!', '？': '?', '；': ';', '：': ':', '（': '(', '）': ')', '【': '[', '】': ']', '“': '"', '”': '"', '‘': "'", '’': "'", '　': ' ' };
            s = s.replace(/[，。！？；：（）【】“”‘’　]/g, function (ch) { return map[ch] || ch; })
                 .replace(/[\uFF01-\uFF5E]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0); });
            showToast('已转为半角符号与字符');
          }
          textInput.value = s;
          updateTextStats();
        });
      });

      $('textClearBtn').addEventListener('click', function () {
        textInput.value = '';
        updateTextStats();
        textInput.focus();
      });

      $('textCopyBtn').addEventListener('click', function () {
        copyText(textInput.value, '已复制处理后的文本');
      });
    }

    // 2. Local QR Generator
    function renderQrCode() {
      if (!$('qrCanvas') || !window.ZizaiQR) return;
      var val = $('qrInput').value.trim() || 'https://zjzy.loc.cc/';
      var size = Number($('qrSize').value) || 420;
      var style = $('qrStyle').value;
      var fg = style === 'moss' ? '#1E5641' : '#171C18';
      try {
        var qr = window.ZizaiQR.renderToCanvas($('qrCanvas'), val, { size: size, fg: fg, bg: '#FFFFFF' });
        $('qrStatus').textContent = '已生成 QR 版本 V' + qr.version + '（' + qr.size + '×' + qr.size + '），纯本地编码，手机直接扫码可用。';
      } catch (err) {
        $('qrStatus').textContent = err.message || '内容无法编码，请缩短文字长度。';
      }
    }

    if ($('qrCanvas')) {
      try {
        var qTxt = new URLSearchParams(window.location.search).get('text');
        if (qTxt) $('qrInput').value = qTxt.slice(0, 180);
      } catch (e) {}
      $('qrInput').addEventListener('input', renderQrCode);
      $('qrSize').addEventListener('change', renderQrCode);
      $('qrStyle').addEventListener('change', renderQrCode);
      $('qrUseCurrentBtn').addEventListener('click', function () {
        $('qrInput').value = 'https://zjzy.loc.cc/';
        renderQrCode();
      });
      $('qrDownloadBtn').addEventListener('click', function () {
        renderQrCode();
        var a = document.createElement('a');
        a.href = $('qrCanvas').toDataURL('image/png');
        a.download = 'zjzy-qrcode.png';
        a.click();
        showToast('已下载二维码 PNG');
      });
      renderQrCode();
    }

    // 3. Pomodoro & Daily Todo
    if ($('pomoDisplay')) {
      var pomoTotalSec = 25 * 60;
      var pomoRemainSec = pomoTotalSec;
      var pomoTimer = null;
      var pomoIsFocus = true;

      function renderPomo() {
        var m = Math.floor(pomoRemainSec / 60);
        var s = pomoRemainSec % 60;
        $('pomoDisplay').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        $('pomoStatsText').textContent = '今日已完成 ' + state.pomo.count + ' 个专注番茄';
        $('pomoStartBtn').textContent = pomoTimer ? '暂停' : (pomoRemainSec < pomoTotalSec ? '继续' : '开始专注');
        updateTodaySummary();
      }

      function playChime() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          var ctx = new Ctx();
          [523.25, 659.25, 783.99].forEach(function (freq, i) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
            gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.16 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.16);
            osc.stop(ctx.currentTime + i * 0.16 + 0.5);
          });
        } catch (e) {}
      }

      var pomoTabs = Array.from(document.querySelectorAll('#pomoModeTabs .seg-item'));
      pomoTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          clearInterval(pomoTimer);
          pomoTimer = null;
          var mins = Number(tab.dataset.mins) || 25;
          pomoIsFocus = mins === 25;
          pomoTotalSec = mins * 60;
          pomoRemainSec = pomoTotalSec;
          pomoTabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
          renderPomo();
        });
      });

      $('pomoStartBtn').addEventListener('click', function () {
        if (pomoTimer) {
          clearInterval(pomoTimer);
          pomoTimer = null;
          renderPomo();
          return;
        }
        pomoTimer = setInterval(function () {
          pomoRemainSec--;
          if (pomoRemainSec <= 0) {
            clearInterval(pomoTimer);
            pomoTimer = null;
            pomoRemainSec = 0;
            playChime();
            if (pomoIsFocus) {
              state.pomo.count += 1;
              state.pomo.date = formatDateKey();
              saveJson(STORAGE_KEYS.pomo, state.pomo);
              showToast('完成一个专注番茄，起来活动一下吧');
            } else {
              showToast('休息结束，可以开始下一轮专注');
            }
            pomoRemainSec = pomoTotalSec;
          }
          renderPomo();
        }, 1000);
        renderPomo();
      });

      $('pomoResetBtn').addEventListener('click', function () {
        clearInterval(pomoTimer);
        pomoTimer = null;
        pomoRemainSec = pomoTotalSec;
        renderPomo();
      });

      function renderTodos() {
        var list = $('todoList');
        list.innerHTML = '';
        var doneCount = state.todos.filter(function (t) { return t.done; }).length;
        var total = state.todos.length;

        $('todoProgressText').textContent = doneCount + ' / ' + total + ' 已完成';
        $('todoProgressBar').style.width = total ? Math.round((doneCount / total) * 100) + '%' : '0%';
        $('todoEmptyHint').hidden = total > 0;
        $('clearDoneTodosBtn').hidden = doneCount === 0;
        updateTodaySummary();

        state.todos.forEach(function (todo) {
          var li = document.createElement('li');
          li.className = 'todo-item' + (todo.done ? ' is-done' : '');
          li.innerHTML =
            '<label>' +
              '<input type="checkbox" data-todo-toggle="' + escapeHtml(todo.id) + '"' + (todo.done ? ' checked' : '') + '>' +
              '<span>' + escapeHtml(todo.text) + '</span>' +
            '</label>' +
            '<button type="button" class="bm-mini-btn" data-todo-del="' + escapeHtml(todo.id) + '" aria-label="删除待办">✕</button>';
          list.appendChild(li);
        });
      }

      $('todoForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var input = $('todoInput');
        var text = input.value.trim();
        if (!text) return;
        state.todos.unshift({ id: 'td-' + Date.now(), text: text, done: false });
        saveJson(STORAGE_KEYS.todos, state.todos);
        input.value = '';
        renderTodos();
      });

      $('todoList').addEventListener('change', function (e) {
        var id = e.target.dataset.todoToggle;
        if (!id) return;
        var item = state.todos.find(function (t) { return t.id === id; });
        if (item) {
          item.done = e.target.checked;
          saveJson(STORAGE_KEYS.todos, state.todos);
          renderTodos();
        }
      });

      $('todoList').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-todo-del]');
        if (!btn) return;
        state.todos = state.todos.filter(function (t) { return t.id !== btn.dataset.todoDel; });
        saveJson(STORAGE_KEYS.todos, state.todos);
        renderTodos();
      });

      $('clearDoneTodosBtn').addEventListener('click', function () {
        state.todos = state.todos.filter(function (t) { return !t.done; });
        saveJson(STORAGE_KEYS.todos, state.todos);
        renderTodos();
        showToast('已清理已完成的待办');
      });

      renderPomo();
      renderTodos();
    }

    // 4. JSON, Timestamp & Password
    if ($('jsonInput')) {
      $('jsonFormatBtn').addEventListener('click', function () {
        var raw = $('jsonInput').value.trim();
        if (!raw) { $('jsonStatus').textContent = '请先粘贴 JSON 内容。'; return; }
        try {
          var obj = JSON.parse(raw);
          $('jsonInput').value = JSON.stringify(obj, null, 2);
          $('jsonStatus').textContent = '校验通过，已按 2 空格缩进美化。';
        } catch (err) {
          $('jsonStatus').textContent = 'JSON 语法有误：' + err.message;
        }
      });

      $('jsonMinifyBtn').addEventListener('click', function () {
        var raw = $('jsonInput').value.trim();
        if (!raw) { $('jsonStatus').textContent = '请先粘贴 JSON 内容。'; return; }
        try {
          var obj = JSON.parse(raw);
          $('jsonInput').value = JSON.stringify(obj);
          $('jsonStatus').textContent = '校验通过，已压缩为单行。';
        } catch (err) {
          $('jsonStatus').textContent = 'JSON 语法有误：' + err.message;
        }
      });

      $('jsonCopyBtn').addEventListener('click', function () {
        copyText($('jsonInput').value, '已复制 JSON 内容');
      });

      function tickUnix() {
        $('liveUnixSec').textContent = String(Math.floor(Date.now() / 1000));
      }
      tickUnix();
      setInterval(tickUnix, 1000);

      function convertTimestamp() {
        var raw = $('tsInput').value.trim();
        if (!raw) return;
        if (/^-?\d{10,13}$/.test(raw)) {
          var num = Number(raw);
          var ms = raw.length <= 10 ? num * 1000 : num;
          var dt = new Date(ms);
          if (isNaN(dt.getTime())) {
            $('tsResult').textContent = '无法解析该时间戳。';
            return;
          }
          var localStr = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0') + ' ' + formatClock(dt);
          $('tsResult').textContent = '本地时间：' + localStr + ' · ISO：' + dt.toISOString();
        } else {
          var parsed = new Date(raw.replace(/-/g, '/'));
          if (isNaN(parsed.getTime())) {
            parsed = new Date(raw);
          }
          if (isNaN(parsed.getTime())) {
            $('tsResult').textContent = '格式无法识别，请输入 10/13 位数字或 YYYY-MM-DD HH:mm:ss';
            return;
          }
          $('tsResult').textContent = '秒级：' + Math.floor(parsed.getTime() / 1000) + ' · 毫秒级：' + parsed.getTime();
        }
      }

      $('tsNowBtn').addEventListener('click', function () {
        $('tsInput').value = String(Math.floor(Date.now() / 1000));
        convertTimestamp();
      });
      $('tsConvertBtn').addEventListener('click', convertTimestamp);
      $('tsInput').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); convertTimestamp(); }
      });

      function generatePassword() {
        var len = Number($('pwdLength').value) || 16;
        $('pwdLenVal').textContent = String(len);
        var pools = [];
        if ($('pwdUpper').checked) pools.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
        if ($('pwdLower').checked) pools.push('abcdefghijkmnopqrstuvwxyz');
        if ($('pwdDigits').checked) pools.push('23456789');
        if ($('pwdSymbols').checked) pools.push('!@#$%^&*()-_=+');
        if (pools.length === 0) {
          $('pwdLower').checked = true;
          pools.push('abcdefghijkmnopqrstuvwxyz');
        }
        var all = pools.join('');
        var arr = new Uint32Array(len);
        crypto.getRandomValues(arr);
        var chars = [];
        for (var i = 0; i < pools.length && i < len; i++) {
          chars.push(pools[i][arr[i] % pools[i].length]);
        }
        for (var j = chars.length; j < len; j++) {
          chars.push(all[arr[j] % all.length]);
        }
        var shuf = new Uint32Array(chars.length);
        crypto.getRandomValues(shuf);
        for (var k = chars.length - 1; k > 0; k--) {
          var r = shuf[k] % (k + 1);
          var tmp = chars[k];
          chars[k] = chars[r];
          chars[r] = tmp;
        }
        $('pwdOutput').value = chars.join('');
      }

      $('pwdLength').addEventListener('input', generatePassword);
      ['pwdUpper', 'pwdLower', 'pwdDigits', 'pwdSymbols'].forEach(function (id) {
        $(id).addEventListener('change', generatePassword);
      });
      $('pwdGenBtn').addEventListener('click', generatePassword);
      $('pwdCopyBtn').addEventListener('click', function () {
        copyText($('pwdOutput').value, '已复制随机密码');
      });
      generatePassword();
    }
  }

  // Interactive Prompt Workshop
  function initPromptWorkshop() {
    var tabsWrap = $('promptSceneTabs');
    if (!tabsWrap) return;
    tabsWrap.innerHTML = '';

    PROMPT_SCENES.forEach(function (scene) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-item' + (scene.id === state.promptScene ? ' is-active' : '');
      btn.dataset.scene = scene.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(scene.id === state.promptScene));
      btn.textContent = scene.name;
      btn.addEventListener('click', function () {
        state.promptScene = scene.id;
        Array.from(tabsWrap.children).forEach(function (c) {
          var active = c === btn;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-selected', String(active));
        });
        buildPrompt();
      });
      tabsWrap.appendChild(btn);
    });

    function buildPrompt() {
      var scene = PROMPT_SCENES.find(function (s) { return s.id === state.promptScene; }) || PROMPT_SCENES[0];
      var format = FORMAT_MAP[$('promptFormat').value] || '';
      var tone = TONE_MAP[$('promptTone').value] || '';
      var raw = $('promptUserInput').value.trim();

      var lines = [
        scene.role,
        '',
        '请按以下要求处理：',
        '1. ' + scene.tasks[0],
        '2. ' + scene.tasks[1],
        '3. ' + scene.tasks[2],
        '',
        format,
        tone,
        '',
        '--- 待处理内容 ---',
        raw || '【在此粘贴你的文章、字幕、记录或草稿】'
      ];
      var out = lines.join('\n');
      $('promptOutput').value = out;
      $('promptCharCount').textContent = out.length + ' 字';
    }

    $('promptUserInput').addEventListener('input', buildPrompt);
    $('promptFormat').addEventListener('change', buildPrompt);
    $('promptTone').addEventListener('change', buildPrompt);
    $('copyPromptBtn').addEventListener('click', function () {
      copyText($('promptOutput').value, '已复制完整提示词，去粘贴给 AI 即可');
    });

    var sharePromptBtn = $('sharePromptLinkBtn');
    if (sharePromptBtn) {
      sharePromptBtn.addEventListener('click', function () {
        var params = new URLSearchParams();
        params.set('scene', state.promptScene);
        params.set('format', $('promptFormat').value);
        params.set('tone', $('promptTone').value);
        var shareUrl = window.location.origin + '/tools/ai-prompts/?' + params.toString();
        copyText(shareUrl, '已复制提示词模板分享链接');
      });
    }

    // Apply URL query parameters if arriving via shared link
    try {
      var sp = new URLSearchParams(window.location.search);
      var qScene = sp.get('scene');
      var qFormat = sp.get('format');
      var qTone = sp.get('tone');
      if (qScene && PROMPT_SCENES.some(function (s) { return s.id === qScene; })) {
        state.promptScene = qScene;
        Array.from(tabsWrap.children).forEach(function (c) {
          var active = c.dataset.scene === qScene;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-selected', String(active));
        });
      }
      if (qFormat && FORMAT_MAP[qFormat]) $('promptFormat').value = qFormat;
      if (qTone && TONE_MAP[qTone]) $('promptTone').value = qTone;
    } catch (e) {}

    buildPrompt();
  }

  // Multi-Note Auto-Save Markdown Notebook
  function renderSimpleMarkdown(md) {
    var safe = escapeHtml(md || '');
    var lines = safe.split(/\r?\n/);
    var html = [];
    var inList = false;

    function formatInline(text) {
      return text
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    }

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (/^[-*+]\s+/.test(trimmed)) {
        if (!inList) { html.push('<ul>'); inList = true; }
        html.push('<li>' + formatInline(trimmed.replace(/^[-*+]\s+/, '')) + '</li>');
        return;
      }
      if (inList) { html.push('</ul>'); inList = false; }

      if (!trimmed) return;
      if (/^###\s+/.test(trimmed)) html.push('<h3>' + formatInline(trimmed.slice(4)) + '</h3>');
      else if (/^##\s+/.test(trimmed)) html.push('<h2>' + formatInline(trimmed.slice(3)) + '</h2>');
      else if (/^#\s+/.test(trimmed)) html.push('<h1>' + formatInline(trimmed.slice(2)) + '</h1>');
      else if (/^&gt;\s?/.test(trimmed)) html.push('<blockquote>' + formatInline(trimmed.replace(/^&gt;\s?/, '')) + '</blockquote>');
      else html.push('<p>' + formatInline(line) + '</p>');
    });
    if (inList) html.push('</ul>');
    return html.join('') || '<p class="helper-text">这篇笔记还是空的。</p>';
  }

  function renderNoteList() {
    var listEl = $('noteList');
    if (!listEl) return;
    var q = ($('noteFilterInput').value || state.query || '').trim().toLowerCase();
    var filtered = state.notes.filter(function (n) {
      if (!q) return true;
      return (n.title + ' ' + n.body).toLowerCase().indexOf(q) !== -1;
    });

    listEl.innerHTML = '';
    if (filtered.length === 0) {
      listEl.innerHTML = '<li class="helper-text" style="padding:10px;">没有匹配的笔记</li>';
      return;
    }

    filtered.forEach(function (note) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'note-item-btn' + (note.id === state.activeNoteId ? ' is-active' : '');
      var dt = new Date(note.updatedAt || Date.now());
      var snippet = (note.body || '').replace(/[#*`>\-\n]+/g, ' ').trim().slice(0, 28) || '空白内容';
      btn.innerHTML =
        '<span class="note-item-title">' + escapeHtml(note.title || '未命名笔记') + '</span>' +
        '<span class="note-item-meta">' + (dt.getMonth() + 1) + '/' + dt.getDate() + ' · ' + escapeHtml(snippet) + '</span>';
      btn.addEventListener('click', function () {
        state.activeNoteId = note.id;
        loadActiveNote();
        renderNoteList();
      });
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  function getActiveNote() {
    return state.notes.find(function (n) { return n.id === state.activeNoteId; }) || state.notes[0];
  }

  function loadActiveNote() {
    var note = getActiveNote();
    if (!note) return;
    state.activeNoteId = note.id;
    $('noteTitleInput').value = note.title || '';
    $('noteBodyInput').value = note.body || '';
    $('noteCharState').textContent = (note.body || '').length + ' 字';
    if (state.noteView === 'preview') {
      $('notePreview').innerHTML = renderSimpleMarkdown(note.body);
    }
  }

  function initNotebook() {
    if (!$('noteList')) return;
    initNotesState();

    var saveTimer = null;
    function scheduleSave() {
      $('noteSaveState').textContent = '正在保存……';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var note = getActiveNote();
        if (!note) return;
        note.title = $('noteTitleInput').value.trim() || '未命名笔记';
        note.body = $('noteBodyInput').value;
        note.updatedAt = Date.now();
        // Keep most recently edited note at top
        state.notes.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
        saveJson(STORAGE_KEYS.notes, state.notes);
        $('noteSaveState').textContent = '已自动保存 ' + formatClock();
        $('noteCharState').textContent = note.body.length + ' 字';
        renderNoteList();
      }, 360);
    }

    $('noteTitleInput').addEventListener('input', scheduleSave);
    $('noteBodyInput').addEventListener('input', function () {
      $('noteCharState').textContent = $('noteBodyInput').value.length + ' 字';
      scheduleSave();
    });
    $('noteFilterInput').addEventListener('input', renderNoteList);

    var viewTabs = Array.from(document.querySelectorAll('#noteViewTabs .seg-item'));
    viewTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.noteView = tab.dataset.view;
        viewTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        var isPreview = state.noteView === 'preview';
        $('noteBodyInput').hidden = isPreview;
        $('notePreview').hidden = !isPreview;
        if (isPreview) {
          $('notePreview').innerHTML = renderSimpleMarkdown($('noteBodyInput').value);
        }
      });
    });

    $('newNoteBtn').addEventListener('click', function () {
      var n = { id: 'note-' + Date.now(), title: '新灵感 ' + formatDateKey(), body: '', updatedAt: Date.now() };
      state.notes.unshift(n);
      state.activeNoteId = n.id;
      saveJson(STORAGE_KEYS.notes, state.notes);
      // Switch to edit view
      viewTabs[0].click();
      loadActiveNote();
      renderNoteList();
      $('noteTitleInput').focus();
      $('noteTitleInput').select();
      showToast('已新建空白笔记');
    });

    $('exportNoteMdBtn').addEventListener('click', function () {
      var note = getActiveNote();
      if (!note) return;
      var fname = (note.title || 'zjzy-note').replace(/[\\/:*?"<>|]/g, '-') + '.md';
      downloadFile(fname, '# ' + (note.title || '未命名笔记') + '\n\n' + (note.body || ''), 'text/markdown;charset=utf-8');
      showToast('已导出 Markdown 文件');
    });

    $('exportNoteTxtBtn').addEventListener('click', function () {
      var note = getActiveNote();
      if (!note) return;
      var fname = (note.title || 'zjzy-note').replace(/[\\/:*?"<>|]/g, '-') + '.txt';
      downloadFile(fname, (note.title || '未命名笔记') + '\n\n' + (note.body || ''), 'text/plain;charset=utf-8');
      showToast('已导出纯文本文件');
    });

    $('deleteNoteBtn').addEventListener('click', function () {
      var note = getActiveNote();
      if (!note) return;
      if (state.notes.length <= 1) {
        note.title = '空白笔记';
        note.body = '';
        note.updatedAt = Date.now();
        saveJson(STORAGE_KEYS.notes, state.notes);
        loadActiveNote();
        renderNoteList();
        showToast('已清空当前笔记内容');
        return;
      }
      if (!window.confirm('确认删除「' + (note.title || '未命名笔记') + '」？此操作不可撤销。')) return;
      state.notes = state.notes.filter(function (n) { return n.id !== note.id; });
      state.activeNoteId = state.notes[0].id;
      saveJson(STORAGE_KEYS.notes, state.notes);
      loadActiveNote();
      renderNoteList();
      showToast('已删除该笔记');
    });

    loadActiveNote();
    renderNoteList();
  }

  // Backup & Restore + Dialogs + Footer
  function initDialogsAndBackup() {
    document.querySelectorAll('[data-close-dialog]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = $(btn.dataset.closeDialog);
        if (d && d.open) d.close();
      });
    });

    document.querySelectorAll('dialog.modal').forEach(function (d) {
      d.addEventListener('click', function (e) {
        if (e.target === d) d.close();
      });
    });

    function openBackup() {
      var d = $('backupDialog');
      if (d) d.showModal();
    }

    if ($('openBackupBtn')) $('openBackupBtn').addEventListener('click', openBackup);
    if ($('footerBackupBtn')) $('footerBackupBtn').addEventListener('click', openBackup);

    if ($('exportAllDataBtn')) $('exportAllDataBtn').addEventListener('click', function () {
      var payload = {
        app: 'zjzy.loc.cc',
        version: 2,
        exportedAt: new Date().toISOString(),
        bookmarks: state.bookmarks,
        todos: state.todos,
        pomo: state.pomo,
        notes: state.notes
      };
      downloadFile('zjzy-backup-' + formatDateKey() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      showToast('已导出全量 JSON 备份');
    });

    if ($('importAllDataInput')) $('importAllDataInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result));
          if (Array.isArray(data.bookmarks)) {
            state.bookmarks = data.bookmarks.filter(function (b) { return b && b.name && normalizeUrl(b.url); });
            saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
            renderBookmarks();
          }
          if (Array.isArray(data.todos)) {
            state.todos = data.todos;
            saveJson(STORAGE_KEYS.todos, state.todos);
          }
          if (Array.isArray(data.notes) && data.notes.length > 0) {
            state.notes = data.notes;
            state.activeNoteId = state.notes[0].id;
            saveJson(STORAGE_KEYS.notes, state.notes);
            loadActiveNote();
            renderNoteList();
          }
          $('backupDialog').close();
          showToast('备份已成功导入恢复');
          window.location.reload();
        } catch (err) {
          showToast('备份文件格式有误，导入失败');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    if ($('resetDefaultBookmarksBtn')) $('resetDefaultBookmarksBtn').addEventListener('click', function () {
      if (!window.confirm('确认恢复为默认 12 个精选书签？你的笔记和待办不受影响。')) return;
      state.bookmarks = DEFAULT_BOOKMARKS.slice();
      saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
      renderBookmarks();
      $('backupDialog').close();
      showToast('已恢复默认书签');
    });

    if ($('copySiteUrlBtn')) $('copySiteUrlBtn').addEventListener('click', function () {
      copyText(window.location.href, '已复制当前页面链接');
    });

    document.querySelectorAll('[data-share-page]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var title = document.title.split('·')[0].trim();
        var text = '推荐一个免费免登录、纯本地运行的实用工具：' + title + ' ' + window.location.href;
        copyText(text, '已复制推荐文案与链接，可直接发给朋友');
      });
    });
  }

  // Boot
  initTheme();
  initSearch();
  initBookmarks();
  initToolbox();
  initPromptWorkshop();
  initNotebook();
  initDialogsAndBackup();
  updateTodaySummary();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
