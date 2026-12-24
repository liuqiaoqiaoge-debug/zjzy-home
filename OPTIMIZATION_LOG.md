# 自在小站（zjzy.loc.cc）每日自动优化日志

本文件由定时自动化任务 `自在小站每日视觉与内容优化` 自动维护，用于记录每日视觉层次感优化、内容更新与质量巡检结果，避免重复改动。

## 2026-12-02（首次试运行）
- **改动文件**：`styles.css`、`index.html`、`deals/ai-free-api/index.html`、`OPTIMIZATION_LOG.md`
- **视觉与层次感优化**：
  - 在 `styles.css` 新增分层阴影与微光设计变量（`--shadow-card`、`--shadow-card-hover`、`--inner-highlight`、`--ambient-top`），同时适配浅色与深色主题。
  - 为页面顶部加入克制的品牌绿氛围径向光晕（`body`），增强首屏视觉锚点与纵深感。
  - 将 `.deals-spotlight` 容器由纯白改为柔和渐变底色，消除原先「白底容器压白底卡片」的扁平感，并升级 `.dir-card`、`.deal-card` 与 `.search-shell` 的多层阴影、聚焦光环及悬停抬升微交互。
  - 更新 `index.html` 样式版本号至 `/styles.css?v=8` 避免浏览器旧缓存。
- **内容更新**：
  - 在 `deals/ai-free-api/index.html` 横向对比表中补充 **魔搭社区 ModelScope（每日 2000 次免费 API 推理额度，国内直连免信用卡）**，与首页核心推荐保持一致，并更新结构化数据 `dateModified` 为 `2026-12-02`。
- **质量巡检**：
  - 已校验改动页面的 HTML 标签闭合、相对路径引用及 `title`/`meta` 完整性，无语法或布局破坏。

## 2026-12-02（内容优先升级版试运行）
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`deals.js`、`deals/ai-free-api/index.html`、`OPTIMIZATION_LOG.md`
- **新增安全合规羊毛与动态（均已核验官方域名，无推广返佣、无盗版/违规内容）**：
  - **Cloudflare Workers AI**：每日免费 10,000 Neurons 边缘推理额度（UTC 00:00 重置，Free 计划超额仅限流不扣费），官方链接 `https://developers.cloudflare.com/workers-ai/`。
  - **NVIDIA NIM 开发者计划**：官方托管 Nemotron 及主流开源大模型免费原型 API，官方链接 `https://build.nvidia.com/`。
  - **OpenCode 开源终端 AI 编程 Agent（+ CodeRabbit 开源库免费 PR 审查）**：X/GitHub 热议开源终端编程助手，支持免费轮换模型与自带免费 API Key，官方链接 `https://opencode.ai/`。
  - **时效校准与避坑提醒**：同步 2026 下半年 GitHub Models、Hugging Face 月度免费推理额度与 Amazon Q Developer 免费新账号收缩动态，补充 OpenRouter 免费池基础限额（约 20次/分、50次/日）及年底家电数码 15% 国补「账号/收货人/支付实名三合一」提醒。
- **页面结构与可读性优化**：
  - 在首页 `index.html` 与总汇页 `deals/index.html` 首次建立 **「每日最新合规羊毛动态」** 板块（`.daily-radar`），适配深浅色主题与移动端单列排布；更新样式版本号至 `/styles.css?v=9` 与 `deals/index.html` 的 `dateModified` 为 `2026-12-02`。
- **合规与质量巡检**：
  - 逐条复核新增外链均为官方域名且无 `aff/ref` 参数；已验证 `deals.js` 语法及改动页面 HTML 结构完整。

## 2026-12-05（工具页轮换优化）
- **改动文件**：`styles.css`、`tools/watermark/index.html`、`sitemap.xml`、`OPTIMIZATION_LOG.md`
- **视觉与层次感优化**：
  - 升级全局工具容器 `.tool-panel` 与折叠问答 `.faq-item` 的分层阴影与内高光（`--inner-highlight`、`--shadow-card`），并为 `.faq-item` 增设展开态边框高亮及 `+` / `−` 折叠指示标。
  - 优化 `.dropzone` 拖拽上传区的底色对比与悬停聚焦态光环，提升 `.canvas-stage` 画布舞台的凹陷景深，并在桌面端（`>=861px`）启用粘性吸顶预览，调整左侧参数时无需来回滚动。
  - 在 `tools/watermark/index.html` 引入隐私保障标签条（`.tool-trust-strip`）、分步序号标题（`.tool-step-head`）与三栏实用细节卡片（`.tips-callout`，移动端 `<=860px` 自动单列排布），同步更新样式引用至 `/styles.css?v=10`。
- **内容更新**：
  - 在 `tools/watermark/index.html` 补充「银行/政务」常用防盗水印快捷模板（沿用 `data-wm-preset` 交互），新增「防盗又过审：3 个实用细节」提示区并联动 `/guide/id-card-watermark/` 与 `/tools/image-compress/`。
  - 扩充常见问题至 5 项（新增「手机证件照超 2MB 如何本地压缩」与「为何斜向平铺优于角落单个水印」），同步更新 `<head>` 中的 `FAQPage` 结构化数据与 `2026-12-05` 示例日期；更新 `sitemap.xml` 中 `/tools/watermark/` 的 `<lastmod>` 为 `2026-12-05`。
- **质量巡检**：
  - 已校验 `tools/watermark/index.html` 标签闭合、`title`/`meta`/`canonical`、JSON-LD 语法、26 处站内链接与资源路径，以及 `tools-v4.js` 所需全部 DOM ID 完整性；已校验 `styles.css` 括号闭合（319 组）与深浅色变量兼容性。

