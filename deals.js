/* Interactive 100-Item 2026 Official Freebies, National Subsidies & Perks Encyclopedia + Daily Check-In + Viral Poster (v7) */
(function () {
  'use strict';

  var STORAGE_KEY = 'zjzy_deals_claimed_v3';
  var DAILY_KEY = 'zjzy_daily_checkin_v1';

  // Compact tuple format: [id, cat, catLabel, value, tagsCsv, name, badge, summary, url, guide]
  var RAW_DEALS = [
    /* === 1. 国家真金白银补贴与退税 policy (12 项) === */
    ['pol-tax7', 'policy', '国家补贴与退税', 3600, '国内直连,免信用卡,真金白银', '个人所得税 7 项专项附加扣除年度退税', '租房1500/月 · 赡养老人3000/月 · 子女/婴幼儿2000/月', '在「个人所得税」App 填报租房、房贷、赡养老人、子女教育、婴幼儿照护、继续教育和大病医疗，直接少交个税或次年 3-6 月申请现金退税。', 'https://etax.chinatax.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-appliance', 'policy', '国家补贴与退税', 3000, '国内直连,免信用卡,真金白银', '2026 家电以旧换新国家补贴（1级能效立减 15%）', '冰箱/洗衣机/空调/电脑等每件最高补 ¥1500', '购买 1 级能效或水效家电按售价 15% 直减，单件最高 1500 元，可在云闪付、京东或支付宝政务小程序领资格券直接核销。', 'https://www.95516.com/', '/deals/china-gov-subsidies/'],
    ['pol-3c', 'policy', '国家补贴与退税', 500, '国内直连,免信用卡,真金白银', '手机 / 平板 / 智能手表购新国补（立减 15%）', '6000 元以内数码单件最高直减 ¥500', '个人购买单价不超过 6000 元的手机、平板、智能手环手表，直接享受售价 15% 国家补贴（封顶 500 元）。', 'https://www.95516.com/', '/deals/china-gov-subsidies/'],
    ['pol-car', 'policy', '国家补贴与退税', 15000, '国内直连,免信用卡,真金白银', '汽车报废更新与置换更新国家补贴', '换新能源车最高补 1.5 万 ~ 2 万元', '报废旧车换购新能源乘用车最高补贴 2 万元，置换更新最高补贴 1.5 万元，通过「汽车以旧换新」小程序在线申领。', 'https://www.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-skill', 'policy', '国家补贴与退税', 1500, '国内直连,免信用卡,真金白银', '失业保险技能提升补贴（在职考证领现金）', '初/中/高级职业证书分别领约 1000/1500/2000 元', '企业在职职工依法参保满规定年限，考取职业技能等级证书后 12 个月内在当地人社政务网申领，现金直打社保卡。', 'https://www.12333.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-cert-tax', 'policy', '国家补贴与退税', 500, '国内直连,免信用卡,真金白银', '继续教育考证当年定额扣税 3600 元', '教师资格/建造师/会计/计算机软考等均适用', '取得《国家职业资格目录》内证书的当年，可在个税 App 申报 3600 元定额扣除；在读成人学历继续教育每月扣 400 元。', 'https://etax.chinatax.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-gjj-rent', 'policy', '国家补贴与退税', 6000, '国内直连,免信用卡,真金白银', '住房公积金无房租房按月提取', '把账面沉睡公积金直接提现付房租', '名下无房的缴存职工通过本地公积金小程序/支付宝即可线上零材料办结租房提取，多地支持按月自动到账。', 'https://www.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-medicare-fam', 'policy', '国家补贴与退税', 2000, '国内直连,免信用卡,永久免费', '国家医保个人账户家庭共济（亲情账户）', '个人医保历年余额给父母配偶子女看病买药', '在「国家医保服务平台」App 开通家庭共济，让闲置医保个账余额直接帮父母、配偶和孩子支付定点医院药店自付费用。', 'https://fuwu.nhsa.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-elder-check', 'policy', '国家补贴与退税', 600, '国内直连,免信用卡,永久免费', '65 岁及以上老年人每年免费全套社区体检', '含血尿常规/肝肾功/血糖血脂/心电图/腹部B超', '国家基本公共卫生服务项目，常住地社区卫生服务中心或乡镇卫生院每年免费为 65 岁以上父母做一次常规体检。', 'http://www.nhc.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-screening', 'policy', '国家补贴与退税', 500, '国内直连,免信用卡,永久免费', '适龄女性免费「两癌」筛查公共卫生福利', '社区医院/妇幼保健院免费宫颈癌与乳腺癌筛查', '多地面向 35-64 岁常住适龄女性免费开放两癌筛查，关注本地妇幼保健院、社区居委会通知凭身份证预约。', 'http://www.nhc.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-marriage-check', 'policy', '国家补贴与退税', 800, '国内直连,免信用卡,永久免费', '国家免费婚前医学检查与免费孕前优生健康检查', '备婚备孕夫妻凭身份证在妇幼保健院全免费检查', '全国普遍实施免费婚检与国家免费孕前优生检查（含十余项实验室与影像筛查），领证前后直接省下近千元体检费。', 'http://www.nhc.gov.cn/', '/deals/china-gov-subsidies/'],
    ['pol-essc', 'policy', '国家补贴与退税', 300, '国内直连,免信用卡,永久免费', '电子社保卡培训券与政务便民权益', '集社保查询、异地就医备案、借书与补贴申领于一体', '在支付宝/微信申领电子社保卡，一站式办理异地就医秒备案（外地看病直接医保结算不垫付）及地方职业培训券。', 'https://www.12333.gov.cn/', '/deals/china-gov-subsidies/'],

    /* === 2. 国内生活、支付与出行羊毛 china (14 项) === */
    ['cn-nlc', 'china', '国内生活与出行', 1200, '国内直连,免信用卡,永久免费', '中国国家数字图书馆 · 免费下知网 CNKI / 万方 / 维普', '身份证在线免费办虚拟读者卡 · 百万正版电子书', '全体中国公民均可在国图官网或 App 免费注册读者卡，远程免费查阅下载知网、万方、维普期刊论文及海量正版电子书。', 'https://www.nlc.cn/', '/deals/china-life-perks/'],
    ['cn-12306', 'china', '国内生活与出行', 800, '国内直连,免信用卡,永久免费', '铁路 12306 畅行会员 · 最高 15 倍积分换免费高铁票', '青年/教师 10 倍 · 60岁+ 15 倍 · 100 分抵 1 元', '激活会员后买火车票自动攒分，选带「兑」字车次全额抵扣票款，提前 60 天添加最多 8 位亲友受让人帮家人换免票。', 'https://www.12306.cn/', '/deals/china-life-perks/'],
    ['cn-telecom', 'china', '国内生活与出行', 300, '国内直连,免信用卡,永久免费', '三大运营商防清零积分直兑话费与流量', '移动发 JF 到 10086 · 联通 JFJF#Q · 电信 JFDH', '每年底大量手机积分过期作废，用官方短信口令或官方 App 几秒钟直接兑换成真金白银话费（勿点陌生钓鱼链接）。', 'https://www.10086.cn/', '/deals/china-life-perks/'],
    ['cn-wechat-cash', 'china', '国内生活与出行', 240, '国内直连,免信用卡,永久免费', '微信零钱免费提现新通路（「提现笔笔省」小程序）', '零消费做轻量任务领提现免费券 · 免 0.1% 手续费', '微信搜官方「微信支付提现笔笔省」小程序，无需消费即可兑换零钱免费提现额度券。', 'https://pay.weixin.qq.com/', '/deals/china-life-perks/'],
    ['cn-alipay18', 'china', '国内生活与出行', 360, '国内直连,免信用卡,永久免费', '支付宝每月 18 财富日黄金票 + 芝麻粒兑权益', '每月 18 号签到浏览领黄金票 · 芝麻粒兑现金红包', '支付宝搜「18财富日」与「芝麻粒」，按时领黄金票和日常守约芝麻粒兑换支付红包与生活权益。', 'https://www.alipay.com/', '/deals/china-life-perks/'],
    ['cn-zhima-book', 'china', '国内生活与出行', 400, '国内直连,免信用卡,永久免费', '省市图书馆数字资源 + 芝麻信用免押快递借书', '免费看本地图书馆知网/超星听书 · 纸质书免押送到家', '在支付宝搜本地省/市图书馆，芝麻分达标免几百元押金线上选新书快递到家，还能白嫖馆藏 VIP 听书数据库。', 'https://www.alipay.com/', '/deals/china-life-perks/'],
    ['cn-tibet-free', 'china', '国内生活与出行', 1200, '国内直连,免信用卡', '「冬游西藏」全区 A 级景区免门票政策', '布达拉宫、纳木错、羊卓雍错等门票全免预约', '跨冬春活动期内西藏全区 A 级景区免首道门票（如布达拉宫在官方小程序提前实名免费预约即可省下 200 元门票）。', 'https://www.potalapalace.cn/', '/deals/china-life-perks/'],
    ['cn-museums', 'china', '国内生活与出行', 600, '国内直连,免信用卡,永久免费', '全国国家级/省级博物馆与经典 5A 景区免票', '陕历博/苏博/国博 + 西湖/玄武湖等全年 0 元', '国内绝大多数综合博物馆及杭州西湖、南京玄武湖等顶流 5A 全年免费开放，出行前在官方公众号提前预约即可。', 'https://www.chnmuseum.cn/', '/deals/china-life-perks/'],
    ['cn-unionpay', 'china', '国内生活与出行', 500, '国内直连,免信用卡,永久免费', '银联云闪付 · 地方政府文旅餐饮消费券中心', '定位所在城市直接领商超/餐饮/加油满减券', '云闪付首页切换城市即可看到当期政府消费券、公交地铁 1 分钱乘车与各大银行无门槛立减金活动。', 'https://www.95516.com/', '/deals/china-life-perks/'],
    ['cn-air-miles', 'china', '国内生活与出行', 800, '国内直连,免信用卡,永久免费', '国航/东航/南航会员青年卡与淡季里程换免票', '乘机前必注册航司会员 · 淡季短途里程超值抵机票', '订机票哪怕在携程飞猪买也务必填入自己的航司常旅客卡号攒里程，攒够几次出差就能免费换一张返程机票。', 'https://www.csair.com/', '/deals/china-life-perks/'],
    ['cn-feishu', 'china', '国内生活与出行', 900, '国内直连,免信用卡,永久免费', '飞书个人免费版（无限云文档 + 多维表格 Bitable）', '国内最强免费个人知识库、记账看板与自动化表格', '免费开放云文档、多维表格仪表盘、妙记语音转写基础额度，做副业管理、求职投递表和家庭账本极好用。', 'https://www.feishu.cn/', '/deals/china-life-perks/'],
    ['cn-yuanbao', 'china', '国内生活与出行', 600, '国内直连,免信用卡,永久免费', '腾讯元宝（直搜微信公众号高质量长文免费 AI）', '精准检索公众号深度好文 · 无广告总结论文合同', '打通微信生态权威公众号信源，搜政策解读、行业研报、医院就诊攻略远比普通网页搜索干净准确。', 'https://yuanbao.tencent.com/', '/deals/china-life-perks/'],
    ['cn-doubao', 'china', '国内生活与出行', 600, '国内直连,免信用卡,永久免费', '豆包网页版与 App（真人感英语口语私教全免费）', '省下几千元外教口语课 · 支持长文写作画布与生图', '手机端实时语音通话练习英语口语、模拟面试对答，网页端支持 AI 写作无限画布、网页总结与生图去水印技巧。', 'https://www.doubao.com/', '/deals/china-life-perks/'],
    ['cn-metaso', 'china', '国内生活与出行', 500, '国内直连,免信用卡,永久免费', '秘塔 AI 搜索（无广告直达答案 + 自动生成思维导图）', '支持「全网 / 学术论文 / 文库」深度搜索自动列引用', '国内最好用的免费无广告 AI 搜索引擎之一，查资料直接给结构化长文、参考来源链接与可导出的思维导图/大纲。', 'https://metaso.cn/', '/deals/china-life-perks/'],

    /* === 3. 免费名校课、考证与学术资源 edu_free (10 项) === */
    ['edu-smartedu', 'edu_free', '免费名校课与考证', 2000, '国内直连,免信用卡,永久免费', '国家智慧教育公共服务平台（教育部官方全免费）', '高教/职教/中小学数万门精品课 · 零会员套路', '教育部建设的国家级课程总入口，汇集全国名校专业课与职业技能实操课，完全免费无付费解锁墙。', 'https://www.smartedu.cn/', '/deals/free-courses-books/'],
    ['edu-icourse', 'edu_free', '免费名校课与考证', 1200, '国内直连,免信用卡,永久免费', '中国大学 MOOC（985 名校精品课 + 免费电子证书）', '北大/浙大/哈工大王牌课免费学 · 考核及格发电子证', '免费旁听全套视频、测验与期末考，众多国家精品课完成考核后自动颁发带学校 Logo 的免费官方电子签名证书。', 'https://www.icourse163.org/', '/deals/free-courses-books/'],
    ['edu-xuetangx', 'edu_free', '免费名校课与考证', 1000, '国内直连,免信用卡,永久免费', '学堂在线（清华大学发起国内外顶尖名校公开课）', '清华计算机 / AI / 经管核心课免费开放学习', '汇聚清华、北大、复旦与 MIT 等名校公开课，计算机、人工智能与工程学科体系极扎实。', 'https://www.xuetangx.com/', '/deals/free-courses-books/'],
    ['edu-le-ouchn', 'edu_free', '免费名校课与考证', 800, '国内直连,免信用卡,永久免费', '国家开放大学终身教育平台（免费职业技能培训）', '电工/会计/新媒体/电商/老年大学全免费微课', '教育部直属终身学习平台，面向全社会免费开放海量岗位实操技能课与生活实用课程。', 'https://le.ouchn.cn/', '/deals/free-courses-books/'],
    ['edu-carsi', 'edu_free', '免费名校课与考证', 1200, '国内直连,免信用卡,永久免费', '高校 CARSI 校外免 VPN 免费下知网与 IEEE 外文库', '在校生及部分终身校友校外直接统一认证登录', '不用折腾校园 VPN，在知网、万方、Web of Science 登录页选「CARSI 校外访问」即可用学号免费下全文。', 'https://www.carsi.edu.cn/', '/deals/free-courses-books/'],
    ['edu-hello-algo', 'edu_free', '免费名校课与考证', 500, '国内直连,免信用卡,永久免费', '《Hello 算法》开源动画图解数据结构与算法书', 'GitHub 高星神书 · 全彩动画图解 + 10 余种语言代码', '零基础转码与校招刷题必看的完全免费在线开源教材，支持在线运行 Python/Java/C++/Go 代码。', 'https://www.hello-algo.com/', '/deals/free-courses-books/'],
    ['edu-fcc', 'edu_free', '免费名校课与考证', 1500, '国内直连,免信用卡,永久免费', 'freeCodeCamp 中文社区（免费全栈闯关 + 国际认证证书）', '浏览器里边敲代码边闯关 · 免费领前端/Python/数据证书', '全球非营利开源编程教育标配，全中文题库，完成实战项目即可免费领取可挂领英简历的认证证书。', 'https://chinese.freecodecamp.org/', '/deals/free-courses-books/'],
    ['edu-bilibili-mit', 'edu_free', '免费名校课与考证', 1000, '国内直连,免信用卡,永久免费', 'B 站双语字幕神课库（CS50 / 吴恩达 / 宋浩高数线代）', '被大学生称为「B站大学」· 零广告看全球顶级名师课', '考研高数线代看宋浩、计算机入门看哈佛 CS50 与 MIT 6.NULL、会计法考一建均有高赞完整免费正课。', 'https://www.bilibili.com/', '/deals/free-courses-books/'],
    ['edu-pubmed-arxiv', 'edu_free', '免费名校课与考证', 1000, '免信用卡,永久免费', 'arXiv + Semantic Scholar + OpenAlex 免费开放论文库', '全球最新 AI / 理工科预印本论文全文零门槛下载', '找最新大模型论文与英文文献无需付费订阅，配合本站 AI 提示词工坊或 NotebookLM 秒读全文。', 'https://arxiv.org/', '/deals/free-courses-books/'],
    ['edu-shuge', 'edu_free', '免费名校课与考证', 600, '国内直连,免信用卡,永久免费', '书格 Shuge（全球馆藏高清古籍善本与书画公版数字馆）', '故宫/国图/哈佛开放公版高清原色 PDF 免登录直下', '极其良心的古籍与传统艺术公版数字图书馆，所有画作书法均处于公有领域，高清无水印免费下载。', 'https://www.shuge.org/', '/deals/free-courses-books/'],

    /* === 4. AI 免费 API 与大模型额度 ai_api (12 项) === */
    ['api-modelscope', 'ai_api', 'AI 免费 API', 3600, '国内直连,免信用卡,永久免费', '魔搭社区 ModelScope · 每日 2000 次免费 API + 免费 GPU', 'X 开发者封神 · 兼容 OpenAI/Anthropic 协议直连编程', '阿里达摩院开源社区，绑定阿里云账号每天送高达 2000 次免费模型推理调用，还能免费白嫖 Notebook GPU 算力跑开源项目。', 'https://modelscope.cn/', '/deals/twitter-dev-stack/'],
    ['api-gemini', 'ai_api', 'AI 免费 API', 2400, '免信用卡,永久免费', 'Google AI Studio (Gemini 永久免费层)', '百万级超长上下文多模态 · 不绑信用卡直接领 Key', '国际大厂最慷慨免费层，支持超长 PDF、音频、视频理解与结构化 JSON 输出，个人研究与轻应用首选。', 'https://aistudio.google.com/', '/deals/ai-free-api/'],
    ['api-siliconflow', 'ai_api', 'AI 免费 API', 1200, '国内直连,免信用卡,永久免费', '硅基流动 SiliconFlow · 注册赠金 + 9B 以下永久免费', '国内直连 <100ms 延迟 · 多款 Qwen 小模型长期 0 元', '新用户注册送体验金，且多款 9B 以下优秀国产开源模型永久免费调用，填进沉浸式翻译或客户端极稳。', 'https://siliconflow.cn/', '/deals/ai-free-api/'],
    ['api-zhipu', 'ai_api', 'AI 免费 API', 1200, '国内直连,免信用卡,永久免费', '智谱 AI 开放平台（GLM-Flash 不限总量永久免费）', '新用户 2000 万 Token + Flash 轻量模型无限量免费', '主力轻量模型完全永久免费（仅限制并发数），跑批量文档摘要、翻译、清洗脚本一分钱不花。', 'https://open.bigmodel.cn/', '/deals/ai-free-api/'],
    ['api-deepseek', 'ai_api', 'AI 免费 API', 800, '国内直连,免信用卡', 'DeepSeek 开放平台 + 免费网页深度思考', '推理与代码性价比天花板 · 网页/App 全免费', '网页与 App 端深度推理+联网搜索全免费，API 新注册送体验额度并支持夜间错峰超低折扣。', 'https://platform.deepseek.com/', '/deals/ai-free-api/'],
    ['api-kimi', 'ai_api', 'AI 免费 API', 700, '国内直连,免信用卡,永久免费', 'Kimi 智能助手网页版（一次拖入 50 个长文件免费读）', '国内直连 · 超长财报/合同/论文汇总对比零门槛', '月之暗面旗舰中文长上下文助手，普通用户日常上传几十份 PDF、Word、Excel 交叉问答完全免费。', 'https://kimi.moonshot.cn/', '/deals/ai-free-api/'],
    ['api-groq', 'ai_api', 'AI 免费 API', 900, '免信用卡,永久免费', 'GroqCloud LPU 毫秒级极速推理免费 API', '每秒数百 Token 闪电吐字 · 含 Whisper 免费语音转写', 'Free 计划支持免费调用主流开源大模型和极速语音识别 API，做实时语音助手延迟无敌。', 'https://console.groq.com/', '/deals/ai-free-api/'],
    ['api-openrouter', 'ai_api', 'AI 免费 API', 800, '免信用卡,永久免费', 'OpenRouter 聚合平台 (`openrouter/free` 免费池)', '一把 Key 切换几十款免费开源模型 · 基础约 20次/分、50次/日', '自带免费模型自动回退路由，某款限流时自动切下一款可用免费模型，开发调试不断线（注意免费层勿传敏感数据）。', 'https://openrouter.ai/', '/deals/ai-free-api/'],
    ['api-volcengine', 'ai_api', 'AI 免费 API', 700, '国内直连,免信用卡', '火山引擎方舟 · 豆包大模型每日刷新免费额度', '字节云平台每日免费刷新额度 · 含视觉与语音模型', '实名开通即可享受每日刷新的免费调用额度包，国内直连高并发稳健。', 'https://console.volcengine.com/ark', '/deals/ai-free-api/'],
    ['api-bailian', 'ai_api', 'AI 免费 API', 600, '国内直连,免信用卡', '阿里云百炼 · 通义千问与开源模型百万 Token 体验包', '每款主流模型单独送百万级免费试用额度', '新开通百炼即送多模型百万 Token 免费额度（约 90 天有效），适合集中开发测试期白嫖。', 'https://bailian.console.aliyun.com/', '/deals/ai-free-api/'],
    ['api-hunyuan', 'ai_api', 'AI 免费 API', 600, '国内直连,免信用卡,永久免费', '腾讯混元大模型 · Lite 轻量版 API 免费 + 新手资源包', '腾讯云直连 · 混元 Lite 接口长期免费开放调用', '开通腾讯云混元大模型即送新手专享资源包，且混元轻量版 API 长期免费，接入微信小程序后端极方便。', 'https://cloud.tencent.com/product/hunyuan', '/deals/ai-free-api/'],
    ['api-cerebras', 'ai_api', 'AI 免费 API', 700, '免信用卡,永久免费', 'Cerebras Inference 晶圆级芯片超高速免费 API', '与 Groq 齐名的每秒千字级免费开源模型推理平台', '提供慷慨的开发者免费层（每日百万级免费 Token 限额），跑代码生成与 Agent 循环极快。', 'https://cloud.cerebras.ai/', '/deals/ai-free-api/'],
    ['api-cf-workers-ai', 'ai_api', 'AI 免费 API', 900, '免信用卡,永久免费', 'Cloudflare Workers AI（每日免费 10,000 Neurons）', 'UTC 00:00 每日重置 · Free 计划超额仅限流绝不扣费', '无需绑卡即可在 Cloudflare 全球边缘节点调用开源大模型推理与向量嵌入，与 Pages/Workers 无缝集成。', 'https://developers.cloudflare.com/workers-ai/', '/deals/ai-free-api/'],
    ['api-nvidia-nim', 'ai_api', 'AI 免费 API', 900, '免信用卡', 'NVIDIA NIM 开发者计划 · 官方免费开源大模型原型 API', '官方托管 Nemotron 与主流开源权重 · 免自购显卡测试', '加入 NVIDIA 开发者计划即可免费调用托管的开源模型微服务接口，适合个人原型验证（勿传商业机密）。', 'https://build.nvidia.com/', '/deals/ai-free-api/'],
    ['api-mistral', 'ai_api', 'AI 免费 API', 1000, '免信用卡,永久免费', 'Mistral La Plateforme（Codestral 代码补全 + 实验层免费 API）', '官方 Experiment 免费开发者层 · VS Code 代码补全利器', '欧洲旗舰大模型官方平台，开放免费实验层 API 与专属代码补全模型 Codestral 免费额度，装入 Continue 或 Cline 极顺手。', 'https://console.mistral.ai/', '/deals/ai-free-api/'],

    /* === 5. AI 视频、生图、音乐与 PPT 创作 ai_media (13 项) === */
    ['med-jimeng', 'ai_media', 'AI 视频生图音乐', 1500, '国内直连,免信用卡,永久免费', '即梦 AI（字节跳动）· 每日签到领免费积分出视频生图', '每天免费出图出视频 · 画布局部重绘 + 智能超清', '国内自媒体做封面与短视频镜头首选，每天登录领免费积分，中文文字海报直出效果极稳。', 'https://jimeng.jianying.com/', '/deals/ai-media-free/'],
    ['med-keling', 'ai_media', 'AI 视频生图音乐', 1200, '国内直连,免信用卡,永久免费', '可灵 AI（快手 Kling）· 每月发放免费创意视频积分', '物理运动与人物大幅度动作真实 · 非会员月领体验分', '快手旗舰文生/图生视频大模型，每月赠送免费积分包，适合出电影感高光镜头。', 'https://klingai.kuaishou.com/', '/deals/ai-media-free/'],
    ['med-hailuo', 'ai_media', 'AI 视频生图音乐', 900, '国内直连,免信用卡', '海螺 AI（MiniMax）· 原生音频与对口型视频免费试用', '新用户注册赠试用额度 · 面部表情与运镜细腻', '支持带环境音效与精准口型的视频生成，非常适合先用免费额度验证短剧或 MV 分镜。', 'https://hailuoai.com/', '/deals/ai-media-free/'],
    ['med-treblo', 'ai_media', 'AI 视频生图音乐', 1800, '免信用卡,永久免费', 'Treblo（原 Sonauto）· 无上限免费可商用 AI 音乐', '不设每日积分上限 · 免费带商用权 · 支持局部改歌词', 'AI 音乐赛道宝藏！免费层不限生成次数且作品可直接商用发自媒体，还能框选某几秒局部重绘旋律歌词。', 'https://sonauto.ai/', '/deals/ai-media-free/'],
    ['med-suno', 'ai_media', 'AI 视频生图音乐', 900, '免信用卡,永久免费', 'Suno AI 音乐 · 每日免费重置 50 积分写歌', '每天免费写约 10 首完整编曲人声歌曲（非商用试听）', '输入一段中文歌词和曲风描述，几十秒生成两首广播级小样，每日自动回血积分。', 'https://suno.com/', '/deals/ai-media-free/'],
    ['med-pixverse', 'ai_media', 'AI 视频生图音乐', 900, '免信用卡,永久免费', 'PixVerse · 每日北京时间早 8 点固定重置 30 积分', '每天稳定白嫖数段图生视频与特效模板（当日清零）', '海外高口碑视频生成站，固定每日早 8 点补满日常免费积分，做转场和特效镜头很出彩。', 'https://app.pixverse.ai/', '/deals/ai-media-free/'],
    ['med-notebooklm', 'ai_media', 'AI 视频生图音乐', 1500, '免信用卡,永久免费', 'Google NotebookLM · 免费把百页资料变双人 AI 播客', '个人全免费 · 论文/财报/网页一键生成自然对谈音频', '备考、做播客和行业研究神器，所有回答严格基于你上传的文档并带原文角标，绝不胡编乱造。', 'https://notebooklm.google.com/', '/deals/ai-media-free/'],
    ['med-gamma', 'ai_media', 'AI 视频生图音乐', 1000, '免信用卡', 'Gamma AI · 注册送 400 积分一句话生成高颜值演示 PPT', '告别熬夜排 PPT 版式 · 支持导出 PPTX 与 PDF', '贴入大纲或文章，1 分钟自动配图排版生成现代感演示文稿，免费额度足够应付多次重要汇报。', 'https://gamma.app/', '/deals/ai-media-free/'],
    ['med-napkin', 'ai_media', 'AI 视频生图音乐', 1000, '免信用卡,永久免费', 'Napkin AI · 选中一段文字秒变专业流程图与信息图', '写方案/公众号/PPT 配图神器 · 支持导出透明 PNG/SVG', 'Twitter 与小红书双爆火！不用自己拉箭头画框，贴入文字点击闪电图标立刻生成几十种商务视觉架构图。', 'https://www.napkin.ai/', '/deals/ai-media-free/'],
    ['med-leonardo', 'ai_media', 'AI 视频生图音乐', 1000, '免信用卡,永久免费', 'Leonardo AI · 每日重置 150 Token 可商用高清生图', '每天免费刷新额度 · 生成图片自带商用授权', '控制力极强的海外 AI 绘画工作台，内置多种写实、插画、3D 渲染模型。', 'https://leonardo.ai/', '/deals/ai-media-free/'],
    ['med-wanxiang', 'ai_media', 'AI 视频生图音乐', 800, '国内直连,免信用卡,永久免费', '通义万相 · 国内直连免费中文海报生图与视频', '原生中文语义精准 · 免翻墙出电商与封面底图', '阿里通义旗下视觉生成平台，日常提供免费生成额度与风格重绘工具。', 'https://tongyi.aliyun.com/wanxiang/', '/deals/ai-media-free/'],
    ['med-firefly', 'ai_media', 'AI 视频生图音乐', 800, '免信用卡,永久免费', 'Adobe Firefly 网页版免费无版权风险生图', '基于正版授权图库训练 · 每月赠送免费生成积分', '大公司合规商用最放心的 AI 生图与创成式填充工具，网页端每月提供免费生成点数。', 'https://firefly.adobe.com/', '/deals/ai-media-free/'],
    ['med-edge-tts', 'ai_media', 'AI 视频生图音乐', 900, '国内直连,免信用卡,永久免费', '微软 Edge 大声朗读 / 开源 edge-tts 真人级免费配音', '云希/晓晓等爆款短视频旁白音色完全免费无限用', '短视频最火的自然中文配音其实来自微软免费神经网络语音，用 Edge 浏览器朗读或开源脚本 0 元无限合成。', 'https://github.com/rany2/edge-tts', '/deals/ai-media-free/'],

    /* === 6. Twitter/X 爆火 AI 编程与零元购云基建 dev_cloud (16 项) === */
    ['dev-cursor-stu', 'dev_cloud', 'X爆火编程与云', 1700, '免信用卡', 'Cursor 学生免费领 1 年 Pro 会员（价值 $240）', 'X 全网刷屏大羊毛 · 关联 GitHub 学生包或教育邮箱', '符合条件的高校学生可在 Cursor Students 页面免费解锁整年 Pro 会员，畅用顶级编程大模型。', 'https://www.cursor.com/students', '/deals/twitter-dev-stack/'],
    ['dev-trae', 'dev_cloud', 'X爆火编程与云', 1800, '国内直连,免信用卡,永久免费', 'Trae（字节 AI 编程 IDE）· 免费 Builder + 魔搭 MCP', '国内直连原生中文 · 零成本沉浸式 Vibe Coding', '内置多文件自主修改 Agent 与 MCP 插件市场，对个人开发者保持极为慷慨的免费策略。', 'https://www.trae.ai/', '/deals/twitter-dev-stack/'],
    ['dev-kiro', 'dev_cloud', 'X爆火编程与云', 1800, '免信用卡', 'Kiro（AWS 规格驱动 AI IDE）· 免费体验 Claude Sonnet', '先拆需求与架构文档再写代码 · 大项目不跑偏', 'AWS 出品的新一代 AI IDE，解决随手对话写代码容易改崩的痛点，免费额度诚意十足。', 'https://kiro.dev/', '/deals/twitter-dev-stack/'],
    ['dev-v0', 'dev_cloud', 'X爆火编程与云', 900, '免信用卡,永久免费', 'Vercel v0 免费层 · 一句话生成高审美前端组件', '每月重置免费额度 · 实时预览一键复制 React/Tailwind', '不会设计也能做出硅谷级界面，输入需求直接生成可交互页面并一键部署上线。', 'https://v0.dev/', '/deals/twitter-dev-stack/'],
    ['dev-bolt-lovable', 'dev_cloud', 'X爆火编程与云', 1000, '免信用卡,永久免费', 'Bolt.new & Lovable.dev 免费层（浏览器全栈生成）', '免配本地环境 · 自然语言直接跑起前后端原型', '每月/每日提供免费构建 Token，适合产品经理或独立开发者 10 分钟做出可点击演示 Demo。', 'https://bolt.new/', '/deals/twitter-dev-stack/'],
    ['dev-cf-pages', 'dev_cloud', 'X爆火编程与云', 2000, '免信用卡,永久免费', 'Cloudflare Pages + Workers（无限流量静态与边缘计算）', '赛博菩萨头牌 · 静态带宽不封顶 + Workers 每日 10 万次', '绑定 GitHub 自动构建、全球 CDN 加速、免费自动 SSL 证书与顶级 DNS 防护。', 'https://pages.cloudflare.com/', '/deals/free-cloud-hosting/'],
    ['dev-cf-r2', 'dev_cloud', 'X爆火编程与云', 1500, '永久免费', 'Cloudflare R2 对象存储（10 GB 免费 + 0 出口流量费）', '彻底不怕被人恶意刷流量破产 · 完美做图床与下载站', '兼容 S3 协议，每月 10 GB 存储与百万次请求全免，最重要的是免除所有下行流量费用。', 'https://www.cloudflare.com/developer-platform/products/r2/', '/deals/twitter-dev-stack/'],
    ['dev-cf-tunnel', 'dev_cloud', 'X爆火编程与云', 800, '免信用卡,永久免费', 'Cloudflare Tunnel (Zero Trust) 免费内网穿透', '家里无公网 IP 也能免费把本地 NAS / AI 服务挂上 HTTPS', '不用买FRP中转服务器，一行命令把家里电脑跑的本地大模型或相册安全映射到自定义域名。', 'https://www.cloudflare.com/products/tunnel/', '/deals/twitter-dev-stack/'],
    ['dev-supabase', 'dev_cloud', 'X爆火编程与云', 1800, '免信用卡,永久免费', 'Supabase 免费层（5 万月活登录认证 + Postgres 数据库）', '开源后端即服务 · 免写繁琐注册登录与权限接口', '一行配置搞定邮箱、Google、GitHub 登录与实时数据库，独立开发 MVP 黄金标配。', 'https://supabase.com/', '/deals/twitter-dev-stack/'],
    ['dev-neon', 'dev_cloud', 'X爆火编程与云', 1200, '免信用卡,永久免费', 'Neon Serverless PostgreSQL（数据库分支 + 自动休眠）', '与 Supabase 组合成 X 爆火全栈省钱搭档', '无请求时自动缩容至 0 不扣算力时长，支持像 Git 分支一样零成本克隆测试数据库。', 'https://neon.tech/', '/deals/twitter-dev-stack/'],
    ['dev-upstash-turso', 'dev_cloud', 'X爆火编程与云', 1000, '免信用卡,永久免费', 'Upstash Serverless Redis + Turso 边缘 SQLite 免费层', '免费做接口限流缓存、排行榜与超低延迟边缘存储', 'HTTP 无连接池开销，完美适配 Cloudflare Workers 和 Vercel 边缘函数免费层。', 'https://upstash.com/', '/deals/twitter-dev-stack/'],
    ['dev-clerk-resend', 'dev_cloud', 'X爆火编程与云', 1200, '免信用卡,永久免费', 'Clerk 1 万月活登录组件 + Resend 每月 3000 封免费发信', '5 分钟给网站加上精美登录弹窗与注册验证码邮件', '海外 SaaS 出海独立站标配双件套，早期一万名活跃用户以内完全 0 成本。', 'https://resend.com/', '/deals/twitter-dev-stack/'],
    ['dev-vercel', 'dev_cloud', 'X爆火编程与云', 1200, '免信用卡,永久免费', 'Vercel Hobby 免费前端与 Serverless 托管', '每月 100 GB 高速流量 · 每次提交自动生成独立预览网址', 'Next.js 官方平台，前端构建速度与开发体验丝滑。', 'https://vercel.com/', '/deals/free-cloud-hosting/'],
    ['dev-oracle', 'dev_cloud', 'X爆火编程与云', 2800, '永久免费', 'Oracle Cloud Always Free（4 核 24 GB ARM 永久免费云主机）', '全网配置最高的永久免费 Linux VPS（需双币卡验证）', '24 GB 大内存足够同时跑几十个 Docker 容器、个人博客、监控面板与自动化机器人。', 'https://www.oracle.com/cloud/free/', '/deals/free-cloud-hosting/'],
    ['dev-aws', 'dev_cloud', 'X爆火编程与云', 1500, '永久免费', 'AWS Free Tier & Amplify 全球 CDN 托管', 'Amplify 15 GB/月免费流量 + Lambda 百万次永久免费调用', '大厂高可用基础设施，支持设置项目消费上限（Spend Limit）安心防超支。', 'https://aws.amazon.com/free/', '/deals/free-cloud-hosting/'],
    ['dev-hf-uptime', 'dev_cloud', 'X爆火编程与云', 1000, '免信用卡,永久免费', 'Hugging Face Spaces 免费部署 + UptimeRobot 50 站点监控', '免费挂 Python Gradio/Docker 应用 + 网站宕机邮件秒报警', 'HF Spaces 提供免费 2vCPU + 16GB 内存容器跑 AI 小应用；UptimeRobot 免费每 5 分钟巡检 50 个网址。', 'https://huggingface.co/spaces', '/deals/twitter-dev-stack/'],
    ['dev-opencode', 'dev_cloud', 'X爆火编程与云', 1200, '免信用卡,永久免费', 'OpenCode 开源终端 AI 编程 Agent（+ CodeRabbit 开源免费审 PR）', 'X/GitHub 爆火开源终端助手 · 支持挂载免费轮换模型与自有 Key', '完全开源的终端 AI 编程代理，可零成本对接 OpenCode Zen 免费模型或 Google AI Studio / OpenRouter / 魔搭 API 进行多文件开发。', 'https://opencode.ai/', '/deals/twitter-dev-stack/'],
    ['dev-gemini-cli', 'dev_cloud', 'X爆火编程与云', 1800, '免信用卡,永久免费', 'Google Gemini CLI（官方开源终端 AI 编程 Agent）', '个人 Google 账号免费享每日高额调用 · 百万上下文直读仓库', 'Google 官方开源的命令行 AI 编程与自动化代理，免绑信用卡登录即享慷慨每日免费推理配额，支持 MCP 扩展与多文件重构。', 'https://github.com/google-gemini/gemini-cli', '/deals/twitter-dev-stack/'],
    ['dev-zed', 'dev_cloud', 'X爆火编程与云', 900, '免信用卡,永久免费', 'Zed Editor（Rust 极速开源编辑器 + AI 预测编辑免费层）', '毫秒级启动无卡顿 · 原生支持挂载自有免费 API 与本地模型', '由 Atom 与 Tree-sitter 核心团队打造的极速开源代码编辑器，内置免费预测编辑额度并支持零成本接入 Gemini / DeepSeek / OpenRouter。', 'https://zed.dev/', '/deals/twitter-dev-stack/'],

    /* === 7. 大学生与教师正版教育大礼包 student (9 项) === */
    ['stu-github', 'student', '大学生与教师正版', 4800, '免信用卡', 'GitHub Student Developer Pack（含 Copilot 免费）', '宇宙第一学生羊毛包 · 免费 Copilot + 域名 + 云代金券', '凭学信网英文验证报告或 .edu 邮箱申领，一次解锁数十款顶尖开发工具、云额度与免费域名。', 'https://education.github.com/pack', '/deals/student-perks/'],
    ['stu-jetbrains', 'student', '大学生与教师正版', 2400, '国内直连,免信用卡', 'JetBrains 全家桶专业版在校全免（毕业再享 2 年 6 折）', 'IDEA / PyCharm / WebStorm / GoLand 正版全解锁', '支持学信网在线验证报告与教育邮箱双通道秒批，写 Java、Python、前端再也不用找破解补丁。', 'https://www.jetbrains.com/community/education/', '/deals/student-perks/'],
    ['stu-notion', 'student', '大学生与教师正版', 800, '免信用卡', 'Notion Plus 教育免费版（无限上传与版本历史）', '高校 .edu 邮箱一键秒升 Plus 个人专业版', '搭建考研复习体系、文献阅读笔记、社团协作与个人主页天花板。', 'https://www.notion.so/product/notion-for-education', '/deals/student-perks/'],
    ['stu-figma', 'student', '大学生与教师正版', 1000, '免信用卡', 'Figma Professional 教育免费团队版', '无限设计文件、共享组件库与交互原型全免费', '产品经理、UI 设计与比赛路演做高保真 App 原型必备正版福利。', 'https://www.figma.com/education/', '/deals/student-perks/'],
    ['stu-canva', 'student', '大学生与教师正版', 800, '免信用卡', 'Canva 可画教育免费版', '符合资格师生解锁海量付费答辩 PPT 模板与一键抠图', '做课堂展示、社团海报、简历排版省时省力。', 'https://www.canva.com/education/', '/deals/student-perks/'],
    ['stu-aliyun', 'student', '大学生与教师正版', 1200, '国内直连,免信用卡', '阿里云「云工开物」高校学生免费算力与云服务器券', '支付宝学信网认证即领无门槛学生用云补贴券', '国内大学生做毕业设计、课程部署、大模型实验最顺手的本土云福利。', 'https://university.aliyun.com/', '/deals/student-perks/'],
    ['stu-azure', 'student', '大学生与教师正版', 700, '免信用卡', 'Azure for Students（免信用卡送 $100 云额度）', '无需绑定信用卡！学校教育邮箱验证直接送 100 美元云资源', '微软面向高校学生的良心计划，不绑银行卡所以绝无反薅扣费风险，可开免费虚拟机与数据库。', 'https://azure.microsoft.com/zh-cn/free/students/', '/deals/student-perks/'],
    ['stu-office365', 'student', '大学生与教师正版', 500, '国内直连,免信用卡', 'Microsoft 365 教育版（学校 .edu 邮箱免费用正版 Office）', '免费在线版及部分合作高校桌面版 Word/Excel/PPT + OneDrive', '用学校分配的教育邮箱在微软教育页验证，许多国内高校已采购全校师生正版授权。', 'https://www.microsoft.com/zh-cn/education/products/office', '/deals/student-perks/'],
    ['stu-autodesk', 'student', '大学生与教师正版', 3000, '国内直连,免信用卡', 'Autodesk 教育社区（AutoCAD / Maya / 3ds Max 免费正版）', '建筑/机械/动画专业学生免费领 1 年正版可续期授权', '官方正版教育许可价值高昂，上传学籍证明通过后即可合法免费安装全套工程与三维设计大作。', 'https://www.autodesk.com.cn/education/edu-software/overview', '/deals/student-perks/'],

    /* === 8. 免费无版权素材与王炸软件平替 alt (14 项) === */
    ['alt-davinci', 'alt', '平替神器与素材', 2200, '国内直连,免信用卡,永久免费', 'DaVinci Resolve（达芬奇免费正版 · 好莱坞级剪辑调色）', '官方免费版无水印、不限时长、支持 4K 60帧剪辑调色', '不用买剪辑软件会员！Blackmagic 官方免费版已涵盖 95% 专业剪辑、调色、音频降噪与特效功能。', 'https://www.blackmagicdesign.com/cn/products/davinciresolve', '/deals/free-alternatives/'],
    ['alt-photopea', 'alt', '平替神器与素材', 1200, '免信用卡,永久免费', 'Photopea 网页版免费 PS（打开浏览器即改 PSD）', '免安装、全中文、支持图层蒙版与智能对象 · 本地运行', '临时改一张 PSD 海报、抠图调色再也不用装几十 G 的设计套件。', 'https://www.photopea.com/', '/deals/free-alternatives/'],
    ['alt-localsend', 'alt', '平替神器与素材', 300, '国内直连,免信用卡,永久免费', 'LocalSend 开源局域网极速互传（苹果/安卓/Win/Mac 通吃）', '不用登微信文件助手！同一 Wi-Fi 原画秒传几十 G 视频', '完全开源无广告、不走外网流量、不压缩画质，彻底解决 iPhone 与 Windows 传照片视频难题。', 'https://localsend.org/zh-CN', '/deals/free-alternatives/'],
    ['alt-immersive', 'alt', '平替神器与素材', 600, '国内直连,免信用卡,永久免费', '沉浸式翻译（免费网页/PDF/YouTube/B站双语对照插件）', '保留原文段落对照翻译 · 支持接入自己的免费 AI Key', '读英文文档、外刊、arXiv 论文和外语视频生肉必备浏览器扩展，基础翻译引擎完全免费。', 'https://immersivetranslate.com/zh-Hans/', '/deals/free-alternatives/'],
    ['alt-obs', 'alt', '平替神器与素材', 600, '国内直连,免信用卡,永久免费', 'OBS Studio 开源高清录屏与直播推流神器', '0 广告、无水印、不限时长、支持多机位画中画录课', '所有付费录屏软件的终极免费平替，录网课、做软件实操教程清晰流畅体积小。', 'https://obsproject.com/zh-cn', '/deals/free-alternatives/'],
    ['alt-sharex', 'alt', '平替神器与素材', 400, '国内直连,免信用卡,永久免费', 'ShareX / PixPin 免费贴图长截图与本地 OCR 神器', '滚动长截图、屏幕贴图置顶、取色标尺与文字识别全免', 'Windows 办公效率翻倍利器，无任何会员弹窗与捆绑插件。', 'https://getsharex.com/', '/deals/free-alternatives/'],
    ['alt-handbrake', 'alt', '平替神器与素材', 400, '国内直连,免信用卡,永久免费', 'HandBrake 开源视频无损压制与格式转换器', '把几个 G 的录屏压到几百 M 且肉眼几乎无损 · 零水印', '支持显卡硬件加速批量转码 MP4/MKV，彻底拉黑所有要充 VIP 才能导出完整视频的转换器。', 'https://handbrake.fr/', '/deals/free-alternatives/'],
    ['alt-libreoffice', 'alt', '平替神器与素材', 500, '国内直连,免信用卡,永久免费', 'LibreOffice 纯净开源本地办公套件（Word/Excel/PPT）', '无云端隐私上传、无会员套路、无右下角广告弹窗', '跨平台免费开源办公软件，兼容主流文档表格格式，适合追求极致干净本地环境的用户。', 'https://zh-cn.libreoffice.org/', '/deals/free-alternatives/'],
    ['alt-blender-krita', 'alt', '平替神器与素材', 2000, '国内直连,免信用卡,永久免费', 'Blender 开源 3D 建模渲染 + Krita 专业数字绘画', '从独立游戏建模动画到板绘插画全部永久免费可商用', '全球顶尖开源创意双雄，功能强大到众多专业动画工作室与插画师直接用于商业生产。', 'https://www.blender.org/', '/deals/free-alternatives/'],
    ['alt-inkscape', 'alt', '平替神器与素材', 600, '国内直连,免信用卡,永久免费', 'Inkscape 开源专业矢量图形设计（Illustrator 平替）', '原生编辑 SVG 图标、Logo、科研论文矢量插图完全免费', '写学术论文修矢量图、设计品牌矢量 Logo 的最佳免费正版工具。', 'https://inkscape.org/zh-hans/', '/deals/free-alternatives/'],
    ['alt-pexels-unsplash', 'alt', '平替神器与素材', 1200, '免信用卡,永久免费', 'Pexels + Unsplash + Pixabay 无版权高清图片视频库', '支持中文检索 · PPT 封面与短视频空镜免费商用下载', '三大全球公认免版税高清素材库（商用时注意避开清晰人物肖像与知名商标）。', 'https://www.pexels.com/zh-cn/', '/deals/free-alternatives/'],
    ['alt-ysjf', 'alt', '平替神器与素材', 800, '国内直连,免信用卡,永久免费', '影视飓风免费样片与开放素材包 + Mixkit 免费音效模板', '国内直连高速 · 符合中文短视频审美的转场音效与空镜', '做 B 站、抖音、小红书视频时找高质量转场音效、字幕预设和空镜练习素材的宝藏站点。', 'https://mixkit.co/', '/deals/free-alternatives/'],
    ['alt-maoken-fonts', 'alt', '平替神器与素材', 1200, '国内直连,免信用卡,永久免费', '猫啃网 + Google Fonts 思源黑体/宋体/霞鹜文楷', '几百款明确声明「永久免费可商用」的高颜值中文字体', '彻底避开微软雅黑/方正等字体未授权商用的天价赔偿坑，做海报与视频字幕安心下载。', 'https://www.maoken.com/', '/deals/free-alternatives/'],
    ['alt-iconfont-undraw', 'alt', '平替神器与素材', 900, '国内直连,免信用卡,永久免费', '阿里 Iconfont 矢量图标库 + unDraw 一键换色扁平插画', '百万级中文可搜 SVG/PNG 图标 + 现代商务风免署名插画', '做汇报 PPT 和产品网页时统一色调换上成套矢量图标，高级感立竿见影。', 'https://www.iconfont.cn/', '/deals/free-alternatives/']
  ];

  var DEALS = RAW_DEALS.map(function (r) {
    return {
      id: r[0],
      cat: r[1],
      catLabel: r[2],
      value: r[3],
      tags: r[4].split(','),
      name: r[5],
      badge: r[6],
      summary: r[7],
      url: r[8],
      guide: r[9]
    };
  });

  var DAILY_ITEMS = [
    { id: 'd-modelscope', label: '魔搭每日 2000 次免费 AI API', url: 'https://modelscope.cn/' },
    { id: 'd-cf-ai', label: 'Cloudflare 每日万次免费 AI 推理', url: 'https://developers.cloudflare.com/workers-ai/' },
    { id: 'd-jimeng', label: '即梦 AI 每日登录领免费积分', url: 'https://jimeng.jianying.com/' },
    { id: 'd-pixverse', label: 'PixVerse 早 8 点重置 30 积分', url: 'https://app.pixverse.ai/' },
    { id: 'd-suno', label: 'Suno 每日重置 50 积分写歌', url: 'https://suno.com/' },
    { id: 'd-wechat', label: '微信「提现笔笔省」领免提现券', url: 'https://pay.weixin.qq.com/' }
  ];

  function $(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadClaimed() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('zjzy_deals_claimed_v2') || localStorage.getItem('zjzy_deals_claimed_v1');
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveClaimed(arr) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  function loadDaily() {
    try {
      var raw = localStorage.getItem(DAILY_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (obj && obj.date === todayKey() && Array.isArray(obj.done)) return obj.done;
    } catch (e) {}
    return [];
  }

  function saveDaily(doneArr) {
    try { localStorage.setItem(DAILY_KEY, JSON.stringify({ date: todayKey(), done: doneArr })); } catch (e) {}
  }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderSavingsPoster(claimedItems) {
    var canvas = $('dealsPosterCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = 1080, H = 1440;
    canvas.width = W;
    canvas.height = H;

    var items = claimedItems.length > 0 ? claimedItems : DEALS.filter(function (d) {
      return d.tags.indexOf('国内直连') !== -1 && d.tags.indexOf('免信用卡') !== -1;
    }).slice(0, 8);
    var saved = items.reduce(function (s, d) { return s + d.value; }, 0);
    var totalAll = DEALS.reduce(function (s, d) { return s + d.value; }, 0);
    var isPersonal = claimedItems.length > 0;

    ctx.fillStyle = '#14372A';
    ctx.fillRect(0, 0, W, H);

    drawRoundRect(ctx, 56, 56, W - 112, H - 112, 34);
    ctx.fillStyle = '#F6F5F0';
    ctx.fill();

    ctx.fillStyle = '#1E5641';
    ctx.fillRect(112, 114, 72, 8);

    ctx.fillStyle = '#525B55';
    ctx.font = '600 28px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText('2026 全网 100 项官方补贴与免费羊毛百科 · 自在小站', 112, 144);

    ctx.fillStyle = '#171C18';
    ctx.font = '700 54px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(isPersonal ? ('我已解锁 ' + items.length + ' 项国家补贴与免费羊毛') : '2026 必领 100 项官方补贴与羊毛', 112, 206);

    drawRoundRect(ctx, 112, 298, W - 224, 172, 22);
    ctx.fillStyle = '#1E5641';
    ctx.fill();

    ctx.fillStyle = '#CBE3D7';
    ctx.font = '500 26px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(isPersonal ? '估算今年直接可省 / 可领' : '全站 100 项清单估算总价值', 152, 330);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 76px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText('¥' + (isPersonal ? saved : totalAll).toLocaleString('zh-CN') + '+', 152, 372);

    ctx.fillStyle = '#171C18';
    ctx.font = '700 30px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(isPersonal ? '已解锁高价值项目精选：' : '国内零门槛高含金量必领精选：', 112, 514);

    var showList = items.slice().sort(function (a, b) { return b.value - a.value; }).slice(0, 8);
    var y = 574;
    showList.forEach(function (item) {
      drawRoundRect(ctx, 112, y, W - 224, 68, 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#DCDCD3';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#1E5641';
      ctx.font = '700 24px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText('✓', 136, y + 21);

      var shortName = item.name.length > 25 ? item.name.slice(0, 25) + '…' : item.name;
      ctx.fillStyle = '#171C18';
      ctx.font = '600 24px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText(shortName, 174, y + 20);

      ctx.fillStyle = '#1E5641';
      ctx.font = '700 22px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('估省 ¥' + item.value, W - 136, y + 22);
      ctx.textAlign = 'left';
      y += 80;
    });

    var footTop = 1236;
    ctx.strokeStyle = '#DCDCD3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(112, footTop - 16);
    ctx.lineTo(W - 112, footTop - 16);
    ctx.stroke();

    ctx.fillStyle = '#171C18';
    ctx.font = '700 28px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText('扫码查 100 项补贴羊毛 + 测算今年退税国补金额', 112, footTop + 14);
    ctx.fillStyle = '#525B55';
    ctx.font = '500 24px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText('main.d3m021i1p92bhz.amplifyapp.com/deals/ · 免登录 · 官方正规通路', 112, footTop + 62);

    if (window.ZizaiQR) {
      try {
        var qr = window.ZizaiQR.encode('https://main.d3m021i1p92bhz.amplifyapp.com/deals/');
        var qrBox = 126;
        var qrX = W - 112 - qrBox;
        var qrY = footTop - 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(qrX - 6, qrY - 6, qrBox + 12, qrBox + 12);
        var cell = qrBox / qr.size;
        ctx.fillStyle = '#171C18';
        for (var r = 0; r < qr.size; r++) {
          for (var c = 0; c < qr.size; c++) {
            if (qr.modules[r][c]) {
              ctx.fillRect(Math.floor(qrX + c * cell), Math.floor(qrY + r * cell), Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
      } catch (e) {}
    }
  }

  function initDailyBoard() {
    var wrap = $('dailyCheckBoard');
    if (!wrap) return;
    var done = loadDaily();

    function renderDaily() {
      var stat = $('dailyCheckStatus');
      if (stat) stat.textContent = '今日已打卡 ' + done.length + ' / ' + DAILY_ITEMS.length + '（次日 0 点自动重置）';
      wrap.innerHTML = DAILY_ITEMS.map(function (it) {
        var checked = done.indexOf(it.id) !== -1;
        return '<div class="daily-chip' + (checked ? ' is-done' : '') + '">' +
          '<label><input type="checkbox" data-daily-id="' + it.id + '"' + (checked ? ' checked' : '') + '> <span>' + escapeHtml(it.label) + '</span></label>' +
          '<a href="' + escapeHtml(it.url) + '" target="_blank" rel="noopener noreferrer">去领 ↗</a>' +
        '</div>';
      }).join('');
    }

    wrap.addEventListener('change', function (e) {
      var id = e.target.dataset.dailyId;
      if (!id) return;
      var idx = done.indexOf(id);
      if (e.target.checked && idx === -1) done.push(id);
      else if (!e.target.checked && idx !== -1) done.splice(idx, 1);
      saveDaily(done);
      renderDaily();
    });

    renderDaily();
  }

  function initDealsHub() {
    var grid = $('dealsGrid');
    if (!grid) return;

    var claimed = loadClaimed();
    var activeCat = 'all';
    var activeTag = '';
    var searchQuery = '';
    var sortMode = 'default';
    var totalAllValue = DEALS.reduce(function (sum, d) { return sum + d.value; }, 0);

    var CAT_TITLES = {
      all: '全部',
      policy: '国家补贴退税',
      china: '国内生活出行',
      edu_free: '免费名校考证',
      ai_api: 'AI 免费 API',
      ai_media: 'AI 视频音乐',
      dev_cloud: 'X爆火编程云',
      student: '大学生正版',
      alt: '平替与素材',
      claimed: '我已领取'
    };

    function getClaimedItems() {
      return DEALS.filter(function (d) { return claimed.indexOf(d.id) !== -1; });
    }

    function syncTabCounts() {
      document.querySelectorAll('#dealsCatTabs .seg-item').forEach(function (tab) {
        var c = tab.dataset.cat;
        var base = CAT_TITLES[c];
        if (!base) return;
        if (c === 'all') {
          tab.textContent = '全部 ' + DEALS.length + ' 项';
        } else if (c === 'claimed') {
          tab.textContent = '我已领取 (' + getClaimedItems().length + ')';
        } else {
          var cnt = DEALS.filter(function (d) { return d.cat === c; }).length;
          tab.textContent = base + ' (' + cnt + ')';
        }
      });
    }

    function updateMetrics() {
      var items = getClaimedItems();
      var saved = items.reduce(function (sum, d) { return sum + d.value; }, 0);
      $('dealsTotalVal').textContent = '¥' + totalAllValue.toLocaleString('zh-CN') + '+';
      $('dealsClaimedCount').textContent = items.length + ' / ' + DEALS.length;
      $('dealsSavedVal').textContent = '¥' + saved.toLocaleString('zh-CN');
      syncTabCounts();
    }

    function render() {
      var list = DEALS.filter(function (d) {
        if (activeCat === 'claimed' && claimed.indexOf(d.id) === -1) return false;
        if (activeCat !== 'all' && activeCat !== 'claimed' && d.cat !== activeCat) return false;
        if (activeTag && d.tags.indexOf(activeTag) === -1) return false;
        if (searchQuery) {
          var hay = (d.name + ' ' + d.badge + ' ' + d.summary + ' ' + d.catLabel + ' ' + d.tags.join(' ')).toLowerCase();
          return hay.indexOf(searchQuery) !== -1;
        }
        return true;
      });

      if (sortMode === 'value_desc') {
        list = list.slice().sort(function (a, b) { return b.value - a.value; });
      } else if (sortMode === 'unclaimed') {
        list = list.slice().sort(function (a, b) {
          var ca = claimed.indexOf(a.id) !== -1 ? 1 : 0;
          var cb = claimed.indexOf(b.id) !== -1 ? 1 : 0;
          if (ca !== cb) return ca - cb;
          return b.value - a.value;
        });
      }

      var countEl = $('dealsMatchCount');
      if (countEl) countEl.textContent = '当前显示 ' + list.length + ' / 共 ' + DEALS.length + ' 项补贴与官方免费羊毛';

      grid.innerHTML = '';
      if (list.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;"><p>没有匹配的羊毛项目，请切换分类或清空筛选条件。</p></div>';
        return;
      }

      list.forEach(function (d) {
        var isClaimed = claimed.indexOf(d.id) !== -1;
        var card = document.createElement('article');
        card.className = 'deal-card' + (isClaimed ? ' is-claimed' : '');
        card.innerHTML =
          '<div class="deal-top">' +
            '<div>' +
              '<span class="deal-cat">' + escapeHtml(d.catLabel) + ' · ' + escapeHtml(d.tags.join(' · ')) + ' · 估省 ¥' + d.value + '</span>' +
              '<h3 class="deal-title">' + escapeHtml(d.name) + '</h3>' +
            '</div>' +
            '<label class="deal-check-wrap">' +
              '<input type="checkbox" data-deal-toggle="' + escapeHtml(d.id) + '"' + (isClaimed ? ' checked' : '') + '>' +
              '<span>' + (isClaimed ? '已领' : '标记已领') + '</span>' +
            '</label>' +
          '</div>' +
          '<p class="deal-highlight">' + escapeHtml(d.badge) + '</p>' +
          '<p class="deal-summary">' + escapeHtml(d.summary) + '</p>' +
          '<div class="deal-foot">' +
            '<a class="text-btn" href="' + escapeHtml(d.guide) + '">看申领攻略</a>' +
            '<a class="btn-subtle" href="' + escapeHtml(d.url) + '" target="_blank" rel="noopener noreferrer">官网直达 ↗</a>' +
          '</div>';
        grid.appendChild(card);
      });
    }

    grid.addEventListener('change', function (e) {
      var id = e.target.dataset.dealToggle;
      if (!id) return;
      var idx = claimed.indexOf(id);
      if (e.target.checked && idx === -1) claimed.push(id);
      else if (!e.target.checked && idx !== -1) claimed.splice(idx, 1);
      saveClaimed(claimed);
      updateMetrics();
      render();
    });

    var tabs = Array.from(document.querySelectorAll('#dealsCatTabs .seg-item'));
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCat = tab.dataset.cat;
        tabs.forEach(function (t) {
          var a = t === tab;
          t.classList.toggle('is-active', a);
          t.setAttribute('aria-selected', String(a));
        });
        render();
      });
    });

    var tagBtns = Array.from(document.querySelectorAll('[data-deal-tag]'));
    tagBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.dataset.dealTag;
        activeTag = activeTag === val ? '' : val;
        tagBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.dealTag === activeTag);
        });
        render();
      });
    });

    var searchEl = $('dealsSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        searchQuery = searchEl.value.trim().toLowerCase();
        render();
      });
    }

    var sortEl = $('dealsSortSelect');
    if (sortEl) {
      sortEl.addEventListener('change', function () {
        sortMode = sortEl.value || 'default';
        render();
      });
    }

    // Apply URL query parameters (?q=... & ?cat=... & ?tag=...)
    try {
      var sp = new URLSearchParams(window.location.search);
      var initQ = (sp.get('q') || '').trim();
      var initCat = (sp.get('cat') || '').trim();
      var initTag = (sp.get('tag') || '').trim();
      if (initQ && searchEl) {
        searchEl.value = initQ;
        searchQuery = initQ.toLowerCase();
      }
      if (initCat && CAT_TITLES[initCat]) {
        activeCat = initCat;
        tabs.forEach(function (t) {
          var a = t.dataset.cat === initCat;
          t.classList.toggle('is-active', a);
          t.setAttribute('aria-selected', String(a));
        });
      }
      if (initTag) {
        activeTag = initTag;
        tagBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.dealTag === activeTag);
        });
      }
    } catch (e) {}

    var quickCnBtn = $('quickPickChinaBtn');
    if (quickCnBtn) {
      quickCnBtn.addEventListener('click', function () {
        var starterIds = [
          'pol-tax7', 'pol-3c', 'pol-medicare-fam', 'cn-nlc', 'cn-12306',
          'cn-telecom', 'cn-wechat-cash', 'cn-unionpay', 'cn-feishu',
          'cn-yuanbao', 'cn-doubao', 'edu-smartedu', 'api-modelscope', 'med-jimeng', 'alt-localsend'
        ];
        starterIds.forEach(function (id) {
          if (claimed.indexOf(id) === -1) claimed.push(id);
        });
        saveClaimed(claimed);
        updateMetrics();
        render();
        showToast('已一键勾选 15 项国内人人必领补贴与福利');
      });
    }

    var posterDialog = $('dealsPosterDialog');
    var openPosterBtn = $('openDealsPosterBtn');
    if (openPosterBtn && posterDialog) {
      openPosterBtn.addEventListener('click', function () {
        renderSavingsPoster(getClaimedItems());
        posterDialog.showModal();
      });
      $('downloadDealsPosterBtn').addEventListener('click', function () {
        var a = document.createElement('a');
        a.href = $('dealsPosterCanvas').toDataURL('image/png');
        a.download = 'zjzy-2026-100deals-report.png';
        a.click();
        showToast('已下载高清省钱战报 PNG，可直接发小红书或朋友圈');
      });
    }

    var shareBtn = $('shareDealsReportBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var items = getClaimedItems();
        var saved = items.reduce(function (s, d) { return s + d.value; }, 0);
        var msg = items.length > 0
          ? '我刚在自在小站对照「2026 全网 100 项国家补贴与官方免费羊毛百科」勾选了 ' + items.length + ' 项（预计可省/可领 ¥' + saved.toLocaleString('zh-CN') + '），含个税7项退税、手机家电15%国补、考证领2000补贴、免费知网和 AI 零元购：https://main.d3m021i1p92bhz.amplifyapp.com/deals/'
          : '吐血整理！2026 全网 100 项国家补贴与官方免费羊毛百科（总价值 ¥' + totalAllValue.toLocaleString('zh-CN') + '+），从个税退税、家电手机国补、父母免费体检到 Cursor/魔搭/即梦免费 AI 全收录：https://main.d3m021i1p92bhz.amplifyapp.com/deals/';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(function () { showToast('已复制 100 项百科分享文案，可直接转发微信群或朋友圈'); });
        }
      });
    }

    initDailyBoard();
    updateMetrics();
    render();
  }

  initDealsHub();
})();
