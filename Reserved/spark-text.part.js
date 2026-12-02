const SPRK_CC = new Uint16Array([32, 9602, 9603, 9604, 9605, 9606, 9607, 9608]), _spB = new Uint16Array(64);
      function getSpark(ringArr, headIdx, maxVal) {
        const k = 7 / maxVal, b = headIdx - 63;
        for (let i = 0, v; i < 64; i++) _spB[i] = SPRK_CC[(v = ringArr[(b + i) & 127]) < 4 ? 0 : (v >= maxVal ? 7 : ((v * k) | 0) || 1)];
        return String.fromCharCode.apply(null, _spB);
      }