## 2026-12-05（v11 全站视觉重构、即时检索与年底专题深度升级）
- **改动文件**：`styles.css`、`index.html`、`app.js`、`deals.js`、`tools-extra.js`、`tools-v4.js`、`subsidy-calc.js`、`sw.js`、`404.html`、`sitemap.xml`、`llms.txt` 及全站 28 个专题/工具/指南 HTML 页面
- **设计系统与排版重构（遵循 Gemini Frontend Design 规范）**：
  - 升级深浅色高对比度色彩令牌（浅色冷矿石纸感 `#F5F6F2` + 深松绿 `#1A5640`，深色 `#0F1412` + `#48B386`），确保正文与辅助文字对比度全面优于 WCAG AA（`>6.4:1`）。
  - 严格锁定三阶正文字号纪律（`--text-h2: 1.375rem`、`--text-body: 0.9375rem`、`--text-sm: 0.8125rem`），彻底消除 `< 13px` 微小字号与零散中间字号；移除非交互胶囊徽章（`.radar-badge`、`.trust-pill`）与嵌套外框感（`.daily-radar`、`.deals-spotlight`、`.tips-callout`），改用纯排版层级与分割线组织信息。
  - 新增顶部导航滚动景深分离（`.site-header.is-scrolled`）与全站当前页导航高亮（`aria-current="page"`），重构 `404.html` 为带主题切换与四大核心入口的引导恢复页。
- **全站交互与工具能力升级**：
  - **首页全局命令检索面板（Omnibox）**：支持 `/` 与 `Ctrl+K` 快捷键唤醒、高频直达热词条、按标题权重排序的跨 13 款工具 + 14 篇专题指南即时跳转下拉框，并与 `/deals/?q=...` 全文搜索无缝打通。
  - **羊毛百科总汇升级**：支持 URL 参数（`?q=`、`?cat=`、`?tag=`）直达过滤、新增「按估省金额从高到低 / 未领取优先」排序器，以及分类 Tab 数量动态对齐（共 106 项，总估值 `¥140,500+`）。
  - **效率工具细节增强**：证件防盗水印支持预设模板自动带入当日真实日期与 `Ctrl+V` 剪贴板直接贴图；图片压缩工具支持 `Ctrl+V` 截图粘贴与多图一键批量下载；国补退税计算器新增三段式构成比例可视化进度条；全量 JSON 备份新增 `dealsClaimed` 勾选进度持久化。
- **今日合规内容更新（`2026-12-05`）**：
  - 同步首页与 `/deals/` 的「每日最新合规羊毛动态」至 `2026-12-05`：重点提示 **12月1日–31日 2027 年度个税 7 项专项附加扣除确认窗口**、**年底三大运营商话费积分清零口令与 15% 国补三合一实名核验**，并新增收录 **Google Gemini CLI 官方开源终端 Agent**、**Mistral La Plateforme（Codestral 免费补全与实验层 API）** 与 **Zed 极速开源编辑器**。
- **缓存一致性与工程巡检**：
  - 统一全站 29 个 HTML 页面资源引用至 `?v=11`，升级 `sw.js` 至 `zjzy-static-v11`（静态资源采用 Stale-While-Revalidate 策略），补齐首页 OpenGraph / Twitter Card / `SearchAction` JSON-LD，同步 `sitemap.xml` 与 `llms.txt`。
  - 通过自动化脚本校验 29 个 HTML、7 个 JS 语法、JSON-LD 解析、站内链接及 `ego-browser` 桌面（`1366×860`）与移动（`390×844`）双端实测，零报错、零横向溢出。

## 2026-12-06（v12「编辑部年鉴 × 精密工业工作台」全站特色重塑）
- **改动文件**：`DESIGN.md`、`styles.css`、`index.html`、`app.js`、`sw.js`、`site.webmanifest` 及全站 29 个 HTML 页面
- **九大建站方法论落地与视觉特色重构**：
  - 确立项目专属 **`DESIGN.md`** 设计宪法：融合 Teenage Engineering、Linear、Raycast、Apple Bento、Are.na 与 Read.cv 基因，彻底告别平庸绿灰通用模板。
  - **高辨识度实体材质配色**：浅色主题采用「档案宣纸 `#F2EFE9` + 棉纸 `#FAF8F4` + 炭墨 `#121210` + 国际朱砂 `#D64218` + 极细工程坐标网格底纹」；深色主题升级为「暗房碳黑 `#0B0B0A` + 1px 微光结构线 + 示波器橙 `#FF5A2B`」。
  - **首屏报头规格尺（`.masthead-metrics`）**：在首屏主标题右侧新增三栏竖线分隔的编辑部衬线数字读数（`¥140,500+` / `106` / `13`），拉出强烈的出版年鉴视觉锚点。
  - **打破等宽白卡片墙**：将首页 `#freebies` 重构为 **12 列非对称 Bento 网格**（反色炭墨旗舰主卡 `span 7` + 朱砂自测器主卡 `span 5` + 6 张带衬线大号计数与指针聚光的精准格 `span 4`）；将 `#daily-radar` 升级为「1 条全宽朱砂左边框头条 + 3 列电报快讯」；将 `#directory` 升级为 **Are.na / Read.cv 风格双栏 1px 细线编辑部索引表**；页脚升级为反色墨黑大字标收尾。
  - **工业级微交互与工程韧性**：在 `app.js` 新增轻量指针聚光（`initPointerGlow`，自动避让 `prefers-reduced-motion` 与触屏），全站启用 `touch-action: manipulation`、按钮按压物理反馈及移动端输入框 `>= 16px` 防 iOS 缩放。
  - **全站同步**：统一全站 29 个 HTML 页面的资源版本至 `?v=12`、主题色、朱砂图标与 `sw.js` (`zjzy-static-v12`)。

