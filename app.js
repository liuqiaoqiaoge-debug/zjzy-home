(function () {
  'use strict';

  var STORAGE_KEYS = {
    theme: 'zjzy_theme',
    bookmarks: 'zjzy_bookmarks_v3',
    todos: 'zjzy_todos_v2',
    pomo: 'zjzy_pomo_v2',
    notes: 'zjzy_notes_v2'
  };

  var CATEGORY_LABELS = {
    ai: 'AI 助手',
    create: '创作效率',
    dev: '开发算力',
    learn: '学习资讯'
  };

  var CATEGORY_COLORS = {
    ai: '#0038D4',
    create: '#0E7A5F',
    dev: '#3730A3',
    learn: '#0284C7'
  };

  var DEFAULT_BOOKMARKS = [
    { id: 'bm-deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com/', desc: '国产深度思考与代码推理首选，国内直连免费', cat: 'ai', pinned: true, color: '#2E5BFF', glyph: 'DS' },
    { id: 'bm-doubao', name: '豆包', url: 'https://www.doubao.com/', desc: '字节全能 AI 助手，写作、语音与生图国内秒开', cat: 'ai', pinned: true, color: '#1664FF', glyph: '豆包' },
    { id: 'bm-kimi', name: 'Kimi', url: 'https://kimi.moonshot.cn/', desc: '长文档精读、论文总结与联网搜索神器', cat: 'ai', pinned: true, color: '#1B2238', glyph: 'Ki' },
    { id: 'bm-yuanbao', name: '腾讯元宝', url: 'https://yuanbao.tencent.com/', desc: '接入公众号文章源，混元与 DeepSeek 双模型直连', cat: 'ai', pinned: false, color: '#07B960', glyph: '元宝' },
    { id: 'bm-tongyi', name: '通义千问', url: 'https://tongyi.aliyun.com/', desc: '阿里全能大模型，音视频转写与文档整理免费强', cat: 'ai', pinned: false, color: '#5A52E8', glyph: '通义' },
    { id: 'bm-chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', desc: '通用多模态对话与英文资料辅助（需自备网络）', cat: 'ai', pinned: false, color: '#10A37F', glyph: 'GP' },
    { id: 'bm-feishu', name: '飞书文档', url: 'https://www.feishu.cn/', desc: '在线云文档、多维表格与高效个人知识协作', cat: 'create', pinned: true, color: '#00A896', glyph: '飞书' },
    { id: 'bm-yuque', name: '语雀', url: 'https://www.yuque.com/', desc: '清爽好用的中文结构化笔记与文档花园', cat: 'create', pinned: false, color: '#00A859', glyph: '语雀' },
    { id: 'bm-canva', name: '可画 Canva', url: 'https://www.canva.cn/', desc: '公众号封面、小红书图文与 PPT 快捷模板', cat: 'create', pinned: false, color: '#00A3C4', glyph: '可画' },
    { id: 'bm-jimeng', name: '即梦 AI', url: 'https://jimeng.jianying.com/', desc: '剪映出品中文生图与视频创作，每日送免费积分', cat: 'create', pinned: false, color: '#E11D48', glyph: '即梦' },
    { id: 'bm-github', name: 'GitHub', url: 'https://github.com/', desc: '全球开源代码仓库与优质免费工具发现中心', cat: 'dev', pinned: true, color: '#181C24', glyph: 'GH' },
    { id: 'bm-modelscope', name: '魔搭社区', url: 'https://modelscope.cn/', desc: '阿里开源模型社区，国内直连每日 2000 次免费 API', cat: 'dev', pinned: false, color: '#5B4BFF', glyph: '魔搭' },
    { id: 'bm-juejin', name: '稀土掘金', url: 'https://juejin.cn/', desc: '中文前端、AI 与全栈技术实战文章社区', cat: 'dev', pinned: false, color: '#1E80FF', glyph: '掘金' },
    { id: 'bm-bilibili', name: '哔哩哔哩', url: 'https://www.bilibili.com/', desc: '免费名校公开课、科普教程与高效学习视频库', cat: 'learn', pinned: true, color: '#FB7299', glyph: 'B站' },
    { id: 'bm-weread', name: '微信读书', url: 'https://weread.qq.com/', desc: '网页端高清电子书阅读、划线笔记与想法交流', cat: 'learn', pinned: false, color: '#1A88FF', glyph: '微读' },
    { id: 'bm-nlc', name: '国家数字图书馆', url: 'http://www.nlc.cn/', desc: '实名注册即可免费查阅知网、万方论文与古籍', cat: 'learn', pinned: false, color: '#B91C1C', glyph: '国图' }
  ];

  var SEARCH_ENGINES = {
    local: { label: '检索', placeholder: '搜全站 106 项补贴羊毛、13 款本地工具、书签与笔记（按 / 或 Ctrl+K 聚焦）' },
    baidu: { label: '百度搜索', placeholder: '在百度中搜索内容，按回车新标签页打开', url: 'https://www.baidu.com/s?wd=' },
    google: { label: 'Google 搜索', placeholder: '在 Google 中搜索内容，按回车新标签页打开', url: 'https://www.google.com/search?q=' },
    github: { label: '搜 GitHub', placeholder: '搜索开源仓库与代码，按回车新标签页打开', url: 'https://github.com/search?q=' },
    bilibili: { label: '搜 B 站', placeholder: '在哔哩哔哩搜索教程与视频，按回车新标签页打开', url: 'https://search.bilibili.com/all?keyword=' },
    zhihu: { label: '搜知乎', placeholder: '在知乎搜索经验与讨论，按回车新标签页打开', url: 'https://www.zhihu.com/search?type=content&q=' },
    metaso: { label: '秘塔 AI 搜', placeholder: '使用秘塔 AI 搜索问答，按回车新标签页打开', url: 'https://metaso.cn/?q=' }
  };

  var SITE_OMNI_INDEX = [
    { group: '本地零上传工具', title: '2026 国补与个税退税自测计算器', sub: '10 秒测算租房/房贷/赡养父母退税与手机家电 15% 国补', url: '/tools/subsidy-calc/', kw: '国补 退税 个税 房贷 租房 赡养 考证 补贴 计算器 12月确认' },
    { group: '本地零上传工具', title: '证件与图片防盗水印', sub: '断网可用，给身份证/营业执照斜向平铺用途水印（支持 Ctrl+V）', url: '/tools/watermark/', kw: '水印 身份证 防盗 证件照 租房 入职 离线' },
    { group: '本地零上传工具', title: '本地批量图片压缩与 WebP 转换', sub: '批量转 WebP / JPG / PNG 与限宽缩放，绝不上传服务器', url: '/tools/image-compress/', kw: '图片 压缩 webp jpg png 变小 证件照 2mb' },
    { group: '本地零上传工具', title: 'PDF 断行合并与文本清洗', sub: '一键修复知网/论文 PDF 复制换行、去重与字数统计', url: '/tools/text-cleaner/', kw: 'pdf 断行 换行 文本 清洗 去重 字数 markdown' },
    { group: '本地零上传工具', title: '小红书与朋友圈金句卡片生成器', sub: '把摘录或 AI 总结一键转成 3:4 / 1:1 高清无水印 PNG', url: '/tools/text-card/', kw: '小红书 朋友圈 金句 卡片 海报 长图 3:4' },
    { group: '本地零上传工具', title: '12 场景交互式 AI 提示词工坊', sub: '文章精读、周报润色、简历 STAR、代码排错结构化提问', url: '/tools/ai-prompts/', kw: 'ai 提示词 prompt 周报 简历 翻译 sql excel' },
    { group: '本地零上传工具', title: '复利储蓄与房贷双模式计算器', sub: '定投逐年收益表，等额本息与等额本金省息同屏对比', url: '/tools/calculator/', kw: '复利 定投 房贷 等额本息 等额本金 利息 理财' },
    { group: '本地零上传工具', title: '在线文本差异对比（Diff）', sub: '合同条款、论文修改稿与代码逐行绿增红删对比', url: '/tools/text-diff/', kw: 'diff 对比 差异 合同 论文 代码 找不同' },
    { group: '本地零上传工具', title: '高清二维码本地生成器', sub: '网址、中文与 Wi-Fi 纯前端编码，导出高清 PNG', url: '/tools/qrcode/', kw: '二维码 qr 扫码 png wifi' },
    { group: '本地零上传工具', title: '在线配色与 WCAG 对比度检测', sub: 'HEX / RGB / HSL 互转与网页 PPT 可读性评分', url: '/tools/color-picker/', kw: '配色 颜色 hex rgb hsl 对比度 wcag' },
    { group: '本地零上传工具', title: '番茄钟与今日待办清单', sub: '25/5/15 分钟专注倒计时，带柔和提示音与完成进度', url: '/tools/pomodoro/', kw: '番茄钟 专注 倒计时 待办 todo' },
    { group: '本地零上传工具', title: 'JSON 格式化 · 时间戳 · 强密码', sub: 'JSON 校验压缩、Unix 时间戳互转与加密级随机密码', url: '/tools/dev-tools/', kw: 'json 格式化 时间戳 unix 随机密码 开发者' },
    { group: '本地零上传工具', title: '本地多篇 Markdown 灵感本', sub: '输入即自动保存，支持实时预览与导出 .md / .txt', url: '/tools/markdown-note/', kw: '笔记 markdown 灵感本 备忘录 本地保存' },
    { group: '补贴与免费羊毛百科', title: '2026 全网 106 项国家补贴与免费羊毛总汇', sub: '总价值 ¥137,000+，含每日签到板、分类筛选与战报生成', url: '/deals/', kw: '羊毛 百科 100项 106项 免费 福利 签到' },
    { group: '补贴与免费羊毛百科', title: '国家补贴、个税退税与公卫福利攻略', sub: '个税 7 项扣除、手机家电 15% 国补、换车 2 万与 65 岁父母免费体检', url: '/deals/china-gov-subsidies/', kw: '国家补贴 国补 个税 退税 家电 手机 换车 考证 技能补贴 父母体检 两癌筛查 婚检 公积金 医保共济' },
    { group: '补贴与免费羊毛百科', title: '国内隐藏生活与出行羊毛（免知网 / 12306）', sub: '国家数字图书馆免费下知网论文、12306 换高铁、话费积分防清零、微信免提现', url: '/deals/china-life-perks/', kw: '知网 cnki 论文 国家图书馆 12306 高铁 话费 移动 联通 电信 积分 微信提现 西藏 博物馆 飞书' },
    { group: '补贴与免费羊毛百科', title: '2026 免费大模型 API 额度横向对比', sub: '魔搭每日 2000 次、Gemini、硅基流动、智谱 Flash、Mistral 与 Workers AI', url: '/deals/ai-free-api/', kw: 'api key 免费大模型 gemini 魔搭 modelscope 硅基流动 智谱 deepseek groq openrouter mistral codestral cloudflare' },
    { group: '补贴与免费羊毛百科', title: 'Twitter/X 爆火 AI 编程零元购全家桶', sub: 'Gemini CLI、Cursor 学生 Pro、Trae、Kiro、OpenCode、R2 与 Supabase', url: '/deals/twitter-dev-stack/', kw: 'cursor trae kiro gemini cli opencode zed v0 bolt cloudflare pages r2 supabase neon vercel' },
    { group: '补贴与免费羊毛百科', title: '大学生与教师正版软件大礼包', sub: 'GitHub 学生包 Copilot、JetBrains、Notion、Figma、Azure 免卡 $100', url: '/deals/student-perks/', kw: '大学生 学生 教师 教育邮箱 学信网 github copilot jetbrains notion figma canva azure autocad office' },
    { group: '补贴与免费羊毛百科', title: 'AI 视频 / 生图 / 音乐 / PPT 每日免费积分', sub: '即梦、可灵、海螺、Treblo 无限商用音乐、Suno、Gamma 与 NotebookLM', url: '/deals/ai-media-free/', kw: '视频 生图 音乐 ppt 播客 即梦 可灵 海螺 suno treblo gamma napkin notebooklm 配音' },
    { group: '补贴与免费羊毛百科', title: '国家级免费名校公开课与电子书库', sub: '国家智慧教育平台、中国大学 MOOC 免费证书、CARSI、Hello 算法与书格', url: '/deals/free-courses-books/', kw: '公开课 网课 考证 电子书 mooc 慕课 学堂在线 carsi 算法 freecodecamp 书格 arxiv' },
    { group: '补贴与免费羊毛百科', title: '免费商用素材与大牌软件开源平替', sub: '达芬奇剪辑、Photopea 网页 PS、LocalSend 互传、沉浸式翻译与商用字体', url: '/deals/free-alternatives/', kw: '平替 剪辑 达芬奇 ps photopea localsend 翻译 obs 录屏 字体 思源 图库 iconfont' },
    { group: '补贴与免费羊毛百科', title: '零成本建站与免费云服务器避坑清单', sub: 'Cloudflare Pages 无限流量、Vercel、Oracle 4核24G 与 AWS 免费套餐', url: '/deals/free-cloud-hosting/', kw: '建站 服务器 vps 云主机 cloudflare vercel oracle 甲骨文 aws 域名' },
    { group: '实用指南', title: '2026 主流 AI 助手真实场景对比指南', sub: 'DeepSeek、ChatGPT、Claude、Gemini、Kimi 日常组合建议', url: '/guide/ai-tools/', kw: 'ai选型 对比 chatgpt claude deepseek kimi gemini' },
    { group: '实用指南', title: '身份证电子版安全加防盗水印规范写法', sub: '三要素标准文案、28% 黄金透明度与防裁剪角度说明', url: '/guide/id-card-watermark/', kw: '身份证水印 写法 复印件 防盗指南' },
    { group: '实用指南', title: 'PDF 复制断行乱码 3 步修复教程', sub: '把论文与电子书断行文本快速还原为整洁段落', url: '/guide/pdf-copy-fix/', kw: 'pdf换行 复制乱码 教程' },
    { group: '实用指南', title: '网页与公众号配图无损压缩黄金参数', sub: 'WebP + 限宽 1280px + 80% 画质实测对比', url: '/guide/webp-compress/', kw: 'webp指南 图片压缩参数 公众号配图' }
  ];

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

  function loadInitialBookmarks() {
    var savedV3 = loadJson(STORAGE_KEYS.bookmarks, null);
    if (Array.isArray(savedV3) && savedV3.length > 0) return savedV3;
    var oldV2 = loadJson('zjzy_bookmarks_v2', null);
    var merged = DEFAULT_BOOKMARKS.slice();
    if (Array.isArray(oldV2)) {
      var legacyDefaultIds = {
        'bm-chatgpt': 1, 'bm-claude': 1, 'bm-deepseek': 1, 'bm-gemini': 1, 'bm-kimi': 1,
        'bm-notion': 1, 'bm-canva': 1, 'bm-excalidraw': 1, 'bm-github': 1, 'bm-kiro': 1,
        'bm-mdn': 1, 'bm-bilibili': 1
      };
      oldV2.forEach(function (item) {
        if (item && item.id && !legacyDefaultIds[item.id] && normalizeUrl(item.url)) {
          merged.unshift(item);
        }
      });
    }
    return merged;
  }

  // State
  var state = {
    engine: 'local',
    query: '',
    bookmarkCat: 'all',
    bookmarks: loadInitialBookmarks(),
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

  // Theme & Header Navigation Polish
  function initTheme() {
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Highlight active page link in header nav across all subpages
    var curPath = window.location.pathname || '/';
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      if (href === '/' && curPath === '/') {
        link.setAttribute('aria-current', 'page');
      } else if (href !== '/' && curPath.indexOf(href) === 0) {
        link.setAttribute('aria-current', 'page');
      }
    });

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

  // Aggregate Search + Omnibox Quick Results
  function initSearch() {
    var form = $('globalSearchForm');
    if (!form) return;
    var engineBtns = Array.from(document.querySelectorAll('#engineGroup .engine-tab'));
    var input = $('globalSearchInput');
    var submitBtn = $('searchSubmitBtn');
    var clearBtn = $('clearSearchBtn');
    var kbdHint = $('searchKbdHint');
    var resultsPanel = $('quickSearchResults');

    function renderQuickResults(rawQuery) {
      if (!resultsPanel) return;
      var q = (rawQuery || '').trim().toLowerCase();
      if (!q || state.engine !== 'local') {
        resultsPanel.hidden = true;
        resultsPanel.innerHTML = '';
        return;
      }

      var tokens = q.split(/\s+/).filter(Boolean);
      var matched = SITE_OMNI_INDEX.map(function (item) {
        var tLow = item.title.toLowerCase();
        var sLow = item.sub.toLowerCase();
        var kLow = (item.kw + ' ' + item.group).toLowerCase();
        var hay = tLow + ' ' + sLow + ' ' + kLow;
        if (!tokens.every(function (tk) { return hay.indexOf(tk) !== -1; })) return null;
        var score = 0;
        tokens.forEach(function (tk) {
          if (tLow.indexOf(tk) !== -1) score += 10;
          if (sLow.indexOf(tk) !== -1) score += 4;
          if (kLow.indexOf(tk) !== -1) score += 1;
        });
        return { item: item, score: score };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 8).map(function (x) { return x.item; });

      var html = '';
      if (matched.length > 0) {
        html += '<div class="search-group-label">站内工具与专题直达（匹配 ' + matched.length + ' 项）</div>';
        html += '<ul class="search-hit-list">' + matched.map(function (m, idx) {
          return '<li><a class="search-hit-link' + (idx === 0 ? ' is-active' : '') + '" href="' + escapeHtml(m.url) + '">' +
            '<span class="search-hit-main">' +
              '<span class="search-hit-title">' + escapeHtml(m.title) + '</span>' +
              '<span class="search-hit-sub">' + escapeHtml(m.sub) + '</span>' +
            '</span>' +
            '<span class="search-hit-tag">' + (m.group === '本地零上传工具' ? '打开工具 ↗' : '查看专题 ↗') + '</span>' +
          '</a></li>';
        }).join('') + '</ul>';
      }

      html += '<div class="action-bar" style="padding:4px 6px 0;">' +
        '<span class="helper-text">下方书签与灵感本已同步按「' + escapeHtml(rawQuery.trim()) + '」过滤</span>' +
        '<a class="text-btn" href="/deals/?q=' + encodeURIComponent(rawQuery.trim()) + '">在 106 项补贴羊毛百科中全文搜「' + escapeHtml(rawQuery.trim()) + '」↗</a>' +
      '</div>';

      resultsPanel.innerHTML = html;
      resultsPanel.hidden = false;
    }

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
        renderQuickResults(input.value);
      } else {
        state.query = '';
        renderBookmarks();
        renderNoteList();
        renderQuickResults('');
      }
    }

    engineBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setEngine(btn.dataset.engine);
        input.focus();
      });
    });

    input.addEventListener('input', function () {
      var hasVal = input.value.length > 0;
      clearBtn.hidden = !hasVal;
      if (kbdHint) kbdHint.hidden = hasVal;
      if (state.engine === 'local') {
        state.query = input.value.trim().toLowerCase();
        renderBookmarks();
        renderNoteList();
        renderQuickResults(input.value);
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        var keys = Object.keys(SEARCH_ENGINES);
        var nextIdx = (keys.indexOf(state.engine) + 1) % keys.length;
        setEngine(keys[nextIdx]);
        return;
      }
      if (e.key === 'Escape') {
        if (input.value) {
          e.preventDefault();
          clearBtn.click();
        } else {
          input.blur();
        }
      }
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      clearBtn.hidden = true;
      if (kbdHint) kbdHint.hidden = false;
      state.query = '';
      renderBookmarks();
      renderNoteList();
      renderQuickResults('');
      input.focus();
    });

    $('globalSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (state.engine === 'local') {
        if (!q) {
          input.focus();
          return;
        }
        var firstHit = resultsPanel && resultsPanel.querySelector('.search-hit-link');
        if (firstHit) {
          window.location.href = firstHit.getAttribute('href');
          return;
        }
        window.location.href = '/deals/?q=' + encodeURIComponent(q);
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

    // Global keyboard shortcuts: '/' or Ctrl/Cmd+K focuses search
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.focus();
        input.select();
        return;
      }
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
      var brandColor = bm.color || CATEGORY_COLORS[bm.cat] || '#0038D4';
      card.style.setProperty('--bm-color', brandColor);
      card.dataset.bmUrl = bm.url;
      var host = getHost(bm.url);
      var glyph = bm.glyph || (bm.name || '?').trim().slice(0, 2);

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
        return;
      }
      if (e.target.closest('a, button')) return;
      var cardEl = e.target.closest('.bm-card');
      if (cardEl && cardEl.dataset.bmUrl) {
        window.open(cardEl.dataset.bmUrl, '_blank', 'noopener,noreferrer');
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
      var val = $('qrInput').value.trim() || 'https://main.d3m021i1p92bhz.amplifyapp.com/';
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
        $('qrInput').value = 'https://main.d3m021i1p92bhz.amplifyapp.com/';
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
      var claimedDeals = loadJson('zjzy_deals_claimed_v3', []);
      var payload = {
        app: 'zjzy-home',
        version: 3,
        exportedAt: new Date().toISOString(),
        bookmarks: state.bookmarks,
        todos: state.todos,
        pomo: state.pomo,
        notes: state.notes,
        dealsClaimed: claimedDeals
      };
      downloadFile('zjzy-backup-' + formatDateKey() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      showToast('已导出全量 JSON 备份（含书签、待办、笔记与羊毛勾选记录）');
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
          if (Array.isArray(data.dealsClaimed)) {
            saveJson('zjzy_deals_claimed_v3', data.dealsClaimed);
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
      if (!window.confirm('确认恢复为默认 16 个国内精选书签？你的笔记和待办不受影响。')) return;
      state.bookmarks = DEFAULT_BOOKMARKS.slice();
      saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
      renderBookmarks();
      $('backupDialog').close();
      showToast('已恢复默认 16 个国内精选书签');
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

  // Pointer Spotlight Craft (Linear / Raycast tactile surface response)
  function initPointerGlow() {
    if (window.matchMedia && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches)) {
      return;
    }
    document.querySelectorAll('[data-glow]').forEach(function (el) {
      var raf = 0;
      el.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          raf = 0;
          var rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', Math.round(e.clientX - rect.left) + 'px');
          el.style.setProperty('--my', Math.round(e.clientY - rect.top) + 'px');
        });
      }, { passive: true });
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
  initPointerGlow();
  updateTodaySummary();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
