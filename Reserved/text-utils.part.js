function fOT(totalSec) {
		if ((totalSec |= 0) < 0) return "";
		const d = (totalSec / 86400) | 0, h = ((totalSec -= d * 86400) / 3600) | 0, m = ((totalSec -= h * 3600) / 60) | 0;
        return d > 0
        ? `${d}天${h}时${m}分${totalSec - m * 60}秒`
        : `${h}小时${m}分${totalSec - m * 60}秒`;}

  const _macC = Object.create(null); let _macN = 0;
  function nM(m) {
    if (!m) return '';
    const r = _macC[m];
    if (r !== undefined) return r;
    if (!(++_macN & 255)) for (const k in _macC) delete _macC[k];
    return _macC[m] = m.toLowerCase().replaceAll('-', ':').replace(/\s/g, '');
  }
  const _tN = e => e.firstChild || e.appendChild(document.createTextNode(''));