## 2026-12-06（v13「国际克莱因蓝 · 立体色块工坊与国内高频直连导航」升级）
- **改动文件**：`DESIGN.md`、`styles.css`、`index.html`、`app.js`、`sw.js`、`site.webmanifest` 及全站 29 个 HTML 页面
- **克莱因蓝高辨识度色彩与深浅节奏升级**：
  - 浅色主题升级为 **国际克莱因蓝 `#0038D4` + 午夜深蓝墨 `#0A132B` + 冷雾建筑纸 `#ECF1FA` + 雾蓝层 `#E0E9FA`**；深色主题升级为 **深海蓝黑 `#070B16` + 电光克莱因蓝 `#4B83FF`**，同步更新站点图标与 `theme-color`。
  - 彻底消除「整页大白底」单调感：首屏规格尺改为深蓝渐变仪器条；Bento 旗舰主卡升级为克莱因蓝渐变、测算主卡为午夜深蓝渐变、下方 6 张分类卡配冷蓝色系顶边与浅色渐变底；工具箱切换条升级为午夜蓝轨；AI 提示词工坊升级为「左亮控制 + 右暗午夜终端」双面布局；灵感本侧栏升级为雾蓝底色。
- **常用导航本土化与彩标体验**：
  - 书签区整体收入雾蓝工作区底板，每张站点卡片配备专属品牌色顶条、实心品牌色双字徽标与柔和渐变底色，点击卡片任意空白处即可直接打开目标网站。
  - 默认 16 站点全面面向国内高频直连场景：内置 DeepSeek、豆包、Kimi、腾讯元宝、通义千问、飞书文档、语雀、可画 Canva、即梦 AI、魔搭社区、稀土掘金、哔哩哔哩、微信读书、国家数字图书馆，同时保留 GitHub 与 ChatGPT（自动保留用户此前手动新增的自定义书签）；提示词工坊快捷 AI 入口与顶部搜索引擎顺序同步优先国内直连。
  - 统一全站 29 个 HTML 页面版本至 `?v=13` 并升级 `sw.js` 至 `zjzy-static-v13`。


## 2026-12-06（指南页轮换、每日动态同步与全站 v16 缓存对齐）
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`guide/ai-tools/index.html`、`sw.js`、`sitemap.xml`、`llms.txt`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=16`）
- **每日合规羊毛动态同步（`2026-12-06`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-06`，校准年底窗口倒计时提醒（距 12 月 31 日个税专项附加扣除确认与运营商话费积分/15% 国补收官余 25 天），并更新 `deals/index.html` 的 `dateModified` 为 `2026-12-06`。
  - 保持零盗版、零返佣链接，所有外链均指向官方 App 说明、GitHub 官方仓库（`google-gemini/gemini-cli`）与官方开发者控制台（`console.mistral.ai`）。
- **轮换页面与视觉层次感优化（`guide/ai-tools/` + `styles.css`）**：
  - **三阶字号与反胶囊纪律修复**：将 `styles.css` 中 `.tax-opt-badge` 的 `0.75rem` 非合规小字号与 `999px` 非交互胶囊外框修正为 `var(--text-sm)`（`0.8125rem`）纯排版色差标识，杜绝 `< 0.8125rem` 字号与 `transition: all`。
  - **指南页信息层级与移动端适配**：在 `guide/ai-tools/index.html` 首屏下方新增「30 秒选型结论速查」三栏指标条，补充国内直连（DeepSeek / Kimi / 豆包）与免费开源编程（Gemini CLI / Kiro + 魔搭每日 2000 次 API）组合对比，更新 `dateModified` 为 `2026-12-06`；同时升级 `.compare-table-wrap` 与 `.article-body` 的分层阴影与段落分隔留白，并在 `<=720px` 移动端启用对比表首列粘性固定（`position: sticky; left: 0`），横滑对比不丢行名。
- **全站工具数、缓存与索引同步**：
  - 对齐 `index.html`（标题/描述/检索占位符/AI 参谋文案）与 `llms.txt` 中纯本地离线工具总数（由 `13` 同步为 `15`，在 `llms.txt` 补录 `/tools/id-photo/` 与 `/tools/pdf-merge/`）。
  - 统一全站 31 个活跃 HTML 页面的样式表版本至 `/styles.css?v=16`，升级 `sw.js` 为 `zjzy-static-v16`，并同步更新 `sitemap.xml` 中 `/`、`/deals/`、`/guide/ai-tools/` 的 `<lastmod>` 为 `2026-12-06`。
- **质量巡检**：
  - 脚本实测通过全部 31 个 HTML 标签闭合校验、27 段 JSON-LD 解析、10 个 JS 文件 `node --check` 语法校验、460 处站内路径引用、553 组 CSS 括号闭合及 30 条 `sitemap.xml` URL 完整性校验，零报错。

