const _spB = Array.from({ length: 64 }, () => 0);
      function getSpark(ringArr, headIdx, maxVal) {
        const k = 7 / maxVal, b = headIdx - 63;
        for (let i = 0, v; i < 64; i++) _spB[i] = (v = ringArr[(b + i) & 127]) < 4 ? 32 : 9601 + (v >= maxVal ? 7 : ((v * k) | 0) || 1);
        return String.fromCharCode.apply(null, _spB);
      }