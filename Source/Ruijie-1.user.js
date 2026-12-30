// ==UserScript==
// @license         LicenseRef-BroTech-Additional-Terms AND LicenseRef-scancode-dosa-1.0
//
// ============================================================================
// 哥哥科技 Source 文件许可与适用范围声明
// BroTech Source File License and Scope Notice

The following license is effective only if all attribution requirements set forth in
the project’s primary license are fully and continuously complied with.

仅当完全且持续遵守项目主license里面的所有、全部署名要求时，以下授权才能生效。
// ============================================================================
//
// 【许可层级与解释顺序 / License Hierarchy and Order of Interpretation】
//
// 哥哥科技（BroTech）作为本项目的原作者，对本项目及其原创内容拥有完整的著作权。
//
// 本文件 @license 中所引用的任何公共许可证、通用许可证或第三方许可证文本，均仅作为
// 本项目许可体系中的副许可证及参考性许可文本使用。它们可以依其文本授予相应权利，
// 但其适用、解释及效力始终从属于哥哥科技许可证（BroTech Additional License，
// 以下简称“主许可证”）。
//
// 无论 @license 中使用 AND、并列列举、引用、组合或其他任何表达方式，显著署名附加
// 条款始终构成本项目的主许可条件；被引用的公共许可证始终仅构成副许可证。AND 仅表示
// 相关许可内容可以被共同适用，不表示各组成许可证在发生冲突时具有相同的解释顺位。
//
// 若任何公共许可证、通用许可证、第三方许可证与主许可证之间，就任何条款、子条款、
// 权利、义务、限制、署名要求、分发条件、修改条件、商业使用条件、解释方式或其他事项
// 产生任何不一致、矛盾、重叠或冲突，均以哥哥科技许可证为准；与署名条款冲突的部分，
// 应按照主许可证、尤其是署名条款所表达的含义进行解释和适用。
//
// 换言之：公共许可证负责提供本项目明确愿意授予的基础权利框架，哥哥科技许可证负责
// 决定这些权利在本项目中的最终适用方式。公共许可证文本仅供本许可体系引用和参考，
// 不得被解释为能够覆盖、削弱、排除、替代或绕过哥哥科技显著署名附加条款。
//
// 对公共许可证的引用，不构成哥哥科技对任何未明确授予权利的放弃，也不得据此推定存在
// 超出本项目明确许可文本之外的额外授权。
//
// BroTech, as the original author of this project, retains full copyright in the
// project and its original content.
//
// Any public, general-purpose, or third-party license referenced in this file's
// @license field is incorporated only as a subordinate license and reference
// license text within this project's licensing framework. Such a license may
// grant the rights expressly provided by its terms, but its application,
// interpretation, and effect are always subordinate to the BroTech Additional
// License (the "BroTech Terms").
//
// Regardless of whether the @license field uses AND, parallel listing,
// incorporation by reference, combination, or any other form of expression,
// the Prominent Attribution Terms shall always constitute the primary terms governing
// this project, while every referenced public license shall remain a subordinate
// license. The use of AND means that the relevant license terms apply together;
// it does not give all constituent licenses equal interpretive priority in the
// event of a conflict.
//
// If any public, general-purpose, or third-party license conflicts, overlaps, or
// is inconsistent with the BroTech License with respect to any provision,
// sub-provision, right, obligation, restriction, attribution requirement,
// distribution condition, modification condition, commercial-use condition,
// rule of interpretation, or other matter, the BroTech Terms shall prevail.
// Any conflicting portion shall be interpreted and applied in accordance with
// the BroTech Prominent Attribution Terms.
//
// Put simply: the referenced public license provides the baseline framework of
// rights that this project chooses to grant, while the BroTech Terms
// determine how those rights ultimately apply to this project. Public license
// texts are incorporated only as subordinate and reference license texts and
// must not be interpreted to override, weaken, exclude, replace, or bypass the
// BroTech Additional License and Prominent Attribution Terms.
//
// Referencing a public license does not constitute a waiver by BroTech of any
// right not expressly granted, and no additional authorization beyond the
// project's express licensing terms may be inferred merely from that reference.
//
// ============================================================================
//
// 【本文件许可范围 / Scope of This File's License】
//
// 本文件上方 @license 所列许可条款，仅适用于本文件当前版本中实际、物理存在的
// 源代码、字面量、注释，以及由这些内容具体表达的程序逻辑。
//
// 本文件中实际存在的占位符、文件名、函数名、调用语句、接口名称、引用标记以及其他
// 指向外部内容的文字，本身属于本文件的一部分，并依照本文件的 @license 处理；但是，
// 这些文字所指向、调用、替换、拼接、引入或引用的任何外部代码、文件、实现或其他内容，
// 不因其名称、调用方式或引用关系出现在本文件中，而自动适用本文件的 @license，亦不
// 因此获得任何额外授权。
//
// 特别地，凡由本文件中的保留引用标记指向，并在构建、还原或发布过程中从 Reserved/
// 目录或其他独立来源填入的内容，其版权状态、许可条件及可使用范围，仅由该内容自身
// 所在文件、目录以及随附的版权或许可声明决定。
//
// 本文件对这些内容的引用、调用或占位，不改变、不扩大、不替代，也不重新许可这些内容
// 原有的权利状态。
//
// 因此，本文件所授予的权利，以本文件当前版本实际包含的内容为准。任何没有实际存在于
// 本文件中的代码、实现或由代码具体表达的程序逻辑，均不因本文件能够调用、引用或在
// 构建后包含它们，而获得本文件 @license 所授予的任何权利。
//
// 简单地说：这里没有的代码，一个字节都没有多授权。
//
// 若本文件经过构建、还原、拼接或其他处理，与适用不同许可条件或权利声明的内容共同
// 组成完整脚本，则不得仅依据本文件的 @license 判断该完整脚本或其中其他组成部分的
// 授权状态；各组成部分仍分别适用其自身的版权、许可及权利声明。
//
// 本声明仅用于明确本文件许可证的适用范围、许可层级及解释顺序，不应被理解为扩大任何
// 公共许可证本身原有的授权范围，也不改变 Reserved/ 或其他独立内容自身适用的版权、
// 许可或权利保留声明。
//
// The license identified in the @license field above applies only to the source
// code, literals, comments, and program logic concretely expressed by content
// actually and physically present in the current version of this file.
//
// Placeholders, filenames, function names, call statements, interface names,
// reference markers, and other text actually present in this file are themselves
// part of this file and are governed by this file's @license. However, any
// external code, file, implementation, or other content to which such text
// points, calls, refers, or which it causes to be substituted, concatenated,
// inserted, or incorporated does not become subject to this file's @license
// merely because its name, invocation, or reference appears in this file, and
// no additional rights in such content are granted on that basis.
//
// In particular, any content referenced by a reserved reference marker in this
// file and inserted from the Reserved/ directory or another independent source
// during building, restoration, or release is governed solely by the copyright
// status, license terms, and permissions applicable to that content in its own
// file, directory, or accompanying notice.
//
// Referencing, calling, or placing a placeholder for such content in this file
// does not modify, expand, replace, or relicense its existing rights status.
//
// Accordingly, the rights granted by this file are determined by the content
// actually contained in the current version of this file. Any code,
// implementation, or concretely expressed program logic that is not actually
// present in this file does not acquire rights under this file's @license merely
// because this file can call or reference it, or because it may later be
// incorporated during the build process.
//
// Put simply: if the code is not here, not one additional byte is licensed by
// this file.
//
// If this file is built, restored, concatenated, or otherwise combined with
// content governed by different license terms or rights notices to form a
// complete script, the licensing status of that complete script or of its other
// components must not be determined solely from this file's @license. Each
// component remains subject to its own applicable copyright, license, and
// rights notices.
//
// This notice clarifies the scope, hierarchy, and order of interpretation of
// this file's licensing terms. It does not enlarge the original scope of any
// referenced public license and does not alter any copyright, license, or
// reservation-of-rights notice independently applicable to content in the
// Reserved/ directory or elsewhere.
//
// ==/UserScript==

