/* AddMath: alat matematik untuk penjana soalan */
(function () {
  const MI = '−';
  const R = {
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    nz: (a, b) => { let v = 0; while (!v) v = a + Math.floor(Math.random() * (b - a + 1)); return v; },
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    sign: () => (Math.random() < 0.5 ? -1 : 1)
  };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  // nombor dengan tolak Unicode
  const n = (x) => (x < 0 ? MI + Math.abs(x) : String(x));
  // dalam kurungan jika negatif
  const p = (x) => (x < 0 ? '(' + n(x) + ')' : String(x));
  // pecahan dipermudah sebagai HTML
  function fr(a, b) {
    if (b === undefined) b = 1;
    if (b < 0) { a = -a; b = -b; }
    const g = gcd(a, b); a /= g; b /= g;
    if (b === 1) return n(a);
    return (a < 0 ? MI : '') + '<span class="fr"><span>' + Math.abs(a) + '</span><span>' + b + '</span></span>';
  }
  // pecahan sebagai teks a/b (untuk dalam ungkapan pendek)
  function ft(a, b) {
    if (b === undefined) b = 1;
    if (b < 0) { a = -a; b = -b; }
    const g = gcd(a, b); a /= g; b /= g;
    return b === 1 ? n(a) : n(a) + '/' + b;
  }
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sup = (k) => String(k).split('').map((c) => SUP[c] || c).join('');
  // polinomial: terms = [[pekali, kuasa]], v = pemboleh ubah
  function poly(terms, v) {
    v = v || 'x';
    let out = '';
    terms.forEach(([c, k]) => {
      if (!c) return;
      const abs = Math.abs(c);
      let body = k === 0 ? String(abs) : (abs === 1 ? '' : abs) + v + (k === 1 ? '' : sup(k));
      if (!out) out = (c < 0 ? MI : '') + body;
      else out += (c < 0 ? ' ' + MI + ' ' : ' + ') + body;
    });
    return out || '0';
  }
  // istilah bertanda untuk sambungan: "+ 3" atau "− 3"
  const sg = (x) => (x < 0 ? MI + ' ' + Math.abs(x) : '+ ' + x);
  // (x − a) atau (x + a)
  const xm = (a, v) => '(' + (v || 'x') + (a === 0 ? '' : a > 0 ? ' ' + MI + ' ' + a : ' + ' + Math.abs(a)) + ')';
  // nombor perpuluhan dibundarkan
  const dp = (x, k) => { const s = (Math.round(x * Math.pow(10, k)) / Math.pow(10, k)).toFixed(k); return s.replace('-', MI); };
  const sf = (x, k) => { if (x === 0) return '0'; const d = Math.ceil(Math.log10(Math.abs(x))); const pw = k - d; const m = Math.pow(10, pw); const v = Math.round(x * m) / m; return (pw > 0 ? v.toFixed(pw) : String(v)).replace('-', MI); };
  // punca kuasa dua dipermudah: k√m
  function surd(N) {
    let a = 1, b = N;
    for (let i = 2; i * i <= b; i++) while (b % (i * i) === 0) { a *= i; b /= i * i; }
    return { a, b, s: b === 1 ? String(a) : (a === 1 ? '' : a) + '√' + b };
  }
  const deg = (r) => (r * 180) / Math.PI, rad = (d) => (d * Math.PI) / 180;
  const fact = (k) => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };
  const nPr = (a, b) => fact(a) / fact(a - b), nCr = (a, b) => fact(a) / (fact(b) * fact(a - b));
  // taburan normal piawai: P(Z > z)
  function erf(x) { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; }
  const pz = (z) => 0.5 * (1 - erf(z / Math.SQRT2));
  // pilihan jawapan: correct + distractors [{t, why}] → senarai unik
  function opts(correct, wrong) {
    const seen = new Set([strip(correct)]);
    const out = [{ t: correct, ok: true }];
    for (const w of wrong) { const k = strip(w.t); if (!w.t || seen.has(k)) continue; seen.add(k); out.push(w); if (out.length === 4) break; }
    // isi pilihan yang kurang dengan mengubah satu nombor dalam jawapan betul
    for (let tries = 0; out.length < 4 && tries < 40; tries++) {
      const t = perturb(correct); const k = strip(t);
      if (t && !seen.has(k)) { seen.add(k); out.push({ t, why: 'Semak semula pengiraan langkah demi langkah.' }); }
    }
    return out;
  }
  function perturb(str) {
    const parts = String(str).split(/(<[^>]+>)/);
    const idx = []; parts.forEach((pt, i) => { if (i % 2 === 0) { const re = /(−?)(\d+(?:\.\d+)?)/g; let m; while ((m = re.exec(pt))) idx.push([i, m.index, m[0], m[1], m[2]]); } });
    if (!idx.length) {
      const L = []; parts.forEach((pt, i) => { if (i % 2 === 0) { const re = /[xyijt]/g; let m; while ((m = re.exec(pt))) L.push([i, m.index]); } });
      if (!L.length) return '';
      const [i, at] = L[Math.floor(Math.random() * L.length)];
      parts[i] = parts[i].slice(0, at) + (2 + Math.floor(Math.random() * 3)) + parts[i].slice(at);
      return parts.join('');
    }
    const [i, at, whole, neg, num] = idx[Math.floor(Math.random() * idx.length)];
    const dec = (num.split('.')[1] || '').length, step = dec ? Math.pow(10, -dec) * (1 + Math.floor(Math.random() * 9)) : 1 + Math.floor(Math.random() * 3);
    let v = (neg ? -1 : 1) * parseFloat(num) + (Math.random() < 0.5 ? -step : step);
    if (Math.random() < 0.25 && parseFloat(num) !== 0) v = -((neg ? -1 : 1) * parseFloat(num));
    const rep = (v < 0 ? MI : '') + Math.abs(v).toFixed(dec);
    parts[i] = parts[i].slice(0, at) + rep + parts[i].slice(at + whole.length);
    return parts.join('');
  }
  const strip = (s) => String(s).replace(/<[^>]+>/g, '|').replace(/\s+/g, '');
  // vektor xi + yj
  const vec = (x, y) => { const t = []; if (x) t.push((x < 0 ? MI : '') + (Math.abs(x) === 1 ? '' : Math.abs(x)) + 'i'); if (y) t.push((y < 0 ? MI : '') + (Math.abs(y) === 1 ? '' : Math.abs(y)) + 'j'); if (!t.length) return '0'; return t.length === 1 ? t[0] : t[0] + ' ' + (y < 0 ? MI + ' ' + t[1].slice(1) : '+ ' + t[1]); };
  window.AM = { vec, R, gcd, lcm, n, p, fr, ft, sup, poly, sg, xm, dp, sf, surd, deg, rad, fact, nPr, nCr, pz, opts, MI, CH: [], add(ch) { this.CH.push(ch); } };
})();
