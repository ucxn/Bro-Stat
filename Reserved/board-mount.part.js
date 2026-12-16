/* @BroTech-Reserved board-pin-anchor.part.js */
  
        const oDC = Object.create(null);
        if (!iPO) {
      const M_RX = /([a-fA-F0-9]{2}[:-]){5}[a-fA-F0-9]{2}/;
      for (const n of aC.getElementsByClassName('config-item')) {
        const mM = n.getElementsByClassName('dev-number')[0]?.textContent.match(M_RX);
        if (mM) {
          oDC[mM[0].toLowerCase().replaceAll('-', ':')] = n;
        }
      }
    }
    else {
      for (const n of aC.getElementsByClassName('gege-list-item')) {
        const m = n.getAttribute('data-gege-mac');
        if (m) oDC[m] = n;
      }
    }
            if (bd.parentNode) {
        const setText = (id, text) => { const el = (bd._g ??= Object.create(null))[id] ??= bd.querySelector(id); if (el && el._t !== text) { el._t = text; _tN(el).nodeValue = text; } };