## 2026-12-12（国补专题页轮换、每日动态同步与全站 v18 缓存对齐）
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`deals/china-gov-subsidies/index.html`、`sw.js`、`sitemap.xml`、`llms.txt`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=18`）
- **每日合规羊毛动态同步（`2026-12-12`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-12`，校准年底窗口倒计时提醒（距 12 月 31 日个税专项附加扣除确认与家电数码 15% 国补/三大运营商积分兑换收官余 19 天），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-12`。
  - 结合最新核验结果，补充个税「房贷利息与住房租金互斥 / 换单位更新扣缴义务人」提醒、多地商务部门公开辟谣「国补提前停办」及 2027 年政策延续优化动向，并将 Gemini CLI 条目校准为「开源客户端搭配 Google AI Studio 免费 API Key / OpenCode / 魔搭每日 2000 次免费推理」及 Cloudflare Workers AI 原生托管免费边界提示，零盗版、零返佣。
- **轮换页面与视觉层次感优化（`deals/china-gov-subsidies/` + `styles.css`）**：
  - **三阶字号、反胶囊与无障碍动效修复**：将 `styles.css` 中 12 处低于 `0.8125rem` 的微字号（`0.75rem`–`0.8rem`）全部统一为 `var(--text-sm)`（`0.8125rem`）；移除 `.app-red-badge`、`.bonus-row-tag`、`.combo-tag`、`.fixed-std-badge` 的非交互 `999px` 胶囊圆角改用 `4px` 编辑部标签；新增 `.metric-grid-3:last-child` 去底线收口与 `.compare-table-wrap` 的 `touch-action: pan-x` 移动端横滑优化；优化 `@media (prefers-reduced-motion: reduce)`，停止动画与位移同时保留色态反馈（消除 `0.01ms !important` 警告）。
  - **国补专题页信息层级升级**：在 `deals/china-gov-subsidies/index.html` 首屏下方新增「2026 年底补贴与退税核心指标速览」三栏数据条（`.metric-grid-3`），更新 `.deadline-banner` 实时核验提示，在正文补充「12 月收官 4 步实操核验清单」，并将 `FAQPage` JSON-LD 与页面问答扩充至 4 项，同步 `dateModified` 为 `2026-12-12`。
- **缓存、索引与 GEO 同步**：
  - 统一全站 31 个活跃 HTML 页面的样式表引用至 `/styles.css?v=18`，升级 `sw.js` 缓存至 `zjzy-static-v18`，同步更新 `sitemap.xml` 中 `/`、`/deals/`、`/deals/china-gov-subsidies/` 的 `<lastmod>` 为 `2026-12-12`，并移除 `llms.txt` 文件头部的 UTF-8 BOM。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`）；CSS 括号闭合校验（666 组）与 `< 0.8125rem` 字号清零校验全部通过。

## 2026-12-14（证件照工具页轮换、每日动态同步与全站 v20 缓存对齐）
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`tools/id-photo/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=20`）
- **每日合规羊毛动态同步（`2026-12-14`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-14`，更新年底窗口倒计时为 **余 17 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），补充夫妻分摊比例合计不超过 100%、移动 `HF→10658999`/`JF→10086`、联通 `JFJF→10010` 及防范清零钓鱼短信提醒，同步 `deals/index.html` 的 `dateModified` 为 `2026-12-14`。
  - 所有收录动态均为可核验官方政务渠道与开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`tools/id-photo/` + `styles.css`）**：
  - **补齐 `styles.css` 缺失类与消去内联样式**：新增 `.preset-row`（40px 触控热区 + `.preset-swatch` 实体色块标）、`.canvas-stage-col`、`.id-photo-canvas` 与 `.canvas-stage-note`，替换 `tools/id-photo/index.html` 原有内联样式，严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无 `transition: all`。
  - **证件照工具页结构与 GEO 资产升级**：新增 `.tool-trust-strip` 隐私保障条、`.metric-grid-3` 规格概览条与三步操作引导头（`.tool-step-head` + `.tool-divider`）；补全 OpenGraph / Twitter Card 与 `BreadcrumbList` + `SoftwareApplication` + `FAQPage` JSON-LD；新增「常见证件照尺寸、像素与用途速查表」`<table>`（含一寸/小二寸护照/大二寸/考公社保 300 DPI 标准，移动端自动首列吸顶横滑）、「出片更干净的 3 个细节」`.tips-callout` 及 4 项 `.faq-item` 折叠问答，补齐顶部「分享本页」与页脚「复制本页链接」交互。
- **缓存与索引同步**：
  - 修复此前 HTML（`?v=18`）与 `sw.js`（`v19`）版本号未对齐问题，统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=20`，同步升级 `sw.js` 为 `zjzy-static-v20`，并更新 `sitemap.xml` 中 `/`、`/deals/`、`/tools/id-photo/` 的 `<lastmod>` 为 `2026-12-14`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 增至 27 页、`<table>` 增至 12 处）；CSS 括号闭合（676 组）、`id-photo.js` 全量 DOM ID 与全站 JSON-LD 解析校验均通过。


