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
      S._domRebuilt = !1;
      S._lastPanelState = iPO;
    }
    const oDC = S.oDC;
            if (bd.parentNode) {
        const g = bd._g, setText = (id, text) => { const el = g[id]; if (el && el._t !== text) { el._t = text; _tN(el).nodeValue = text; } };