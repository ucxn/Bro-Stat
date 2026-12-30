// ==UserScript==
// @name            腾达路由器增强 by 哥哥科技
// @name:en         Bro-Stat-Tenda
// @namespace       ucxn
// @version         6.0.6
// @description     腾达（Tenda）以及全品牌家用路由器增强脚本，网速流量一键统计计算，前端微积分事件驱动测控
// @copyright       哥哥科技. All Rights Reserved. 使用必要条件之一：不得删除源码、用户界面、文本中的任何“哥哥”；传播官方链接不限；除安装自用外任何使用传输均需查看许可证。
// @description:en  Enhancement script for Tenda and All-Brand consumer routers; one-click statistics and calculations for internet speed and data usage; front-end calculus-based event-driven M&C.
// @author          哥哥科技 space.bilibili.com/501430041
// @noframes
// @tag             路由器 腾达 网络 监控 统计 数据 可视化 极客 增强 Tenda HA 智能 定时 后台 网速 流量 宽带
// @icon            https://scriptcat.org/api/v2/resource/image/duygQktL5QjWtkLc
// @include         http://10.*.*.*
// @include         http://192.168.*.*
// @include         http://172.16.*
// @include         https://10.*.*.*
// @include         https://192.168.*.*
// @match           *://tendawifi.com/*
// @match           *://www.tendawifi.com/*
// @match           *://*.tenda.cn/*
// @match           *://re.tenda.cn/*
// @include         https://172.16.*
// @run-at          document-start
// @grant           GM_setValue
// @grant           GM_getValue
// @storageName     GBNPA_Storage
// @source          https://github.com/ucxn/Bro-Stat
// @supportURL      https://www.bilibili.com/video/BV1LZ6yBXESq
// @license         哥哥软件-显著署名-哥哥科技-严格 + （完整使用-署名保留-完全 OR (部分摘录-禁止演绎-署名保护-显著-哥哥科技 OR 二次开发-署名保留/保护-显著署名-署名哥哥-署名追加) AND 相同方式共享） 
// @note            发行版作者哥哥科技保留所有权利，源码本身公开，请前往 GitHub Source 区域获得授权部分
// @downloadURL     https://raw.githubusercontent.com/ucxn/Bro-Stat/refs/heads/main/Tenda-1.user.js
// @updateURL       https://github.com/ucxn/Bro-Stat/raw/refs/heads/main/Tenda-1.user.js

// ==/UserScript==

