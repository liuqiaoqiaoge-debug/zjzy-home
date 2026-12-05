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