## 2026-12-16（多图合拼 PDF 工具页轮换、每日动态同步、四站安全巡检与全站 v22 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，1 个链路提醒**。
  - `[PASS]` 自在小站（`main.d3m021i1p92bhz.amplifyapp.com`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`main.d2pum8lsjje1y9.amplifyapp.com`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`main.dlbp1wfz2rks8.amplifyapp.com`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`（`[WARN]` WeChat UA 直连波动，经代理访问正常）。
  - `[PASS]` 华夏茶典·传统茶道（`main.dtu4c54vrg50g.amplifyapp.com`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`tools/pdf-merge/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=22`）
- **每日合规羊毛动态同步（`2026-12-16`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-16`，更新年底窗口倒计时为 **余 15 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-16`。
  - 所有收录动态均为可核验官方政务渠道与开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`tools/pdf-merge/` + `styles.css`）**：
  - **消除内联样式与移动端触控优化**：在 `styles.css` 新增 `.img-result-list:empty` 折叠与 `.field-range-wrap` 滑块间距类，去除 `tools/pdf-merge/index.html` 原有 5 处内联 `style="..."`；优化 `.pdf-item-row` 悬停边界反馈与移动端（`<=780px`）`.pdf-item-actions` 右对齐全宽换行及 `40px` 触控按钮高度，严格遵循三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无 `transition: all`。
  - **多图合拼 PDF 页结构与 GEO 资产升级**：补全 OpenGraph / Twitter Card 与 `BreadcrumbList` + `SoftwareApplication` + `FAQPage` JSON-LD；新增 `.tool-trust-strip` 隐私保障条、`.metric-grid-3` 能力概览条与三步操作引导头（`.tool-step-head` + `.tool-divider`）；新增「常见多图合拼 PDF 场景与参数推荐表」`<table>`（覆盖身份证正反面、电子发票报销、多页合同、作业扫描件推荐参数）、「合拼更清晰、传政务网不超限的 3 个细节」`.tips-callout` 及 4 项 `.faq-item` 折叠问答，补齐顶部「分享本页」与页脚「复制本页链接」交互。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=22`，同步升级 `sw.js` 为 `zjzy-static-v22`，并更新 `sitemap.xml` 中 `/`、`/deals/`、`/tools/pdf-merge/` 的 `<lastmod>` 为 `2026-12-16`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 增至 28 页、`<table>` 增至 13 处）；CSS 括号闭合（681 组）、`pdf-merge.js` 全量 DOM ID 与 `tools/pdf-merge/index.html` JSON-LD 解析校验均通过。

## 2026-12-17（身份证加水印指南页轮换、每日动态同步、四站安全巡检与全站 v23 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`guide/id-card-watermark/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=23`）
- **每日合规羊毛动态同步（`2026-12-17`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-17`，更新年底窗口倒计时为 **余 14 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-17`。
  - 仅收录可核验官方政务渠道与开源仓库（Google Gemini CLI、Cloudflare Workers AI、国家个税 App、三大运营商官方通路），零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`guide/id-card-watermark/` + `styles.css`）**：
  - **排版细节与全局溢出防御升级（`styles.css`）**：在 `html, body` 补充 `overflow-x: clip`（保留 `position: sticky` 同时杜绝横向溢出）；新增 `h1, h2, h3` `text-wrap: balance` 与 `.article-body p, .article-body li` `text-wrap: pretty` 防孤字；补齐 `.article-body code, .compare-table code` 等宽底纹样式与 `.section-flush` 工具类；全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **指南页信息层级与 GEO 资产升级**：在 `guide/id-card-watermark/index.html` 补充 `.tool-trust-strip` 要点条与 `.metric-grid-3`「30 秒防盗水印参数速览」；新增「5 大高频证件场景防盗水印参数推荐表」`<table>`（覆盖租房签约、入职背调/银行开户、宽带实名、营业执照招投标及线下手写标准，移动端自动首列吸顶横滑）；补充「防盗又过审：3 个容易踩坑的细节」`.tips-callout` 并联动 `/tools/watermark/`、`/tools/image-compress/` 与 `/tools/pdf-merge/`；扩充页面 `.faq-list` 与 `FAQPage` JSON-LD 至 4 项，同步正文示例日期及 `dateModified` 为 `2026-12-17`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=23`，同步升级 `sw.js` 为 `zjzy-static-v23`，并更新 `sitemap.xml` 中 `/`、`/deals/`、`/guide/id-card-watermark/` 的 `<lastmod>` 为 `2026-12-17`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 28 页、`<table>` 增至 14 处）；全站 31 个 HTML `?v=23` 与 `sw.js` 零分裂校验通过。

## 2026-12-18（国内隐藏生活羊毛页轮换、每日动态同步、四站安全巡检与全站 v24 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`deals/china-life-perks/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=24`）
- **每日合规羊毛动态同步（`2026-12-18`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-18`，更新年底窗口倒计时为 **余 13 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-18`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`deals/china-life-perks/` + `styles.css`）**：
  - **视觉层次与窄屏自适应打磨（`styles.css`）**：补充 `.article-body h3` 与 `.article-body .action-group` 排版间距；为 `.radar-foot` 增设 `flex-wrap: wrap` 防止窄屏下提示语与外链挤压；在 `<=640px` 移动端收紧 `.radar-card` 与 `.radar-card.is-alert` 内边距提升留白均衡感。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **国内隐藏生活羊毛页结构升级（`deals/china-life-perks/index.html`）**：移除 `<section class="section" style="padding-top:0;border-top:none;">` 内联样式改用 `.section-flush`；新增 `.tool-trust-strip` 核验要点条与 `.metric-grid-3`「30 秒国内隐藏生活羊毛速览」；统一三大运营商兑换话费短信口令（移动 `HF→10658999` / `JF→10086`、联通 `JFJF→10010`、电信 App / `JFDH→10001`）；新增「年底 13 天冲刺核验：最先该领哪 3 项容易过期福利？」与「领得更省心的 3 个实操细节」`.tips-callout`（联动 `/deals/china-gov-subsidies/`、`/tools/subsidy-calc/`、`/tools/watermark/` 与 `/guide/id-card-watermark/`）；将 `.faq-list` 与 `FAQPage` JSON-LD 扩充至 4 项，同步 `dateModified` 为 `2026-12-18`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=24`，同步升级 `sw.js` 为 `zjzy-static-v24`，并更新 `sitemap.xml` 中 `/`、`/deals/`、`/deals/china-life-perks/` 的 `<lastmod>` 为 `2026-12-18`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 28 页、`<table>` 14 处）；全站 31 个 HTML `?v=24` 与 `sw.js` 零分裂校验通过。

