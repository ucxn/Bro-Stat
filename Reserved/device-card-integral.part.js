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