(function () {
  'use strict';
  const { Math, Date, Number, String, Array, Object, RegExp, Set, Map, JSON, Error, Promise, Blob, URL, Float64Array, Int32Array, Uint32Array, Uint16Array, Uint8Array, DOMParser, MutationObserver, AbortController, FormData, URLSearchParams, XMLHttpRequest, parseInt, parseFloat, isNaN, isFinite, Infinity, NaN, encodeURIComponent, decodeURIComponent, console, performance, document, location, navigator, localStorage } = globalThis, undefined = void 0;

  const _w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

  console.log("🚀 哥哥科技 V5.9.9 引擎已装载...");

  // ======== [0] 用户极客环境变量配置区 ========
  const CONFIG = {
    readSaveData: 3, // 【历史记录】 1: 从路由器后台读档 | 0: 新局模式 | 2: 从本地长期历史读档 | 3: 启动时用后台临时值充当积分
    uiLayout: 1, // 【面板拓扑结构】 0: 经典版 | 1: 详细紧凑版(驾驶舱美学) | 2: 详细平铺版(报表流美学)
    calcMode: 1, // 1: 上行/下行倍数模式, 0: 上行占总和比例模式
    ratioExtremeUp: 10, // 极端上传判定阈值 (> 1000%)
    ratioWarnUp: 0.07, // 重度上传警告阈值 (> 7%)
    ratioExtremeDown: 0.01, // 极端下载判定阈值 (< 1%)
    ratioThreshold: 7, // (仅calcMode=0时有效) 上传占比报警阈值(%)
    lanRefreshInterval: 1, // LAN口刷新时间(秒)。锐捷后台每 1 秒刷新一次，更快只会拿到重复值
    wanRefreshInterval: 1, // WAN口刷新时间(秒)，同上
    宽带最大外网上行速率: 3e8,
    宽带最大外网下行速率: 24e8, // 配置外网最大上传|下载比特(bit/bps)速率，请略微大于真实值；500兆为5e8，一千兆1e9
    盲漫游: undefined, //也就是无线交换机（AP/有线桥接）模式，无线设备被主路由识别为有线设备则设置1
    周期类型: 'M', // 'M'(每月), 'W'(每周), 'D'(固定天数), 其它任意字符：不开启周期重置+自动导出功能
    周_天设置: 1, // M: 1~31号; W: 0~6(周日~周六); D: 间隔天数(如 7)
    基准日期: '2026-11-16', // 原点时间(仅 D 模式有效) 任意一个历史周期的零点
    报告时间: -540, // 提示时间：相对周期0点的偏移分钟数。(如 -4320 代表提前 3 天) 设置相对指定日期的下个周期起点的时间偏移量
    自动导出: 0, // 强制导出：相对周期0点的偏移分钟数。(如 W模式+锚点6(周六)+偏移-180 = 周五 21:00 强制导出清零)
    时区补偿: 28800000, // 默认 UTC+8 时区补偿量。
    WAN速率序列自动导出: 0, // 0: 关闭 | 1: 每 8192 个采样点（约 2.3 小时）自动下载一份 WAN 上下行速率序列（bit/s）；需在浏览器里允许本站自动下载
    portMap: {
      "有线": "有线",
      "2.4G": "2.4G",
      "5G": "5.2G", 
      "6G": "极速",
      "MLO": "MLO"
    }
  };
  if (typeof GM_getValue === 'function') for (const g of ['模式', '阈值', '节奏', '周期', '算法']) for (const k in CONFIG) { let v = GM_getValue(g + '.' + k); if (v == null || v === '') continue; if (typeof v === 'string') v = v.split('：')[0].trim(); if (v === 'auto') continue; const d = CONFIG[k], n = typeof v === 'boolean' ? +v : parseFloat(v); CONFIG[k] = (k === '宽带最大外网下行速率' || k === '宽带最大外网上行速率') ? (Number.isNaN(n) ? d : n * 1e6) : typeof d === 'number' ? (Number.isNaN(n) ? d : n) : k === '盲漫游' ? (Number.isNaN(n) ? undefined : n) : v; }
  const S = {
    wInstUp: 0,
    wInstDn: 0,
    wTotUp: 0,
    wTotDn: 0,
    cls: {}, isPinned: !0,
    w2U: 0, w2D: 0, w2TotUp: 0, w2TotDn: 0, w2LT: 0, wLT: 0,
    hasW2: !1, fI: 0,
    _domRebuilt: !1, _lastPanelState: null, oDC: null, Warn_MS: 0, Force_MS: 0, _RST: !1,
    aWu: 0, aWd: 0, lwTU: 0, lwTD: 0, cSnap: null,
    lTotUp: 0, lTotDn: 0, lInstU: 0, lInstD: 0, lLT: 0,
    总上行图: new Float64Array(8192), 总下行图: new Float64Array(8192), 总图点数: 0,
    wMaxU: 0, wMaxD: 0, wMinU: Infinity, wMinD: Infinity, 图表拖: null, 图表待画: 0,
    // 以下原本运行中才陆续追加；一次写全，S 的形状从头到尾不变
    wZEU: 0, wZED: 0, wZEUC: 0, wZEDC: 0, lastCI: null, rTick: 0, haTick: 0, cRT: '', snap: undefined, snapLoaded: !1, calcTime: null, bd: null, ol: null
  };
  // 锐捷专属状态：auth 与 ping 均由页面自身请求被动截获；计数器按字节自行累计
  const 锐 = {
    auth: null, ov: null, 错误: '', 计数: Object.create(null), 连接比: 0, 射频: null, 射频取中: !1, 信道文: '', 信道24: 0, 信道5: 0, 衰减: 0,
    延迟: null, 丢包: 0, 延迟时刻: 0, 延迟图: new Float64Array(1024), 延迟点数: 0
  };

  // 信道变化时一次性算好：5G 面板文案（≥149 为 5.8G，否则 5.2G）与 2.4G 的 RSSI 频率修正（dB）
  function 锐应用信道(c24, c5) {
    if (c24 === 锐.信道24 && c5 === 锐.信道5) return;
    锐.信道24 = c24; 锐.信道5 = c5;
    锐.衰减 = 20 * Math.log10((5000 + 5 * c5) / (2407 + 5 * c24));
    CONFIG.portMap['5G'] = c5 > 148 ? '5.8G' : '5.2G';
    window.gegeForceUIRedraw = !0;
  }
  锐应用信道(6, 60); // 读到真实信道之前的占位
  // 状态行「射频」里 高速 频段的显示文案：按信道查表（仅此处使用；面板分组标题仍走 portMap 的 5.2G/5.8G 二分）
  const 锐频段 = {32:'5.1G',36:'5.2G',40:'5.2G',44:'5.2G',48:'5.2G',52:'5.2G',56:'5.3G',60:'5.3G',64:'5.3G',100:'5.5G',104:'5.5G',108:'5.5G',112:'5.5G',116:'5.5G',120:'5.6G',124:'5.6G',128:'5.6G',132:'5.6G',136:'5.6G',140:'5.7G',144:'5.7G',149:'5.8G',153:'5.8G',157:'5.8G',161:'5.8G',165:'5.8G',184:'4.9G',188:'4.9G',192:'4.9G',196:'4.9G'};

  // ======== [1] 被动截获：auth（任意 /api/ 请求）与外网延迟（概览页每秒一次的 ping） ========
  function 收延迟(txt) {
    const j = JSON.parse(txt), d = typeof j.data === 'string' ? JSON.parse(j.data) : j.data, p = d && d.ping;
    if (!p || !isFinite(+p.avg)) return;
    const v = +p.avg;
    if (p.time && p.time === 锐.延迟时刻 && 锐.延迟点数 > 0) 锐.延迟图[(锐.延迟点数 - 1) & 1023] = v; // 同一秒重复上报：覆盖不追加
    else { 锐.延迟图[锐.延迟点数 & 1023] = v; 锐.延迟点数++; }
    锐.延迟 = v; 锐.丢包 = +p.loss || 0; 锐.延迟时刻 = p.time || 0;
    const ol = document.getElementById('gege-global-overlay');
    if (ol && ol.style.display === 'block') 画锐行();
  }
  (() => {
    const XP = _w.XMLHttpRequest && _w.XMLHttpRequest.prototype;
    if (!XP) return;
    const oOpen = XP.open, oSend = XP.send, oSet = XP.setRequestHeader;
    XP.open = function (m, u) {
      const s = String(u), k = /[?&]auth=([0-9a-f]+)/.exec(s);
      if (k) { const 首次 = !锐.auth; 锐.auth = k[1]; if (首次) setTimeout(锐取射频); } // 网页打开后读取一次射频信道
      this.__gegeU = s;
      return oOpen.apply(this, arguments);
    };
    // 官方页面发请求时签名就明文挂在请求头上：记下来，send 时交给 锐学 按模块名整条照抄
    XP.setRequestHeader = function (n, v) {
      if (n === 'Content-Accept') this.__gegeCa = v; else if (n === 'Contents-Accept') this.__gegeCsa = v;
      return oSet.apply(this, arguments);
    };
    XP.send = function (b) {
      if (typeof b === 'string' && b.indexOf('"method":"ping"') !== -1 && (this.__gegeU || '').indexOf('/api/system') !== -1) {
        this.addEventListener('load', function () { 收延迟(this.responseText); });
      }
      if (this.__gegeCsa && (this.__gegeU || '').indexOf('/api/cmd') !== -1) try { 锐学(b, this.__gegeCa, this.__gegeCsa); } catch (e) { console.warn('[Ruijie] 官方请求解析失败', e); } // 这里抛错会连累官方请求本身，必须兜住
      return oSend.apply(this, arguments);
    };
  })();

  // ======== [2] 主动取数：签名绑定请求体的每一个字节（Content-Accept 随长度、Contents-Accept 随内容），与会话无关 ========
  // 请求体就是一句 JSON 指令：method 动作 + module 模块；cmdArr 是把几条指令打包，返回数组，一条一格。
  // 下面三条及其签名抄自 EW5100BE-PRO 官方页面，作初始值；m 是要的模块，i 是它在返回数组里的位置（-1 表示单条请求，返回本身就是结果）
  const 锐请求 = {
    ov: { m: 'overview', i: -1, body: '{"method":"devSta.get","params":{"module":"overview","noParse":false,"async":null,"remoteIp":false,"device":"pc"}}',
      ca: '0a02ec86281388dc9c23987f67609885', csa: 'e29be7fc26168f4c0addfa6146da910d' },
    ul: { m: 'user_list', i: 0, body: '{"method":"cmdArr","params":{"device":"pc","params":[{"method":"devSta.get","params":{"module":"user_list","noParse":true,"async":null,"remoteIp":false,"data":{"devType":"all","dataType":"timely"}}},{"method":"acConfig.get","params":{"module":"wirelessMacFilter","noParse":false,"async":null,"remoteIp":false}}]}}',
      ca: 'b3011dc5550b351d6ef7935602aa6b40', csa: '23241979c5f2f63c22b3d59ec531e44e' },
    // 官方页面「设备列表」同款请求：user_list+flow+port_status+ap_list，只取 ap_list（射频信道/占用）
    ap: { m: 'ap_list', i: 3, body: '{"method":"cmdArr","params":{"device":"pc","params":[{"method":"devSta.get","params":{"module":"user_list","noParse":true,"async":null,"remoteIp":false,"data":{"devType":"all","dataType":"timely"}}},{"method":"devSta.get","params":{"module":"flow","noParse":true,"async":null,"remoteIp":false,"data":{"func":"interface_info"}}},{"method":"devSta.get","params":{"module":"port_status","noParse":true,"async":null,"remoteIp":false}},{"method":"devSta.get","params":{"module":"ap_list","noParse":true,"async":null,"remoteIp":false}}]}}',
      ca: '0cfc3dc6fb02046b214b396eb0b20b71', csa: 'a6daf4986b6f0869804ee5587d7e6d2b' }
  };
  // 学官方请求：同一条请求体只刷新签名；含同一模块的其它官方请求整条记作候选（只留最短的，免得每秒轮询大请求），
  // 当前这条失败了才换上候选。同一机型上硬编码那条一直成功，就永远不会被换掉
  function 锐学(b, ca, csa) {
    const j = JSON.parse(b), 子 = j.method === 'cmdArr' ? j.params.params : [j];
    for (const q of Object.values(锐请求)) {
      if (q.body === b) { q.ca = ca; q.csa = csa; }
      else {
        const i = 子.findIndex(s => s.method === 'devSta.get' && s.params?.module === q.m);
        if (i < 0 || (q.备 && b.length > q.备.body.length)) continue;
        q.备 = { body: b, ca, csa, i: j.method === 'cmdArr' ? i : -1 };
        if (q.坏) Object.assign(q, q.备);
      }
      if (q.坏 && q.m === 'ap_list') setTimeout(锐取射频); // 射频不在每秒循环里：上次失败、这次拿到可用的签名或候选，就补读一次
    }
  }
  const 锐飞行 = Object.create(null); // 几条需求抄到同一条请求时，同一时刻只发一次
  async function 锐取(k) {
    const q = 锐请求[k], { body, i } = q; // 发出时就固定位置：等待期间学到新候选、q 被换掉，也不会取错格
    try {
      const j = await (锐飞行[body] ??= fetch(`/cgi-bin/luci/api/cmd?auth=${锐.auth}`, {
        method: 'POST', credentials: 'same-origin', body,
        headers: { 'Content-Type': 'application/json;charset=UTF-8', 'Content-Accept': q.ca, 'Contents-Accept': q.csa }
      }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).finally(() => delete 锐飞行[body]));
      if (j.code !== 0) throw new Error('code ' + j.code);
      q.坏 = !1;
      return i < 0 ? j.data : j.data[i];
    } catch (e) { q.坏 = !0; if (q.备) Object.assign(q, q.备); throw e; }
  }
  // 射频信道：只在「网页打开后」与「每次点开面板」各读一次，不进 1 秒循环。channel 形如 "auto-6,auto-60"，与 band/chutil/channf 按逗号逐项对应
  async function 锐取射频() {
    if (!锐.auth || 锐.射频取中) return;
    锐.射频取中 = !0;
    try {
      const a = (await 锐取('ap'))?.list?.[0];
      if (!a) return;
      const 拆 = s => String(s || '').split(','), 取信道 = s => +s.slice(s.lastIndexOf('-') + 1), // "auto-60"→60；"36"→36
        ch = 拆(a.channel), u = 拆(a.chutil), r = {};
      拆(a.band).forEach((k, i) => { r[k] = { ch: 取信道(ch[i]), util: +u[i] }; });
      锐应用信道(r['2.4G']?.ch || 锐.信道24, r['5G']?.ch || 锐.信道5);
      锐.射频 = r;
      锐.信道文 = Object.entries(r).map(([k, v]) => `${(k === '5G' && 锐频段[v.ch]) || CONFIG.portMap[k] || k} 信道${v.ch} 占用${v.util}%`).join('｜');
    } catch (e) { console.warn('[Ruijie] 读取射频信道失败，沿用客户端信道', e); }
    finally { 锐.射频取中 = !1; }
  }
  // 锐捷设备计数器（字节，字符串）：绝对值偶发整 ±2^32 跳变（低 32 位被当作有符号数扩展），只信相邻差值。
  // 差值先模 2^32 再折算到 ±2^31；负值或超出物理上限视为掉线重连/归零，交给计数回退逻辑处理。
  function _rjAbs(v) { let x = v >= 9223372036854775808n ? v - 18446744073709551616n : v; if (x < 0n) x += 4294967296n; return Number(x) * 8; }
  function 锐计数(key, s, now) {
    let v;
    try { v = BigInt(s || 0); } catch { return 锐.计数[key]?.acc ?? 0; }
    const c = 锐.计数[key];
    if (!c) return (锐.计数[key] = { v, acc: _rjAbs(v), t: now }).acc;
    if (v === c.v) return c.acc;
    let d = Number((v - c.v) & 0xFFFFFFFFn);
    if (d >= 2147483648) d -= 4294967296;
    if (d < 0 || d > 3.125e8 * Math.max(1, (now - c.t) * 0.001) + 67108864) c.acc = _rjAbs(v); // 上限：2.5Gbps × 间隔 + 64MiB
    else c.acc += d * 8;
    c.v = v; c.t = now;
    return c.acc;
  }

  /* @BroTech-Reserved cycle-time.part.js */
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }, ESC_RX = /[&<>'"]/g, escFn = m => ESC_MAP[m];
  function escapeHTML(str) {
    return str ? String(str).replace(ESC_RX, escFn) : '';
  }
  let isF = !1;
  const 版本号 = (typeof GM_info !== 'undefined' && GM_info.script?.version) || '环境不支持获取版本号';
  // 锐捷版：最小单位固定为 kbps / kB/s（不降到 bps），小数位数不设上限、取到除尽为止。
  // 整数 bit/s 除以 1000 或 8000 必是有限小数（≤3 / ≤6 位）：单次除法是 IEEE 正确舍入，Number 转字符串又是“最短往返表示”，有限小数会原样打印、尾零自然消失。
  // 注意必须用除法：0.000125 在二进制里存不准，乘出来差 1ulp，会打印成 0.0011250000000000001（穷举 0~8388607 有 14% 中招）。
  function fB(bps) {
    if (bps > 1e9) return `${((bps = (bps * 1e-5 + .5) | 0) / 10) | 0}.${bps % 10} Mbit/s`;
    if (bps > 1e6) return `${((bps = (bps * 1e-4 + .5) | 0) / 100) | 0}${P2[bps % 100]} Mbps`;
    return `${Math.round(bps) / 1000} kbps`; // 先取整：均值等非整数 bit/s 否则会打印出一长串
  }
  function fBy(bps) {
    if (bps === 0.1) return '智能拦截中...'; if (bps === 0.2) return '漫游中...'; if (bps === 0.3) return '异常网速！'; // 必须大于0的数字，否则数据异常会影响积分计算和数值类型
    if (bps > 8388607) return `${((bps = (bps * 1.1920928955078125e-5 + .5) | 0) / 100) | 0}${P2[bps % 100]} MiB/s`;
    return `${Math.round(bps) / 8000} kB/s`;
  }

  function fV(bits) {
        if (bits > 8589934592) return `${((bits = (bits * 1.1641532182693481e-6 + .5) | 0) / 10000) | 0}${p4(bits % 10000)} GiB`;
        if (bits > 8388608) return `${((bits = (bits * 1.1920928955078125e-3 + .5) | 0) / 10000) | 0}${p4(bits % 10000)} MiB`;
        if (bits > 8192) return `${((bits = (bits * 0.01220703125 + .5) | 0) / 100) | 0}${P2[bits % 100]} KiB`;
        return `${(bits * 0.125 + .5) | 0} B`;
    }

  function fVD(bitsIntegral, bitsOfficial) {
        if (bitsIntegral > 8796093022208) return `${((bitsOfficial = (bitsOfficial * 1.1368683772161603e-9 + .5) | 0) / 10000) | 0}${p4(bitsOfficial % 10000)} | ${((bitsIntegral = (bitsIntegral * 1.1368683772161603e-9 + .5) | 0) / 10000) | 0}${p4(bitsIntegral % 10000)} TiB`;
        if (bitsIntegral >= 83886080000) return `${(bitsOfficial * 1.1641532182693481e-10).toPrecision(5)} | ${(bitsIntegral * 1.1641532182693481e-10).toPrecision(5)} GiB`;
        if (bitsIntegral > 8388608) return `${((bitsOfficial = (bitsOfficial * 1.1920928955078125e-4 + .5) | 0) / 1000) | 0}${p3(bitsOfficial % 1000)} | ${((bitsIntegral = (bitsIntegral * 1.1920928955078125e-4 + .5) | 0) / 1000) | 0}${p3(bitsIntegral % 1000)} MiB`;
        if (bitsIntegral > 8192) return `${((bitsOfficial = (bitsOfficial * 0.01220703125 + .5) | 0) / 100) | 0}${P2[bitsOfficial % 100]} | ${((bitsIntegral = (bitsIntegral * 0.01220703125 + .5) | 0) / 100) | 0}${P2[bitsIntegral % 100]} KiB`;
        return `${(bitsOfficial * 0.125 + .5) | 0} | ${(bitsIntegral * 0.125 + .5) | 0} B`;}

  function fSV(bits) {
    if (bits >= 84607500288) return (bits *= 1.1641532182693481e-10) < 10 ? `${((bits = (bits * 1000 + .5) | 0) / 1000) | 0}${p3(bits % 1000)}G` : bits < 100 ? `${((bits = (bits * 100 + .5) | 0) / 100) | 0}${P2[bits % 100]}G` : bits < 1000 ? `${((bits = (bits * 10 + .5) | 0) / 10) | 0}.${bits % 10}G` : `${(bits + .5) | 0}G`;
	  if (bits > 8388608000) return `${(bits * 1.1920928955078125e-7 + .5) | 0}M`;
    if (bits > 8388608) return (bits *= 1.1920928955078125e-7) < 10 ? `${((bits = (bits * 1000 + .5) | 0) / 1000) | 0}${p3(bits % 1000)}M` : bits < 100 ? `${((bits = (bits * 100 + .5) | 0) / 100) | 0}${P2[bits % 100]}M` : `${((bits = (bits * 10 + .5) | 0) / 10) | 0}.${bits % 10}M`;
    if (bits >= 8192) return `${((bits = (bits * 0.001220703125 + .5) | 0) / 10) | 0}.${bits % 10}K`;
    return `${(bits * 0.125 + .5) | 0}B`;}

  /* @BroTech-Reserved text-utils.part.js */

  function 挂样式() {
  const st = document.createElement('style');
  st.innerHTML = `/* @BroTech-Reserved style-panel.part.js */
    .t-row,.zte-enhance-speed{font-family:Consolas;}
    #gege-global-overlay{color:#333;}
    .gege-conn-box{width:95%;margin-top:6px;}.gege-conn-box .gege-ratio-top{color:#7c3aed;}.gege-conn-bar{width:100%;height:4px;background:rgba(124,58,237,.14);border-radius:2px;overflow:hidden;}.gege-conn-bar-inner{height:100%;background:#7c3aed;transition:width 0.5s ease-out;}
    #gb-rj-row .geek-val-box{gap:14px;align-items:center;flex-wrap:wrap;font-weight:normal;}
    `;(document.head || document.documentElement).appendChild(st);
  }
  window.gegeRenderedMacs = new Set();
  async function rSD(ovD, ulD, now) {
    if (isF) return;
    isF = !0;
    try {
      const wanNow = now, lanNow = now;
      const wanValid = !!ovD; // 只区分“这一轮请求成功没有”：失败沿用上一轮；成功但缺字段按 0 显示
      let cWU = S.wInstUp, cWD = S.wInstDn, cI = Object.create(null);
      if (wanValid) {
        锐.ov = ovD;
        S.hasW2 = !1;
        cWU = +ovD.up_rate || 0; // 锐捷 overview 速率单位即 bit/s
        cWD = +ovD.down_rate || 0;
        记总速率图(cWU, cWD);
      }
      let cSU = 0, cSD = 0, cTot = 0;
      const hostList = ulD?.list, lanValid = Array.isArray(hostList);
      if (lanValid) {
        if (!锐.射频) { // ap_list 尚未读到时，用客户端自带的信道顶替
          let c24 = 锐.信道24, c5 = 锐.信道5;
          for (const d of hostList) if (+d.channel) { if (d.band === '5G') c5 = +d.channel; else if (d.band === '2.4G') c24 = +d.channel; }
          锐应用信道(c24, c5);
        }
        for (let idx = 0; idx < hostList.length; idx++) {
          const d = hostList[idx], m = nM(d.mac);
          if (!m) continue;
          const 有线 = d.connectType !== 'wireless',
            u = +d.flowUp || 0, // flowUp/flowDown 单位 bit/s，逐秒等于计数器增量 ×8
            dn = +d.flowDown || 0;
          const conn = +d.flow_cnt || 0;
          cI[m] = {
            upRate: u, dnRate: dn, iface: 有线 ? '有线' : (d.mlo ? 'MLO' : (d.band || '无线')),
            offUp: 锐计数(m + 'u', d.up, lanNow), offDn: 锐计数(m + 'd', d.down, lanNow),
            onT: d.onlinetime, name: d.name || (d.hostName && d.hostName !== '*' ? d.hostName : '') || ("未知设备·" + m.slice(-5)), ip: d.userIp || "",
            rssi: 有线 ? 0 : (+d.rssi || 0), rate: parseInt(d.rxrate) || 0,
            conn, ssid: d.ssid || ""
          };
          cSU += u; cSD += dn; cTot += conn;
        }
        锐.连接比 = cTot > 0 ? 100 / cTot : 0; // 每台设备连接数占全部设备连接数之和的百分比系数
      }
      /* @BroTech-Reserved lan-state-head.part.js */
          if (cC.onT !== cS._onT) { cS._onT = cC.onT; cS._onMs = cC.onT ? (new Date(String(cC.onT).replace(' ', 'T')).getTime() || 0) : 0; }
          cS.onS = cS._onMs ? Math.max(0, (Date.now() - cS._onMs) * 0.001) : 0;

          /* @BroTech-Reserved lan-state-tail.part.js */
  }

  function buildCSV() {
    /* @BroTech-Reserved csv-report-head.part.js */
      csvRow([`统计周期：${new Date(start + CONFIG.时区补偿).toISOString().replace('T', ' ').slice(0, 19)} 至 ${new Date(now + CONFIG.时区补偿).toISOString().replace('T', ' ').slice(0, 19)} (UTC${CONFIG.时区补偿 > 0 ? '+' : ''}${CONFIG.时区补偿 / 3600000})${CONFIG.readSaveData === 1 ? ' （含路由器后台读档）' : CONFIG.readSaveData === 3 ? ' （积分以路由器后台计数为起点）' : ''}`]),
/* @BroTech-Reserved csv-report-tail.part.js */
      csvRow(['Bro-Stat@哥哥科技 https://space.bilibili.com/501430041']),
      csvRow(['项目主页: https://github.com/ucxn/Bro-Stat']),
      csvRow(['脚本下载: https://scriptcat.org/users/203510'])
    ].join('\r\n'))(
      S.cSnap || {},
      S.cSnap?.timestamp || Date.now(),
      (typeof GM_getValue !== 'undefined' ? GM_getValue('gege_reset_ms', null) : null) || performance.timeOrigin || Date.now()
    );
  }
function doSettle(nowMs) {
    /* @BroTech-Reserved settle-export.part.js */
    GM_setValue('ha_snapshot', { timestamp: nowMs, global: {}, devices: {} }); S.snap = {}; S.cSnap = null;
        S.wTotUp = S.wTotDn = S.w2TotUp = S.w2TotDn = S.lTotUp = S.lTotDn = S.lwTU = S.lwTD = 0; S.lLT = performance.now(); // 内存原地清零
    for (const k in S.cls) { const s = S.cls[k]; s.intUp = s.intDn = s.zEU = s.zED = s.zUC = s.zDC = 0; s.uB = s.oU = s.lU; s.dB = s.oD = s.lD; s.hU.fill(0); s.hD.fill(0); } // 内存原地清零底表
  }

  /* @BroTech-Reserved stage-ratio.part.js */
      function getSpark(ringArr, headIdx, maxVal) {
        const k = 7 / maxVal, b = headIdx - 15; let v;
        return String.fromCharCode(
          (v = ringArr[b & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 1) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 2) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 3) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 4) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 5) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 6) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 7) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 8) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 9) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 10) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 11) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 12) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 13) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 14) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1),
          (v = ringArr[(b + 15) & 63]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1)
        );
      }
      /* @BroTech-Reserved speed-chart.part.js */
      const DASH_3 = [3, 3];
      function 画延迟图(cv) {
        const n = Math.min(锐.延迟点数, 1024);
        if (!cv) return;
        cv.style.display = n ? 'inline-block' : 'none';
        if (!n) return;
        const W = cv.clientWidth | 0, H = cv.clientHeight | 0, R = window.devicePixelRatio || 1;
        if (W < 20 || H < 10) return;
        if (cv.width !== (W * R | 0) || cv.height !== (H * R | 0)) { cv.width = W * R | 0; cv.height = H * R | 0; }
        const x = cv.getContext('2d'), k = Math.min(n, W), st = 锐.延迟点数 - k, x0 = W - k;
        let ym = 10, sum = 0;
        for (let i = 0; i < k; i++) { const v = 锐.延迟图[(st + i) & 1023]; if (v > ym) ym = v; sum += v; }
        const invYm = (H - 2) / (ym * 1.15);
        x.setTransform(R, 0, 0, R, 0, 0); x.clearRect(0, 0, W, H);
        x.beginPath(); x.moveTo(x0, H);
        for (let i = 0; i < k; i++) x.lineTo(x0 + i, H - 1 - 锐.延迟图[(st + i) & 1023] * invYm);
        x.lineTo(W - 1, H); x.closePath(); x.fillStyle = 'rgba(43,179,138,.18)'; x.fill();
        x.beginPath();
        for (let i = 0; i < k; i++) { const yy = H - 1 - 锐.延迟图[(st + i) & 1023] * invYm; i ? x.lineTo(x0 + i, yy) : x.moveTo(x0 + i, yy); }
        x.strokeStyle = '#2bb38a'; x.lineWidth = 1.5; x.stroke();
        x.setLineDash(DASH_3); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1;
        const ay = H - 1 - (sum / k) * invYm; x.beginPath(); x.moveTo(x0, ay); x.lineTo(W, ay); x.stroke(); x.setLineDash(DASH_0);
      }
      function 画锐行(bd = S.bd || document.getElementById('zte-geek-board')) {
        const g = bd?._g;
        if (!g || !g['#gb-rj-row']) return;
        const ov = 锐.ov;
        if (g['#gb-rj-st']._t !== (锐.错误 || (ov ? (ov.status === 'connected' ? '正常上网' : '外网未连接') : '等待数据…'))) { g['#gb-rj-st']._t = 锐.错误 || (ov ? (ov.status === 'connected' ? '正常上网' : '外网未连接') : '等待数据…'); _tN(g['#gb-rj-st']).nodeValue = g['#gb-rj-st']._t; }
        if (g['#gb-rj-st']._c !== (锐.错误 || (ov && ov.status !== 'connected') ? '#ff4c00' : '#18A058')) { g['#gb-rj-st']._c = 锐.错误 || (ov && ov.status !== 'connected') ? '#ff4c00' : '#18A058'; g['#gb-rj-st'].style.color = g['#gb-rj-st']._c; }
        if (g['#gb-rj-ping']._v !== 锐.延迟) { g['#gb-rj-ping']._v = 锐.延迟; _tN(g['#gb-rj-ping']).nodeValue = 锐.延迟 === null ? '--（停留在官方概览页时自动获取）' : `${锐.延迟.toFixed(1)} ms`; }
        if (g['#gb-rj-loss']._v !== (锐.延迟 === null ? -1 : 锐.丢包)) { g['#gb-rj-loss']._v = 锐.延迟 === null ? -1 : 锐.丢包; _tN(g['#gb-rj-loss']).nodeValue = 锐.延迟 === null ? '' : `丢包 ${锐.丢包}%`; }
        if (g['#gb-rj-conn']._t !== (ov ? `${ov.conntrack_count} / ${ov.conntrack_max}` : '--')) { g['#gb-rj-conn']._t = ov ? `${ov.conntrack_count} / ${ov.conntrack_max}` : '--'; _tN(g['#gb-rj-conn']).nodeValue = g['#gb-rj-conn']._t; }
        if (g['#gb-rj-on']._t !== (ov ? ov.online_users : '--')) { g['#gb-rj-on']._t = ov ? ov.online_users : '--'; _tN(g['#gb-rj-on']).nodeValue = g['#gb-rj-on']._t; }
        if (g['#gb-rj-ch']._t !== (锐.信道文 || '--')) { g['#gb-rj-ch']._t = 锐.信道文 || '--'; _tN(g['#gb-rj-ch']).nodeValue = g['#gb-rj-ch']._t; }
        if (g['#gb-rj-cpu']._t !== (ov ? ov.cpuutil : '--')) { g['#gb-rj-cpu']._t = ov ? ov.cpuutil : '--'; _tN(g['#gb-rj-cpu']).nodeValue = g['#gb-rj-cpu']._t; }
        if (g['#gb-rj-run']._v !== (ov ? (+ov.runtime || 0) | 0 : -1)) { g['#gb-rj-run']._v = ov ? (+ov.runtime || 0) | 0 : -1; _tN(g['#gb-rj-run']).nodeValue = g['#gb-rj-run']._v < 0 ? '--' : fOT(g['#gb-rj-run']._v); }
        画延迟图(g['#gb-rj-pcv']);
      }
      const _RJ_PORT_SVG = `<svg viewBox="0 0 100 100" width="45" height="45"><rect x="15" y="15" width="70" height="65" rx="5" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4"/><path d="M 25,25 L 75,25 L 75,60 L 60,60 L 60,75 L 40,75 L 40,60 L 25,60 Z" fill="#263238"/><g fill="#ffca28"><rect x="30" y="25" width="2.5" height="18"/><rect x="35" y="25" width="2.5" height="18"/><rect x="40" y="25" width="2.5" height="18"/><rect x="45" y="25" width="2.5" height="18"/><rect x="52.5" y="25" width="2.5" height="18"/><rect x="57.5" y="25" width="2.5" height="18"/><rect x="62.5" y="25" width="2.5" height="18"/><rect x="67.5" y="25" width="2.5" height="18"/></g><circle cx="21" cy="73" r="3.5" fill="#4caf50"/><circle cx="79" cy="73" r="3.5" fill="#ffb300"/></svg>`;
      const getIconSvg = (r, isW) => {
        if (isW) return _RJ_PORT_SVG;
        let c = r > -24 ? '#4caf50' : r > -35 ? '#9c27b0' : '#0059fa';
    /* @BroTech-Reserved wifi-signal-icons.part.js */
      };
      function rUI(wU, wD, sU, sD, cI) {
    /* @BroTech-Reserved agg-loop-official.part.js */
    /* @BroTech-Reserved snapshot-official.part.js */
        let rUp = calcStageRatio(S.wTotUp, LUp, hpU), rDn = calcStageRatio(S.wTotDn, LDn, hpD);
        S.cRT = `<span style="font-weight: bold;"><span style="color: ${rUp > 1.5 ? '#ff4c00' : (rUp > 1.15 ? '#FF9800' : '#4CAF50')};">${(rUp * 100).toFixed(2)}%</span>，<span style="color: ${rDn > 1.5 ? '#ff4c00' : (rDn > 1.15 ? '#FF9800' : '#4CAF50')};">${(rDn * 100).toFixed(2)}%</span></span>`;
        if (S.bd?._g['#gb-ratio-display']) S.bd._g['#gb-ratio-display'].innerHTML = S.cRT;
    }
    if ((S.ol && S.ol.parentNode ? S.ol : (S.ol = document.getElementById('gege-global-overlay')))?.style.display !== 'block') return; // 锐捷版仅悬浮舱：面板收起时只记账、不碰官方页面 DOM
        /* @BroTech-Reserved board-layout-official.part.js */
        }layoutHtml += `<div class="geek-row" id="gb-rj-row" style="height:auto!important;"><span class="geek-label">路由器状态</span><div class="geek-val-box"><span id="gb-rj-st" style="font-weight:bold;"></span><span>外网延迟：<b id="gb-rj-ping"></b> <span id="gb-rj-loss" style="color:#666;"></span></span><canvas id="gb-rj-pcv" style="width:180px;height:28px;display:none;"></canvas><span>连接数：<b id="gb-rj-conn"></b></span><span>在线设备：<b id="gb-rj-on"></b></span><span>射频：<b id="gb-rj-ch" style="font-weight:normal;"></b></span></div><div class="geek-right-box" style="font-weight:normal;color:#666;">CPU <span id="gb-rj-cpu"></span>｜运行 <span id="gb-rj-run"></span></div></div>`;
                /* @BroTech-Reserved board-pin-anchor.part.js */
      if (!S.oDC || S._domRebuilt || S._lastPanelState !== iPO) {
        S.oDC = Object.create(null);
        for (const n of aC.getElementsByClassName('gege-list-item')) {
          const m = n.getAttribute('data-gege-mac');
          if (m) S.oDC[m] = n;
        }
        S._domRebuilt = false;
        S._lastPanelState = iPO;
      }
      let oDC = S.oDC;
      if (bd.parentNode) {
        const g = bd._g ??= Object.create(null), setText = (id, text) => { const el = g[id]; if (el && el._t !== text) { el._t = text; _tN(el).nodeValue = text; } };
        setText('#gb-wan-up-bytes', `🔼 ${fBy(wU)}`);
        setText('#gb-wan-down-bytes', `🔽 ${fBy(wD)}`);
        setText('#gb-wan-up-bps', `🔼 ${fB(wU)}`);
        setText('#gb-wan-down-bps', `🔽 ${fB(wD)}`);
        setText('#gb-lan-up-bytes', `🔼 ${fB(sU)}`);
        setText('#gb-lan-down-bytes', `🔽 ${fB(sD)}`);
        setText('#gb-lan-up-vol', `🔼 ${fV(LUp)}`);
        setText('#gb-lan-down-vol', `🔽 ${fV(LDn)}`);
        setText('#gb-wan-up-vol', `🔼 ${fV(S.wTotUp)}`);
        setText('#gb-wan-down-vol', `🔽 ${fV(S.wTotDn)}`);
        setText('#gb-int-up-vol', `🔼 ${fV(hpU)}`);
        setText('#gb-int-down-vol', `🔽 ${fV(hpD)}`);
        setText('#gb-abs-up-vol', `🔼 ${fV(abU)}`);
        setText('#gb-abs-down-vol', `🔽 ${fV(abD)}`);
        if (g['#gb-perc-up'] && g['#gb-perc-up']._v !== (wU > 0 ? ((sU * 1000 / wU + .5) | 0) : 0)) { g['#gb-perc-up']._v = wU > 0 ? ((sU * 1000 / wU + .5) | 0) : 0; _tN(g['#gb-perc-up']).nodeValue = `🔼 ${(g['#gb-perc-up']._v / 10) | 0}.${g['#gb-perc-up']._v % 10}%`; }
        if (g['#gb-perc-down'] && g['#gb-perc-down']._v !== (wD > 0 ? ((sD * 1000 / wD + .5) | 0) : 0)) { g['#gb-perc-down']._v = wD > 0 ? ((sD * 1000 / wD + .5) | 0) : 0; _tN(g['#gb-perc-down']).nodeValue = `🔽 ${(g['#gb-perc-down']._v / 10) | 0}.${g['#gb-perc-down']._v % 10}%`; }
        画总速率图(bd);
        画锐行(bd);
                /* @BroTech-Reserved device-loop-official.part.js */

        let rRs = cC.rssi || 0, lRs = cS.lRs ?? rRs;
        if (rRs) { // 漏桶防抖核心（仅针对 -23, -34, -40, -55 敏感边界）
          if (((rRs > -23) !== (lRs > -23) || (rRs > -34) !== (lRs > -34) || (rRs > -40) !== (lRs > -40) || (rRs > -55) !== (lRs > -55)) && Math.abs(rRs - lRs) + (cS.dbC || 0) < 5) {
            rRs = lRs; cS.dbC = ((cS.dbC || 0) + 1) & 7; // 憋住不闪，压力槽+1
          } else { cS.dbC = 0; cS.lRs = rRs; } // 压力爆表或正常滑动，放行并归零
        }
        if (cache.lgA !== rRs || cache.lgB !== cC.rate) {
          cache.lgA = rRs; cache.lgB = cC.rate;
          (cache.logo ??= it.querySelector('.dev-logo')).innerHTML = getIconSvg(rRs, !rRs) + (cC.rate ? `<div style="font-size:10.5px;color:#999;font-family:Consolas;margin-top:2px;">${cC.rate}M</div>` : '');
        }

        const hqU = Math.max(0, (cS.lU || 0) - (cS.uB || 0)), hqD = Math.max(0, (cS.lD || 0) - (cS.dB || 0));
        if (cache.kOn !== (cS.onS | 0) && (cache.timeNode ??= it.querySelector('.gege-online-time'))) { cache.kOn = cS.onS | 0; _tN(cache.timeNode).nodeValue = cS.onS > 0 ? '在线：' + fOT(cS.onS) : ''; }
        const cB = cache.connBox ??= it.querySelector('.gege-conn-box'), cp = cC.conn * 锐.连接比;
        if (cB) {
          if (cache.cnK !== cC.conn) { cache.cnK = cC.conn; (cache.cnV ??= _tN(cB.querySelector('.v-cn'))).nodeValue = `连接 ${cC.conn}`; }
          if (cache.cpK !== ((cp * 10 + .5) | 0)) { cache.cpK = (cp * 10 + .5) | 0; (cache.cnP ??= _tN(cB.querySelector('.v-cp'))).nodeValue = `${(cache.cpK / 10) | 0}.${cache.cpK % 10}%`; (cache.cnB ??= cB.querySelector('.gege-conn-bar-inner')).style.width = `${cp > 100 ? 100 : cp}%`; }
        }

        const dI = cache.devIntro ??= it.querySelector('.dev-intro');
        if (dI && cache.rssiK !== (cC.rssi || cC.ssid) && (cache.rssiNode ??= dI.querySelector('.gege-rssi'))) {
          cache.rssiK = cC.rssi || cC.ssid;
          const p = cC.rssi ? Math.round((cC.rssi + 93 - (cC.iface === '2.4G' ? 锐.衰减 : 0)) * 2 - 37) : 0;
          cache.rssiNode.innerHTML = cC.rssi ? `<span style="color:${p < 0?'#ff4c00':'inherit'}">${p}%</span>, ${cC.rssi}` : escapeHTML(cC.ssid);
        }
        /* @BroTech-Reserved device-card-official.part.js */
          let clU = (S.aWu * 0.1) || 0; if (clU < 512000) clU = 512000;
          let clD = (S.aWd * 0.125) || 0;
          for (let i = 64; i--; ) { if (cS.hU[i] > clU) clU = cS.hU[i]; if (cS.hD[i] > clD) clD = cS.hD[i]; }
          const spU = getSpark(cS.hU, cS.hIdx, clU), spD = getSpark(cS.hD, cS.hIdx, clD);
          if (cache.spU !== spU) { cache.spU = spU; (cache.bUSpk ??= bU.querySelector('.v-spark')).textContent = spU; }
          if (cache.spD !== spD) { cache.spD = spD; (cache.bDSpk ??= bD.querySelector('.v-spark')).textContent = spD; }
        }
      }
    });
  }
  async function bVD(ol, cI = {}) {
    try {
      let h2 = [], h5 = [], hX = [], hW = [], join = 0;
      for (const m in cI) {
        const d = cI[m], ifc = d.iface;
        const htm = `<div class="col-md-12 col-xs-12 config-item gege-list-item${window.gegeRenderedMacs.size && !window.gegeRenderedMacs.has(m) ? (++join, ' gege-dev-new') : ''}" data-gege-mac="${m}"><div class="config-item-box" style="display: flex; align-items: stretch;"><div class="col-md-5 col-xs-7 logo" style="width: 33%; display: flex; flex-direction: row; align-items: center;"><div class="dev-logo" style="width: 50px; min-width: 50px; margin-right: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center;"></div><div class="dev-intro" style="flex: 1; display: flex; flex-direction: column; justify-content: flex-start; min-height: 100px;"><div style="display: flex; justify-content: space-between; align-items: baseline; width: 95%;"><div class="dev-name" style="font-weight: bold; color: #333; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; margin-right: 8px;">${escapeHTML(d.name)}</div><div class="gege-rssi" style="font-size: 12px; font-weight: bold; color: #666; font-family: Consolas; white-space: nowrap; flex-shrink: 0;"></div></div><div class="gege-online-time" style="color: #999; font-size: 12px; font-family: Consolas; margin-top: 4px;">${S.cls[m]?.onS > 0 ? '在线：' + fOT(S.cls[m].onS) : ''}</div><div class="gege-conn-box"><div class="gege-ratio-top"><span class="v-cn"></span><span class="v-cp"></span></div><div class="gege-conn-bar"><div class="gege-conn-bar-inner"></div></div></div></div></div><div class="col-md-4 col-xs-5 info" style="width: 27%; display: flex; flex-direction: column; padding: 0 10px; border-right: 1px solid #eee;"><div class="dev-ip" style="color: #666; font-family: Consolas;">${escapeHTML(d.ip)}</div><div class="dev-number grey" style="color: #999; font-size: 12px; font-family: Consolas;">MAC：${m}</div></div><div class="col-md-3 col-xs-12 speed" style="width: 40%; display: flex; flex-direction: column; justify-content: center; padding: 0 10px;"></div></div></div>`;
        if (ifc === '有线') hW.push(htm);
        else if (ifc === '5G') h5.push(htm);
        else if (ifc === '2.4G') h2.push(htm);
        else hX.push(htm);
      }
      S._gb = !window.gegeRenderedMacs.size ? 0 : join ? 1 : (h2.length + h5.length + hX.length + hW.length < window.gegeRenderedMacs.size ? -1 : 0);
      requestAnimationFrame(() => {
        ol.innerHTML = `<div style="padding: 20px; max-width: 1580px; margin: 0 auto; min-height: 100%;"><div id="gege-board-anchor"></div><div id="config-list" class="config-list gege-list-container"><div class="gege-section"><div class="config-title">有线设备</div>${hW.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（${锐.信道5 > 148 ? '5.8GHz' : '5.2GHz'}）</div>${h5.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（${锐.信道5 > 148 ? '5.2GHz' : '5.8GHz'}）</div>${hX.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（2.4GHz）</div>${h2.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div>
        </div><div style="margin-top: 25px; padding-top: 15px; border-top: 1px dashed #eee; text-align: center; font-family: Consolas, 'Microsoft YaHei', sans-serif;"><div style="font-size: 11.5px; color: #777; font-style: italic; margin-bottom: 8px;">“在一个文明社会，干净的、不被监视与吸血的网络，是我们每个人的基本权利。”　<a href="https://github.com/ucxn/Bro-Stat/blob/main/.github/Install.md#安卓客户端" target="_blank" rel="noopener" style="color: #e53935; font-style: normal; text-decoration: underline;">探索/下载 APP</a></div><div style="font-size: 10.5px; color: #999; line-height: 1.3; margin-bottom: 8px;">本交互式程序属于“哥哥软件”系列；需持续遵守署名条款方可获得使用权，二开或发行请参阅许可证；按“原样且免费”提供，不对其适用性、稳定性、精密度或任何商业场景合规性作担保；个人分享请直接转载官方链接。<br>基于本程序的任何修改、使用任意部分代码、再发布或相关衍生版本的合法性的前置条件是：在提供最终用户界面时，均应显著、实质保留所有“哥哥科技”与法律声明，不得删除、隐藏或降低其可见性。<a href="https://github.com/ucxn/Bro-Stat/blob/main/License.md" target="_blank" style="color: #777; text-decoration: underline;">查看许可证/分享</a>
        <div style="font-size:12px;color:#555;"><svg xmlns="http://www.w3.org/2000/svg" width="131" height="18" viewBox="0 0 145 20" role="img" aria-label="Broware Attribution" style="vertical-align:middle;margin-right:6px"><defs><linearGradient id="bg1" x2="0" y2="1"><stop stop-color="#4b4b4b"/><stop offset=".5" stop-color="#333"/><stop offset="1" stop-color="#1f1f1f"/></linearGradient><linearGradient id="bg2" x2="0" y2="1"><stop stop-color="#52d58c"/><stop offset=".52" stop-color="#31bc71"/><stop offset="1" stop-color="#218b50"/></linearGradient><linearGradient id="sh" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset=".46" stop-opacity="0"/><stop offset="1" stop-opacity=".1"/></linearGradient><clipPath id="c"><rect width="145" height="20" rx="4"/></clipPath></defs><g clip-path="url(#c)"><path fill="url(#bg1)" d="M0 0h24v20H0z"/><path fill="url(#bg2)" d="M24 0h121v20H24z"/><path fill="url(#sh)" d="M0 0h145v20H0z"/></g><g transform="translate(4 2)"><rect width="15" height="15" rx=".6" fill="#fff"/><rect x="1" y="1" width="13" height="13" fill="#58d18d"/><path fill="#fff" d="M1 1h7v7z"/><path fill="#32bf70" d="M8 1h6v13H8z"/><path fill="#1ba856" d="M1 14h7V8l6 6z"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11"><text x="84" y="15" fill="#000" fill-opacity=".28">Broware Attribution</text><text x="84" y="14">Broware Attribution</text></g></svg><a href="https://github.com/ucxn/Bro-Stat/blob/main/Ruijie-1.user.js" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">Bro-Stat 增强组件</a> <span title="构建时间：2026-10.19&#10;架构设计：哥哥科技&#10;Bilibili UID：501430041&#10;QQ群：680464365" style="background: rgba(0,0,0,0.04); padding: 2px 6px; border-radius: 4px; cursor: help; margin: 0 4px; font-family: Consolas;">锐捷版 ${版本号}</span> | Copyright &copy; 2026 <a href="https://claude.ai" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">晚橘</a>·著<span style="color: #888; font-weight: normal;"> | </span><a href="https://www.bilibili.com/video/BV19ZpB64E6D" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">哥哥科技</a><span style="color: #888; font-weight: normal;"> All Rights Reserved</span>&emsp;&nbsp;<a href="https://scriptcat.org/users/203510" target="_blank" style="color: #666; text-decoration: none;">点击分享</a></div></div></div></div>`;      S._domRebuilt = true;});}
    catch (e) {
      requestAnimationFrame(() => {
        ol.innerHTML = `<div style="padding: 20px; color: red;">数据渲染失败: ${escapeHTML(e.message)}</div>`;
      });
    }
  }
  window.createGegeFloatingBtn = function () {
    if (document.getElementById('gege-floating-btn')) return;
    let b =
      document.createElement('div');
    b.id = 'gege-floating-btn';
    b.innerHTML = '🛸';
    b.style.cssText = `position: fixed; top: 60px; right: 60px; width: 50px; height: 50px; background: linear-gradient(135deg, #0059fa, #00c6ff); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 48px; box-shadow: 0 4px 15px rgba(0,89,250,0.5); cursor: pointer; z-index: 99999; transition: transform 0.3s ease; user-select: none;`;
        b.
    onmouseover = () => {
      b.style.transform = 'scale(1.1) rotate(15deg)';
    };
    b.onmouseout = () => {
      b.style.transform =
        'scale(1) rotate(0deg)';
    };
    b.onclick = () => window.gegeTogglePanel();
    document.body.appendChild(b);
  };
  window.gegeTogglePanel = function (fS = null) {
    let o = document.getElementById('gege-global-overlay');
    if (!(fS !== null ? fS : !(o && o.style.display === 'block'))) {
      if (o) { o.style.display = 'none'; o.querySelector('#zte-geek-board')?.classList.remove('gb-in', 'gb-out', 'gb-f0', 'gb-f1'); for (const el of o.querySelectorAll('.gege-dev-new')) el.classList.remove('gege-dev-new'); }
      return;
    }
    if (!o) {
      o = document.createElement('div');
      o.id = 'gege-global-overlay';
      document.body.appendChild(o);
    }
    o.style.display = 'block';

if (!window.gegeBActivated) {
      window.gegeBActivated = !0;
      clearInterval(window.gegeMasterTimer);
      window.gegeMasterTimer = setInterval(eBET, CONFIG.wanRefreshInterval * 1000);
    }
    锐取射频(); // 每次点开面板读取一次射频信道
    bVD(o).then(() => eBET());
  };

  window.gegeBActivated = !1;
  window.gegeEngineRunning = !1;
  window.gegeHiddenDevices = {};
  window.gegeMasterTimer = null;
