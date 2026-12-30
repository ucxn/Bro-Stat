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

  console.log("🚀 哥哥科技 V5.9.9 引擎已装载...");

  // ======== [0] 用户极客环境变量配置区 ========
  const CONFIG = {
    readSaveData: 1, // 【历史记录】 1: 从路由器后台读档 | 0: 新局模式 | 2: 从本地长期历史读档 | 3: 启动时用后台临时值充当积分
    uiLayout: 1, // 【面板拓扑结构】 0: 经典版 | 1: 详细紧凑版(驾驶舱美学) | 2: 详细平铺版(报表流美学)
    injectMode: 1, // 【UI注入模式】 0: 原生侧边栏(1min)| 1: 优先，10秒悬浮舱(D)| 2: 联动模式| 3：强制模式
    calcMode: 1, // 1: 上行/下行倍数模式, 0: 上行占总和比例模式
    lanPortMode: 1, // 【物理网口】 0: 关闭 | 1: 底部追加显示 | 2: WAN高速接管主线
    portInterval: 1, // 物理网口刷新频率(秒)
    ratioExtremeUp: 10, // 极端上传判定阈值 (> 1000%)
    ratioWarnUp: 0.07, // 重度上传警告阈值 (> 7%)
    ratioExtremeDown: 0.01, // 极端下载判定阈值 (< 1%)
    ratioThreshold: 7, // (仅calcMode=0时有效) 上传占比报警阈值(%)
    lanRefreshInterval: 2, // LAN口刷新时间(秒)，用于精准补偿0到唤醒时的瞬时流量
    wanRefreshInterval: 2, // 【新增】WAN口刷新时间(秒)，用于精准补偿0到唤醒时的瞬时流量
    宽带最大外网上行速率: 3e8,
    宽带最大外网下行速率: 24e8, // 配置外网最大上传|下载比特(bit/bps)速率，请略微大于真实值；500兆为5e8，一千兆1e9
    盲漫游: undefined, //也就是无线交换机（AP/有线桥接）模式，无线设备被主路由识别为有线设备则设置1
    周期类型: 'M', // 'M'(每月), 'W'(每周), 'D'(固定天数), 其它任意字符：不开启周期重置+自动导出功能
    周_天设置: 1, // M: 1~31号; W: 0~6(周日~周六); D: 间隔天数(如 7)
    基准日期: '2026-10-08', // 原点时间(仅 D 模式有效) 任意一个历史周期的零点
    报告时间: -540, // 提示时间：相对周期0点的偏移分钟数。(如 -4320 代表提前 3 天) 设置相对指定日期的下个周期起点的时间偏移量
    自动导出: 0, // 强制导出：相对周期0点的偏移分钟数。(如 W模式+锚点6(周六)+偏移-180 = 周五 21:00 强制导出清零)
    时区补偿: 28800000, // 默认 UTC+8 时区补偿量。
    WAN速率序列自动导出: 0, // 0: 关闭 | 1: 每 8192 个采样点（约 4.5 小时）自动下载一份 WAN 上下行速率序列（bit/s）；需在浏览器里允许本站自动下载
    portMap: {
      "eth1": "网口 1",
      "eth2": "网口 2",
      "eth3": "网口 3",
      "eth4": "网口 4",
      "wl0": "2.4G",
      "wl1": "5.2G",
      "wl2": "5.8G"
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
    hasW2: !1, is5G_149: null, 信道24: undefined, 信道5: undefined, fI: 0, RSSI频率修正: undefined,
    _domRebuilt: !1, _lastPanelState: null, oDC: null, Warn_MS: 0, Force_MS: 0, _RST: !1,
    aWu: 0, aWd: 0, lwTU: 0, lwTD: 0, cSnap: null,
    lTotUp: 0, lTotDn: 0, lInstU: 0, lInstD: 0, lLT: 0,
    总上行图: new Float64Array(8192), 总下行图: new Float64Array(8192), 总图点数: 0,
    wMaxU: 0, wMaxD: 0, wMinU: Infinity, wMinD: Infinity, 图表拖: null, 图表待画: 0,
    // 以下原本运行中才陆续追加；一次写全，S 的形状从头到尾不变
    wZEU: 0, wZED: 0, wZEUC: 0, wZEDC: 0, lastCI: null, rTick: 0, haTick: 0, cRT: '', snap: undefined, snapLoaded: !1, calcTime: null, bd: null, ol: null
  };

  /* @BroTech-Reserved cycle-time.part.js */
async function gWT() {
    try {
      let r = await fetch('/api/ntwk/wan?type=active&_=' + Date.now());
      if (r.ok) return await r.text();
    } catch(e) {console.warn(e);}
    return null;
  }
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }, ESC_RX = /[&<>'"]/g, escFn = m => ESC_MAP[m];
  function escapeHTML(str) {
    return str ? String(str).replace(ESC_RX, escFn) : '';
  }
  const Phys = { p: Object.create(null), wU: undefined, wD: undefined, tU: 0, tD: 0, lT: undefined, _pM: null, _wID: null };
  let isF = !1, lCxt = null, lArr = null;
  const 版本号 = (typeof GM_info !== 'undefined' && GM_info.script?.version) || '环境不支持获取版本号';
  function fB(bps) {
        if (bps > 1e9) return `${(bps * 1e-6 + .5) | 0} Mbit/s`;
        if (bps > 1e6) return `${((bps = (bps * 1e-4 + .5) | 0) / 100) | 0}${P2[bps % 100]} Mbps`;
        if (bps > 1e3) return `${(bps * 1e-3 + .5) | 0} kbps`;
        return `${(bps + .5) | 0} bps`;
    }
function fBy(bps) {
    if (bps === 0.1) return '智能拦截中...'; if (bps === 0.2) return '漫游中...'; if (bps === 0.3) return '异常网速！'; // 必须大于0的数字，否则数据异常会影响积分计算和数值类型
    if (bps === 0) return '0  B';
    if (bps > 8388607) return `${((bps = (bps * 1.1920928955078125e-5 + .5) | 0) / 100) | 0}${P2[bps % 100]} MiB/s`;
    return `${(bps * 0.000125) | 0} kB/s`;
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

  const st = document.createElement('style');
  st.innerHTML = `/* @BroTech-Reserved style-panel.part.js */
    .t-row,.zte-enhance-speed{font-family:Consolas;}
    `;document.
  head.
  appendChild(st);
  window.gegeRenderedMacs = new Set();
  async function rSD(pWT = null, wST = null, lST = null) {
    if (isF && pWT === null) return;
    isF = !0;
    let wanNow, lanNow, wT = "";
    try {
      if (pWT !== null) {
        wT = pWT; wanNow = wST || performance.now();
      } else {
        wT = await gWT(); wanNow = performance.now();
      }
      lanNow = lST ?? wanNow;
      window.__gLWT = wT; window.__gLWT_t = wanNow; // 保障解耦模式全局缓存不丢失
      
      let wI = null, wanValid = !1;
      try {
        wI = wT ? JSON.parse(wT) : null;
        wanValid = !!wI && Object.prototype.hasOwnProperty.call(wI, 'UpBandwidth') && Object.prototype.hasOwnProperty.call(wI, 'DownBandwidth');
      } catch (e) { console.warn('[Huawei] WAN 响应无效，保持上次真值', e); }
      let cWU = S.wInstUp, cWD = S.wInstDn, cI = Object.create(null);
      if (wanValid) {
        S.hasW2 = !1;
        cWU = (+wI.UpBandwidth || 0) * 8000;
        cWD = (+wI.DownBandwidth || 0) * 8000;
        记总速率图(cWU, cWD);
      }
      let cSU = 0, cSD = 0;
      let hostList = null, lanValid = lST !== null;
      if (lanValid) {
        if (lArr !== null && lArr._src === lCxt) hostList = lArr;
        else {
          try { hostList = JSON.parse(lCxt); lanValid = Array.isArray(hostList); if (lanValid) { hostList._src = lCxt; lArr = hostList; } }
          catch (e) { lanValid = !1; console.warn('[Huawei] HostInfo 响应无效，保持上次真值', e); }
        }
      }
      if (lanValid) for (let i = 0; i < hostList.length; i++) {
        const d = hostList[i];
        if (d.MACAddress) {
          if (!d.Active) continue; // 华为特性：防死设备
          const u = (+d.UpRate || 0) * 8000,
            dn = (+d.DownRate || 0) * 8000;
          let ifc = d.InterfaceType || "";
          if (ifc !== '5GHz' && ifc !== '2.4GHz' && ifc !== 'DC') ifc = d.Layer2Interface || ifc; 

          cI[nM(d.MACAddress)] = {
            upRate: u, dnRate: dn, iface: ifc, // [修复] 将计算好的 ifc 真正赋给字典
            offUp: (+d.TxKBytes || 0) * 8000, offDn: (+d.RxKBytes || 0) * 8000, aRec: d.Active ? d.AccessRecord : null, name: d.ActualName || d.HostName || "未知设备", ip: d.IPAddress || "", // [优化] 不再盲目 new Date()
            rssi: d.rssi || 0, vendor: d.VendorClassID || "", rate: d.rate || 0
          };
          cSU += u; cSD += dn;
        }
      }
      /* @BroTech-Reserved lan-state-head.part.js */
          if (cC.aRec !== cS._aRec) { cS._aRec = cC.aRec; cS._aMs = cC.aRec ? new Date(cC.aRec.split('#')[0].replace(/-/g, '/')).getTime() : 0; }
          cS.onS = cS._aMs ? Math.max(0, (Date.now() - cS._aMs) * 0.001) : 0;
          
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
      const _P_2500 = `<svg viewBox="0 0 100 100" width="45" height="45"><rect x="15" y="15" width="70" height="65" rx="5" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4"/><path d="M 25,25 L 75,25 L 75,60 L 60,60 L 60,75 L 40,75 L 40,60 L 25,60 Z" fill="#263238"/><g fill="#ffca28"><rect x="30" y="25" width="2.5" height="18"/><rect x="35" y="25" width="2.5" height="18"/><rect x="40" y="25" width="2.5" height="18"/><rect x="45" y="25" width="2.5" height="18"/><rect x="52.5" y="25" width="2.5" height="18"/><rect x="57.5" y="25" width="2.5" height="18"/><rect x="62.5" y="25" width="2.5" height="18"/><rect x="67.5" y="25" width="2.5" height="18"/></g><circle cx="21" cy="73" r="3.5" fill="#4caf50"/><circle cx="79" cy="73" r="3.5" fill="#ffb300"/></svg>`,
        _mkPS = c => `<svg viewBox="0 0 100 100" width="45" height="45" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(180 50 50)"><path d="M18 82V36Q18 32 22 32H28V24Q28 20 32 20H38V14Q38 10 42 10H58Q62 10 62 14V20H68Q72 20 72 24V32H78Q82 32 82 36V82Q82 86 78 86H22Q18 86 18 82Z" fill="${c}" fill-opacity=".10" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><g stroke="${c}" stroke-width="3.2" stroke-linecap="round"><path d="M31 54V76"/><path d="M36.5 54V76"/><path d="M42 54V76"/><path d="M47.5 54V76"/><path d="M53 54V76"/><path d="M58.5 54V76"/><path d="M64 54V76"/><path d="M69.5 54V76"/></g></g></svg>`,
        _P_1000 = _mkPS('#4CAF50'), _P_100 = _mkPS('#5394CC'), _P_10 = _mkPS('#E7B05C');
      const getPortSvg = rate => rate === 1000 ? _P_1000 : rate === 100 ? _P_100 : rate === 10 ? _P_10 : _P_2500;
      const getIconSvg = (r, isW, rate = 0) => {
        if (isW) return getPortSvg(+rate || 0);
        let c = r > -24 ? '#4caf50' : r > -35 ? '#9c27b0' : '#0059fa';
    /* @BroTech-Reserved wifi-signal-icons.part.js */
      };
      function rUI(wU, wD, sU, sD, cI) {
    /* @BroTech-Reserved agg-loop-official.part.js */
    /* @BroTech-Reserved snapshot-official.part.js */
        if (S.hasW2) {
            const fR = (r) => r === Infinity ? '∞' : (r > 1 ? r.toFixed(2) + 'x' : (r * 100).toPrecision(3) + '%');
            S.cRT = `<span style="font-weight: bold;"><span class="c-up">${fR(S.w2TotUp > 0 ? (S.wTotUp / S.w2TotUp) : (S.wTotUp > 0 ? Infinity : 0))}</span>，<span class="c-down">${fR(S.w2TotDn > 0 ? (S.wTotDn / S.w2TotDn) : (S.wTotDn > 0 ? Infinity : 0))}</span></span>`;
        } else {
            let rUp = calcStageRatio((Phys.tU + S.wTotUp) / ((Phys.tU > 0) + (S.wTotUp > 0)) || 0, LUp, hpU), rDn = calcStageRatio((Phys.tD + S.wTotDn) / ((Phys.tD > 0) + (S.wTotDn > 0)) || 0, LDn, hpD);
                        S.cRT = `<span style="font-weight: bold;"><span style="color: ${rUp > 1.5 ? '#ff4c00' : (rUp > 1.15 ? '#FF9800' : '#4CAF50')};">${(rUp * 100).toFixed(2)}%</span>，<span style="color: ${rDn > 1.5 ? '#ff4c00' : (rDn > 1.15 ? '#FF9800' : '#4CAF50')};">${(rDn * 100).toFixed(2)}%</span></span>`;
        }
        if (S.bd?._g['#gb-ratio-display']) S.bd._g['#gb-ratio-display'].innerHTML = S.cRT;
    }
        /* @BroTech-Reserved board-layout-official.part.js */
        }layoutHtml += `<div class="geek-row" id="gb-phys-row" style="display:none; height:auto!important; flex-wrap:wrap;"><span class="geek-label" style="font-weight:normal; color:#666;">物理网口:</span><div class="geek-val-box" id="gb-phys-data" style="flex-wrap:wrap; font-size:13px; font-weight:normal;"></div></div>`;
                /* @BroTech-Reserved board-pin-anchor.part.js */
      if (!S.oDC || S._domRebuilt || S._lastPanelState !== iPO) {
        S.oDC = Object.create(null);
        if (!iPO) {
          const M_RX = /([a-fA-F0-9]{2}[:-]){5}[a-fA-F0-9]{2}/;
          for (const n of aC.getElementsByClassName('config-item')) {
            const mM = n.getElementsByClassName('dev-number')[0]?.textContent.match(M_RX);
            if (mM) S.oDC[mM[0].toLowerCase().replaceAll('-', ':')] = n;
          }
        } else {
          for (const n of aC.getElementsByClassName('gege-list-item')) {
            const m = n.getAttribute('data-gege-mac');
            if (m) S.oDC[m] = n;
          }
        }
        S._domRebuilt = false;
        S._lastPanelState = iPO;
      }
      let oDC = S.oDC; 
      if (bd.parentNode) {
        const g = bd._g ??= Object.create(null), setText = (id, text) => { const el = g[id]; if (el && el._t !== text) { el._t = text; _tN(el).nodeValue = text; } };
        const aW2U = S.hasW2 ? S.w2U : undefined, aW2D = S.hasW2 ? S.w2D : undefined;
        setText('#gb-wan-up-bytes', `🔼 ${fBy(wU + (aW2U || 0))}`);
        setText('#gb-wan-down-bytes', `🔽 ${fBy(wD + (aW2D || 0))}`);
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
        if (g['#gb-perc-up'] && g['#gb-perc-up']._v !== (((sU * 1000 / (Math.max(Phys.wU || 0, wU || 0) || Infinity) || 0) + .5) | 0)) { g['#gb-perc-up']._v = ((sU * 1000 / (Math.max(Phys.wU || 0, wU || 0) || Infinity) || 0) + .5) | 0; _tN(g['#gb-perc-up']).nodeValue = `🔼 ${(g['#gb-perc-up']._v / 10) | 0}.${g['#gb-perc-up']._v % 10}%`; }
        if (g['#gb-perc-down'] && g['#gb-perc-down']._v !== (((sD * 1000 / (Math.max(Phys.wD || 0, wD || 0) || Infinity) || 0) + .5) | 0)) { g['#gb-perc-down']._v = ((sD * 1000 / (Math.max(Phys.wD || 0, wD || 0) || Infinity) || 0) + .5) | 0; _tN(g['#gb-perc-down']).nodeValue = `🔽 ${(g['#gb-perc-down']._v / 10) | 0}.${g['#gb-perc-down']._v % 10}%`; }
        const pb = g['#gb-pwan-bps-container'], pv = g['#gb-pwan-vol-container'];
        if (aW2U !== undefined) {
            if (pb) { pb.style.display = 'inline'; setText('#gb-pwan-bps-up', '🔼 ' + fB(aW2U)); setText('#gb-pwan-bps-down', '🔽 ' + fB(aW2D)); }
            if (pv) { 
                pv.style.display = 'flex'; 
                setText('#gb-pwan-tot-up', '🔼 ' + fV(S.w2TotUp)); 
                setText('#gb-pwan-tot-down', '🔽 ' + fV(S.w2TotDn)); 
                if (g['#gb-pwan-zero-up']) {
                    const isPhysTakeover = CONFIG.lanPortMode === 1 && !S.hasW2;
                    setText('#gb-pwan-zero-up', (isPhysTakeover && Phys.zEU) ? fSV(Phys.zEU) : '');
                    setText('#gb-pwan-zero-down', (isPhysTakeover && Phys.zED) ? fSV(Phys.zED) : '');
                    setText('#gb-pwan-zero-up-cnt', (isPhysTakeover && Phys.zEUC) ? Phys.zEUC : 0);
                    setText('#gb-pwan-zero-down-cnt', (isPhysTakeover && Phys.zEDC) ? Phys.zEDC : 0);
                }
            }
        } else if (CONFIG.lanPortMode !== 1 || Phys.wU === undefined) {
            if (pb) pb.style.display = 'none'; if (pv) pv.style.display = 'none';
        }
        画总速率图(bd);
                /* @BroTech-Reserved device-loop-official.part.js */
        
        let rRs = cC.rssi ? cC.rssi - 93 : 0, lRs = cS.lRs ?? rRs;
        if (cC.rssi) { // 漏桶防抖核心（仅针对 -23, -34, -40, -55 敏感边界）
          if (((rRs > -23) !== (lRs > -23) || (rRs > -34) !== (lRs > -34) || (rRs > -40) !== (lRs > -40) || (rRs > -55) !== (lRs > -55)) && Math.abs(rRs - lRs) + (cS.dbC || 0) < 5) {
            rRs = lRs; cS.dbC = ((cS.dbC || 0) + 1) & 7; // 憋住不闪，压力槽+1
          } else { cS.dbC = 0; cS.lRs = rRs; } // 压力爆表或正常滑动，放行并归零
        }
        if (cache.lgA !== (cC.rssi ? rRs : 1) || cache.lgB !== cC.rate) {
          cache.lgA = cC.rssi ? rRs : 1; cache.lgB = cC.rate;
          (cache.logo ??= it.querySelector('.dev-logo')).innerHTML = getIconSvg(rRs, !cC.rssi, cC.rate) + (cC.rate ? `<div style="font-size:10.5px;color:${cC.rate===2500?'#000':cC.rate===100?'#4caf50':cC.rate===10?'#ff4c00':'#999'};font-family:Consolas;margin-top:2px;font-weight:${cC.rate===2500||cC.rate===100?'bold':'normal'};">rate:${cC.rate}</div>` : '');
        }

        const hqU = Math.max(0, (cS.lU || 0) - (cS.uB || 0)), hqD = Math.max(0, (cS.lD || 0) - (cS.dB || 0));
        if (cS.onS > 0 && cache.kOn !== (cS.onS | 0) && (cache.timeNode ??= it.querySelector('.gege-online-time'))) { cache.kOn = cS.onS | 0; _tN(cache.timeNode).nodeValue = `在线：${fOT(cS.onS)}`; }
        
        const dI = cache.devIntro ??= it.querySelector('.dev-intro');
        if (dI && cache.rssiK !== (cC.rssi ? cC.rssi : cC.vendor) && (cache.rssiNode ??= dI.querySelector('.gege-rssi'))) {
          cache.rssiK = cC.rssi ? cC.rssi : cC.vendor;
          const p = cC.rssi ? Math.round((cC.rssi - (cC.iface === '2.4GHz' || cC.iface.includes('2.4') || cC.iface.includes('SSID1') ? S.RSSI频率修正 || 0 : 0)) * 2 - 37) : 0;
          cache.rssiNode.innerHTML = cC.rssi ? `<span style="color:${p < 0?'#ff4c00':'inherit'}">${p}%</span>, ${cC.rssi-93}` : escapeHTML(cC.vendor || '');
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
      let h2 = [], h52 = [], h58 = [], hW = [], join = 0;
      let isStd = lCxt && lCxt.includes('5GHz');
      for (const m in cI) {
        const d = cI[m], tS = fOT(d.onSec), ifc = d.iface;
        let htm = `<div class="col-md-12 col-xs-12 config-item gege-list-item${window.gegeRenderedMacs.size && !window.gegeRenderedMacs.has(m) ? (++join, ' gege-dev-new') : ''}" data-gege-mac="${m}"><div class="config-item-box" style="display: flex; align-items: stretch;"><div class="col-md-5 col-xs-7 logo" style="width: 33%; display: flex; flex-direction: row; align-items: center;"><div class="dev-logo" style="width: 50px; min-width: 50px; margin-right: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center;"></div><div class="dev-intro" style="flex: 1; display: flex; flex-direction: column; justify-content: flex-start; min-height: 100px;"><div style="display: flex; justify-content: space-between; align-items: baseline; width: 95%;"><div class="dev-name" style="font-weight: bold; color: #333; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; margin-right: 8px;">${escapeHTML(d.name)}</div><div class="gege-rssi" style="font-size: 12px; font-weight: bold; color: #666; font-family: Consolas; white-space: nowrap; flex-shrink: 0;"></div></div><div class="gege-online-time" style="color: #999; font-size: 12px; font-family: Consolas; margin-top: 4px;">${tS?'在线：'+tS:''}</div></div></div><div class="col-md-4 col-xs-5 info" style="width: 27%; display: flex; flex-direction: column; padding: 0 10px; border-right: 1px solid #eee;"><div class="dev-ip" style="color: #666; font-family: Consolas;">${escapeHTML(d.ip)}</div><div class="dev-number grey" style="color: #999; font-size: 12px; font-family: Consolas;">MAC：${m}</div></div><div class="col-md-3 col-xs-12 speed" style="width: 40%; display: flex; flex-direction: column; justify-content: center; padding: 0 10px;"></div></div></div>`;
        if (isStd) {
          if (ifc === '5GHz') h52.push(htm);
          else if (ifc === '2.4GHz') h2.push(htm);
          else if (ifc === 'DC') h58.push(htm);
          else hW.push(htm); 
        } else {
          if (ifc.includes('5') || ifc.includes('SSID5')) h52.push(htm);
          else if (ifc.includes('2.4') || ifc.includes('SSID1')) h2.push(htm); 
          else if (/w/i.test(ifc) || ifc === 'DC') h58.push(htm);
          else hW.push(htm);
        }
      }
      S._gb = !window.gegeRenderedMacs.size ? 0 : join ? 1 : (h2.length + h52.length + h58.length + hW.length < window.gegeRenderedMacs.size ? -1 : 0);
      requestAnimationFrame(() => {
        ol.innerHTML = `<div style="padding: 20px; max-width: 1580px; margin: 0 auto; min-height: 100%;"><div id="gege-board-anchor"></div><div id="config-list" class="config-list gege-list-container"><div class="gege-section"><div class="config-title">有线设备${(window.gegeHiddenDevices && Object.keys(window.gegeHiddenDevices).length > 0) ? '<span style="color: #ff4c00; font-size: 13px; font-weight: normal; margin-left: 10px; font-family: Consolas;">(哥哥科技：智能Mesh适配)</span>' : ''}</div>${hW.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（${S.is5G_149?'5.8GHz':'5.2GHz'}）</div>${h52.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">${h58.length>0?(S.is5G_149===null?'MLO 设备（2.4+单 5G）':(S.is5G_149?'MLO 设备（2.4+5.8G）':'MLO 设备（2.4+5.2G）')):`无线设备（${S.is5G_149?'5.2GHz':'5.8GHz'}）`}</div>${h58.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（2.4GHz）</div>${h2.join('')||'<div class="gege-empty-state">没有连接设备</div>'}
        </div><div style="margin-top: 25px; padding-top: 15px; border-top: 1px dashed #eee; text-align: center; font-family: Consolas, 'Microsoft YaHei', sans-serif;"><div style="font-size: 11.5px; color: #777; font-style: italic; margin-bottom: 8px;">“在一个文明社会，干净的、不被监视与吸血的网络，是我们每个人的基本权利。”　<a href="https://github.com/ucxn/Bro-Stat/blob/main/.github/Install.md#安卓客户端" target="_blank" rel="noopener" style="color: #e53935; font-style: normal; text-decoration: underline;">点击了解 APP</a></div><div style="font-size: 10.5px; color: #999; line-height: 1.3; margin-bottom: 8px;">本交互式程序属于“哥哥软件”系列；需持续遵守署名条款方可获得使用权，二开或发行请参阅许可证；按“原样且免费”提供，不对其适用性、稳定性、精密度或任何商业场景合规性作担保；个人分享请直接转载官方链接。<br>基于本程序的任何修改、使用任意部分代码、再发布或相关衍生版本的合法性的前置条件是：在提供最终用户界面时，均应显著、实质保留所有“哥哥科技”与法律声明，不得删除、隐藏或降低其可见性。<a href="https://github.com/ucxn/Bro-Stat/blob/main/License.md" target="_blank" style="color: #777; text-decoration: underline;">查看许可证/分享</a>
        <div style="font-size:12px;color:#555;"><svg xmlns="http://www.w3.org/2000/svg" width="131" height="18" viewBox="0 0 145 20" role="img" aria-label="Broware Attribution" style="vertical-align:middle;margin-right:6px"><defs><linearGradient id="bg1" x2="0" y2="1"><stop stop-color="#4b4b4b"/><stop offset=".5" stop-color="#333"/><stop offset="1" stop-color="#1f1f1f"/></linearGradient><linearGradient id="bg2" x2="0" y2="1"><stop stop-color="#52d58c"/><stop offset=".52" stop-color="#31bc71"/><stop offset="1" stop-color="#218b50"/></linearGradient><linearGradient id="sh" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset=".46" stop-opacity="0"/><stop offset="1" stop-opacity=".1"/></linearGradient><clipPath id="c"><rect width="145" height="20" rx="4"/></clipPath></defs><g clip-path="url(#c)"><path fill="url(#bg1)" d="M0 0h24v20H0z"/><path fill="url(#bg2)" d="M24 0h121v20H24z"/><path fill="url(#sh)" d="M0 0h145v20H0z"/></g><g transform="translate(4 2)"><rect width="15" height="15" rx=".6" fill="#fff"/><rect x="1" y="1" width="13" height="13" fill="#58d18d"/><path fill="#fff" d="M1 1h7v7z"/><path fill="#32bf70" d="M8 1h6v13H8z"/><path fill="#1ba856" d="M1 14h7V8l6 6z"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11"><text x="84" y="15" fill="#000" fill-opacity=".28">Broware Attribution</text><text x="84" y="14">Broware Attribution</text></g></svg><a href="https://github.com/ucxn/Bro-Stat/blob/main/Huawei-1.user.js" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">Bro-Stat 增强组件</a> <span title="构建时间：2026-11.17 00时19&#10;架构设计：哥哥科技 BroTech&#10;Bilibili UID：501430041&#10;QQ群：680464365" style="background: rgba(0,0,0,0.04); padding: 2px 6px; border-radius: 4px; cursor: help; margin: 0 4px; font-family: Consolas;">华为版 ${版本号}</span> | Copyright &copy; 2026 <a href="https://www.bilibili.com/video/BV19ZpB64E6D" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">哥哥科技</a> (BroTech)<span style="color: #888; font-weight: normal;"> | All Rights Reserved</span> | 朋友： <a href="https://pages.goofish.com/sharexy?userid=2216485229713&bft=personal&bfp" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">一条鱼和 Ta 的鱼缸</a>&emsp;&nbsp;<a href="https://scriptcat.org/script-show-page/6803" target="_blank" style="color: #666; text-decoration: none;">点击分享</a></div></div></div></div>`;
      S._domRebuilt = true;});}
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
    b.style.cssText = `position: fixed; ${CONFIG.injectMode === 3 ? 'top: 60px; right: 60px;' : 'top: 20px; right: 16%;'} width: 50px; height: 50px; background: linear-gradient(135deg, #0059fa, #00c6ff); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 48px; box-shadow: 0 4px 15px rgba(0,89,250,0.5); cursor: pointer; z-index: 99999; transition: transform 0.3s ease; user-select: none;`;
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
  // 华为官方网页没有声明 <meta name=viewport>，手机浏览器按 ~980px 桌面宽度排版，面板里 max-width 的手机样式不生效、整体被缩小；
  // 仅触屏设备：面板打开时临时声明手机视口并锁住底下的官方页面，关闭时还原（原本没有 meta 的就删掉自己建的那个）
  const gVpCoarse = matchMedia('(pointer:coarse)').matches;
  let gVpMeta = null, gVpOrig = null, gVpMade = !1;
  const gVp = on => {
    if (!gVpCoarse) return;
    if (on) {
      if (!gVpMeta) {
        gVpMeta = document.querySelector('meta[name=viewport]');
        if (!gVpMeta) {
          gVpMeta = Object.assign(document.createElement('meta'), { name: 'viewport' });
          document.head.appendChild(gVpMeta); gVpMade = !0;
        }
        gVpOrig = gVpMeta.getAttribute('content');
      }
      gVpMeta.setAttribute('content', 'width=device-width,initial-scale=1,minimum-scale=1');
      document.documentElement.style.overflow = 'hidden';
    } else if (gVpMeta) {
      if (gVpMade) gVpMeta.remove();
      else if (gVpOrig === null) gVpMeta.removeAttribute('content');
      else gVpMeta.setAttribute('content', gVpOrig);
      gVpMeta = null; gVpMade = !1;
      document.documentElement.style.overflow = '';
    }
  };
  window.gegeTogglePanel = function (fS = null) {
    let o = document.getElementById('gege-global-overlay'),
      aT = document.querySelector(
        '#gege-menu-wrapper a'),
      lT = document.querySelector('#gege-menu-wrapper li');
    if (!(fS !== null ? fS : !(o && o.style.display === 'block'))) {
      if (lT) {
        lT.classList.remove(
          'is-active');
        lT.style.color = 'rgb(255, 255, 255)';
      }
      if (o) { o.style.display = 'none'; o.querySelector('#zte-geek-board')?.classList.remove('gb-in', 'gb-out', 'gb-f0', 'gb-f1'); for (const el of o.querySelectorAll('.gege-dev-new')) el.classList.remove('gege-dev-new'); }
      gVp(!1);
      return;
    }
    if (aT &&
      lT) {
      aT.classList.add('router-link-exact-active', 'router-link-active');
      lT.classList.add('is-active');
      lT.style.color =
        'rgb(61, 163, 247)';
    }
    if (!o) {
      o = document.createElement('div');
      o.id = 'gege-global-overlay';
      document.body.appendChild(o);
    }
    o.style.display = 'block';
    gVp(!0);
    if (gVpMeta) o.style.top = '0';

if (!window.gegeBActivated) {
      window.gegeBActivated = !0;
      clearTimeout(window.gegeMasterTimer);
      window.gegeMasterTimer = setInterval(eBET, CONFIG.wanRefreshInterval * 1000);
    }f5G_Probe();
    bVD(o).then(() => eBET());
  };

  function iGM() {
    let mC = document.querySelector('.btn_box');
    if (!mC) return;
    let oD = mC.querySelector(
      '.logout');
    if (!oD) return;
    let gW = oD.cloneNode(!0);
    gW.innerHTML = '<span>退出登录</span>'; gW.id = 'gege-menu-wrapper';
    gW.className = 'logout fl marginright_50'; 
    let aT = null,
      lT = gW;
    if (aT) {
      aT.href = "javascript:void(0);";
      aT.classList.remove(
        'router-link-exact-active', 'router-link-active');
    }
    if (lT) {
      lT.classList.remove('is-active');
      let tS =
        lT.querySelector('span');
      if (tS) {
        const pT = (t, s) => {
          let l = s.length, o = (l === 6) ? (l + 9) : 15;
          return decodeURIComponent(
            escape(window.atob(t.substring(o).split('').reverse().join(''))));
        };
        const aM = {
          'ZTE_WIRED_PoE': "ZTE_AUTH_TOKEN_/xK9vP2mQ5zL8wJ4nB7cT1fR",
          'ZTE_NEBULA_MAX': "ZTE_AUTH_TOKEN_/2p5i2Z6Aqo5Re65lOZ5lOZ5",
          'ZTE_LEGACY_OS': "ZTE_AUTH_TOKEN_/pM4aC7yX9kH3bV2rN6dW8qG"
        };
        const gHP = () => {
          let m = Object.keys(aM).length,
            hI = (m << 2) - 10;
          return Object.keys(aM)[hI ^ 3];};
        tS.textContent = pT(aM[gHP()], tS.textContent);
      }
      lT.querySelectorAll(
        'img').forEach(i => i.remove());
      let eS = document.createElement('span');
      eS.textContent = '🚀';
      eS.style.cssText = `font-size: ` +
        `20px; margin-right: 5px; vertical-align: middle; display: inline-block; width: 22px; text-align: center;`;
      if (
        tS) lT.insertBefore(eS, tS);
      lT.style.color = 'rgb(204, 51, 255)';
    }
    mC.insertBefore(gW, oD);
    document.
    addEventListener('click', function (e) {
      let cW = e.target.closest('.btn_box > div');
      if (!cW) return;
      if (
        cW.id === 'gege-menu-wrapper') {
        e.preventDefault();
        e.stopPropagation();
        let fB = document.getElementById(
          'gege-floating-btn');
        if (fB) fB.remove();
        window.gegeTogglePanel(!0);
      }
      else {
        window.
        gegeTogglePanel(!1);
      }
    }, !0);
  }
  window.gegeBActivated = !1;
  window.gegeEngineRunning = !1;
  window.gegeHiddenDevices = {};
  window.gegeMasterTimer = null;
async function eBET(fW = !0) {
    if (window.gegeEngineRunning) return;
    window.gegeEngineRunning = !0;
    try {
      let wT = "", wST = null, lST = null;
      if (fW) {
        wT = await gWT();
        wST = performance.now();
      }
      const lR = await fetch(`/api/system/HostInfo?_=${Date.now()}`);
      if (lR.ok) {
        const hostText = await lR.text();
        try {
          const parsed = JSON.parse(hostText);
          if (Array.isArray(parsed)) { parsed._src = hostText; lCxt = hostText; lArr = parsed; lST = performance.now(); }
        } catch (e) { console.warn('[Huawei] HostInfo 响应无效，保持上次真值', e); }
      }
      if (fW) await rSD(wT, wST, lST);
    }
    catch (e) {
      console.warn("[哥哥科技] 华为引擎中断(将重试):", e.message);
    }
    finally {
      window.gegeEngineRunning = !1;
    }
  }
  async function f5G_Probe() {
    let 信道24 = S.信道24 ?? 6, 信道5 = S.信道5 ?? 60, 读到24 = !1, 读到5 = !1;
    for (const type of [1, 3]) {
      try {
        // oxlint-disable-next-line eslint/no-await-in-loop -- 按类型串行短路探测，命中即 break
        const d = await (await fetch(`/api/system/diagnose_wlan_basic?type=${type}&_=${Date.now()}`)).json(), c = +d.Channel;
        if (c >= 1 && c <= 13) { 信道24 = c; 读到24 = !0; break; }
      } catch {}
    }
    try {
      const d = await (await fetch(`/api/system/diagnose_wlan_basic?type=2&_=${Date.now()}`)).json(), c = +d.Channel;
      if (c >= 32 && c <= 177) { 信道5 = c; 读到5 = !0; }
    } catch {}
    if (读到24) S.信道24 = 信道24;
    if (读到5) S.信道5 = 信道5;
    if (读到24 || 读到5 || S.RSSI频率修正 === undefined) {
      S.RSSI频率修正 = 20 * Math.log10((5000 + 5 * 信道5) / (2407 + 5 * 信道24));
      S.is5G_149 = 信道5 > 148;
    }
    let ol = document.getElementById('gege-global-overlay');
    if (ol && ol.style.display === 'block') window.gegeForceUIRedraw = !0;
  }
  const _KA_P = ["/html/index.html#/internet", "/html/index.html#/more/firewall"];
  const tKA = () => {
    const i = document.createElement('iframe');
    i.id = 'gege-keepalive-iframe';
    i.style.display = 'none';
    i.src = `${window.location.origin}${_KA_P[(Math.random() * _KA_P.length) | 0]}`;
        let z = document.getElementById('gege-keepalive-iframe');
    if (z) z.remove();
    document.body.appendChild(i);
    setTimeout(() => {
      if (i.parentNode) {
        i.src = 'about:blank';
        i.remove();
      }
    }, 12000);
  };
  setInterval(tKA, 216000);
  const gegeBoot = () => {
        if (CONFIG.injectMode === 3 || (CONFIG.injectMode === 1 && +(window.location.hostname.slice(window.location.hostname.lastIndexOf('.') + 1)) < 6)) {
      if (window.createGegeFloatingBtn) window.createGegeFloatingBtn();
    }
    if (CONFIG.injectMode !== 3) {
      let dC = 0;
      const mO = setInterval(() => {
        let mC = document.querySelector('.btn_box');
        if (mC) {
          clearInterval(mO);
          iGM();
        if (CONFIG.injectMode === 2 && window.createGegeFloatingBtn) window.createGegeFloatingBtn();
        }
        else if (++dC > 200) {
          clearInterval(mO);
        }
      }, 300);
    }
  };
  document.readyState === 'complete' ? gegeBoot() : window.addEventListener('load', gegeBoot);
})();

/* ==UserConfig==
模式:
  readSaveData:
    title: "历史记录"
    description: "脚本启动时积分从哪里来"
    type: select
    default: "1：从路由器后台读档（继承基线）"
    values: ["0：新局模式", "1：从路由器后台读档（继承基线）", "2：从本地长期历史读档（自动保存）", "3：启动时用后台临时值充当积分"]
  lanPortMode:
    title: "物理网口"
    description: "各物理网口的显示方式"
    type: select
    default: "1：底部追加显示"
    values: ["0：关闭", "1：底部追加显示", "2：WAN 高速接管主线"]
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
  injectMode:
    title: "UI 注入"
    description: "面板显示在哪里"
    type: select
    default: "1：优先，悬浮舱（D）"
    values: ["0：原生侧边栏", "1：优先，悬浮舱（D）", "2：联动模式", "3：强制模式"]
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
  portInterval:
    title: "物理网口刷新"
    description: "物理网口速率的刷新间隔"
    type: number
    default: 1
    min: 0.2
    unit: "秒"
  wanRefreshInterval:
    title: "WAN 刷新"
    description: "外网口刷新间隔，通常是程序主时钟周期"
    type: number
    default: 2
    min: 0.25
    unit: "秒"
  lanRefreshInterval:
    title: "LAN 刷新"
    description: "局域网刷新间隔，用于补偿评估 0 到唤醒期间的流量"
    type: number
    default: 2
    min: 0.5
    unit: "秒"
周期:
  周期类型:
    title: "统计周期"
    description: "到点自动清零并导出；选遥遥无期则不开启此功能"
    type: select
    default: "M：每月"
    values: ["M：每月", "W：每周", "D：固定天数", "遥遥无期：不开启周期重置与自动导出"]
  周_天设置:
    title: "周期锚点"
    description: "M：1~31 号 | W：0~6（周日~周六） | D：间隔天数（如 7）"
    type: number
    default: 1
  基准日期:
    title: "基准日期"
    description: "仅「固定天数」有效；填任意一个历史周期的零点，格式 YYYY-MM-DD"
    type: text
    default: "2026-10-08"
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
    description: "开启后每 8192 个采样点（约 4.5 小时）自动下载一份速率序列；需在浏览器里允许本站自动下载"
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