## 2026-12-19（图片压缩工具页轮换、每日动态同步、四站安全巡检与全站 v25 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`tools/image-compress/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=25`）
- **每日合规羊毛动态同步（`2026-12-19`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-19`，更新年底窗口倒计时为 **余 12 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-19`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`tools/image-compress/` + `styles.css`）**：
  - **控件对齐与窄屏结果列表适配（`styles.css`）**：将 `.img-controls-row` 调整为 `align-items: start` 并为 `.img-controls-row .field-range-wrap` 设置 `min-height: 44px` 居中对齐滑块与下拉框；为 `.img-result-item` 增设边界悬停反馈，并在 `<=640px` 移动端改为自适应换行与全宽 `40px` 下载按钮，避免窄屏文本挤压与触控热区偏小。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **图片压缩工具页信息层级与 GEO 资产升级（`tools/image-compress/index.html`）**：补齐顶部导航当前页高亮（`aria-current="page"`）；新增 `.tool-trust-strip` 隐私保障条、`.metric-grid-3` 能力概览条与三步操作引导头（`.tool-step-head` + `.tool-divider`），保留 `tools-extra.js` 全部 DOM 钩子；新增「常见场景图片压缩参数推荐表」`<table>`（覆盖政务报名证件照、公众号配图、高清封面、透明底 Logo 与社交平台防糊图）、「压得更小、画质还不糊的 3 个实用细节」`.tips-callout`（联动 `/guide/webp-compress/`、`/tools/id-photo/`、`/tools/watermark/` 与 `/tools/pdf-merge/`）及第 4 项 `FAQPage` 政务网限容压缩问答。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=25`，同步升级 `sw.js` 为 `zjzy-static-v25`（并在 `PRECACHE` 纳入 `/tools/image-compress/`），更新 `sitemap.xml` 中 `/`、`/deals/`、`/tools/image-compress/` 的 `<lastmod>` 为 `2026-12-19`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 28 页、`<table>` 增至 15 处）；CSS 括号闭合（694 组）、`tools-extra.js` 语法及 `tools/image-compress/` 全量 DOM 钩子校验均通过。

## 2026-12-20（WebP 图片压缩指南页轮换、每日动态同步、四站安全巡检、周日三茶站只读体检与全站 v26 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **周日附加｜三大茶站只读质量体检（`web_visual_preflight.py site-audit`，仅记录未改跨站文件）**：
  - `china-tea-web`（凯茶·百科站，36 HTML）：**19/20**（A11y `4/4` · 性能缓存 `3/4` · 令牌反串味 `4/4` · 响应式 Anti-Slop `4/4` · SEO/GEO 拓扑 `4/4`），`0` 个阻断错误，`4` 个优化提醒。
  - `chinatea-pvf`（鲜叶局·现代茶饮，6 HTML）：**16/20**（A11y `4/4` · 性能缓存 `0/4` · 令牌反串味 `4/4` · 响应式 Anti-Slop `4/4` · SEO/GEO 拓扑 `4/4`），`0` 个阻断错误，`18` 个优化提醒。
  - `chinatea-heritage`（华夏茶典·传统茶道，6 HTML）：**19/20**（A11y `4/4` · 性能缓存 `3/4` · 令牌反串味 `4/4` · 响应式 Anti-Slop `4/4` · SEO/GEO 拓扑 `4/4`），`0` 个阻断错误，`2` 个优化提醒。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`guide/webp-compress/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=26`）
- **每日合规羊毛动态同步（`2026-12-20`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-20`，更新年底窗口倒计时为 **余 11 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-20`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`guide/webp-compress/` + `styles.css`）**：
  - **指南文章阅读链接与容器防溢出打磨（`styles.css`）**：为 `.article-body` 增加 `min-width: 0; overflow-wrap: break-word` 防窄屏长文本撑宽，补充 `.article-body p a` / `li a`（排除按钮）高辨识度下划线链接样式，并强化 `.compare-table td strong` 首列加粗对比度。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **WebP 压缩指南页信息层级与 GEO 资产升级（`guide/webp-compress/index.html`）**：新增 `.tool-trust-strip` 要点条与 `.metric-grid-3`「30 秒图片压缩黄金参数速览」；新增「6 大常见平台与场景图片压缩参数推荐表」`<table>`（覆盖网页/博客、微信公众号图文、小红书封面、政务报名证件照、透明底 Logo 与群聊/邮件传图，移动端支持首列粘性横滑对比）；扩充防平台二次压缩原理与 3 步本地流，新增「压得更小、画质还不糊：3 个最容易忽略的细节」`.tips-callout`（联动 `/tools/image-compress/`、`/tools/id-photo/`、`/tools/watermark/` 与 `/tools/pdf-merge/`），将 `.faq-list` 与 `FAQPage` JSON-LD 扩充至 4 项，同步 `dateModified` 为 `2026-12-20`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=26`，同步升级 `sw.js` 为 `zjzy-static-v26`（并在 `PRECACHE` 纳入 `/guide/webp-compress/`），更新 `sitemap.xml` 中 `/`、`/deals/`、`/guide/webp-compress/` 的 `<lastmod>` 为 `2026-12-20`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 28 页、`<table>` 增至 16 处）。


