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