async function eBET() {
    if (window.gegeEngineRunning) return;
    if (!锐.auth) { 锐.错误 = '等待会话：在锐捷后台随便点一下，或停留在官方概览页'; await rSD(null, null, performance.now()); return; }
    window.gegeEngineRunning = !0;
    try {
      const [ov, ul] = await Promise.allSettled([锐取('ov'), 锐取('ul')]);
      锐.错误 = ov.status === 'rejected' && ul.status === 'rejected' ? `取数失败（${ov.reason?.message || ''}），登录过期请刷新页面` : '';
      await rSD(ov.status === 'fulfilled' ? ov.value : null, ul.status === 'fulfilled' ? ul.value : null, performance.now());
    }
    catch (e) {
      console.warn("[哥哥科技] 锐捷引擎中断(将重试):", e.message);
    }
    finally {
      window.gegeEngineRunning = !1;
    }
  }
  const 起 = () => {
    挂样式();
    if (window.createGegeFloatingBtn) window.createGegeFloatingBtn();
  };
  if (document.readyState === 'complete') 起(); else window.addEventListener('load', 起);
})();

/* ==UserConfig==
模式:
  readSaveData:
    title: "历史记录"
    description: "脚本启动时积分从哪里来"
    type: select
    default: "3：启动时用后台临时值充当积分"
    values: ["0：新局模式", "1：从路由器后台读档（继承基线）", "2：从本地长期历史读档（自动保存）", "3：启动时用后台临时值充当积分"]
  calcMode:
    title: "上下行显示"
    description: "上行与下行的比较方式"
    type: select
    default: "1：上行/下行倍数"
    values: ["0：上行占总和比例", "1：上行/下行倍数"]
  uiLayout:
    title: "面板布局"
    description: "悬浮面板的信息密度"
    type: select
    default: "1：详细紧凑版（驾驶舱）"
    values: ["0：经典版", "1：详细紧凑版（驾驶舱）", "2：详细平铺版（报表流）"]
阈值:
  ratioExtremeUp:
    title: "极端上传"
    description: "上行/下行倍数超过此值判为极端上传（10 即 >1000%）"
    type: number
    default: 10
  ratioWarnUp:
    title: "重度上传警告"
    description: "上行/下行比值超过此值警告（0.07 即 >7%）"
    type: number
    default: 0.07
  ratioExtremeDown:
    title: "极端下载"
    description: "上行/下行比值低于此值判为极端下载（0.01 即 <1%）"
    type: number
    default: 0.01
  ratioThreshold:
    title: "上传占比报警"
    description: "仅「上下行显示」选占比模式时有效"
    type: number
    default: 7
    unit: "%"
节奏:
  wanRefreshInterval:
    title: "WAN 刷新"
    description: "外网口刷新间隔，通常是程序主时钟周期"
    type: number
    default: 1
    min: 0.25
    unit: "秒"
  lanRefreshInterval:
    title: "LAN 刷新"
    description: "锐捷后台每 1 秒刷新一次，更快只会拿到重复值"
    type: number
    default: 1
    min: 1
    unit: "秒"
周期:
  周期类型:
    title: "统计周期"
    description: "到点自动清零并导出；选星夜长明则不开启此功能"
    type: select
    default: "M：每月"
    values: ["M：每月", "W：每周", "D：固定天数", "星夜长明：不开启周期重置与自动导出"]
  周_天设置:
    title: "周期锚点"
    description: "M：1~31 号 | W：0~6（周日~周六） | D：间隔天数（如 7）"
    type: number
    default: 1
  基准日期:
    title: "基准日期"
    description: "仅「固定天数」有效；填任意一个历史周期的零点，格式 YYYY-MM-DD"
    type: text
    default: "2026-11-16"
  报告时间:
    title: "提示时间"
    description: "相对周期零点的偏移分钟数；-4320 即提前 3 天"
    type: number
    default: -540
    unit: "分钟"
  自动导出:
    title: "强制导出"
    description: "相对周期零点的偏移分钟数"
    type: number
    default: 0
    unit: "分钟"
  时区补偿:
    title: "时区补偿"
    description: "毫秒；默认 28800000 即 UTC+8"
    type: number
    default: 28800000
    unit: "毫秒"
  WAN速率序列自动导出:
    title: "WAN 速率序列导出"
    description: "开启后每 8192 个采样点（约 2.3 小时）自动下载一份速率序列；需在浏览器里允许本站自动下载"
    type: checkbox
    default: false
算法:
  盲漫游:
    title: "盲漫游拦截"
    description: "AP/有线桥接模式下，无线设备被主路由识别为有线设备时选 1"
    type: select
    default: "auto：自动判断"
    values: ["auto：自动判断", "0：关闭", "1：开启"]
  宽带最大外网下行速率:
    title: "最大下行速率"
    description: "略大于真实宽带下行带宽，支持小数"
    type: number
    default: 2400
    min: 0
    unit: "Mbps"
  宽带最大外网上行速率:
    title: "最大上行速率"
    description: "略大于真实宽带上行带宽（如 50 兆可填 51.5）"
    type: number
    default: 300
    min: 0
    unit: "Mbps"
==/UserConfig== */