(function () {
  'use strict';
  const { Math, Date, Number, String, Array, Object, Set, Error, Promise, Blob, URL, Float64Array, Int32Array, parseFloat, Infinity, console, performance, document, location } = globalThis, undefined = void 0;
  console.log("🚀 哥哥科技 V5.9.9 引擎已装载...");

  // ======== [0] 用户极客环境变量配置区 ========
  const CONFIG = {
    readSaveData: 1, // 【历史记录】 从本地长期历史读档 [自动保存！] | 0: 新局模式
    uiLayout: 2,//【面板拓扑结构】 0: 经典版 | 1: 详细紧凑版(驾驶舱美学) | 2: 详细平铺版(报表流美学)
    injectMode: 3, //1: 优先，10秒悬浮舱(D)| 3：强制模式
    calcMode: 1,// 1: 上行/下行倍数模式, 0: 上行占总和比例模式
    ratioExtremeUp: 10, // 极端上传判定阈值 (> 1000%)
    ratioWarnUp: 0.07, // 重度上传警告阈值 (> 7%)
    ratioExtremeDown: 0.01, // 极端下载判定阈值 (< 1%)
    ratioThreshold: 7, // (仅calcMode=0时有效) 上传占比报警阈值(%)
    lanRefreshInterval: 3, // LAN设备速率有效刷新周期(秒)，可独立配置；建议大于wanRefreshInterval
    wanRefreshInterval: 1, // WAN刷新周期(秒)，主调度时钟；只要快于LAN即可任意配置
    宽带最大外网上行速率: 3e8,
    宽带最大外网下行速率: 24e8, // 配置外网最大上传|下载比特(bit/bps)速率，请略微大于真实值；500兆为5e8，一千兆1e9
    周期类型: 'M', // 'M'(每月), 'W'(每周), 'D'(固定天数), 其它任意字符：不开启周期重置+自动导出功能
    周_天设置: 1, // M: 1~31号; W: 0~6(周日~周六); D: 间隔天数(如 7)
    基准日期: '2026-06-20', // 原点时间(仅 D 模式有效) 任意一个历史周期的零点
    报告时间: -1080, // 提示时间：相对周期0点的偏移分钟数。(如 -4320 代表提前 3 天) 设置相对指定日期的下个周期起点的时间偏移量
    自动导出: 0, // 强制导出：相对周期0点的偏移分钟数。(如 W模式+锚点6(周六)+偏移-180 = 周五 21:00 强制导出清零)
    时区补偿: 28800000, // 默认 UTC+8 时区补偿量。
    WAN速率序列自动导出: 0, // 0: 关闭 | 1: 每 8192 个采样点（约 2.3 小时）自动下载一份 WAN 上下行速率序列（bit/s）；需在浏览器里允许本站自动下载
    盲漫游: undefined, //是否拦截漫游可能产生的异常高网速
    portMap: {
      "wire": "有线",
      "2.4G": "2.4G",
      "6G": "6G"
    }
  };
  
  if (typeof GM_getValue === 'function') for (const g of ['模式', '阈值', '节奏', '周期', '算法']) for (const k in CONFIG) { let v = GM_getValue(g + '.' + k); if (v == null || v === '') continue; if (typeof v === 'string') v = v.split('：')[0].trim(); if (v === 'auto') continue; const d = CONFIG[k], n = typeof v === 'boolean' ? +v : parseFloat(v); CONFIG[k] = (k === '宽带最大外网下行速率' || k === '宽带最大外网上行速率') ? (Number.isNaN(n) ? d : n * 1e6) : typeof d === 'number' ? (Number.isNaN(n) ? d : n) : k === '盲漫游' ? (Number.isNaN(n) ? undefined : n) : v; }

const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }, ESC_RX = /[&<>'"]/g, escFn = m => ESC_MAP[m];
  function escapeHTML(str) {
    return str ? String(str).replace(ESC_RX, escFn) : '';
  }

let _saved = null;
  if (CONFIG.readSaveData === 1 && typeof GM_getValue !== 'undefined') {
    try { let sp = GM_getValue('ha_snapshot', null); _saved = sp && sp.timestamp > (GM_getValue('gege_reset_ms', 0) || 0) ? sp : null; } catch (e) { console.warn(e); }
  }

  const S = {
    lt: 0, wInstUp: 0, wInstDn: 0, wLT: 0,
    wTotUp: _saved?.global?.wan_up || 0,
    wTotDn: _saved?.global?.wan_down || 0,
    cls: {}, isPinned: !0, pI: null,
    is5G_149: !1, RSSI频率修正: undefined,
    Warn_MS: 0, Force_MS: 0, _RST: !1,
    aWu: 0, aWd: 0, lwTU: 0, lwTD: 0, cSnap: null,
    总上行图: new Float64Array(8192), 总下行图: new Float64Array(8192), 总图点数: 0,
    wMaxU: 0, wMaxD: 0, wMinU: Infinity, wMinD: Infinity, 图表拖: null, 图表待画: 0,
    wDue: 0, lDue: 0, haDue: 0,
    // 以下原本运行中才陆续追加；一次写全，S 的形状从头到尾不变
    hasW2: !1, wZEU: 0, wZED: 0, wZEUC: 0, wZEDC: 0, lastCI: null, rTick: 0, cRT: '', calcTime: null,
    bd: null, ol: null, oDC: null, _domRebuilt: !1, _lastPanelState: null
  };

  const _w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

  S.calcTime = (L) => {
    S.Force_MS = (CONFIG.周期类型 === 'M' ? Date.UTC(new Date(L).getUTCFullYear(), new Date(L).getUTCMonth() + (L >= Date.UTC(new Date(L).getUTCFullYear(), new Date(L).getUTCMonth(), CONFIG.周_天设置) ? 1 : 0), CONFIG.周_天设置) : (CONFIG.周期类型 === 'W' ? Date.UTC(new Date(L).getUTCFullYear(), new Date(L).getUTCMonth(), new Date(L).getUTCDate()) + ((CONFIG.周_天设置 - new Date(L).getUTCDay() > 0 ? CONFIG.周_天设置 - new Date(L).getUTCDay() : CONFIG.周_天设置 - new Date(L).getUTCDay() + 7) * 86400000) : (CONFIG.周期类型 === 'D' ? L - (L - Date.parse(CONFIG.基准日期)) % (CONFIG.周_天设置 * 86400000) + CONFIG.周_天设置 * 86400000 : Infinity))) - CONFIG.时区补偿;
    S.Warn_MS = S.Force_MS + CONFIG.报告时间 * 60000;
    S.Force_MS += CONFIG.自动导出 * 60000;
  };S.calcTime((typeof GM_getValue !== 'undefined' && GM_getValue('gege_reset_ms')) ? (GM_getValue('gege_reset_ms') + CONFIG.时区补偿) : Date.now() + CONFIG.时区补偿);
  if (typeof GM_getValue !== 'undefined' && GM_getValue('gege_reset_ms') >= Math.min(S.Warn_MS, S.Force_MS)) S.calcTime(S.Force_MS - CONFIG.自动导出 * 60000 + 1000 + CONFIG.时区补偿);
  const 版本号 = (typeof GM_info !== 'undefined' && GM_info.script?.version) || '环境不支持获取版本号';

  function fB(bps) {
        if (bps > 1e9) return `${(bps * 1e-6 + .5) | 0} Mbit/s`;
        if (bps > 1e6) return `${((bps = (bps * 1e-4 + .5) | 0) / 100) | 0}${P2[bps % 100]} Mbps`;
        return `${((bps = (bps * 1e-1 + .5) | 0) / 100) | 0}${P2[bps % 100]} kbps`;
    }

  function fBy(bps) {
        if (bps === 1) return '拦截中…';
        if (bps > 8388608) return `${((bps = (bps * 1.1920928955078125e-5 + .5) | 0) / 100) | 0}${P2[bps % 100]} M/s`;
        if (bps > 8191) return `${(bps * 0.0001220703125 + .5) | 0} K/s`;
        return bps ? `${(bps * 0.0001220703125).toPrecision(3)} K/s` : '0 K/s';
    }
  function fV(bits) {
        if (bits > 83886079999) return `${((bits = (bits * 1.1641532182693481e-6 + .5) | 0) / 10000) | 0}${p4(bits % 10000)} G`;
        if (bits > 8388608000) return `${((bits = (bits * 1.1920928955078125e-6 + .5) | 0) / 10) | 0}.${bits % 10} M`;
        if (bits > 8388608) return `${((bits = (bits * 1.1920928955078125e-3 + .5) | 0) / 10000) | 0}${p4(bits % 10000)} M`;
        if (bits > 8192) return `${((bits = (bits * 0.01220703125 + .5) | 0) / 100) | 0}${P2[bits % 100]} K`;
        return `${(bits * 0.125 + .5) | 0} B`;
    }

  function fSV(bits) {
    if (bits > 84607500287) return (bits *= 1.1641532182693481e-10) < 10 ? `${((bits = (bits * 1000 + .5) | 0) / 1000) | 0}${p3(bits % 1000)}GiB` : bits < 100 ? `${((bits = (bits * 100 + .5) | 0) / 100) | 0}${P2[bits % 100]}GiB` : bits < 1000 ? `${((bits = (bits * 10 + .5) | 0) / 10) | 0}.${bits % 10}GiB` : `${(bits + .5) | 0}GiB`;
    if (bits > 8388608000) return `${(bits * 1.1920928955078125e-7 + .5) | 0}MiB`;
    if (bits > 8388608) return (bits *= 1.1920928955078125e-7) < 10 ? `${((bits = (bits * 1000 + .5) | 0) / 1000) | 0}${p3(bits % 1000)}MiB` : bits < 100 ? `${((bits = (bits * 100 + .5) | 0) / 100) | 0}${P2[bits % 100]}MiB` : `${((bits = (bits * 10 + .5) | 0) / 10) | 0}.${bits % 10}MiB`;
    if (bits > 8191) return `${((bits = (bits * 0.001220703125 + .5) | 0) / 10) | 0}.${bits % 10}KiB`;
    return `${(bits * 0.125 + .5) | 0}B`;}

  function fOT(totalSec) {
		if ((totalSec |= 0) < 0) return "";
		const d = (totalSec / 86400) | 0, h = ((totalSec -= d * 86400) / 3600) | 0, m = ((totalSec -= h * 3600) / 60) | 0;
        return d > 0
        ? `${d}天${h}时${m}分${totalSec - m * 60}秒`
        : `${h}小时${m}分${totalSec - m * 60}秒`;}

  const P2 = Array.from({ length: 100 }, (_, i) => i < 10 ? '.0' + i : '.' + i),
    p3 = n => n < 10 ? '.00' + n : n < 100 ? '.0' + n : '.' + n,
    p4 = n => n < 10 ? '.000' + n : n < 100 ? '.00' + n : n < 1000 ? '.0' + n : '.' + n;

  const _macC = Object.create(null); let _macN = 0;
  function nM(m) {
    if (!m) return '';
    const r = _macC[m];
    if (r !== undefined) return r;
    if (!(++_macN & 255)) for (const k in _macC) delete _macC[k];
    return _macC[m] = m.toLowerCase().replaceAll('-', ':').replace(/\s/g, '');
  }
  const _tN = e => e.firstChild || e.appendChild(document.createTextNode(''));

  const st = document.createElement('style');
    st.innerHTML = `.config-item{
        clear:both;}.config-item-box{display:flex!important;
        align-items:stretch!important;padding-bottom:
        12px!important;}.config-item .logo{width:33%!important;
        float:none!important;display:flex!important;flex-direction:row;}.config-item .dev-intro{flex:1;display:flex!important;flex-direction:column;justify-content:flex-start;min-height:20px;padding-bottom:0!important;margin-bottom:0!important;}.config-item .info{width:27%!important;float:none!important;display:flex!important;flex-direction:column;justify-content:flex-start;padding:0 10px!important;border-right:1px solid #eee;}.config-item .speed{width:40%!important;float:none!important;display:flex!important;flex-direction:column;justify-content:center;padding:0 10px!important;}.geek-row{display:flex;justify-content:space-between;align-items:center;white-space:nowrap;height:20px;}
    .geek-label{width:110px;color:#333;font-weight:bold;}.geek-val-box{flex:1;display:flex;gap:15px;margin-left:10px;}.geek-fixed-width{display:inline-block;width:120px;}.geek-right-box{text-align:right;min-width:220px;font-weight:bold;}.c-up{color:#ff4c00;}.c-down{color:#0059fa;}.gege-up-box,.gege-down-box{margin-top:auto!important;margin-bottom:0!important;width:95%;}.gege-ratio-box{margin-top:10px;width:95%;margin-bottom:5px;}.t-row{font-size:12px;font-weight:bold;margin-bottom:2px;display:flex;justify-content:space-between;font-family:system-ui, sans-serif;}.zte-thin-bar{width:100%;height:3px;background:rgba(0,0,0,0.05);border-radius:1.5px;overflow:hidden;}.zte-thin-bar-inner{width:100%;height:100%;transform-origin:left center;transform:scaleX(0);transition:transform 0.5s ease-out;}.zte-thin-bar-inner.up{background:#ff4c00;}.zte-thin-bar-inner.down{background:#0059fa;}.gege-ratio-top{display:flex;justify-content:space-between;font-size:12px;font-weight:bold;margin-bottom:2px;}.gege-ratio-bar{width:100%;height:4px;background:#0059fa;border-radius:2px;overflow:hidden;}.gege-ratio-bar-inner{width:100%;height:100%;background:#ff4c00;transform-origin:left center;transform:scaleX(0);transition:transform 0.5s ease-out;}.zte-enhance-speed{display:flex;flex-direction:column;gap:6px;width:100%;font-family:system-ui, sans-serif;}
    .zte-bar-wrap{position:relative;width:100%;border-radius:4px;border:1px solid;font-size:13px;font-weight:bold;overflow:hidden;padding:3px 8px;display:flex;justify-content:space-between;align-items:center;z-index:1;box-sizing:border-box;}.zte-bar-wrap span{font-size:inherit;font-weight:inherit;}.zte-bar-up{color:#ff4c00;border-color:rgba(255,76,0,0.3);}.zte-bar-down{color:#0059fa;border-color:rgba(0,89,250,0.3);}.zte-bar-up::before{content:'';position:absolute;left:0;top:0;bottom:0;width:100%;z-index:-1;background:rgba(255,76,0,0.12);transform-origin:left center;transform:scaleX(var(--p-up,0));transition:transform 0.5s;}.zte-bar-down::before{content:'';position:absolute;left:0;top:0;bottom:0;width:100%;z-index:-1;background:rgba(0,89,250,0.12);transform-origin:left center;transform:scaleX(var(--p-down,0));transition:transform 0.5s;}#config-list.gege-list-container{contain:content!important;background-color:#ffffff!important;border-radius:8px!important;border:1px solid #e0e0e0!important;padding:20px 30px!important;box-shadow:0 2px 10px rgba(0,0,0,0.02)!important;margin-top:10px!important;}.gege-section{margin-bottom:10px;}
    .gege-section:last-child{margin-bottom:0;}.gege-list-container .config-title{font-size:16px!important;font-weight:bold!important;color:#333!important;margin:15px 0 10px 0!important;padding-bottom:5px!important;}.gege-list-container .gege-section:first-child .config-title{margin-top:0!important;}.gege-empty-state{color:#999!important;font-size:14px!important;padding:0 0 15px 5px!important;border-bottom:1px solid #f0f0f0!important;margin-bottom:5px!important;}.gege-list-item{content-visibility:auto;contain-intrinsic-size:auto 130px;background-color:transparent!important;border-bottom:1px solid #f0f0f0!important;padding:15px 10px!important;margin-bottom:0!important;border-radius:0!important;}
    .gege-list-item:last-child{border-bottom:none!important;}#zte-geek-board{contain:layout style;background-color:transparent!important;border-left:4px solid #0059fa!important;border-radius:0!important;padding:5px 0 5px 15px!important;margin:10px 0 15px 0!important;box-shadow:none!important;border-bottom:1px solid #f0f0f0!important;font-size:14px;display:flex;flex-direction:column;gap:6px;padding-bottom:15px!important;}#gege-global-overlay #zte-geek-board.geek-frozen-pane{position:sticky!important;top:0px!important;z-index:100!important;background-color:#f3f4f5!important;margin-top:0!important;padding-top:15px!important;box-shadow:0 10px 15px -3px rgba(0,0,0,0.05)!important;border-radius:0 0 8px 8px!important;}.gege-pin{cursor:pointer;font-size:11px;filter:grayscale(100%);opacity:0.5;transition:transform 0.2s;margin-left:2px;}
    .gege-pin.active{filter:none;opacity:1;transform:scale(1.1);}#gege-global-overlay{position:fixed;top:7.5%;right:0;bottom:0;background:#f3f4f5;z-index:9999;overflow-y:auto;padding-bottom:50px;left:0!important;border-radius:16px 16px 0 0;box-shadow:0 -5px 25px rgba(0,0,0,0.15);transition:top 0.3s ease;}@media (max-width: 768px){.geek-right-box:has(#gb-wan-zero-up),.geek-right-box:has(#gb-cur-up-vol){display:none!important}.gege-list-item{padding:12px 10px!important}.config-item-box{position:relative!important;flex-direction:column!important;padding-bottom:0!important}.config-item .info,.config-item .logo,.config-item .speed{width:100%!important;border:none!important;padding:0!important;position:static!important}.config-item .dev-intro{min-height:auto!important;justify-content:center!important;padding-right:108px!important}.config-item .logo{padding-bottom:4px!important;position:relative!important}.gege-rssi{position:absolute!important;left:25px;top:calc(50% - 29px);transform:translate(-50%,-100%);font-size:11px!important;line-height:1.2;z-index:1}.gege-online-time{white-space:nowrap}.gege-online-time::before{content:none!important}.t-row{white-space:nowrap}.config-item .info{flex-direction:column!important;margin:0 0 6px 0!important;gap:2px!important}.dev-ip{position:absolute!important;top:0!important;right:0!important;font-size:11px!important;background:#e0e8f5;color:#0059fa!important;padding:2px 6px!important;border-radius:4px;font-weight:bold;line-height:1.2;z-index:20;width:auto!important;display:flex!important;flex-direction:column;align-items:flex-end}.dev-number{width:auto!important;margin:0!important;font-size:11px!important}.gege-via{display:block!important;font-size:10px!important;line-height:1.3!important;max-width:92px;overflow:hidden;text-overflow:ellipsis}.gege-ratio-box{width:100%!important;margin-top:2px!important;margin-bottom:0!important}.gege-down-box{width:100%!important;margin-top:2px!important}#zte-geek-board{padding:8px!important;gap:0!important;font-size:11.5px!important}.geek-row{height:auto!important;flex-wrap:wrap!important;margin-bottom:4px!important;justify-content:flex-start!important;gap:2px 6px!important;line-height:1.3!important}.geek-label{width:auto!important;min-width:60px!important;font-size:11.5px!important;flex:0 0 auto!important}.geek-val-box{width:auto!important;flex:1 1 0%!important;display:flex!important;flex-wrap:wrap!important;margin-left:0!important;gap:2px 6px!important}.geek-fixed-width{width:auto!important}.geek-right-box{width:100%!important;flex:0 0 100%!important;text-align:left!important;font-size:11.5px!important;margin-top:2px!important;margin-left:0!important}.gege-list-container{padding:8px!important}.zte-enhance-speed{gap:4px!important}}#zte-geek-board{position:relative!important;overflow:visible!important;}#gege-speed-chart{position:absolute;z-index:25;box-sizing:border-box;cursor:move;user-select:none;touch-action:none;container-type:inline-size;left:max(520px,52%);top:2px;width:clamp(320px,30%,650px);height:112px;}@media (max-width:768px){#gege-speed-chart{left:10px;top:2px;width:clamp(180px,calc(100% - 20px),320px);height:96px}}@media (max-width:768px){.geek-val-box>span:has(#gb-wan-up-bps),.geek-right-box:has(#gb-wan-up-bps),#gb-pwan-bps-container,.geek-right-box:has(#gb-wc-pu){display:none!important}.geek-val-box>span:has(#gb-wan-up-vol),.geek-val-box>span:has(#gb-ratio-display){flex-basis:100%;margin-left:0!important}.geek-label{min-width:88px!important}.config-item .dev-intro .gege-up-box{width:auto!important;margin-right:-108px!important}.gege-up-box .t-row>span{white-space:nowrap}}#gege-speed-chart canvas{display:block;width:100%;height:100%;}.gege-chart-head,.gege-chart-foot{position:absolute;left:clamp(28px,8%,36px);right:8px;display:flex;align-items:center;pointer-events:none;font:bold clamp(9px,2.1cqw,11px) system-ui,sans-serif;white-space:nowrap;overflow:hidden;}.gege-chart-head{top:2px;color:#111;gap:8px;}.gege-chart-head [data-gc="range"]{color:#666;font-weight:normal;overflow:hidden;text-overflow:ellipsis;margin-left:auto;}.gege-chart-foot{bottom:4px;justify-content:flex-start;gap:clamp(3px,1.1cqw,12px);}.gege-chart-foot span{min-width:0;overflow:hidden;text-overflow:ellipsis;}.gc-up{color:#ff4c00;flex:0 1 auto;}.gc-down{color:#0b5;flex:0 1 auto;}.gc-extra{color:#666;text-align:right;margin-left:auto;flex:1 1 0;min-width:0;}#gege-speed-chart .gege-chart-resize{position:absolute;right:-4px;bottom:-4px;width:13px;height:13px;border-right:3px solid #0059fa;border-bottom:3px solid #0059fa;cursor:nwse-resize;border-radius:2px;}@keyframes gege-glow0{0%{opacity:0}12%{opacity:1}100%{opacity:0}}@keyframes gege-glow1{0%{opacity:0}12%{opacity:1}100%{opacity:0}}.gege-dev-new{position:relative}.gege-dev-new::after{content:'';position:absolute;inset:0;pointer-events:none;border-left:3px solid #18a058;background:linear-gradient(90deg,rgba(24,160,88,.15),rgba(24,160,88,.03) 55%,transparent);opacity:0;animation:gege-glow0 2.6s ease-out}#zte-geek-board::after{content:'';position:absolute;left:-4px;top:0;right:0;bottom:0;pointer-events:none;opacity:0}#zte-geek-board.gb-in::after{background:linear-gradient(90deg,#18a058 0,#18a058 4px,rgba(24,160,88,.18) 4px,rgba(0,198,255,.06) 45%,transparent 100%)}#zte-geek-board.gb-out::after{background:linear-gradient(90deg,#ff9800 0,#ff9800 4px,rgba(255,152,0,.18) 4px,rgba(255,76,0,.05) 45%,transparent 100%)}#zte-geek-board.gb-f0::after{animation:gege-glow0 1.4s ease-out}#zte-geek-board.gb-f1::after{animation:gege-glow1 1.4s ease-out}
    `;
  (document.head || document.documentElement).appendChild(st); // document-start 时 head 往往还不存在
  window.gegeRenderedMacs = new Set();
  const _rIfc = new Set();
  let gTD = p => { const v = _w.document.querySelector('#app')?.__vue__; if (!v?.$getData) return; gTD = v.$getData.bind(v); return gTD(p); };
  function fCH() {
    return Promise.resolve(gTD({modules:"wifiAdvCfg"})).then(d => {
      if (!d?.wifiAdvCfg?.wifiChannelCurrent || !d.wifiAdvCfg.wifiChannelCurrent_5g) return;
      S.RSSI频率修正 = 20 * Math.log10((5000 + 5 * +(d.wifiAdvCfg.wifiChannelCurrent_5g||44)) / (2407 + 5 * +(d.wifiAdvCfg.wifiChannelCurrent||10)));
      S.is5G_149 = +d.wifiAdvCfg.wifiChannelCurrent_5g > 148;
      CONFIG.portMap['5G'] = S.is5G_149 ? '5.8G' : '5.2G';
    }).catch(e => console.warn("[哥哥科技] 无线信道彩蛋探测异常:", e));
  }
async function rSD(wantWan = !0, wantLan = !0) {
    if (window.__gIsF || !wantWan && !wantLan) return;
    window.__gIsF = !0;
    try {
      const d = (await gTD({modules:wantWan?(wantLan?"wanStatus,deviceList":"wanStatus"):"deviceList",timerRefresh:1})) || {}; // 没登录、官方接口还没就绪时也照常画面板，数据按 0
      const now = performance.now(), wanValid = !!d.wanStatus, lanValid = Array.isArray(d.deviceList);
      let cWU = S.wInstUp, cWD = S.wInstDn, cSU = 0, cSD = 0, cI = Object.create(null);
      if (wanValid) {
        cWU = (+d.wanStatus.wanUpSpeed || 0) * 8192;
        cWD = (+d.wanStatus.wanDownSpeed || 0) * 8192;
        记总速率图(cWU, cWD);
      }
      if (lanValid) for (let n = 0; n < d.deviceList.length; n++) for (let z = 0, a; z < 2; z++) {
        a = z ? d.deviceList[n].guestList : d.deviceList[n].onlineList;
        if (!a) continue;
        for (let j = 0; j < a.length; j++) if (a[j].mac) {
          const u = (+a[j].upSpeed || 0) * 8192, dn = (+a[j].downSpeed || 0) * 8192;
          cI[nM(a[j].mac)] = {
            upRate: u, dnRate: dn, iface: a[j].connectType || "",
            onSec: +a[j].connectTime || 0, name: a[j].hostname || "未知设备", ip: a[j].ip || "",
            rssi: +a[j].rssi || 0, rate: +a[j].deviceRate || 0, vendor: a[j].manufacturer || ""
          };
          cSU += u; cSD += dn;
        }
      }
            if (lanValid) S.lastCI = cI;
      else {
        cI = S.lastCI || Object.create(null);
        for (const k in cI) { cSU += cI[k].upRate || 0; cSD += cI[k].dnRate || 0; }
      }
      const ol = S.ol && S.ol.parentNode ? S.ol : (S.ol = document.getElementById('gege-global-overlay'));
      let cN = 0, iD = lanValid && window.gegeForceUIRedraw;
      for (const m in cI) { cN++; if (lanValid && !iD && !window.gegeRenderedMacs.has(m)) iD = !0; }
      if (lanValid && cN !== window.gegeRenderedMacs.size) iD = !0;
      if (iD) for (const m in S.cls) if (!cI[m]) {
        const cS = S.cls[m]; let ms = now - cS.lUT;
                  if (ms > CONFIG.lanRefreshInterval * 1000) ms = CONFIG.lanRefreshInterval * 1000;
          cS.intUp += cS.upR * ms * 0.0005;
          cS.intDn += cS.dnR * ms * 0.0005;
          cS.upR = cS.dnR = 0;
      }
      if (ol && ol.style.display === 'block' && (iD || (cN > 0 && !ol.firstChild))) {
        bVD(ol, cI); window.gegeRenderedMacs.clear(); for (const m in cI) window.gegeRenderedMacs.add(m); window.gegeForceUIRedraw = !1;
      }
      const gDt = S.lt ? (now - S.lt) * 0.001 : 0;
      if (wanValid && !S.wLT) S.wLT = now;
      else if (wanValid && (cWU !== S.wInstUp || cWD !== S.wInstDn)) {
        const wDt = now - S.wLT;
        if (S.wInstUp > 0) { S.wTotUp += (S.wInstUp + cWU) * wDt * 0.0005; }
        else if (cWU > 0) { S.wTotUp += cWU * 0.5 * CONFIG.wanRefreshInterval; S.wZEU += cWU * 0.5 * CONFIG.wanRefreshInterval; S.wZEUC++; }
        if (S.wInstDn > 0) { S.wTotDn += (S.wInstDn + cWD) * wDt * 0.0005; }
        else if (cWD > 0) { S.wTotDn += cWD * 0.5 * CONFIG.wanRefreshInterval; S.wZED += cWD * 0.5 * CONFIG.wanRefreshInterval; S.wZEDC++; }
        S.wLT = now;
      }
      if (_rIfc.size) _rIfc.clear();
      for (const m in cI) {
        const cC = cI[m];
        let cS = S.cls[m];
        if (!cS) cS = S.cls[m] = {
          upR: cC.upRate, dnR: cC.dnRate, lUT: now, aR: 0,
          intUp: _saved?.devices?.[m]?.integral_up || 0, intDn: _saved?.devices?.[m]?.integral_down || 0,
          onS: cC.onSec, lOS: cC.onSec, name: _saved?.devices?.[m]?.name || cC.name || m, ip: cC.ip || '',
          hU: new Float64Array(128), hD: new Float64Array(128), hIdx: 0, ifc: cC.iface
        };
        else {
          if (cS.ifc !== cC.iface) {
            if (CONFIG.盲漫游 !== 0) cS.aR = CONFIG.盲漫游 === 1 ? 2 : 1;
            cS.ifc = cC.iface;
          } else if (cS.aR > 0) cS.aR--;
          if (cS.aR === 2 || cS.aR === 1 && cC.upRate > CONFIG.宽带最大外网上行速率 * 0.6 || cC.upRate > 6e8) { cSU -= cC.upRate; cC.upRate = 1; }
          if (cS.aR === 2 || cS.aR === 1 && cC.dnRate > CONFIG.宽带最大外网下行速率 * 0.6 || cC.dnRate > 24e8) { cSD -= cC.dnRate; cC.dnRate = 1; }
          if (cS.aR === 0 && (cC.upRate !== cS.upR || cC.dnRate !== cS.dnR)) _rIfc.add(cC.iface);
          if (cS.lOS !== cC.onSec) { cS.onS = cC.onSec; cS.lOS = cC.onSec; }
          else cS.onS = (cS.onS || cC.onSec || 0) + gDt;
        }
        if (cC.name && cC.name !== '未知设备') cS.name = cC.name; if (cC.ip) cS.ip = cC.ip;
      }
      for (const m in cI) {
        const cC = cI[m];
        const cS = S.cls[m];
        if (cC.upRate !== cS.upR || cC.dnRate !== cS.dnR || _rIfc.size && cS.aR === 0 && _rIfc.has(cC.iface)) {
          const ms = now - cS.lUT;
          if (cS.upR > 0) {
          cS.intUp += (cS.upR + cC.upRate) * ms * 0.0005; }
          else if (cC.upRate > 0) {
            cS.intUp += cC.upRate * CONFIG.lanRefreshInterval * 0.5; cS.zEU = (cS.zEU || 0) + cC.upRate * CONFIG.lanRefreshInterval * 0.5; cS.zUC = (cS.zUC || 0) + 1; }
          if (cS.dnR > 0) { cS.intDn += (cS.dnR + cC.dnRate) * ms * 0.0005; }
          else if (cC.dnRate > 0) { cS.intDn += cC.dnRate * CONFIG.lanRefreshInterval * 0.5; cS.zED = (cS.zED || 0) + cC.dnRate * CONFIG.lanRefreshInterval * 0.5; cS.zDC = (cS.zDC || 0) + 1; }
          cS.upR = cC.upRate; cS.dnR = cC.dnRate; cS.lUT = now;
        }
      }
      S.lt = now;
      if (wanValid) { S.wInstUp = cWU; S.wInstDn = cWD; }
      rUI(cWU, cWD, cSU, cSD, cI, wanValid);
    } catch (e) {
      console.error("[哥哥科技/Tenda] 周期采样中断:", e);
    } finally {
      window.__gIsF = !1;
    }
  }

  async function gegePollLoop() {
    if (!window.gegeBActivated) return;
    const now = performance.now(), w = now + 1 >= S.wDue, l = now + 1 >= S.lDue;
    if (w) do S.wDue += CONFIG.wanRefreshInterval * 1000; while (S.wDue <= now);
    if (l) do S.lDue += CONFIG.lanRefreshInterval * 1000; while (S.lDue <= now);
    if (w || l) await rSD(w, l);
    window.gegeMasterTimer = setTimeout(gegePollLoop, Math.max(1, Math.min(S.wDue, S.lDue) - performance.now()));
  }
  function gegeStartPoll() {
    clearTimeout(window.gegeMasterTimer);
    const now = performance.now();
    S.wDue = now + CONFIG.wanRefreshInterval * 1000;
    S.lDue = now + CONFIG.lanRefreshInterval * 1000;
    window.gegeMasterTimer = setTimeout(gegePollLoop, Math.max(1, Math.min(S.wDue, S.lDue) - now));
    }

  function buildCSV() {
    const csvRow = a => a.map(v => `"${(typeof v === 'string' && /^(?:\s*[=+\-@＝＋－＠]|[\t\r\n])/.test(v) ? "'" + v : String(v ?? '')).replaceAll('"', '""')}"`).join(','); // RFC 4180 加引号 + 防公式注入
    const csvRowT = a => a.map(v => `"${String(v ?? '').replaceAll('"', '""')}"`).join(','); // 仅限脚本自带可信常量
    return ((sp, now, start) => '\uFEFF' + [
      csvRow([`哥哥科技 硬路由 NPU 增强系列：专用组件 ${版本号} 生成`]),
      csvRow([`统计周期：${new Date(start + CONFIG.时区补偿).toISOString().replace('T', ' ').slice(0, 19)} 至 ${new Date(now + CONFIG.时区补偿).toISOString().replace('T', ' ').slice(0, 19)} (UTC${CONFIG.时区补偿 > 0 ? '+' : ''}${CONFIG.时区补偿 / 3600000})${CONFIG.readSaveData === 1 ? ' （含本地历史读档）' : ''}`]),
      csvRowT(['--- [全局统计] ---']),
      csvRow(['WAN总上传(bit)','WAN总下载(b)','高精全局上行(b)','高精全局下行(b)','LAN积分总上行(b)','LAN积分总下行(b)','本次在线总上行(b)','本次在线总下行(b)']),
      csvRow([Math.round(sp.global?.wan_up||0),Math.round(sp.global?.wan_down||0),Math.round(sp.global?.lan_high_up||0),Math.round(sp.global?.lan_high_down||0),Math.round(sp.global?.lan_integral_up||0),Math.round(sp.global?.lan_integral_down||0),Math.round(sp.global?.lan_off_up||0),Math.round(sp.global?.lan_off_down||0)]),
      '',
      csvRowT(['--- [设备明细] ---']),
      csvRow(['设备名称','MAC地址','IP地址','状态/接口','高精上行','高精下行','积分上行','积分下行','官方上行','官方下行']),
      ...Object.entries(sp.devices || {}).map(d => csvRow([d[1].name,d[0],d[1].ip,d[1].status,Math.round(d[1].up||0),Math.round(d[1].down||0),Math.round(d[1].integral_up||0),Math.round(d[1].integral_down||0),Math.round(d[1].raw_up||0),Math.round(d[1].raw_down||0)])),
        '',
      csvRow(['Bro-Stat@哥哥科技 https://space.bilibili.com/501430041']),
      csvRow(['项目主页: https://github.com/ucxn/Bro-Stat']),
      csvRow(['脚本下载: https://scriptcat.org/users/203510'])
    ].join('\r\n'))(
      S.cSnap || {},
      S.cSnap?.timestamp || Date.now(),
      (CONFIG.readSaveData !== 0 && typeof GM_getValue !== 'undefined' ? GM_getValue('gege_reset_ms', null) : null) || performance.timeOrigin || Date.now()
    );
  }
function doSettle(nowMs) {
    S._RST = !0; // 防重入锁
    const csv = buildCSV();
    Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8;'})), download: `哥哥科技_路由器统计数据导出_${new Date(nowMs + CONFIG.时区补偿).toISOString().slice(2, 19).replace(/[-:]/g, '').replace('T', '_')}_${nowMs}.csv` }).click(); // 文件
    const w = window.open('about:blank', '_blank');
    if (w) { w.document.write(`<!DOCTYPE html><html><head><title>流量结算备份</title></head><body style="background:#f3f4f5;font-family:system-ui,sans-serif;padding:40px 20px;color:#333;"><div style="background:#fff;padding:30px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.05);max-width:850px;margin:0 auto;"><h2 style="color:#0059fa;margin-top:0;border-bottom:2px solid #f0f0f0;padding-bottom:15px;">本次数据结算周期已结束</h2><p style="font-size:14px;line-height:1.7;color:#555;"><b>哥哥科技提示您：</b>请点击下方下载按钮将 CSV 报表保存到本地。<br>若下载失败，请点击复制按钮，新建文本文档粘贴后将拓展名改为 .csv 即可。</p><button id="dl-btn" style="background:#0059fa;color:#fff;border:none;padding:12px 24px;border-radius:6px;font-weight:bold;cursor:pointer;margin-right:10px;">📥 再次下载 CSV</button><button id="cp-btn" style="background:#4caf50;color:#fff;border:none;padding:12px 24px;border-radius:6px;font-weight:bold;cursor:pointer;">📋 一键复制内容</button><div style="background:#282c34;color:#abb2bf;padding:15px;border-radius:8px;overflow-x:auto;margin-top:20px;"><pre id="csv-data" style="margin:0;font-size:13px;line-height:1.5;"></pre></div></div><script>document.getElementById('dl-btn').onclick=function(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([document.getElementById('csv-data').textContent],{type:'text/csv;charset=utf-8;'}));a.download='哥哥科技_路由器统计数据补下_${nowMs}.csv';a.click();};document.getElementById('cp-btn').onclick=function(){let t=document.createElement('textarea');t.value=document.getElementById('csv-data').textContent;document.body.appendChild(t);t.select();try{document.execCommand('copy');alert('复制成功！');}catch(e){alert('复制失败，请手动全选复制');}document.body.removeChild(t);};</script></body></html>`); w.document.getElementById('csv-data').textContent = csv; }
    GM_setValue('gege_reset_ms', nowMs);
    document.getElementById('gb-w-bnr')?.remove(); // 预警横幅
    S.calcTime(Math.max(nowMs, S.Force_MS - CONFIG.自动导出 * 60000 + 1000) + CONFIG.时区补偿); // 瞬间算出下月/下周新线
    window.gegeForceUIRedraw = !0; // 重绘 UI
    setTimeout(() => { S._RST = !1; }, 2000); // 解开安全锁
    GM_setValue('ha_snapshot', { timestamp: nowMs, global: {}, devices: {} }); _saved = null; S.cSnap = null;
    S.wTotUp = S.wTotDn  = S.lwTU = S.lwTD = 0; // 内存原地清零
    for (const k in S.cls) { const s = S.cls[k]; s.intUp = s.intDn = s.zEU = s.zED = s.zUC = s.zDC = 0; s.hU.fill(0); s.hD.fill(0); } // 内存原地清零底表
  }

const _spB = Array.from({ length: 64 }, () => 0);
      function getSpark(ringArr, headIdx, maxVal) {
        const k = 7 / maxVal, b = headIdx - 63;
        for (let i = 0, v; i < 64; i++) _spB[i] = (v = ringArr[(b + i) & 127]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1);
        return String.fromCharCode.apply(null, _spB);
      }

      let wu = '', wa;
function 记总速率图(u, d) {
        u = u || 0; d = d || 0;
        if (!(S.总图点数 & 8191) && S.总图点数 && CONFIG.WAN速率序列自动导出) { wa ||= document.createElement('a'); const t = Date.now(); wu && URL.revokeObjectURL(wu); wa.href = wu = URL.createObjectURL(new Blob([`\uFEFF时间戳毫秒,${t}\n采样间隔秒,${window.gegeBActivated ? CONFIG.wanRefreshInterval : 3}\n上行bit/s,${S.总上行图.join()}\n下行bit/s,${S.总下行图.join()}`], {type: 'text/csv;charset=utf-8;'})); wa.download = `哥哥科技_WAN速率序列_${t}.csv`; wa.click(); }
        S.总上行图[S.总图点数 & 8191] = u; S.总下行图[S.总图点数 & 8191] = d; S.总图点数++;
        if (u > S.wMaxU) S.wMaxU = u; if (d > S.wMaxD) S.wMaxD = d;
        if (u > 0 && u < S.wMinU) S.wMinU = u; if (d > 0 && d < S.wMinD) S.wMinD = d;
      }
      function 初始化总速率图(bd) {
        let box = bd._chart;
        if (box) return box;
        box = document.createElement('div'); box.id = 'gege-speed-chart';
        box.innerHTML = '<canvas></canvas><div class="gege-chart-head"><b data-gc="meta"></b><span data-gc="range"></span></div><div class="gege-chart-foot"><span class="gc-up" data-gc="up"></span><span class="gc-down" data-gc="down"></span><span class="gc-extra" data-gc="extra"></span></div><div class="gege-chart-resize" title="缩放"></div>';
        bd.appendChild(box); bd._chart = box;
        box._cv = box.querySelector('canvas'); box._cx = box._cv.getContext('2d');
        box._gcMeta = _tN(box.querySelector('[data-gc="meta"]')); box._gcRange = box.querySelector('[data-gc="range"]'); box._gcRangeT = _tN(box._gcRange); box._gcUp = _tN(box.querySelector('[data-gc="up"]')); box._gcDown = _tN(box.querySelector('[data-gc="down"]')); box._gcExtra = _tN(box.querySelector('[data-gc="extra"]'));
        const 起手 = (e, 模式) => { e.preventDefault(); S.图表拖 = { 模式, x: e.clientX, y: e.clientY, l: box.offsetLeft, t: box.offsetTop, w: box.offsetWidth, h: box.offsetHeight }; box.setPointerCapture?.(e.pointerId); };
        box.addEventListener('pointerdown', e => { if (!e.target.classList.contains('gege-chart-resize')) 起手(e, '拖'); });
        box.querySelector('.gege-chart-resize').addEventListener('pointerdown', e => 起手(e, '缩'));
        box.addEventListener('pointermove', e => {
          const g = S.图表拖; if (!g) return;
          if (g.模式 === '拖') { box.style.left = (g.l + e.clientX - g.x) + 'px'; box.style.top = (g.t + e.clientY - g.y) + 'px'; }
          else { box.style.width = Math.max(260, g.w + e.clientX - g.x) + 'px'; box.style.height = Math.max(88, g.h + e.clientY - g.y) + 'px';
            if (!S.图表待画) { S.图表待画 = 1; requestAnimationFrame(() => { S.图表待画 = 0; 画总速率图(bd); }); } }
        });
        box.addEventListener('pointerup', () => S.图表拖 = null); box.addEventListener('pointercancel', () => S.图表拖 = null); box.addEventListener('lostpointercapture', () => S.图表拖 = null);
        return box;
      }
      let _gcVal = new Float64Array(4096), _gcIdx = new Int32Array(4096);
      const DASH_4 = [4, 4], DASH_0 = [];
      function 画总速率图(bd) {
        const box = 初始化总速率图(bd), W = box.clientWidth | 0, H = box.clientHeight | 0, R = window.devicePixelRatio || 1;
        if (W < 40 || H < 40) return;
        const gw = W - 42, n = Math.min(S.总图点数, 8000), bins = Math.max(1, Math.min(n, gw));
        box._gcMeta.nodeValue = `采样:${window.gegeBActivated ? CONFIG.wanRefreshInterval : 3}s  点:${S.总图点数}`;
        if (box._mu !== S.wMaxU || box._md !== S.wMaxD || box._nu !== S.wMinU || box._nd !== S.wMinD) {
          box._mu = S.wMaxU; box._md = S.wMaxD; box._nu = S.wMinU; box._nd = S.wMinD;
          box._gcRangeT.nodeValue = box._gcRange.title = `峰↑${fBy(S.wMaxU)} ↓${fBy(S.wMaxD)}  谷↑${S.wMinU < Infinity ? fBy(S.wMinU) : '--'} ↓${S.wMinD < Infinity ? fBy(S.wMinD) : '--'}`;
        }
        box._gcUp.nodeValue = `发 ${n ? fBy(S.总上行图[(S.总图点数 - 1) & 8191]) : fBy(0)}`;
        box._gcDown.nodeValue = `收 ${n ? fBy(S.总下行图[(S.总图点数 - 1) & 8191]) : fBy(0)}`;
        if (box._cv.width !== (W * R | 0) || box._cv.height !== (H * R | 0)) { box._cv.width = W * R | 0; box._cv.height = H * R | 0; box._cv.style.width = '100%'; box._cv.style.height = '100%'; }
        else if (box._lp >= 0 && n > bins && S.总图点数 - box._lp < n / bins) return;
        box._lp = S.总图点数;
        const x = box._cx; x.setTransform(R,0,0,R,0,0); x.clearRect(0,0,W,H);
        const st = S.总图点数 - n; let ym = 1, su = 0, sd = 0;
        if (n > bins) {
          if (_gcVal.length < (bins << 2)) { _gcVal = new Float64Array(bins << 2); _gcIdx = new Int32Array(bins << 2); }
          const sp = n / bins + 1e-9;
          let a = 0;
          for (let q = 0; q < bins; q++) {
            let z = (q + 1) * sp | 0; if (z <= a) z = a + 1;
            let mnu = S.总上行图[(st + a) & 8191], mxu = mnu, miu = a, mau = a, mnd = S.总下行图[(st + a) & 8191], mxd = mnd, mid = a, mad = a;
            su += mnu; sd += mnd;
            for (let k = a + 1; k < z; k++) {
              const u = S.总上行图[(st + k) & 8191], d = S.总下行图[(st + k) & 8191];
              su += u; sd += d;
              if (u < mnu) { mnu = u; miu = k; } else if (u > mxu) { mxu = u; mau = k; }
              if (d < mnd) { mnd = d; mid = k; } else if (d > mxd) { mxd = d; mad = k; }
            }
            if (mxu > ym) ym = mxu; if (mxd > ym) ym = mxd;
            _gcVal[q << 2] = mnu; _gcVal[(q << 2) + 1] = mxu; _gcVal[(q << 2) + 2] = mnd; _gcVal[(q << 2) + 3] = mxd;
            _gcIdx[q << 2] = miu; _gcIdx[(q << 2) + 1] = mau; _gcIdx[(q << 2) + 2] = mid; _gcIdx[(q << 2) + 3] = mad;
            a = z;
          }
        } else {
          for (let k = 0; k < n; k++) { const u = S.总上行图[(st + k) & 8191], d = S.总下行图[(st + k) & 8191]; if (u > ym) ym = u; if (d > ym) ym = d; su += u; sd += d; }
        }
        x.fillStyle = 'rgba(255,255,255,.58)'; x.strokeStyle = 'rgba(0,89,250,.88)'; x.lineWidth = 1.5; x.beginPath(); x.roundRect ? x.roundRect(.5,.5,W-1,H-1,8) : x.rect(.5,.5,W-1,H-1); x.fill(); x.stroke();
        x.setLineDash(DASH_4); x.strokeStyle = 'rgba(0,89,250,.45)'; x.lineWidth = 1;
        x.beginPath();
        for (let i = 5; i--; ) { x.moveTo(34, 20 + (H - 45) * i * .25); x.lineTo(W - 8, 20 + (H - 45) * i * .25); }
        for (let i = 7; i--; ) { x.moveTo(34 + gw * i / 6, 20); x.lineTo(34 + gw * i / 6, H - 25); }
        x.stroke();
        x.setLineDash(DASH_0);
        box._gcExtra.nodeValue = `均↑${fBy(n ? (n === 8000 ? su * .000125 : su / n) : 0)} ↓${fBy(n ? (n === 8000 ? sd * .000125 : sd / n) : 0)}`;
        if (!n) return;
        const sx = n > 1 ? gw / (n - 1) : 0, x0 = n > 1 ? 34 : 34 + gw, ky = (H - 45) / ym, yb = H - 25;
        x.lineWidth = 2.4;
        if (n > bins) {
          for (let line = 0; line < 2; line++) {
            x.strokeStyle = line ? '#006400' : '#ff1b00'; x.beginPath();
            for (let q = 0; q < bins; q++) {
              const mi = _gcIdx[(q << 2) + (line << 1)], ma = _gcIdx[(q << 2) + (line << 1) + 1];
              if (mi <= ma) { q ? x.lineTo(x0 + sx * mi, yb - _gcVal[(q << 2) + (line << 1)] * ky) : x.moveTo(x0 + sx * mi, yb - _gcVal[(q << 2) + (line << 1)] * ky); if (ma !== mi) x.lineTo(x0 + sx * ma, yb - _gcVal[(q << 2) + (line << 1) + 1] * ky); }
              else { q ? x.lineTo(x0 + sx * ma, yb - _gcVal[(q << 2) + (line << 1) + 1] * ky) : x.moveTo(x0 + sx * ma, yb - _gcVal[(q << 2) + (line << 1) + 1] * ky); x.lineTo(x0 + sx * mi, yb - _gcVal[(q << 2) + (line << 1)] * ky); }
            }
            x.stroke();
          }
        } else {
          for (let line = 0; line < 2; line++) {
            x.strokeStyle = line ? '#006400' : '#ff1b00'; x.beginPath();
            for (let k = 0; k < n; k++) k ? x.lineTo(x0 + sx * k, yb - (line ? S.总下行图 : S.总上行图)[(st + k) & 8191] * ky) : x.moveTo(x0 + sx * k, yb - (line ? S.总下行图 : S.总上行图)[(st + k) & 8191] * ky);
            x.stroke();
          }
        }
      }
      const _P_2500 = `<svg viewBox="0 0 100 100" width="45" height="45"><rect x="15" y="15" width="70" height="65" rx="5" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4"/><path d="M 25,25 L 75,25 L 75,60 L 60,60 L 60,75 L 40,75 L 40,60 L 25,60 Z" fill="#263238"/><g fill="#ffca28"><rect x="30" y="25" width="2.5" height="18"/><rect x="35" y="25" width="2.5" height="18"/><rect x="40" y="25" width="2.5" height="18"/><rect x="45" y="25" width="2.5" height="18"/><rect x="52.5" y="25" width="2.5" height="18"/><rect x="57.5" y="25" width="2.5" height="18"/><rect x="62.5" y="25" width="2.5" height="18"/><rect x="67.5" y="25" width="2.5" height="18"/></g><circle cx="21" cy="73" r="3.5" fill="#4caf50"/><circle cx="79" cy="73" r="3.5" fill="#ffb300"/></svg>`,
        _mkPS = c => `<svg viewBox="0 0 100 100" width="45" height="45" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(180 50 50)"><path d="M18 82V36Q18 32 22 32H28V24Q28 20 32 20H38V14Q38 10 42 10H58Q62 10 62 14V20H68Q72 20 72 24V32H78Q82 32 82 36V82Q82 86 78 86H22Q18 86 18 82Z" fill="${c}" fill-opacity=".10" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><g stroke="${c}" stroke-width="3.2" stroke-linecap="round"><path d="M31 54V76"/><path d="M36.5 54V76"/><path d="M42 54V76"/><path d="M47.5 54V76"/><path d="M53 54V76"/><path d="M58.5 54V76"/><path d="M64 54V76"/><path d="M69.5 54V76"/></g></g></svg>`,
        _P_1000 = _mkPS('#4CAF50'), _P_100 = _mkPS('#5394CC'), _P_10 = _mkPS('#E7B05C');
      const gPSvg = rate => rate === 1000 ? _P_1000 : rate === 100 ? _P_100 : rate === 10 ? _P_10 : _P_2500;
      const gWSvg = r => {
        const c = r > -24 ? '#4caf50' : r > -35 ? '#9c27b0' : '#0059fa';
    if (r > -41) return `<svg viewBox="0 0 100 100" width="45" height="45"><path d="M 50,85 L 10,35 A 65,65 0 0,1 90,35 Z" fill="${c}"/></svg>`;
    if (r > -46) return `<svg viewBox="0 0 100 100" width="45" height="45"><path d="M 50,85 L 10,35 A 65,65 0 0,1 90,35 Z" fill="#e0e0e0"/><path d="M 50,85 L 18,45 A 50,50 0 0,1 82,45 Z" fill="${c}"/></svg>`;
    if (r > -50) return `<svg viewBox="0 0 100 100" width="45" height="45"><path d="M 50,85 L 10,35 A 65,65 0 0,1 90,35 Z" fill="#e0e0e0"/><path d="M 50,85 L 23,51 A 43,43 0 0,1 77,51 Z" fill="${c}"/></svg>`;
    if (r > -56) return `<svg viewBox="0 0 100 100" width="45" height="45"><circle cx="50" cy="80" r="9" fill="${c}"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`;
    if (r > -61) return `<svg viewBox="0 0 100 100" width="45" height="45"><circle cx="50" cy="80" r="9" fill="${c}"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></svg>`;
    if (r > -68) return `<svg viewBox="0 0 100 100" width="45" height="45"><circle cx="50" cy="80" r="9" fill="${c}"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></svg>`;
    if (r > -71) return `<svg viewBox="0 0 100 100" width="45" height="45"><circle cx="50" cy="80" r="7" fill="none" stroke="#ff9800" stroke-width="5"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></svg>`;
    if (r > -75) return `<svg viewBox="0 0 100 100" width="45" height="45"><g transform="translate(-15, 0)"><circle cx="50" cy="80" r="7" fill="none" stroke="#ffb300" stroke-width="5"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></g><text x="70" y="86" fill="#ffb300" font-weight="900" font-size="48" font-family="sans-serif">!</text></svg>`;
    if (r > -78) return `<svg viewBox="0 0 100 100" width="45" height="45"><g transform="translate(-15, 0)"><circle cx="50" cy="80" r="7" fill="none" stroke="#ff4c00" stroke-width="5"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></g><text x="70" y="86" fill="#ff4c00" font-weight="900" font-size="48" font-family="sans-serif">!</text></svg>`;
    if (r > -85) return `<svg viewBox="0 0 100 100" width="45" height="45"><g transform="translate(-15, 0)"><circle cx="50" cy="80" r="7" fill="none" stroke="#ff4c00" stroke-width="5"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#e0e0e0" stroke-width="7" stroke-linecap="round"/></g><text x="65" y="86" fill="#ff4c00" font-weight="900" font-size="44" font-family="sans-serif">?</text></svg>`;
    return `<svg viewBox="0 0 100 100" width="45" height="45"><g transform="translate(-15, 0)"><circle cx="50" cy="80" r="7" fill="none" stroke="#ff4c00" stroke-width="5"/><path d="M 30,58 A 28,28 0 0,1 70,58" fill="none" stroke="#ff4c00" stroke-width="7" stroke-linecap="round" opacity="0.3"/><path d="M 12,38 A 54,54 0 0,1 88,38" fill="none" stroke="#ff4c00" stroke-width="7" stroke-linecap="round" opacity="0.3"/></g><text x="65" y="80" fill="#ff4c00" font-weight="900" font-size="35" font-family="sans-serif">✖</text></svg>`;
      };

  function rUI(wU, wD, sU, sD, cI, wanTick) {
    let LUp = 0, LDn = 0;
    for (const k in S.cls) {
      LUp += S.cls[k].intUp || 0;
      LDn += S.cls[k].intDn || 0;
    }
    if (!S.cSnap || S.rTick === 0) {
      S.cSnap = {
        timestamp: Date.now(),
        global: {
          wan_up: S.wTotUp,
          wan_down: S.wTotDn,
          lan_integral_up: LUp,
          lan_integral_down: LDn,
          lan_high_up: LUp,
          lan_high_down: LDn
        },
        devices: {}
      };
      for (const k in S.cls) {
        const s = S.cls[k], cC = cI[k];
        S.cSnap.devices[k] = {
          up: s.intUp || 0,
          down: s.intDn || 0,
          integral_up: s.intUp || 0,
          integral_down: s.intDn || 0,
          status: cC ? (CONFIG.portMap[cC.iface] || cC.iface || "未知接口") : "off",
          name: cC?.name || s.name || k,
          ip: s.ip,
          raw_up: 0,
          raw_down: 0
        };
      }
    }
    if (wanTick) {
      S.rTick = (S.rTick + 1) & 3;
      if (S.rTick === 1 || !S.cRT) {
        for (const k in S.cls) {
          const s = S.cls[k], cC = cI[k];
          s.hIdx = (s.hIdx + 1) & 127;
          s.hU[s.hIdx] = cC ? cC.upRate : 0;
          s.hD[s.hIdx] = cC ? cC.dnRate : 0;
      /* ⚠️ 需要使用 HA 快速上线下线报告的用户，请删除该注释以启用该功能。
      try {
        if (S.cSnap) {
          if (CONFIG.盲漫游 === 1) {
            if (cC) {
              if (s.haOff === 0 || (s.haOff === undefined && !S.cSnap.devices?.[k])) {
                GM_setValue('ha_presence', { timestamp: Date.now(), devices: { [k]: { name: cC.name || s.name || k, status: "上线" } } });
                s.haOff = undefined;
              } else if (s.haOff > 0) s.haOff = undefined;
            } else if (s.haOff > 0) {
              if (Date.now() >= s.haOff) {
                GM_setValue('ha_presence', { timestamp: Date.now(), devices: { [k]: { name: s.name || k, status: "下线" } } });
                s.haOff = 0;
              }
            } else if (s.haOff === undefined) {
              GM_setValue('ha_presence', { timestamp: Date.now(), devices: { [k]: { name: s.name || k, status: "下线" } } });
              s.haOff = 0;
            }
          } else {
            if (cC) {
              if (s.haOff === 0 || (s.haOff === undefined && !S.cSnap.devices?.[k])) {
                GM_setValue('ha_presence', { timestamp: Date.now(), devices: { [k]: { name: cC.name || s.name || k, status: "上线" } } });
                s.haOff = undefined;
              } else if (s.haOff > 0) s.haOff = undefined;
            } else if (s.haOff === undefined) {
              s.haOff = Date.now() + 300000;
            } else if (s.haOff > 0 && Date.now() >= s.haOff) {
              GM_setValue('ha_presence', { timestamp: Date.now(), devices: { [k]: { name: s.name || k, status: "下线" } } });
              s.haOff = 0;
            }
          }
        }
      } catch(e) { console.warn("[哥哥科技] HA上下线事件写入失败:", e); }
      ⚠️ 需要使用 HA 快速上线下线报告的用户，请删除该注释以启用该功能。*/
        }
        if (typeof GM_setValue !== 'undefined') {
          let nowMs = Date.now();
          if (!S.haDue || nowMs >= S.haDue) {
            S.haDue = nowMs + 768000;
            try { GM_setValue('ha_snapshot', S.cSnap); } catch (e) { console.warn(e); }
            Promise.resolve(gTD({modules:"ethPortStatus",timerRefresh:1})).then(d => { if (d?.ethPortStatus) S.pI = d.ethPortStatus; }).catch(e => console.warn("[哥哥科技/Tenda] 物理网口探测异常:", e));
          }
          if (nowMs >= S.Force_MS && !S._RST) {
            doSettle(nowMs);
          } else if (nowMs >= S.Warn_MS && !document.getElementById('gb-w-bnr')) {
            const bd = document.getElementById('zte-geek-board');
            if (bd) {
              const bn = document.createElement('div'); bn.id = 'gb-w-bnr';
              bn.style.cssText = 'background:#fff3cd;color:#856404;padding:10px 15px;margin-bottom:10px;border-radius:6px;border-left:5px solid #ffc107;font-weight:bold;font-size:13px;display:flex;justify-content:space-between;align-items:center;width:100%;box-sizing:border-box;';
              bn.innerHTML = `<span> 统计周期即将结束，流量将在跨越边界时自动清零备份。</span><button id="gb-f-btn" style="background:#ffc107;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;font-weight:bold;color:#333;">立即导出并清零</button>`;
              bd.insertBefore(bn, bd.firstChild);
              document.getElementById('gb-f-btn').onclick = () => doSettle(Date.now());}
          }
      }
        S.aWu = (S.wTotUp - (S.lwTU || S.wTotUp)) / (CONFIG.wanRefreshInterval << 2); S.lwTU = S.wTotUp;
        S.aWd = (S.wTotDn - (S.lwTD || S.wTotDn)) / (CONFIG.wanRefreshInterval << 2); S.lwTD = S.wTotDn;
        const rUp = S.wTotUp ? LUp / S.wTotUp : 1, rDn = S.wTotDn ? LDn / S.wTotDn : 1;
                    S.cRT = `<span style="font-weight: bold;"><span style="color: ${rUp > 1.5 ? '#ff4c00' : (rUp > 1.15 ? '#FF9800' : '#4CAF50')};">${(rUp * 100).toFixed(2)}%</span>，<span style="color: ${rDn > 1.5 ? '#ff4c00' : (rDn > 1.15 ? '#FF9800' : '#4CAF50')};">${(rDn * 100).toFixed(2)}%</span></span>`;
            if (S.bd?._g['#gb-ratio-display']) S.bd._g['#gb-ratio-display'].innerHTML = S.cRT;
        }
    }
        let bd = S.bd || document.getElementById('zte-geek-board');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'zte-geek-board';
        let layoutHtml = '';
        if (CONFIG.uiLayout === 1) { // 紧凑版 (驾驶舱)
            layoutHtml = `
                <div class="geek-row"><span class="geek-label">WAN口速率</span><div class="geek-val-box" style="position:relative;"><span class="c-up geek-fixed-width" id="gb-wan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-wan-down-bytes"></span><span style="margin-left: 5px;"><span class="c-up" id="gb-wan-up-bps"></span> | <span class="c-down" id="gb-wan-down-bps"></span></span><span id="gb-pwan-vol-container" style="display:none; position:absolute; left:clamp(450px, 60%, 700px); color:#333; font-weight:bold; white-space:nowrap;">副WAN总：<span class="c-up" id="gb-pwan-tot-up"></span> | <span class="c-down" id="gb-pwan-tot-down"></span></span></div><div class="geek-right-box" style="font-weight: normal; color: #666;"><span style="color: #333;">0估算：</span><span id="gb-wan-zero-up"></span>，<span id="gb-wan-zero-down"></span>｜<span id="gb-wan-zero-up-cnt"></span>，<span id="gb-wan-zero-down-cnt"></span></div></div>
        <div class="geek-row"><span class="geek-label">局域网代数和</span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-lan-down-bytes"></span><span id="gb-pwan-bps-container" style="display:none; margin-left: 5px;"><span class="c-up" id="gb-pwan-bps-up"></span> | <span class="c-down" id="gb-pwan-bps-down"></span></span></div><div class="geek-right-box">实时占比：<span class="c-up" id="gb-perc-up"></span> | <span class="c-down" id="gb-perc-down"></span></div></div>
        <div class="geek-row"><span class="geek-label">LAN：<span id="gege-pin-btn" class="gege-pin" title="冻结窗格">📌</span></span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-vol"></span><span class="c-down geek-fixed-width" id="gb-lan-down-vol"></span><span style="font-weight: bold; margin-left: 5px;">WAN总计：<span class="c-up" id="gb-wan-up-vol"></span> | <span class="c-down" id="gb-wan-down-vol"></span></span></div><div class="geek-right-box">${S.hasW2?'主次网比':'内外网比'}：<span id="gb-ratio-display"></span></div></div>`;
} else if (CONFIG.uiLayout === 2) { // 平铺版 (报表流)
    layoutHtml = `
        <div class="geek-row"><span class="geek-label">WAN口速率</span><div class="geek-val-box" style="position:relative;"><span class="c-up geek-fixed-width" id="gb-wan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-wan-down-bytes"></span><span id="gb-pwan-vol-container" style="display:none; position:absolute; left:clamp(450px, 60%, 700px); color:#333; font-weight:bold; white-space:nowrap;">副WAN总：<span class="c-up" id="gb-pwan-tot-up"></span> | <span class="c-down" id="gb-pwan-tot-down"></span></span></div><div class="geek-right-box"><span class="c-up" id="gb-wan-up-bps"></span> | <span class="c-down" id="gb-wan-down-bps"></span></div></div>
        <div class="geek-row"><span class="geek-label">局域网代数和</span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-lan-down-bytes"></span><span id="gb-pwan-bps-container" style="display:none; margin-left: 5px;"><span class="c-up" id="gb-pwan-bps-up"></span> | <span class="c-down" id="gb-pwan-bps-down"></span></span></div><div class="geek-right-box">实时占比：<span class="c-up" id="gb-perc-up"></span> | <span class="c-down" id="gb-perc-down"></span></div></div>
        <div class="geek-row"><span class="geek-label">LAN：<span id="gege-pin-btn" class="gege-pin" title="冻结窗格">📌</span></span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-vol"></span><span class="c-down geek-fixed-width" id="gb-lan-down-vol"></span></div><div class="geek-right-box"></div></div>
        <div class="geek-row"><span class="geek-label">WAN总计：</span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-wan-up-vol"></span><span class="c-down geek-fixed-width" id="gb-wan-down-vol"></span></div><div class="geek-right-box"><span style="font-weight: normal;">${S.hasW2?'主次网比':'内外网比'}：</span><span id="gb-ratio-display"></span></div></div>`;
} else { // 经典版 (0)
    layoutHtml = `
        <div class="geek-row"><span class="geek-label">WAN口速率</span><div class="geek-val-box" style="position:relative;"><span class="c-up geek-fixed-width" id="gb-wan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-wan-down-bytes"></span><span id="gb-pwan-vol-container" style="display:none; position:absolute; left:clamp(450px, 60%, 700px); color:#333; font-weight:bold; white-space:nowrap;">副WAN总：<span class="c-up" id="gb-pwan-tot-up"></span> | <span class="c-down" id="gb-pwan-tot-down"></span></span></div><div class="geek-right-box"><span class="c-up" id="gb-wan-up-bps"></span> | <span class="c-down" id="gb-wan-down-bps"></span></div></div>
        <div class="geek-row"><span class="geek-label">局域网代数和</span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-bytes"></span><span class="c-down geek-fixed-width" id="gb-lan-down-bytes"></span><span id="gb-pwan-bps-container" style="display:none; margin-left: 5px;"><span class="c-up" id="gb-pwan-bps-up"></span> | <span class="c-down" id="gb-pwan-bps-down"></span></span></div><div class="geek-right-box">实时占比：<span class="c-up" id="gb-perc-up"></span> | <span class="c-down" id="gb-perc-down"></span></div></div>
        <div class="geek-row"><span class="geek-label">LAN：<span id="gege-pin-btn" class="gege-pin" title="冻结窗格">📌</span></span><div class="geek-val-box"><span class="c-up geek-fixed-width" id="gb-lan-up-vol"></span><span class="c-down geek-fixed-width" id="gb-lan-down-vol"></span></div><div class="geek-right-box">WAN：<span class="c-up" id="gb-wan-up-vol"></span> | <span class="c-down" id="gb-wan-down-vol"></span></div></div>`;
}
        layoutHtml += `<div class="geek-row" id="gb-phys-row" style="display:none;height:auto!important;flex-wrap:wrap;"><span class="geek-label" style="font-weight:normal;color:#666;">物理网口</span><div class="geek-val-box" id="gb-phys-data" style="flex-wrap:wrap;font-size:13px;font-weight:normal;"></div></div>`;
        bd.innerHTML = layoutHtml;
        bd._g = Object.create(null); for (const e of bd.querySelectorAll('[id]')) bd._g['#' + e.id] = e;
        const pinBtn = bd._g['#gege-pin-btn'];
        if (pinBtn) {
            if (S.isPinned) {
                bd.classList.add('geek-frozen-pane');
                pinBtn.classList.add('active');
            }
            pinBtn.onclick = () => {
                S.isPinned = !S.isPinned;
                bd.classList.toggle('geek-frozen-pane', S.isPinned);
                pinBtn.classList.toggle('active', S.isPinned);
            };
        }
        S.bd = bd;
    }
    const ol = S.ol && S.ol.parentNode ? S.ol : (S.ol = document.getElementById('gege-global-overlay')),
      iPO = ol && ol.style.display === 'block',
      aC = iPO ? ol : document;
    requestAnimationFrame(() => {
    if (iPO) {
      if (bd.parentNode !== ol.firstChild) {
        const ac = document.getElementById('gege-board-anchor');
        if (ac && bd.nextSibling !== ac) ac.parentNode.insertBefore(bd, ac);
      }
    }
    else if (!bd.parentNode) {
      const mn = document.querySelector('.el-table') || document.querySelector('.config-item')?.closest('div') || document.querySelector('.main-content');
      if (mn && bd.parentNode !== mn.parentNode) mn.parentNode.insertBefore(bd, mn);
    }
    if (S._gb !== undefined) {
      bd.classList.remove('gb-in', 'gb-out', 'gb-f0', 'gb-f1');
      if (S._gb) bd.classList.add(S._gb > 0 ? 'gb-in' : 'gb-out', (bd._f = !bd._f) ? 'gb-f0' : 'gb-f1');
      S._gb = undefined;
    }
  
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
      S._domRebuilt = !1;
      S._lastPanelState = iPO;
    }
    const oDC = S.oDC;
            if (bd.parentNode) {
        const g = bd._g, setText = (id, text) => { const el = g[id]; if (el && el._t !== text) { el._t = text; _tN(el).nodeValue = text; } };
        setText('#gb-wan-up-bytes', `🔼 ${fB(wU)}`);
        setText('#gb-wan-down-bytes', `🔽 ${fB(wD)}`);
        setText('#gb-wan-up-bps', `🔼 ${fBy(wU)}`);
        setText('#gb-wan-down-bps', `🔽 ${fBy(wD)}`);
        setText('#gb-lan-up-bytes', `🔼 ${fB(sU)}`);
        setText('#gb-lan-down-bytes', `🔽 ${fB(sD)}`);
        if (g['#gb-perc-up'] && g['#gb-perc-up']._v !== (wU > 0 ? ((sU * 1000 / wU + .5) | 0) : -1)) { g['#gb-perc-up']._v = wU > 0 ? ((sU * 1000 / wU + .5) | 0) : -1; _tN(g['#gb-perc-up']).nodeValue = g['#gb-perc-up']._v < 0 ? '🔼 0%' : `🔼 ${(g['#gb-perc-up']._v / 10) | 0}.${g['#gb-perc-up']._v % 10}%`; }
        if (g['#gb-perc-down'] && g['#gb-perc-down']._v !== (wD > 0 ? ((sD * 1000 / wD + .5) | 0) : -1)) { g['#gb-perc-down']._v = wD > 0 ? ((sD * 1000 / wD + .5) | 0) : -1; _tN(g['#gb-perc-down']).nodeValue = g['#gb-perc-down']._v < 0 ? '🔽 0%' : `🔽 ${(g['#gb-perc-down']._v / 10) | 0}.${g['#gb-perc-down']._v % 10}%`; }
        setText('#gb-lan-up-vol', `🔼 ${fV(LUp)}`);
        setText('#gb-lan-down-vol', `🔽 ${fV(LDn)}`);
        setText('#gb-wan-up-vol', `🔼 ${fV(S.wTotUp)}`);
        setText('#gb-wan-down-vol', `🔽 ${fV(S.wTotDn)}`);
        if (S.pI?.ports?.length && bd._lastPI !== S.pI) {
          bd._lastPI = S.pI;
          bd._g['#gb-phys-row'].style.display = 'flex';
          let h = '';
          for (let i = 0; i < S.pI.ports.length; i++) h += `<span style="margin-right:14px;color:${S.pI.ports[i].connected?'#333':'#999'};">${S.pI.ports[i].name==='wan'?'WAN':S.pI.ports[i].name==='lan'?'LAN '+i:S.pI.ports[i].name.toUpperCase()+' '+(i+1)}：${S.pI.ports[i].connected?(S.pI.ports[i].portSpeedType===2?'2.5GE':'GE'):'未连接'}</span>`;
          bd._g['#gb-phys-data'].innerHTML = h;
        }
        画总速率图(bd);
                if (g['#gb-ratio-display']) {
          if (g['#gb-wan-zero-up']) {
              setText('#gb-wan-zero-up', !S.wZEU ? '' : fSV(S.wZEU));
              setText('#gb-wan-zero-down', !S.wZED ? '' : fSV(S.wZED));
              setText('#gb-wan-zero-up-cnt', S.wZEUC || 0);
              setText('#gb-wan-zero-down-cnt', S.wZEDC || 0);
          }
        }
      }
      const inv_boardUp = LUp > 0 ? 100 / LUp : 0;
            const inv_LDn = LDn > 0 ? 100 / LDn : 0;
      const inv_sU = sU > 0 ? 100 / sU : 0;
      const inv_sD = sD > 0 ? 100 / sD : 0;
      for (const m in cI) {
        const it = oDC[m];
        if (!it) continue;
        const cC = cI[m] || { upRate: 0, dnRate: 0, iface: "" },
              cS = S.cls[m] || { intUp: 0, intDn: 0, onS: 0 },
              cache = it._gege ??= {},
              hqU = cS.intUp || 0,
              hqD = cS.intDn || 0;
        if (cS.onS > 0 && cache.onS !== cS.onS && (cache.timeNode ??= it.querySelector('.gege-online-time'))) { cache.onS = cS.onS; _tN(cache.timeNode).nodeValue = `在线：${fOT(cS.onS)}`; }
        const dI = cache.devIntro ??= it.querySelector('.dev-intro'),
              inf = cache.info ??= it.querySelector('.info');
        if (dI && inf) {
          if (!(cache.rBox ??= dI.querySelector('.gege-ratio-box'))) {
            inf.querySelector('.gege-ratio-box')?.remove();
            cache.rBox = document.createElement('div'); cache.rBox.className = 'gege-ratio-box';
            cache.rBox.style.cssText = 'margin-top: 4px; width: 95%; margin-bottom: 2px;';
            cache.rBox.innerHTML = `<div class="gege-ratio-top"><span class="v-port"></span><span class="v-interval" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: normal; font-size: 12.5px; opacity: 0.75; letter-spacing: 0.5px;"><span class="c-up"></span><span style="color:#666; margin:0 3px;">，</span><span class="c-down"></span></span><span class="v-rt-pct"></span></div><div class="gege-ratio-bar"><div class="gege-ratio-bar-inner"></div></div>`;
            dI.appendChild(cache.rBox);
          }
          
          if (cache.pt !== cC.iface) { cache.pt = cC.iface; (cache.rBoxPort ??= _tN(cache.rBox.querySelector('.v-port'))).nodeValue = CONFIG.portMap[cC.iface] || cC.iface || "未知"; }
          if (cache.qU !== hqU || cache.qD !== hqD) {
            if (cache.qU !== hqU) { cache.qU = hqU; (cache.rBoxUp ??= _tN(cache.rBox.querySelector('.v-interval .c-up'))).nodeValue = '' + fSV(hqU); }
            if (cache.qD !== hqD) { cache.qD = hqD; (cache.rBoxDn ??= _tN(cache.rBox.querySelector('.v-interval .c-down'))).nodeValue = '' + fSV(hqD); }
            const kB = hqU + hqD > 0 ? ((hqU * 1000 / (hqU + hqD) + .5) | 0) : 0;
            let tC = "", tCol;
            if (CONFIG.calcMode === 1) {
              let rt = hqD > 0 ? (hqU / hqD) : (hqU > 0 ? Infinity : 0);
              if (rt > CONFIG.ratioExtremeUp) { tCol = '#ff4c00'; tC = (rt === Infinity ? '∞' : (rt = (rt * 100 + .5) | 0, `${(rt / 100) | 0}${P2[rt % 100]}`)) + '⚠️'; }
              else if (rt > CONFIG.ratioWarnUp) { tCol = '#ff4c00'; rt = (rt * 1000 + .5) | 0; tC = `${(rt / 10) | 0}.${rt % 10}%`; }
              else if (rt > CONFIG.ratioExtremeDown) { tCol = '#0059fa'; rt = (rt * 1000 + .5) | 0; tC = `${(rt / 10) | 0}.${rt % 10}%`; }
              else { tCol = '#0059fa'; rt = hqU > 0 ? (hqD / hqU) : (hqD > 0 ? Infinity : 0); tC = (rt === Infinity ? '∞' : (rt = (rt * 10 + .5) | 0, `${(rt / 10) | 0}.${rt % 10}`)) + 'x'; }
            } else {
              tCol = hqU * 100 > CONFIG.ratioThreshold * (hqU + hqD) ? '#ff4c00' : '#0059fa';
              tC = `${(kB / 10) | 0}.${kB % 10}%`;
            }
            if (cache.kC !== tC || cache.kCol !== tCol) { cache.kC = tC; cache.kCol = tCol; _tN(cache.rtPct ??= cache.rBox.querySelector('.v-rt-pct')).nodeValue = tC; cache.rtPct.style.color = tCol; }
            if (cache.kB !== kB) { cache.kB = kB; (cache.rBoxBar ??= cache.rBox.querySelector('.gege-ratio-bar-inner')).style.transform = `scaleX(${kB > 1000 ? 1 : kB * .001})`; }
          }
          if ((cache.ipNode ??= inf.querySelector('.dev-ip'))) {
            if (!(cache.zBadge ??= cache.ipNode.querySelector('.gege-zero-badge'))) {
              cache.zBadge = document.createElement('span'); cache.zBadge.className = 'gege-zero-badge gege-box';
              cache.ipNode.style.display = 'flex'; cache.ipNode.style.justifyContent = 'space-between';
              cache.zBadge.style.cssText = 'color: #999; font-size: 11.5px; font-family: system-ui, sans-serif; margin-right: 5px;';
              cache.ipNode.appendChild(cache.zBadge);
            }
            if (cache.zK !== ((cS.zUC || 0) + (cS.zDC || 0) < 6 ? 0 : (cS.zUC || 0) + (cS.zDC || 0))) { cache.zK = (cS.zUC || 0) + (cS.zDC || 0) < 6 ? 0 : (cS.zUC || 0) + (cS.zDC || 0); _tN(cache.zBadge).nodeValue = cache.zK < 6 ? "" : `[0估] ${!cS.zEU ? '' : fSV(cS.zEU)}，${!cS.zED ? '' : fSV(cS.zED)}｜${cS.zUC || 0},${cS.zDC || 0}`; }
          }
          if (!cache.upBox) {
            if (!(cache.upBox = inf.querySelector('.gege-up-box')) || cache.upBox.querySelector('.t-row')) {
              if (cache.upBox) cache.upBox.remove();
              dI.querySelector('.gege-up-box')?.remove();
              cache.upBox = document.createElement('div'); cache.upBox.className = 'gege-up-box';
              cache.upBox.style.cssText = 'display:flex; align-items:center; width:95%; margin-top:0px; margin-bottom:2px;';
              cache.upBox.innerHTML = `<span class="v-vol" style="display:none;"></span><div class="zte-thin-bar" style="flex:1; margin:0;"><div class="zte-thin-bar-inner up"></div></div><span class="v-pct c-up" style="font-size:11.5px; font-weight:bold; font-family:system-ui, sans-serif; width:40px; text-align:right;"></span>`;
              inf.appendChild(cache.upBox);
            }
          }
          if (cache.vIU !== cS.intUp) { cache.vIU = cS.intUp; (cache.upVol ??= _tN(cache.upBox.querySelector('.v-vol'))).nodeValue = fV(cS.intUp); }
          if (cache.kU !== ((hqU * inv_boardUp * 10 + .5) | 0)) { cache.kU = (hqU * inv_boardUp * 10 + .5) | 0; (cache.upPct ??= _tN(cache.upBox.querySelector('.v-pct'))).nodeValue = `${(cache.kU / 10) | 0}.${cache.kU % 10}%`; (cache.upBar ??= cache.upBox.querySelector('.zte-thin-bar-inner')).style.transform = `scaleX(${cache.kU > 1000 ? 1 : cache.kU * .001})`; }

          if (!cache.dBox) {
            if (!(cache.dBox = inf.querySelector('.gege-down-box')) || cache.dBox.querySelector('.t-row')) {
              if (cache.dBox) cache.dBox.remove();
              cache.dBox = document.createElement('div'); cache.dBox.className = 'gege-down-box';
              cache.dBox.style.cssText = 'display:flex; align-items:center; width:95%; margin-top:6px; margin-bottom:2px;';
              cache.dBox.innerHTML = `<span class="v-vol" style="display:none;"></span><div class="zte-thin-bar" style="flex:1; margin:0;"><div class="zte-thin-bar-inner down"></div></div><span class="v-pct c-down" style="font-size:11.5px; font-weight:bold; font-family:system-ui, sans-serif; width:40px; text-align:right;"></span>`;
              inf.appendChild(cache.dBox);
            }
          }
          if (cache.vID !== cS.intDn) { cache.vID = cS.intDn; (cache.dBoxVol ??= _tN(cache.dBox.querySelector('.v-vol'))).nodeValue = fV(cS.intDn); }
          if (cache.kD !== ((cS.intDn * inv_LDn * 10 + .5) | 0)) { cache.kD = (cS.intDn * inv_LDn * 10 + .5) | 0; (cache.dBoxPct ??= _tN(cache.dBox.querySelector('.v-pct'))).nodeValue = `${(cache.kD / 10) | 0}.${cache.kD % 10}%`; (cache.dBoxBar ??= cache.dBox.querySelector('.zte-thin-bar-inner')).style.transform = `scaleX(${cache.kD > 1000 ? 1 : cache.kD * .001})`; }
        }
        
        if ((cache.speed ??= it.querySelector('.speed'))) {
          if (!(cache.enh ??= cache.speed.querySelector('.zte-enhance-speed'))) {
            cache.speed.querySelectorAll('.connect-up, .connect-down').forEach(n => { n.style.display = 'none'; });
            cache.enh = document.createElement('div'); cache.enh.className = 'zte-enhance-speed';
            cache.enh.innerHTML = `<div class="zte-bar-wrap zte-bar-up"><span class="v-val" style="white-space: nowrap; flex-shrink: 0;"></span><span class="v-spark" style="font-family: monospace; letter-spacing: -1.5px; font-size: 11px; margin: 0 8px; opacity: 0.65; white-space: pre; flex: 1; overflow: hidden; text-align: right;"></span><span class="v-pct" style="white-space: nowrap; flex-shrink: 0;"></span></div><div class="zte-bar-wrap zte-bar-down"><span class="v-val" style="white-space: nowrap; flex-shrink: 0;"></span><span class="v-spark" style="font-family: monospace; letter-spacing: -1.5px; font-size: 11px; margin: 0 8px; opacity: 0.65; white-space: pre; flex: 1; overflow: hidden; text-align: right;"></span><span class="v-pct" style="white-space: nowrap; flex-shrink: 0;"></span></div>`;
            cache.speed.appendChild(cache.enh);
          }
          const bU = cache.bU ??= cache.enh.querySelector('.zte-bar-up'),
              bD = cache.bD ??= cache.enh.querySelector('.zte-bar-down');
          
          if (cache.kPU !== ((cC.upRate * inv_sU * 10 + .5) | 0)) { cache.kPU = (cC.upRate * inv_sU * 10 + .5) | 0; bU.style.setProperty('--p-up', cache.kPU > 1000 ? 1 : cache.kPU * .001); (cache.bUPct ??= _tN(bU.querySelector('.v-pct'))).nodeValue = `${(cache.kPU / 10) | 0}.${cache.kPU % 10}%`; }
          if (cache.rU !== cC.upRate) { cache.rU = cC.upRate; (cache.bUVal ??= _tN(bU.querySelector('.v-val'))).nodeValue = `🔼 ${fBy(cC.upRate)}`; }
          if (cache.kPD !== ((cC.dnRate * inv_sD * 10 + .5) | 0)) { cache.kPD = (cC.dnRate * inv_sD * 10 + .5) | 0; bD.style.setProperty('--p-down', cache.kPD > 1000 ? 1 : cache.kPD * .001); (cache.bDPct ??= _tN(bD.querySelector('.v-pct'))).nodeValue = `${(cache.kPD / 10) | 0}.${cache.kPD % 10}%`; }
          if (cache.rD !== cC.dnRate) { cache.rD = cC.dnRate; (cache.bDVal ??= _tN(bD.querySelector('.v-val'))).nodeValue = `🔽 ${fBy(cC.dnRate)}`; }
          let clU = (S.aWu * 0.1) || 0; if (clU < 512000) clU = 512000;
          let clD = (S.aWd * 0.125) || 0;
          for (let i = 0; i < 128; i++) { if (cS.hU[i] > clU) clU = cS.hU[i]; if (cS.hD[i] > clD) clD = cS.hD[i]; }
          const spU = getSpark(cS.hU, cS.hIdx, clU), spD = getSpark(cS.hD, cS.hIdx, clD);
          if (cache.spU !== spU) { cache.spU = spU; (cache.bUSpk ??= _tN(bU.querySelector('.v-spark'))).nodeValue = spU; }
          if (cache.spD !== spD) { cache.spD = spD; (cache.bDSpk ??= _tN(bD.querySelector('.v-spark'))).nodeValue = spD; }
        }
        let rRs = cC.rssi, lRs = cS.lRs ?? rRs;
        if (cC.iface !== 'wire' && rRs) {
          if (((rRs > -24) !== (lRs > -24) || (rRs > -35) !== (lRs > -35) || (rRs > -41) !== (lRs > -41) || (rRs > -56) !== (lRs > -56)) && Math.abs(rRs - lRs) + (cS.dbC || 0) < 5) {
            rRs = lRs; cS.dbC = ((cS.dbC || 0) + 1) & 7;
          } else { cS.dbC = 0; cS.lRs = rRs; }
        }
        if (cache.lgA !== (cC.iface === 'wire' ? 1 : rRs) || cache.lgB !== cC.rate) {
          cache.lgA = cC.iface === 'wire' ? 1 : rRs; cache.lgB = cC.rate;
          (cache.logo ??= it.querySelector('.dev-logo')).innerHTML = (cC.iface === 'wire' ? gPSvg(cC.rate) : rRs ? gWSvg(rRs) : '') + (cC.rate ? `<div style="font-size:10.5px;color:${cC.rate===2500?'#000':cC.rate===100?'#4caf50':cC.rate===10?'#ff4c00':'#999'};font-family:Consolas;margin-top:2px;font-weight:${cC.rate===2500||cC.rate===100?'bold':'normal'};">rate:${cC.rate}</div>` : '');
        }
        if (cache.rssiK !== (cC.iface === 'wire' ? cC.vendor : cC.rssi) && (cache.rssiNode ??= (cache.devIntro ??= it.querySelector('.dev-intro'))?.querySelector('.gege-rssi'))) {
          cache.rssiK = cC.iface === 'wire' ? cC.vendor : cC.rssi;
          const p = Math.round((cC.rssi - (cC.iface === '2.4G' ? S.RSSI频率修正 || 0 : 0)) * 1.6666666666666667 + 133.33333333333334);
          cache.rssiNode.innerHTML = cC.iface === 'wire' ? escapeHTML(cC.vendor || '') : cC.rssi ? `<span style="color:${p < 0?'#ff4c00':'inherit'}">${p}%</span>, ${cC.rssi}` : '';
        }
      }
    });
  }
  async function bVD(ol, cI) {
    try {
      let h2 = [], h5 = [], h6 = [], hW = [], join = 0;
      for (const m in cI) {
        const d = cI[m], tS = fOT(d.onSec), ifc = d.iface;
        let htm = `<div class="col-md-12 col-xs-12 config-item gege-list-item${window.gegeRenderedMacs.size && !window.gegeRenderedMacs.has(m) ? (++join, ' gege-dev-new') : ''}" data-gege-mac="${m}"><div class="config-item-box" style="display:flex;align-items:stretch;"><div class="col-md-5 col-xs-7 logo" style="width:33%;display:flex;flex-direction:row;align-items:center;"><div class="dev-logo" style="width:50px;height:50px;min-width:50px;margin-right:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;"></div><div class="dev-intro" style="flex:1;display:flex;flex-direction:column;justify-content:flex-start;min-height:50px;"><div style="display:flex;justify-content:space-between;align-items:baseline;width:95%;"><div class="dev-name" style="font-weight:bold;color:#333;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;margin-right:8px;">${escapeHTML(d.name)}</div><div class="gege-rssi" style="font-size:12px;font-weight:bold;color:#666;font-family:Consolas;white-space:nowrap;flex-shrink:0;"></div></div><div class="gege-online-time" style="color:#999;font-size:12px;font-family:system-ui,sans-serif;margin-top:4px;">${tS?'在线：'+tS:''}</div></div></div><div class="col-md-4 col-xs-5 info" style="width:27%;display:flex;flex-direction:column;padding:0 10px;border-right:1px solid #eee;"><div class="dev-ip" style="color:#666;font-family:system-ui,sans-serif;">${escapeHTML(d.ip)}</div><div class="dev-number grey" style="color:#999;font-size:12px;font-family:system-ui,sans-serif;">MAC：${m}</div></div><div class="col-md-3 col-xs-12 speed" style="width:40%;display:flex;flex-direction:column;justify-content:center;padding:0 10px;"></div></div></div>`;
        if (ifc === '2.4G') h2.push(htm);
        else if (ifc === '5G') h5.push(htm);
        else if (ifc === '6G') h6.push(htm);
        else hW.push(htm);
      }
      S._gb = !window.gegeRenderedMacs.size ? 0 : join ? 1 : (h2.length + h5.length + h6.length + hW.length < window.gegeRenderedMacs.size ? -1 : 0);
      requestAnimationFrame(() => {
        ol.innerHTML = `<div style="padding:20px;width:96%;margin:0 auto;min-height:100%;"><div id="gege-board-anchor"></div><div id="config-list" class="config-list gege-list-container"><div class="gege-section"><div class="config-title">有线设备</div>${hW.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div><div class="gege-section"><div class="config-title">无线设备（${S.is5G_149?'5.8GHz':'5.2GHz'}）</div>${h5.join('')||'<div class="gege-empty-state">没有连接设备</div>'}</div>${h6.length?`<div class="gege-section"><div class="config-title">无线设备（6GHz）</div>${h6.join('')}</div>`:''}<div class="gege-section"><div class="config-title">无线设备（2.4GHz）</div>${h2.join('')||'<div class="gege-empty-state">没有连接设备</div>'}
        </div><div style="margin-top: 25px; padding-top: 15px; border-top: 1px dashed #eee; text-align: center; font-family: Consolas, 'Microsoft YaHei', sans-serif;"><div style="font-size: 11.5px; color: #777; font-style: italic; margin-bottom: 8px;">“在一个文明社会，干净的、不被监视与吸血的网络，是我们每个人的基本权利。”　<a href="https://github.com/ucxn/Bro-Stat/blob/main/.github/Install.md#安卓客户端" target="_blank" rel="noopener" style="color: #e53935; font-style: normal; text-decoration: underline;">点击下载 APP</a></div><div style="font-size: 10.5px; color: #999; line-height: 1.3; margin-bottom: 8px;">本交互式程序属于“哥哥软件”系列；需持续遵守署名条款方可获得使用权，二开或发行请参阅许可证；按“原样且免费”提供，不对其适用性、稳定性、精密度或任何商业场景合规性作担保；个人分享请直接转载官方链接。<br>基于本程序的任何修改、使用任意部分代码、再发布或相关衍生版本的合法性的前置条件是：在提供最终用户界面时，均应显著、实质保留所有“哥哥科技”与法律声明，不得删除、隐藏或降低其可见性。<a href="https://github.com/ucxn/Bro-Stat/blob/main/License.md" target="_blank" style="color: #777; text-decoration: underline;">查看许可证/分享</a>
        <div style="font-size:12px;color:#555;"><svg xmlns="http://www.w3.org/2000/svg" width="131" height="18" viewBox="0 0 145 20" role="img" aria-label="Broware Attribution" style="vertical-align:middle;margin-right:6px"><defs><linearGradient id="bg1" x2="0" y2="1"><stop stop-color="#4b4b4b"/><stop offset=".5" stop-color="#333"/><stop offset="1" stop-color="#1f1f1f"/></linearGradient><linearGradient id="bg2" x2="0" y2="1"><stop stop-color="#52d58c"/><stop offset=".52" stop-color="#31bc71"/><stop offset="1" stop-color="#218b50"/></linearGradient><linearGradient id="sh" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset=".46" stop-opacity="0"/><stop offset="1" stop-opacity=".1"/></linearGradient><clipPath id="c"><rect width="145" height="20" rx="4"/></clipPath></defs><g clip-path="url(#c)"><path fill="url(#bg1)" d="M0 0h24v20H0z"/><path fill="url(#bg2)" d="M24 0h121v20H24z"/><path fill="url(#sh)" d="M0 0h145v20H0z"/></g><g transform="translate(4 2)"><rect width="15" height="15" rx=".6" fill="#fff"/><rect x="1" y="1" width="13" height="13" fill="#58d18d"/><path fill="#fff" d="M1 1h7v7z"/><path fill="#32bf70" d="M8 1h6v13H8z"/><path fill="#1ba856" d="M1 14h7V8l6 6z"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11"><text x="84" y="15" fill="#000" fill-opacity=".28">Broware Attribution</text><text x="84" y="14">Broware Attribution</text></g></svg><a href="https://github.com/ucxn/Bro-Stat" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">Bro-Stat 增强组件 Tenda-${版本号}</a> Copyright &copy; 2026 <a href="https://www.bilibili.com/video/BV1PtR7B8ECC" target="_blank" style="color: #0059fa; text-decoration: none; font-weight: bold;">哥哥科技</a> (BroTech)<span style="color: #888; font-weight: normal;"> | All Rights Reserved</span>&emsp;&nbsp;<a href="https://scriptcat.org/zh-CN/users/203510" target="_blank" style="color: #666; text-decoration: none;">点此分享</a></div></div></div></div>`;
        S._domRebuilt = !0;
            });}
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
    b.style.cssText = 'position: fixed; top: 20px; right: 30%; width: 50px; height: 50px; background: linear-gradient(135deg, #0059fa, #00c6ff); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 48px; box-shadow: 0 4px 15px rgba(0,89,250,0.5); cursor: pointer; z-index: 99999; transition: transform 0.3s ease; user-select: none;';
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

    if (location.pathname.includes('/phone/')) {
      GM_setValue('gege_open_after_jump', Date.now());
      const p = _w.document.querySelector('#app')?.__vue_app__?._context?.provides, g = p?.$getData, m = p?.$postModule;
      if (!g || !m) {
        GM_setValue('gege_open_after_jump', 0);
        console.warn('[哥哥科技/Tenda] 未找到手机版官方切换接口');
        return;
      }
      Promise.resolve(g({modules:'localhost'})).then(d => {
        if (!d?.localhost?.ip) throw new Error('localhost.ip unavailable');
        return m({VisitWebVersion:{visitWebEn:!0,visitIp:d.localhost.ip}}, !1);
      }).then(() => { _w.location.href = '//' + _w.location.host; }).catch(e => {
        GM_setValue('gege_open_after_jump', 0);
        console.warn('[哥哥科技/Tenda] 手机版切换电脑版失败:', e);
      });
      return;
    }
    if (location.hash !== '#/advance/advance/dmz') location.hash = '#/advance/advance/dmz';
    
    if (!o) {
      o = document.createElement('div');
      o.id = 'gege-global-overlay';
      document.body.appendChild(o);
    }
    o.style.display = 'block';
if (!window.gegeBActivated) {
      window.gegeBActivated = !0;
      fCH().then(() => { window.gegeForceUIRedraw = !0; return rSD(!0, !0); }).finally(gegeStartPoll);
    } else fCH().then(() => { window.gegeForceUIRedraw = !0; rSD(!0, !0); });
  };

  window.gegeBActivated = !1;
  window.gegeMasterTimer = null;
  const _initUI = () => {
    if (CONFIG.injectMode === 3 || (CONFIG.injectMode === 1 && +(window.location.hostname.slice(window.location.hostname.lastIndexOf('.') + 1)) < 6)) {
      if (window.createGegeFloatingBtn) window.createGegeFloatingBtn();
    }
(j => {
  if (!j) return;
  function f() {
    clearTimeout(f.t);
    f.t = setTimeout(() => {
      if (Date.now() - j >= 120000) {
        GM_setValue('gege_open_after_jump', 0);
        window.removeEventListener('hashchange', f);
        return;
      }
      Promise.resolve(gTD({modules:'wanStatus',timerRefresh:1})).then(d => {
        if (!d?.wanStatus) return f();
        window.removeEventListener('hashchange', f);
        GM_setValue('gege_open_after_jump', 0);
        window.gegeTogglePanel(true);
      }, f);
    }, 200);
  }
  window.addEventListener('hashchange', f);
  f();
})(GM_getValue('gege_open_after_jump', 0));
  };

  if (document.readyState === 'complete') _initUI(); else window.addEventListener('load', _initUI);
  if (sessionStorage.getItem('stok_id') && !location.href.toLowerCase().includes('login')) window.gegeTendaKeepAlive = setInterval(() => { const i = document.createElement('iframe'); i.style.display = 'none'; i.src = `${location.origin}/index.html?${Math.random()}#/advance/advance/dmz`; document.documentElement.appendChild(i); setTimeout(() => i.remove(), 5000); }, 288000);
})();