## 2026-12-21（免费 AI API 专题页轮换、每日动态同步、四站安全巡检与全站 v27 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`deals/ai-free-api/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=27`）
- **每日合规羊毛动态同步（`2026-12-21`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-21`，更新年底窗口倒计时为 **余 10 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-21`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`deals/ai-free-api/` + `styles.css`）**：
  - **代码块精密左轨与移动端横滑打磨（`styles.css`）**：为 `.code-block` 补充 `border-left: 3px solid var(--accent)`、`color: var(--ink)`、`box-shadow: var(--inner-highlight)`、`touch-action: pan-x` 与 `tab-size: 4`，并新增 `.code-block code` 样式重置消除 `<pre><code>` 双层边框干扰。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **免费 AI API 专题页信息层级与 GEO 资产升级（`deals/ai-free-api/index.html`）**：移除 `<section class="section" style="padding-top:0;border-top:none;">` 内联样式改用 `.section-flush`；新增 `.tool-trust-strip` 收录核验标准条与 `.metric-grid-3`「30 秒免费 AI API 组合选型速览」（覆盖硅基流动 + 智谱、魔搭 + Cloudflare、Gemini + Groq）；补充「零代码客户端 3 步快速接入」指南（Cherry Studio / 沉浸式翻译 / VS Code Cline & Continue）与「用得更稳、零反薅：3 个容易忽略的细节」`.tips-callout`（联动 `/tools/dev-tools/`、`/tools/ai-prompts/` 与 `/guide/ai-tools/`）；将 `.faq-list` 与 `FAQPage` JSON-LD 扩充至 4 项（新增 Cloudflare Free 计划与限时体验包扣费边界、HTTP 429 指数退避与轮换兜底解答），同步 `dateModified` 为 `2026-12-21`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=27`，同步升级 `sw.js` 为 `zjzy-static-v27`（并在 `PRECACHE` 纳入 `/deals/ai-free-api/`），更新 `sitemap.xml` 中 `/`、`/deals/`、`/deals/ai-free-api/` 的 `<lastmod>` 为 `2026-12-21`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 28 页、`<table>` 16 处）；CSS 括号闭合（698 组）与 `deals/ai-free-api/index.html` JSON-LD 解析校验通过。

## 2026-12-22（个税退税与国补计算器页轮换、每日动态同步、四站安全巡检与全站 v28 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`tools/subsidy-calc/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=28`）
- **每日合规羊毛动态同步（`2026-12-22`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-22`，更新年底窗口倒计时为 **余 9 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-22`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`tools/subsidy-calc/` + `styles.css`）**：
  - **消除内联样式与窄屏触控适配（`styles.css`）**：新增 `.sub-collapse .metric-grid-3`、`.ins-annual-field`、`.appliance-count-field`、`.tax-step-card .deduct-subhead` 与 `.tax-step-card .checkbox-row` 间距规则，清零 `tools/subsidy-calc/index.html` 原有 6 处内联 `style="..."`；为 `.mini-seg-group` 与 `.tax-result-footer` 增加 `flex-wrap: wrap` 防窄屏挤压，并在 `<=780px` 移动端为 `.app-flow-pill`、`.preset-chip` 与 `.mini-seg` 增加 `36px` 触控高度与 `touch-action: manipulation`。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **个税退税与国补计算器信息层级及 GEO 资产升级（`tools/subsidy-calc/index.html`）**：补全 `Twitter Card` 与 `BreadcrumbList` + `SoftwareApplication` + `FAQPage` JSON-LD（4 项问答）；新增顶部「分享本页」、页脚「复制本页链接」与 `.tool-trust-strip` 保障条；新增「年终奖单独计税 6 大盲区速查表」`<table>`（覆盖 ¥36,000–¥960,000 全部 6 个跳档盲区区间与应对建议）、「合法多退税、不踩坑的 3 个关键细节」`.tips-callout`（联动 `/deals/china-gov-subsidies/`、`/deals/china-life-perks/` 与 `/tools/calculator/`）及 4 项 `.faq-item` 折叠问答。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=28`，同步升级 `sw.js` 为 `zjzy-static-v28`，并更新 `sitemap.xml` 中 `/`、`/deals/`、`/tools/subsidy-calc/` 的 `<lastmod>` 为 `2026-12-22`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 增至 29 页、`<table>` 增至 17 处）；CSS 括号闭合（705 组）与 `tools/subsidy-calc/index.html` JSON-LD 解析校验均通过。


