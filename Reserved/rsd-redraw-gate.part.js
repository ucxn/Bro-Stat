//if (!isWanFetched) { cWU = cSU; cWD = cSD; }
      const ol = S.ol && S.ol.parentNode ? S.ol : (S.ol = document.getElementById('gege-global-overlay'));
      let cN = 0, iD = window.gegeForceUIRedraw;
      for (const m in cI) { cN++; if (!iD && !window.gegeRenderedMacs.has(m)) iD = !0; }
      if (cN !== window.gegeRenderedMacs.size) iD = !0;
      if (iD) {
        for (const m in S.cls) if (!cI[m]) {
          const cS = S.cls[m]; let dt = n - cS.lUT;
          if (dt > CONFIG.lanRefreshInterval * 1000) dt = CONFIG.lanRefreshInterval * 1000;
          cS.intUp += cS.upR * dt * 0.0005; cS.intDn += cS.dnR * dt * 0.0005;
          cS.upR = cS.dnR = 0; cS.lUT = n;
        }
      }
      if (ol && ol.style.display === 'block' && (iD || (cN > 0 && !ol.firstChild))) {
        bVD(ol, cI);
        window.gegeRenderedMacs.clear(); for (const m in cI) window.gegeRenderedMacs.add(m);
        window.gegeForceUIRedraw = !1;