/* ==UserConfig==
模式:
  readSaveData:
    title: "历史记录"
    description: "脚本启动时积分从哪里来"
    type: select
    default: "1：从本地长期历史读档（自动保存）"
    values: ["0：新局模式", "1：从本地长期历史读档（自动保存）"]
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
    default: "2：详细平铺版（报表流）"
    values: ["0：经典版", "1：详细紧凑版（驾驶舱）", "2：详细平铺版（报表流）"]
  injectMode:
    title: "UI 注入"
    description: "面板显示在哪里"
    type: select
    default: "3：强制模式"
    values: ["1：优先，10 秒悬浮舱（D）", "3：强制模式"]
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
    description: "主调度时钟周期，只要快于 LAN 即可任意配置"
    type: number
    default: 1
    min: 0.25
    unit: "秒"
  lanRefreshInterval:
    title: "LAN 刷新"
    description: "可独立配置，建议大于 WAN 刷新周期"
    type: number
    default: 3
    min: 0.5
    unit: "秒"
周期:
  周期类型:
    title: "统计周期"
    description: "到点自动清零并导出；选飞黄腾达则不开启此功能"
    type: select
    default: "M：每月"
    values: ["M：每月", "W：每周", "D：固定天数", "飞黄腾达：不开启周期重置与自动导出"]
  周_天设置:
    title: "周期锚点"
    description: "M：1~31 号 | W：0~6（周日~周六） | D：间隔天数（如 7）"
    type: number
    default: 1
  基准日期:
    title: "基准日期"
    description: "仅「固定天数」有效；填任意一个历史周期的零点，格式 YYYY-MM-DD"
    type: text
    default: "2026-06-20"
  报告时间:
    title: "提示时间"
    description: "相对周期零点的偏移分钟数；-4320 即提前 3 天"
    type: number
    default: -1080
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
    description: "拦截漫游产生的异常高网速；AP/有线桥接异常时选 1"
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