## 2026-12-23（PDF 复制换行修复指南页轮换、每日动态同步、四站安全巡检与全站 v29 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`guide/pdf-copy-fix/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=29`）
- **每日合规羊毛动态同步（`2026-12-23`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-23`，更新年底窗口倒计时为 **余 8 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-23`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`guide/pdf-copy-fix/` + `styles.css`）**：
  - **移动端对比表粘性列与提示链接可读性优化（`styles.css`）**：在 `@media (max-width: 720px)` 中为 `.compare-table th, .compare-table td` 收紧内边距至 `12px`，并为粘性首列增加 `max-width: 138px`，避免 `390px` 窄屏下首列占满视口挤压横向滑览空间；为 `.tip-card a` 补齐默认下划线（`text-underline-offset: 3px`）消除纯色差链接隐患；新增 `.code-sample-label` 与 `.code-block.is-danger-rail` 用于清晰区分清洗前后示例对照。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **PDF 复制换行修复指南页信息层级与 GEO 资产升级（`guide/pdf-copy-fix/index.html`）**：新增 `.tool-trust-strip` 核心特性条与 `.metric-grid-3`「30 秒 PDF 断行修复逻辑速览」；新增「5 大 PDF 与 AI 复制乱象一键修复对比表」`<table>`（映射 `合并 PDF 断行`、`清理多余空行`、`按行去重`、`去除 Markdown 符号` 与 `全角转半角` 五项本地清洗操作，移动端支持首列吸顶横滑）；新增「清洗前后效果对照」双栏示例与「整理更快、不丢段落：3 个实用细节」`.tips-callout`（联动 `/tools/text-cleaner/`、`/tools/ai-prompts/?scene=read`、`/tools/text-diff/`、`/tools/markdown-note/` 与 `/tools/pdf-merge/`）；将 `.faq-list` 与 `FAQPage` JSON-LD 扩充至 4 项，同步 `dateModified` 为 `2026-12-23`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=29`，同步升级 `sw.js` 为 `zjzy-static-v29`（并在 `PRECACHE` 纳入 `/guide/pdf-copy-fix/`），更新 `sitemap.xml` 中 `/`、`/deals/`、`/guide/pdf-copy-fix/` 的 `<lastmod>` 为 `2026-12-23`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 29 页、`<table>` 增至 18 处）。


## 2026-12-25（零成本建站与免费云专题页轮换、每日动态同步、四站安全巡检与全站 v30 缓存对齐）
- **四站每日防篡改与防劫持安全巡检（AWS Amplify 官方源站）**：
  - `four_sites_security_audit.py` 实测汇总：**0 个篡改/劫持告警，0 个链路提醒**。
  - `[PASS]` 自在小站（`https://main.d3m021i1p92bhz.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `2/2`。
  - `[PASS]` 凯茶·百科站（`https://main.d2pum8lsjje1y9.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 鲜叶局·现代茶饮（`https://main.dlbp1wfz2rks8.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
  - `[PASS]` 华夏茶典·传统茶道（`https://main.dtu4c54vrg50g.amplifyapp.com/`）：HTTP->HTTPS 301 OK | HSTS=ON | JS 哈希一致 `1/1`。
- **改动文件**：`styles.css`、`index.html`、`deals/index.html`、`deals/free-cloud-hosting/index.html`、`sw.js`、`sitemap.xml`、`OPTIMIZATION_LOG.md` 及全站 31 个活跃 HTML 页面（统一样式引用至 `?v=30`）
- **每日合规羊毛动态同步（`2026-12-25`）**：
  - 同步首页 `index.html` 与总汇页 `deals/index.html` 的「每日最新合规羊毛动态」（`.daily-radar`）全部日期 `<time>` 至 `2026-12-25`，更新年底窗口倒计时为 **余 6 天**（距 12 月 31 日 2027 年度个税 7 项专项附加扣除确认、家电 1 级能效/水效 15% 国补发票开具与三大运营商年底积分兑换截止），同步 `deals/index.html` 的 `dateModified` 为 `2026-12-25`。
  - 全部收录条目均为可核验官方政务渠道与正版开源仓库，零盗版、零返佣链接。
- **轮换页面与视觉层次感优化（`deals/free-cloud-hosting/` + `styles.css`）**：
  - **对比表链接可识别度与暗色粘性列打磨（`styles.css`）**：补充 `.compare-table td a` 品牌色下划线及悬停加粗规则，为深色模式窄屏粘性首列（`[data-theme="dark"] .compare-table th:first-child, td:first-child`）增加深色投影分离感，并收紧 `.metric-box .helper-text` 行距节奏。全程严守三阶正文字号（`>= 0.8125rem`）、无非交互胶囊徽章、无多层卡片外框、无 `transition: all`。
  - **零成本建站与免费云专题页信息层级及 GEO 资产升级（`deals/free-cloud-hosting/index.html`）**：移除 `<section class="section" style="padding-top:0;border-top:none;">` 内联样式改用 `.section-flush`；新增 `.tool-trust-strip` 核验要点条与 `.metric-grid-3`「30 秒零成本建站与免费云选型速览」（覆盖 Cloudflare Pages、Vercel + Supabase、Oracle 4核24G）；对比表补齐 **Netlify (Free)** 与 **Supabase / Neon Free** 免费边界对比；补充「上线前 3 步防反薅核验清单」与「建站更稳、零超支：3 个容易忽略的细节」`.tips-callout`（联动 `/tools/image-compress/`、`/tools/dev-tools/`、`/deals/twitter-dev-stack/` 与 `/deals/ai-free-api/`）；将 `.faq-list` 与 `FAQPage` JSON-LD 扩充至 4 项，同步 `dateModified` 为 `2026-12-25`。
- **缓存与索引同步**：
  - 统一全站 31 个活跃 HTML 样式引用至 `/styles.css?v=30`，同步升级 `sw.js` 为 `zjzy-static-v30`（并在 `PRECACHE` 纳入 `/deals/free-cloud-hosting/`），更新 `sitemap.xml` 中 `/`、`/deals/`、`/deals/free-cloud-hosting/` 的 `<lastmod>` 为 `2026-12-25`。
- **质量巡检（Website Studio v3.2 `site-audit`）**：
  - 运行 `web_visual_preflight.py site-audit` 实测全站 31 个 HTML 与 `styles.css`：**20/20 满分，0 个阻断错误，0 个警告**（A11y `4/4`、性能缓存 `4/4`、令牌反串味 `4/4`、响应式 Anti-Slop `4/4`、SEO/GEO 拓扑 `4/4`；GEO `FAQPage` 29 页、`<table>` 18 处）；CSS 括号闭合（712 组）与 `deals/free-cloud-hosting/index.html` JSON-LD 解析校验均通过。
