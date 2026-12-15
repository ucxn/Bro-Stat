function fOT(totalSec) {
		totalSec = totalSec | 0;
        if (totalSec < 0) return "";
		const d = (totalSec / 86400) | 0;
		let r = totalSec - d * 86400;
		const h = (r / 3600) | 0;
		r = r - h * 3600;
		const m = (r / 60) | 0;
		const s = r - m * 60;
        return d > 0
        ? `${d}天${h}时${m}分${s}秒`
        : `${h}小时${m}分${s}秒`;}

  const _macC = new Map();
  function nM(m) {
    if (!m) return '';
    let r = _macC.get(m);
    if (r !== void 0) return r;
    if (_macC.size > 256) _macC.clear();
    _macC.set(m, r = m.toLowerCase().replace(/-/g, ':').replace(/\s/g, ''));
    return r;
  }
  const _tN = e => e.firstChild || e.appendChild(document.createTextNode(''));
