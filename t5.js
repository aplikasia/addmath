/* Tingkatan 5: Bab 1–8 */
(function () {
  const { R, n, p, fr, ft, poly, sg, xm, dp, opts, gcd, nPr, nCr, fact, pz, MI } = AM;
  const S = (why, lines, mark) => ({ why, lines: [].concat(lines), mark });
  const PI = 3.142;

  /* ================= BAB 1 SUKATAN MEMBULAT ================= */
  AM.add({
    form: 5, n: 1, name: 'Sukatan Membulat',
    topics: [
      { code: '1.1', name: 'Radian', points: ['Satu radian ialah sudut yang dicangkum di pusat oleh lengkok yang sama panjang dengan jejari.', 'π rad = 180°; gunakan π = 3.142 dalam SPM.', 'Darjah ke radian: darab π/180. Radian ke darjah: darab 180/π.'],
        formulas: [['π rad = 180°', 'Hubungan asas'], ['θ rad = θ° × π/180', 'Darjah ke radian']],
        tip: 'Ke radian, π di atas (×π/180). Ke darjah, π di bawah (×180/π).',
        ex: { t: 'Tukar 60° kepada radian', lines: [['60 × 3.142/180', 'darab π/180'], ['= 1.047 rad', 'kira']] } },
      { code: '1.2', name: 'Panjang lengkok', points: ['Panjang lengkok s = jθ, dengan θ dalam radian.', 'Perimeter sektor = 2j + s.', 'Pastikan sudut ditukar kepada radian sebelum menggunakan rumus.'],
        formulas: [['s = jθ', 'Panjang lengkok, θ dalam radian']],
        tip: 'Rumus s = jθ HANYA untuk radian. Nampak simbol °? Tukar dahulu.',
        ex: { t: 'j = 5 cm, θ = 1.2 rad', lines: [['s = 5 × 1.2', 'gantikan'], ['= 6 cm', 'kira']] } },
      { code: '1.3', name: 'Luas sektor', points: ['Luas sektor A = ½ j²θ, θ dalam radian.', 'Luas tembereng = luas sektor − luas segi tiga = ½ j²(θ − sin θ).', 'Kalkulator mesti dalam mod RAD apabila mengira sin θ dengan θ dalam radian.'],
        formulas: [['A = ½ j²θ', 'Luas sektor'], ['Luas tembereng = ½ j²(θ − sin θ)', 'Sektor tolak segi tiga']],
        tip: 'Tukar mod kalkulator ke RAD untuk sin θ dalam tembereng; lupa mod ialah kesilapan paling biasa.',
        ex: { t: 'j = 4 cm, θ = 0.8 rad', lines: [['A = ½(4²)(0.8)', 'gantikan'], ['= 6.4 cm²', 'kira']] } },
      { code: '1.4', name: 'Aplikasi sukatan membulat', points: ['Pecahkan rajah kompleks kepada sektor, segi tiga dan tembereng.', 'Perimeter kawasan berlorek = jumlah lengkok dan sisi lurus yang membatasinya.'],
        formulas: [['Perimeter sektor = 2j + jθ', 'Dua jejari dan satu lengkok']],
        tip: 'Lorek dahulu, kemudian kenal pasti bentuk asas yang membinanya.',
        ex: { t: 'Perimeter sektor j = 6, θ = 1.5', lines: [['2(6) + 6(1.5)', 'gantikan'], ['= 21 cm', 'kira']] } }
    ],
    gens: [
      { id: '5-1-a', topic: '1.1', name: 'Tukar darjah dan radian', paper: 1, gen() {
        const toRad = Math.random() < 0.6;
        if (toRad) {
          const d = R.pick([25, 40, 50, 72, 105, 130, 145, 200, 250, 310]), r = (d * PI) / 180;
          return { q: `Tukarkan ${d}° kepada radian. Gunakan π = 3.142.`,
            opts: opts(dp(r, 3) + ' rad', [{ t: dp((d * 180) / PI, 3) + ' rad', why: 'Darjah ke radian: darab π/180, bukan 180/π.' }, { t: dp(d / 180, 3) + ' rad', why: 'π perlu didarab.' }, { t: dp((d * PI) / 360, 3) + ' rad', why: 'π rad = 180°, bukan 360°.' }]),
            steps: [S('Darab dengan π/180.', [`${d}° × 3.142/180`], 'K1'), S('Kira.', [`= ${dp(r, 3)} rad`], 'N1')], ans: dp(r, 3) + ' rad', rel: [['5-1', '1.2']] };
        }
        const r = R.pick([0.5, 0.8, 1.2, 1.5, 2.1, 2.5, 3.6, 4.2]), d = (r * 180) / PI;
        return { q: `Tukarkan ${r} rad kepada darjah. Gunakan π = 3.142.`,
          opts: opts(dp(d, 2) + '°', [{ t: dp((r * PI) / 180, 2) + '°', why: 'Radian ke darjah: darab 180/π.' }, { t: dp(r * 180, 2) + '°', why: 'Bahagi dengan π juga.' }, { t: dp((r * 360) / PI, 2) + '°', why: 'π rad = 180°, bukan 360°.' }]),
          steps: [S('Darab dengan 180/π.', [`${r} × 180/3.142`], 'K1'), S('Kira.', [`= ${dp(d, 2)}°`], 'N1')], ans: dp(d, 2) + '°', rel: [['5-1', '1.2']] };
      } },
      { id: '5-1-b', topic: '1.2', name: 'Panjang lengkok dan perimeter sektor', paper: 1, gen() {
        const j = R.int(4, 15), deg = Math.random() < 0.5, th = deg ? R.pick([40, 60, 75, 100, 120, 135]) : R.pick([0.6, 0.9, 1.2, 1.4, 1.8, 2.2]);
        const r = deg ? (th * PI) / 180 : th, s = j * r, per = 2 * j + s;
        const steps = [];
        if (deg) steps.push(S('Tukar sudut kepada radian.', [`θ = ${th} × 3.142/180 = ${dp(r, 4)} rad`], 'K1'));
        steps.push(S('Panjang lengkok s = jθ.', [`s = ${j} × ${deg ? dp(r, 4) : th} = ${dp(s, 2)} cm`], 'K1'));
        steps.push(S('Perimeter = 2j + s.', [`= 2(${j}) + ${dp(s, 2)} = ${dp(per, 2)} cm`], 'N1'));
        return { q: `Sebuah sektor bulatan berjejari ${j} cm mencangkum sudut ${deg ? th + '°' : th + ' rad'} di pusat. Cari perimeter sektor itu. ${deg ? 'Gunakan π = 3.142.' : ''}`,
          opts: opts(dp(per, 2) + ' cm', [{ t: dp(s, 2) + ' cm', why: 'itu panjang lengkok sahaja; perimeter termasuk dua jejari.' }, { t: dp(j + s, 2) + ' cm', why: 'Ada DUA jejari.' }, { t: dp(2 * j + j * (deg ? th : th), 2) + ' cm', why: deg ? 'Sudut mesti dalam radian.' : 'Semak semula.' }]),
          steps, ans: dp(per, 2) + ' cm', rel: [['5-1', '1.1'], ['5-1', '1.3']] };
      } },
      { id: '5-1-c', topic: '1.3', name: 'Luas sektor', paper: 1, gen() {
        const j = R.int(3, 14), th = R.pick([0.5, 0.8, 1.1, 1.3, 1.6, 2.4]), A = 0.5 * j * j * th;
        return { q: `Cari luas sektor bulatan berjejari ${j} cm dengan sudut pusat ${th} rad.`,
          opts: opts(dp(A, 2) + ' cm²', [{ t: dp(j * j * th, 2) + ' cm²', why: 'Rumus ialah ½ j²θ; jangan lupa ½.' }, { t: dp(0.5 * j * th, 2) + ' cm²', why: 'Jejari mesti dikuasaduakan.' }, { t: dp(j * th, 2) + ' cm²', why: 'itu panjang lengkok.' }]),
          steps: [S('Gunakan A = ½ j²θ.', [`A = ½ × ${j}² × ${th}`], 'K1'), S('Kira.', [`A = ${dp(A, 2)} cm²`], 'N1')], ans: dp(A, 2) + ' cm²', rel: [['5-1', '1.2']] };
      } },
      { id: '5-1-d', topic: '1.4', name: 'Luas tembereng', paper: 2, gen() {
        const j = R.int(5, 12), th = R.pick([0.8, 1.0, 1.2, 1.5, 1.8, 2.0]);
        const sec = 0.5 * j * j * th, tri = 0.5 * j * j * Math.sin(th), seg = sec - tri;
        return { q: `Sebuah sektor OAB berjejari ${j} cm dengan ∠AOB = ${th} rad. Cari luas tembereng yang dibatasi oleh perentas AB dan lengkok AB.`,
          opts: opts(dp(seg, 2) + ' cm²', [{ t: dp(sec - 0.5 * j * j * Math.sin((th * Math.PI) / 180), 2) + ' cm²', why: 'Kalkulator dalam mod DEG; sin θ mesti dikira dalam mod RAD.' }, { t: dp(sec, 2) + ' cm²', why: 'itu luas sektor; tolak luas segi tiga OAB.' }, { t: dp(sec + tri, 2) + ' cm²', why: 'Luas segi tiga perlu DITOLAK.' }]),
          steps: [S('Luas sektor OAB.', [`½ × ${j}² × ${th} = ${dp(sec, 4)} cm²`], 'K1'),
            S('Luas segi tiga OAB (kalkulator mod RAD).', [`½ × ${j}² × sin ${th} = ${dp(tri, 4)} cm²`], 'K1'),
            S('Luas tembereng = sektor − segi tiga.', [`${dp(sec, 4)} − ${dp(tri, 4)} = ${dp(seg, 2)} cm²`], 'N1')],
          ans: dp(seg, 2) + ' cm²', rel: [['5-1', '1.3'], ['4-9', '9.3']] };
      } }
    ]
  });

  /* ================= BAB 2 PEMBEZAAN ================= */
  AM.add({
    form: 5, n: 2, name: 'Pembezaan',
    topics: [
      { code: '2.1', name: 'Had dan hubungannya dengan pembezaan', points: ['Had f(x) apabila x → a ialah nilai yang didekati f(x).', 'Jika penggantian terus memberi 0/0, faktorkan dan permudahkan dahulu.', 'Pembezaan prinsip pertama: dy/dx = had (δy/δx) apabila δx → 0.'],
        formulas: [['dy/dx = had (δx→0) δy/δx', 'Prinsip pertama']],
        tip: 'Dapat 0/0? Itu tanda ada faktor sepunya. Faktorkan, batalkan, kemudian ganti.',
        ex: { t: 'had (x→2) (x² − 4)/(x − 2)', lines: [['(x + 2)(x − 2)/(x − 2)', 'faktorkan'], ['= x + 2 → 4', 'ganti x = 2']] } },
      { code: '2.2', name: 'Pembezaan peringkat pertama', points: ['d/dx (axⁿ) = naxⁿ⁻¹; pembezaan pemalar ialah 0.', 'Petua rantai: d/dx (ax + b)ⁿ = na(ax + b)ⁿ⁻¹.', 'Petua hasil darab: d(uv)/dx = u dv/dx + v du/dx.', 'Petua hasil bahagi: d(u/v)/dx = (v du/dx − u dv/dx)/v².'],
        formulas: [['d/dx (axⁿ) = naxⁿ⁻¹', 'Petua kuasa'], ['dy/dx = dy/du × du/dx', 'Petua rantai'], ['d(uv)/dx = u v′ + v u′', 'Hasil darab'], ['d(u/v)/dx = (v u′ − u v′)/v²', 'Hasil bahagi']],
        tip: 'Kuasa turun ke depan, kuasa tolak satu. Untuk rantai, jangan lupa darab terbitan bahagian dalam.',
        ex: { t: 'y = (3x + 1)⁴', lines: [['dy/dx = 4(3x + 1)³ × 3', 'petua rantai'], ['= 12(3x + 1)³', 'permudahkan']] } },
      { code: '2.3', name: 'Pembezaan peringkat kedua', points: ['d²y/dx² ialah pembezaan bagi dy/dx.', 'Digunakan untuk menentukan jenis titik pegun.'],
        formulas: [['d²y/dx² = d/dx (dy/dx)', 'Terbitan kedua']],
        tip: 'Kedua positif → senyum (∪) → minimum. Kedua negatif → masam (∩) → maksimum.',
        ex: { t: 'y = x³ − 2x', lines: [['dy/dx = 3x² − 2', 'pertama'], ['d²y/dx² = 6x', 'kedua']] } },
      { code: '2.4', name: 'Aplikasi pembezaan', points: ['Kecerunan tangen pada x = a ialah nilai dy/dx pada x = a.', 'Garis normal berserenjang dengan tangen: m<sub>normal</sub> = −1/m<sub>tangen</sub>.', 'Titik pegun apabila dy/dx = 0; guna d²y/dx² untuk jenisnya.', 'Kadar perubahan berkait: dy/dt = dy/dx × dx/dt. Perubahan kecil: δy ≈ (dy/dx) δx.'],
        formulas: [['y − y₁ = m(x − x₁)', 'Persamaan tangen'], ['dy/dt = dy/dx × dx/dt', 'Kadar perubahan berkait'], ['δy ≈ (dy/dx) δx', 'Perubahan kecil']],
        tip: 'Tangen: titik + kecerunan. Kecerunan datang daripada dy/dx; titik datang daripada persamaan lengkung.',
        ex: { t: 'Tangen y = x² di x = 3', lines: [['m = 2(3) = 6, titik (3, 9)', 'dy/dx'], ['y − 9 = 6(x − 3)', 'persamaan'], ['y = 6x − 9', 'permudahkan']] } }
    ],
    gens: [
      { id: '5-2-a', topic: '2.1', name: 'Had dengan pemfaktoran', paper: 1, gen() {
        let r = R.nz(-5, 5), s = R.nz(-6, 6); while (s === r) s = R.nz(-6, 6);
        const val = r - s;
        return { q: `Cari had (x → ${n(r)}) (${poly([[1, 2], [-(r + s), 1], [r * s, 0]])}) / (x ${sg(-r)}).`,
          opts: opts(n(val), [{ t: '0', why: 'Penggantian terus memberi 0/0; faktorkan dahulu.' }, { t: n(r + s), why: 'Selepas membatalkan faktor, ganti x = ' + n(r) + ' ke dalam (x ' + sg(-s) + ').' }, { t: n(s - r), why: 'Semak tanda selepas penggantian.' }]),
          steps: [S('Penggantian terus memberi 0/0, maka faktorkan pengangka.', [`${xm(r)}${xm(s)} / ${xm(r)}`], 'K1'), S('Batalkan faktor sepunya.', [`= x ${sg(-s)}`]), S(`Ganti x = ${n(r)}.`, [`= ${n(r)} ${sg(-s)} = ${n(val)}`], 'N1')],
          ans: n(val), rel: [['5-2', '2.2']] };
      } },
      { id: '5-2-b', topic: '2.2', name: 'Kecerunan polinomial pada satu titik', paper: 1, gen() {
        const a = R.nz(-3, 4), b = R.nz(-5, 5), c = R.int(-8, 8), d = R.int(-9, 9), k = R.nz(-3, 3);
        const g = 3 * a * k * k + 2 * b * k + c;
        return { q: `Diberi y = ${poly([[a, 3], [b, 2], [c, 1], [d, 0]])}. Cari nilai dy/dx apabila x = ${n(k)}.`,
          opts: opts(n(g), [{ t: n(a * k * k * k + b * k * k + c * k + d), why: 'itu nilai y, bukan dy/dx.' }, { t: n(3 * a * k * k + 2 * b * k + c + d), why: 'Pembezaan pemalar ialah 0.' }, { t: n(3 * a * k * k + 2 * b * k), why: `Pembezaan ${poly([[c, 1]])} ialah ${n(c)}.` }]),
          steps: [S('Bezakan setiap sebutan dengan d/dx(axⁿ) = naxⁿ⁻¹.', [`dy/dx = ${poly([[3 * a, 2], [2 * b, 1], [c, 0]])}`], 'K1'), S(`Ganti x = ${n(k)}.`, [`= ${3 * a === 1 ? '' : n(3 * a)}(${n(k)})² ${sg(2 * b)}(${n(k)}) ${sg(c)}`, `= ${n(g)}`], 'N1')],
          ans: n(g), rel: [['5-2', '2.4']] };
      } },
      { id: '5-2-c', topic: '2.2', name: 'Petua rantai', paper: 1, gen() {
        const a = R.nz(-3, 4), b = R.nz(-4, 4), m = R.int(2, 5), k = R.int(-2, 2);
        const inner = a * k + b, g = m * a * Math.pow(inner, m - 1);
        const ex = (c) => `${c === 1 ? '' : n(c)}(${poly([[a, 1], [b, 0]])})${AM.sup(m - 1) === '¹' ? '' : AM.sup(m - 1)}`;
        return { q: `Diberi y = (${poly([[a, 1], [b, 0]])})${AM.sup(m)}. Cari dy/dx dan nilainya apabila x = ${n(k)}.`,
          opts: opts(`dy/dx = ${ex(m * a)}; nilai ${n(g)}`, [{ t: `dy/dx = ${ex(m)}; nilai ${n(m * Math.pow(inner, m - 1))}`, why: `Petua rantai: darab juga dengan terbitan bahagian dalam (${n(a)}).` }, { t: `dy/dx = ${ex(m * a)}; nilai ${n(-g)}`, why: 'Semak tanda semasa mengganti nilai x.' }, { t: `dy/dx = ${m * a === 1 ? '' : n(m * a)}(${poly([[a, 1], [b, 0]])})${AM.sup(m)}; nilai ${n(m * a * Math.pow(inner, m))}`, why: 'Kuasa mesti dikurangkan satu.' }]),
          steps: [S('Petua rantai: d/dx (ax + b)ⁿ = n(ax + b)ⁿ⁻¹ × a.', [`dy/dx = ${m}(${poly([[a, 1], [b, 0]])})${AM.sup(m - 1)} × ${p(a)}`, `= ${ex(m * a)}`], 'K1'), S(`Ganti x = ${n(k)}.`, [`= ${n(m * a)}(${n(inner)})${AM.sup(m - 1)} = ${n(g)}`], 'N1')],
          ans: `dy/dx = ${ex(m * a)}; nilai ${n(g)}`, rel: [['5-2', '2.4']] };
      } },
      { id: '5-2-d', topic: '2.2', name: 'Petua hasil darab', paper: 1, gen() {
        const pp = R.nz(-3, 3), q = R.nz(-5, 5), r = R.nz(-3, 3), s = R.nz(-5, 5), k = R.nz(-2, 2);
        const u = pp * k + q, v = r * k * k + s, du = pp, dv = 2 * r * k, g = u * dv + v * du;
        return { q: `Diberi y = (${poly([[pp, 1], [q, 0]])})(${poly([[r, 2], [s, 0]])}). Cari nilai dy/dx apabila x = ${n(k)}.`,
          opts: opts(n(g), [{ t: n(du * dv), why: 'Petua hasil darab: u dv/dx + v du/dx, bukan du/dx × dv/dx.' }, { t: n(u * dv), why: 'Tambah juga v du/dx.' }, { t: n(u * dv - v * du), why: 'Petua hasil darab menggunakan tambah.' }]),
          steps: [S('Katakan u dan v, kemudian bezakan.', [`u = ${poly([[pp, 1], [q, 0]])},  du/dx = ${n(pp)}`, `v = ${poly([[r, 2], [s, 0]])},  dv/dx = ${poly([[2 * r, 1]])}`], 'K1'),
            S('Gunakan dy/dx = u dv/dx + v du/dx.', [`dy/dx = (${poly([[pp, 1], [q, 0]])})(${poly([[2 * r, 1]])}) + (${poly([[r, 2], [s, 0]])})(${n(pp)})`], 'K1'),
            S(`Ganti x = ${n(k)}.`, [`= (${n(u)})(${n(dv)}) + (${n(v)})(${n(du)})`, `= ${n(g)}`], 'N1')],
          ans: n(g), rel: [['5-2', '2.4']] };
      } },
      { id: '5-2-e', topic: '2.4', name: 'Persamaan tangen', paper: 2, gen() {
        const b = R.nz(-6, 6), c = R.int(-8, 8); let k = R.nz(-3, 4); while (2 * k + b === 0) k = R.nz(-3, 4); const y0 = k * k + b * k + c, m = 2 * k + b, ci = y0 - m * k;
        const L = (mm, cc) => `y = ${poly([[mm, 1], [cc, 0]])}`;
        return { q: `Cari persamaan tangen kepada lengkung y = ${poly([[1, 2], [b, 1], [c, 0]])} pada titik di mana x = ${n(k)}.`,
          opts: opts(L(m, ci), [{ t: L(k * k + b, y0 - (k * k + b) * k), why: 'Semak kecerunan: dy/dx = 2x ' + sg(b) + '.' }, { t: L(m, y0), why: 'Pintasan bukan nilai y titik; gunakan y − y₁ = m(x − x₁).' }, { t: L(m, -ci), why: 'Semak tanda semasa mengembangkan.' }]),
          steps: [S('Cari koordinat titik.', [`y = (${n(k)})² ${sg(b)}(${n(k)}) ${sg(c)} = ${n(y0)}`, `Titik (${n(k)}, ${n(y0)})`], 'K1'),
            S('Cari kecerunan tangen.', [`dy/dx = 2x ${sg(b)}`, `m = 2(${n(k)}) ${sg(b)} = ${n(m)}`], 'K1'),
            S('Gunakan y − y₁ = m(x − x₁).', [`y − ${p(y0)} = ${n(m)}(x − ${p(k)})`, L(m, ci)], 'N1')],
          ans: L(m, ci), rel: [['5-2', '2.2'], ['4-7', '7.2']] };
      } },
      { id: '5-2-f', topic: '2.4', name: 'Titik pegun dan jenisnya', paper: 2, gen() {
        const h = R.int(1, 3), c = R.int(-6, 6);
        const ymin = h * h * h - 3 * h * h * h + c, ymax = -h * h * h + 3 * h * h * h + c;
        return { q: `Lengkung y = ${poly([[1, 3], [-3 * h * h, 1], [c, 0]])} mempunyai dua titik pegun. Cari koordinat titik minimum.`,
          opts: opts(`(${h}, ${n(ymin)})`, [{ t: `(${n(-h)}, ${n(ymax)})`, why: 'itu titik maksimum kerana d²y/dx² < 0 di x = ' + n(-h) + '.' }, { t: `(${h}, ${n(ymax)})`, why: 'Ganti x ke dalam persamaan lengkung untuk mendapat y.' }, { t: `(${h * h}, ${n(c)})`, why: 'Selesaikan 3x² − ' + 3 * h * h + ' = 0 dengan betul.' }]),
          steps: [S('Bezakan dan samakan dengan 0.', [`dy/dx = 3x² − ${3 * h * h} = 0`, `x² = ${h * h},  x = ±${h}`], 'K1'),
            S('Tentukan jenis dengan d²y/dx².', [`d²y/dx² = 6x`, `x = ${h}: d²y/dx² = ${6 * h} > 0 → minimum`, `x = ${n(-h)}: d²y/dx² = ${n(-6 * h)} < 0 → maksimum`], 'K1'),
            S(`Ganti x = ${h} ke dalam y.`, [`y = ${h}³ − ${3 * h * h}(${h}) ${sg(c)} = ${n(ymin)}`, `Titik minimum (${h}, ${n(ymin)})`], 'N1')],
          ans: `(${h}, ${n(ymin)})`, rel: [['5-2', '2.3']] };
      } },
      { id: '5-2-g', topic: '2.4', name: 'Kadar perubahan berkait', paper: 1, gen() {
        const k = R.pick([0.2, 0.3, 0.5, 2, 3]), r = R.int(2, 10), coef = 2 * r * k;
        const pi = (v) => `${dp(v, 1).replace(/\.0$/, '')}π cm² s⁻¹`;
        return { q: `Jejari sebuah bulatan bertambah dengan kadar ${k} cm s⁻¹. Cari kadar perubahan luas bulatan apabila jejarinya ${r} cm.`,
          opts: opts(pi(coef), [{ t: pi(r * r * k), why: 'dA/dr = 2πr, bukan πr².' }, { t: pi(2 * r), why: 'Darab dengan dr/dt = ' + k + '.' }, { t: pi(r * k), why: 'dA/dr = 2πr; jangan lupa 2.' }]),
          steps: [S('Tulis A = πr² dan bezakan.', ['dA/dr = 2πr'], 'K1'), S('Gunakan dA/dt = dA/dr × dr/dt.', [`dA/dt = 2π(${r}) × ${k}`], 'K1'), S('Kira.', [`= ${pi(coef)}`], 'N1')],
          ans: pi(coef), rel: [['5-2', '2.2']] };
      } }
    ]
  });

  /* ================= BAB 3 PENGAMIRAN ================= */
  // nombor nisbah ringkas [pengangka, penyebut]
  const Q = (a, b) => { const g = gcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
  const qa = (x, y) => Q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
  const qm = (x, k) => Q(x[0] * k, x[1]);
  AM.add({
    form: 5, n: 3, name: 'Pengamiran',
    topics: [
      { code: '3.1', name: 'Pengamiran sebagai songsangan pembezaan', points: ['Jika d/dx [F(x)] = f(x), maka ∫ f(x) dx = F(x) + c.', 'Pemalar c wujud kerana pembezaan pemalar ialah 0.'],
        formulas: [['d/dx F(x) = f(x) ⇔ ∫ f(x) dx = F(x) + c', 'Hubungan pembezaan dan pengamiran']],
        tip: 'Kamiran mengundur pembezaan: tambah satu pada kuasa, kemudian bahagi dengan kuasa baharu.',
        ex: { t: 'd/dx (x³) = 3x²', lines: [['∫ 3x² dx = x³ + c', 'songsangan']] } },
      { code: '3.2', name: 'Kamiran tak tentu', points: ['∫ axⁿ dx = axⁿ⁺¹/(n + 1) + c, n ≠ −1.', '∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + c.', 'Gunakan titik yang diberi untuk mencari c dan persamaan lengkung.'],
        formulas: [['∫ axⁿ dx = axⁿ⁺¹/(n + 1) + c', 'Petua kuasa'], ['∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹/[a(n + 1)] + c', 'Bentuk linear dikuasakan']],
        tip: 'Kamiran tak tentu SENTIASA ada + c. Lupa c, hilang markah.',
        ex: { t: '∫ (6x² − 4x) dx', lines: [['= 6x³/3 − 4x²/2 + c', 'petua kuasa'], ['= 2x³ − 2x² + c', 'permudahkan']] } },
      { code: '3.3', name: 'Kamiran tentu', points: ['∫ₐᵇ f(x) dx = F(b) − F(a).', '∫ₐᵇ k f(x) dx = k ∫ₐᵇ f(x) dx dan ∫ₐᵃ f(x) dx = 0.', 'Luas di bawah lengkung = ∫ y dx; luas di bawah paksi-x bernilai negatif, ambil nilai mutlak.', 'Isi padu kisaran 360° pada paksi-x: π ∫ y² dx.'],
        formulas: [['∫ₐᵇ f(x) dx = F(b) − F(a)', 'Kamiran tentu'], ['Luas = ∫ₐᵇ y dx', 'Luas dengan paksi-x'], ['Isi padu = π ∫ₐᵇ y² dx', 'Kisaran pada paksi-x']],
        tip: 'Atas tolak bawah: F(had atas) − F(had bawah). Tiada + c dalam kamiran tentu.',
        ex: { t: '∫₁³ 2x dx', lines: [['[x²]₁³', 'kamirkan'], ['= 9 − 1 = 8', 'atas tolak bawah']] } },
      { code: '3.4', name: 'Aplikasi pengamiran', points: ['Daripada kecerunan dy/dx, kamirkan untuk mendapat persamaan lengkung.', 'Daripada kadar perubahan, kamirkan untuk mendapat jumlah perubahan.'],
        formulas: [['y = ∫ (dy/dx) dx', 'Persamaan lengkung daripada kecerunan']],
        tip: 'Kamir, tambah c, ganti titik, cari c, tulis semula.',
        ex: { t: 'dy/dx = 2x, lalu (1, 4)', lines: [['y = x² + c', 'kamirkan'], ['4 = 1 + c, c = 3', 'ganti titik'], ['y = x² + 3', 'persamaan']] } }
    ],
    gens: [
      { id: '5-3-a', topic: '3.2', name: 'Kamiran tak tentu polinomial', paper: 1, gen() {
        const a = 3 * R.nz(-3, 3), b = 2 * R.nz(-4, 4), c = R.nz(-7, 7);
        const ans = poly([[a / 3, 3], [b / 2, 2], [c, 1]]) + ' + c';
        return { q: `Cari ∫ (${poly([[a, 2], [b, 1], [c, 0]])}) dx.`,
          opts: opts(ans, [{ t: poly([[2 * a, 1], [b, 0]]), why: 'itu pembezaan, bukan pengamiran.' }, { t: poly([[a, 3], [b, 2], [c, 1]]) + ' + c', why: 'Bahagi dengan kuasa baharu.' }, { t: poly([[a / 3, 3], [b / 2, 2], [c, 1]]), why: 'Kamiran tak tentu mesti ada + c.' }]),
          steps: [S('Gunakan ∫ axⁿ dx = axⁿ⁺¹/(n + 1) untuk setiap sebutan.', [`= ${n(a)}x³/3 ${sg(b)}x²/2 ${sg(c)}x + c`], 'K1'), S('Permudahkan.', [`= ${ans}`], 'N1')],
          ans, rel: [['5-3', '3.1']] };
      } },
      { id: '5-3-b', topic: '3.4', name: 'Persamaan lengkung daripada kecerunan', paper: 2, gen() {
        const a = 2 * R.nz(-3, 3), b = R.nz(-6, 6), x0 = R.nz(-3, 3), C = R.int(-8, 8);
        const y0 = (a / 2) * x0 * x0 + b * x0 + C;
        const L = (cc) => `y = ${poly([[a / 2, 2], [b, 1], [cc, 0]])}`;
        return { q: `Kecerunan suatu lengkung diberi oleh dy/dx = ${poly([[a, 1], [b, 0]])}. Lengkung itu melalui titik (${n(x0)}, ${n(y0)}). Cari persamaan lengkung itu.`,
          opts: opts(L(C), [{ t: L(y0), why: 'Pemalar c bukan nilai y titik; gantikan titik untuk mencarinya.' }, { t: `y = ${poly([[a, 2], [b, 1], [C, 0]])}`, why: 'Bahagi dengan kuasa baharu: ' + n(a) + 'x²/2.' }, { t: L(-C), why: 'Semak tanda semasa mencari c.' }]),
          steps: [S('Kamirkan dy/dx.', [`y = ${poly([[a / 2, 2], [b, 1]])} + c`], 'K1'), S('Ganti titik yang diberi.', [`${n(y0)} = ${n(a / 2)}(${n(x0)})² ${sg(b)}(${n(x0)}) + c`, `c = ${n(C)}`], 'K1'), S('Tulis persamaan.', [L(C)], 'N1')],
          ans: L(C), rel: [['5-3', '3.2']] };
      } },
      { id: '5-3-c', topic: '3.3', name: 'Kamiran tentu', paper: 1, gen() {
        const a = R.nz(-4, 4), b = R.nz(-6, 6), lo = R.int(-2, 1), hi = lo + R.int(1, 3);
        const F = (x) => qa(Q(a * x * x * x, 3), Q(b * x * x, 2));
        const val = qa(F(hi), qm(F(lo), -1));
        const s = (q) => fr(q[0], q[1]);
        const D = qa(qm(Q(2 * a * hi + b, 1), 1), Q(-(2 * a * lo + b), 1));
        return { q: `Nilaikan ∫<sub>${n(lo)}</sub><sup>${hi}</sup> (${poly([[a, 2], [b, 1]])}) dx.`,
          opts: opts(s(val), [{ t: s(qa(F(lo), qm(F(hi), -1))), why: 'Had atas tolak had bawah: F(' + hi + ') − F(' + n(lo) + ').' }, { t: s(F(hi)), why: 'Tolak juga F(had bawah).' }, { t: s(D), why: 'Itu beza nilai terbitan; kamirkan dahulu, bukan bezakan.' }]),
          steps: [S('Kamirkan.', [`[${n(a)}x³/3 ${sg(b)}x²/2]`], 'K1'),
            S('Ganti had atas dan had bawah.', [`= (${n(a)}(${hi})³/3 ${sg(b)}(${hi})²/2) − (${n(a)}(${n(lo)})³/3 ${sg(b)}(${n(lo)})²/2)`, `= ${s(F(hi))} − (${s(F(lo))})`], 'K1'),
            S('Kira.', [`= ${s(val)}`], 'N1')],
          ans: s(val), rel: [['5-3', '3.2']] };
      } },
      { id: '5-3-d', topic: '3.3', name: 'Luas di bawah lengkung', paper: 2, gen() {
        const c = R.int(1, 6), m = R.int(1, 4);
        const area = Q(m * m * m + 3 * c * m, 3), s = (q) => fr(q[0], q[1]) + ' unit²';
        return { q: `Cari luas rantau yang dibatasi oleh lengkung y = x² + ${c}, paksi-x, paksi-y dan garis x = ${m}.`,
          opts: opts(s(area), [{ t: s(Q(m * m * m + c * m, 1)), why: '∫ x² dx = x³/3, bukan x³.' }, { t: s(Q(2 * m, 1)), why: 'Luas ialah kamiran y, bukan terbitannya.' }, { t: s(Q(m * m + c, 1)), why: 'Itu nilai y pada x = ' + m + '; luas perlu dikamir.' }]),
          steps: [S('Luas = ∫ y dx dari 0 hingga ' + m + '.', [`∫<sub>0</sub><sup>${m}</sup> (x² + ${c}) dx`], 'K1'), S('Kamirkan dan ganti had.', [`= [x³/3 + ${c}x]<sub>0</sub><sup>${m}</sup>`, `= ${m * m * m}/3 + ${c * m} − 0`], 'K1'), S('Kira.', [`= ${s(area)}`], 'N1')],
          ans: s(area), rel: [['5-3', '3.4']] };
      } },
      { id: '5-3-e', topic: '3.3', name: 'Hukum kamiran tentu', paper: 1, gen() {
        const lo = R.int(0, 2), hi = lo + R.int(2, 4), k = R.nz(-6, 9), A = R.int(2, 4), B = R.nz(-4, 5);
        const val = A * k + B * (hi - lo);
        return { q: `Diberi ∫<sub>${lo}</sub><sup>${hi}</sup> f(x) dx = ${n(k)}. Cari ∫<sub>${lo}</sub><sup>${hi}</sup> [${A}f(x) ${sg(B)}] dx.`,
          opts: opts(n(val), [{ t: n(A * k + B), why: `∫ ${n(B)} dx dari ${lo} hingga ${hi} = ${n(B)}(${hi} − ${lo}), bukan ${n(B)}.` }, { t: n(A * k), why: 'Kamirkan juga pemalar.' }, { t: n(k + B * (hi - lo)), why: `Pemalar ${A} boleh dikeluarkan: ${A} × ${n(k)}.` }]),
          steps: [S('Pecahkan kamiran.', [`${A}∫ f(x) dx + ∫ ${n(B)} dx`], 'K1'), S('Ganti nilai dan kamirkan pemalar.', [`= ${A}(${n(k)}) + [${n(B)}x]<sub>${lo}</sub><sup>${hi}</sup>`, `= ${n(A * k)} + ${p(B * (hi - lo))}`], 'K1'), S('Kira.', [`= ${n(val)}`], 'N1')],
          ans: n(val), rel: [['5-3', '3.2']] };
      } }
    ]
  });

  /* ================= BAB 4 PILIH ATUR DAN GABUNGAN ================= */
  AM.add({
    form: 5, n: 4, name: 'Pilih Atur dan Gabungan',
    topics: [
      { code: '4.1', name: 'Pilih atur', points: ['Pilih atur ialah susunan; tertib PENTING.', 'Bilangan susunan n objek berbeza: n!.', 'Bilangan susunan r daripada n objek: ⁿPᵣ = n!/(n − r)!.', 'Syarat khas: susun objek bersyarat dahulu (contohnya huruf pertama), kemudian yang lain.'],
        formulas: [['ⁿPᵣ = n!/(n − r)!', 'Pilih atur r daripada n'], ['n!/(a! b!)', 'Susunan dengan objek berulang']],
        tip: 'SuSun = pilih aTur. Tanya: adakah AB berbeza dengan BA? Ya → pilih atur.',
        ex: { t: 'Susun 3 daripada 5 buku', lines: [['⁵P₃ = 5 × 4 × 3', 'pilih atur'], ['= 60', 'kira']] } },
      { code: '4.2', name: 'Gabungan', points: ['Gabungan ialah pemilihan; tertib TIDAK penting.', 'ⁿCᵣ = n!/[r!(n − r)!].', '"Sekurang-kurangnya satu" = jumlah − tiada langsung.', 'Untuk dua kumpulan, darab gabungan setiap kumpulan.'],
        formulas: [['ⁿCᵣ = n!/[r!(n − r)!]', 'Gabungan r daripada n'], ['ⁿCᵣ = ⁿCₙ₋ᵣ', 'Simetri']],
        tip: 'Pilih ahli jawatankuasa (tanpa jawatan) → gabungan. Pilih pengerusi dan setiausaha → pilih atur.',
        ex: { t: 'Pilih 2 daripada 5 murid', lines: [['⁵C₂ = 5!/(2! 3!)', 'gabungan'], ['= 10', 'kira']] } }
    ],
    gens: [
      { id: '5-4-a', topic: '4.1', name: 'Pilih atur r daripada n', paper: 1, gen() {
        const N = R.int(5, 9), r = R.int(2, Math.min(5, N - 1)), thing = R.pick(['buku yang berbeza', 'pingat yang berbeza', 'kerusi warna berbeza']);
        return { q: `Berapakah bilangan cara untuk menyusun ${r} daripada ${N} ${thing} dalam satu baris?`,
          opts: opts(String(nPr(N, r)), [{ t: String(nCr(N, r)), why: 'Susunan mementingkan tertib; guna pilih atur, bukan gabungan.' }, { t: String(fact(N)), why: `Hanya ${r} disusun, bukan semua ${N}.` }, { t: String(N * r), why: 'Guna ⁿPᵣ = n!/(n − r)!.' }]),
          steps: [S('Tertib penting, maka guna pilih atur.', [`<sup>${N}</sup>P<sub>${r}</sub> = ${N}!/(${N} − ${r})!`], 'K1'), S('Kira.', [`= ${Array.from({ length: r }, (_, i) => N - i).join(' × ')} = ${nPr(N, r)}`], 'N1')],
          ans: String(nPr(N, r)), rel: [['5-4', '4.2']] };
      } },
      { id: '5-4-b', topic: '4.1', name: 'Susunan huruf bersyarat', paper: 1, gen() {
        const W = R.pick(['PELANGI', 'BERSATU', 'KUNYIT', 'MINDA', 'SULTAN', 'BUDIMAN']);
        const L = W.length, V = W.split('').filter((c) => 'AEIOU'.includes(c)).length, C = L - V, vowelFirst = Math.random() < 0.5;
        const k = vowelFirst ? V : C, ans = k * fact(L - 1);
        const kind = vowelFirst ? 'vokal' : 'konsonan';
        return { q: `Cari bilangan cara untuk menyusun semua huruf dalam perkataan ${W} jika susunan itu mesti bermula dengan huruf ${kind}.`,
          opts: opts(String(ans), [{ t: String(fact(L)), why: 'Syarat huruf pertama mesti diambil kira.' }, { t: String(k * fact(L)), why: `Selepas huruf pertama dipilih, tinggal ${L - 1} huruf: (${L - 1})!.` }, { t: String((L - k) * fact(L - 1)), why: `Kira bilangan huruf ${kind} dengan betul (${k}).` }]),
          steps: [S(`Kira huruf ${kind} untuk kedudukan pertama.`, [`${W}: ${k} huruf ${kind} → ${k} cara`], 'K1'), S(`Susun ${L - 1} huruf yang tinggal.`, [`${L - 1}! = ${fact(L - 1)}`]), S('Darab.', [`${k} × ${fact(L - 1)} = ${ans}`], 'N1')],
          ans: String(ans), rel: [['5-4', '4.2']] };
      } },
      { id: '5-4-c', topic: '4.2', name: 'Gabungan dua kumpulan', paper: 1, gen() {
        const m = R.int(4, 8), w = R.int(3, 7), r = R.int(3, 5), k = R.int(1, Math.min(r - 1, w));
        const ans = nCr(w, k) * nCr(m, r - k);
        return { q: `Sebuah jawatankuasa ${r} orang hendak dipilih daripada ${m} lelaki dan ${w} perempuan. Cari bilangan cara jika jawatankuasa itu mesti mengandungi tepat ${k} perempuan.`,
          opts: opts(String(ans), [{ t: String(nCr(m + w, r)), why: 'Syarat "tepat ' + k + ' perempuan" mesti digunakan.' }, { t: String(nCr(w, k) + nCr(m, r - k)), why: 'Kedua-dua pilihan berlaku serentak; darab, bukan tambah.' }, { t: String(nPr(w, k) * nPr(m, r - k)), why: 'Ahli jawatankuasa tanpa jawatan; guna gabungan.' }]),
          steps: [S('Pilih perempuan.', [`<sup>${w}</sup>C<sub>${k}</sub> = ${nCr(w, k)}`], 'K1'), S('Pilih lelaki untuk tempat yang tinggal.', [`<sup>${m}</sup>C<sub>${r - k}</sub> = ${nCr(m, r - k)}`]), S('Darab.', [`${nCr(w, k)} × ${nCr(m, r - k)} = ${ans}`], 'N1')],
          ans: String(ans), rel: [['5-4', '4.1'], ['5-5', '5.2']] };
      } },
      { id: '5-4-d', topic: '4.2', name: 'Sekurang-kurangnya satu', paper: 2, gen() {
        const m = R.int(4, 8), w = R.int(2, 6), r = R.int(3, Math.min(5, m));
        const tot = nCr(m + w, r), none = nCr(m, r), ans = tot - none;
        return { q: `${r} orang murid hendak dipilih daripada ${m} lelaki dan ${w} perempuan. Cari bilangan cara jika sekurang-kurangnya seorang perempuan mesti dipilih.`,
          opts: opts(String(ans), [{ t: String(tot), why: 'Tolak kes tiada perempuan.' }, { t: String(nCr(w, 1) * nCr(m + w - 1, r - 1)), why: 'Kaedah ini mengira sesetengah kumpulan lebih daripada sekali.' }, { t: String(none), why: 'itu bilangan cara TIADA perempuan.' }]),
          steps: [S('Jumlah semua cara.', [`<sup>${m + w}</sup>C<sub>${r}</sub> = ${tot}`], 'K1'), S('Cara tiada perempuan (semua lelaki).', [`<sup>${m}</sup>C<sub>${r}</sub> = ${none}`], 'K1'), S('Tolak.', [`${tot} − ${none} = ${ans}`], 'N1')],
          ans: String(ans), rel: [['5-4', '4.1']] };
      } }
    ]
  });

  /* ================= BAB 5 TABURAN KEBARANGKALIAN ================= */
  AM.add({
    form: 5, n: 5, name: 'Taburan Kebarangkalian',
    topics: [
      { code: '5.1', name: 'Pemboleh ubah rawak', points: ['Pemboleh ubah rawak diskret mengambil nilai terbilang; selanjar mengambil sebarang nilai dalam julat.', 'Hasil tambah semua kebarangkalian ialah 1.'],
        formulas: [['ΣP(X = r) = 1', 'Jumlah kebarangkalian']],
        tip: 'Diskret = dikira (bilangan). Selanjar = diukur (jisim, masa, tinggi).',
        ex: { t: 'P(X = 0) = 0.2, P(X = 1) = 0.5', lines: [['P(X = 2) = 1 − 0.7 = 0.3', 'jumlah = 1']] } },
      { code: '5.2', name: 'Taburan binomial', points: ['Syarat: n cubaan bersandar tetap, dua kesudahan (berjaya/gagal), p tetap, cubaan tak bersandar.', 'P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ, q = 1 − p.', 'Min μ = np, varians σ² = npq, sisihan piawai σ = √(npq).'],
        formulas: [['P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ', 'Kebarangkalian binomial'], ['μ = np', 'Min'], ['σ = √(npq)', 'Sisihan piawai']],
        tip: 'Berjaya dikuasakan r, gagal dikuasakan baki (n − r). Kuasa mesti jumlahnya n.',
        ex: { t: 'n = 5, p = 0.3, P(X = 2)', lines: [['⁵C₂(0.3)²(0.7)³', 'gantikan'], ['= 0.3087', 'kira']] } },
      { code: '5.3', name: 'Taburan normal', points: ['Taburan normal berbentuk loceng, simetri pada min μ.', 'Skor piawai Z = (X − μ)/σ menukar kepada taburan normal piawai N(0, 1).', 'Guna jadual atau kalkulator untuk P(Z > z); P(Z < −z) = P(Z > z).'],
        formulas: [['Z = (X − μ)/σ', 'Skor piawai'], ['P(Z < z) = 1 − P(Z > z)', 'Pelengkap']],
        tip: 'Lakar loceng dan lorek kawasan yang dikehendaki SEBELUM membaca jadual.',
        ex: { t: 'μ = 50, σ = 5, X = 60', lines: [['Z = (60 − 50)/5 = 2', 'piawai'], ['P(Z > 2) = 0.0228', 'jadual']] } }
    ],
    gens: [
      { id: '5-5-a', topic: '5.2', name: 'Kebarangkalian binomial', paper: 1, gen() {
        const N = R.int(5, 10), pr = R.pick([0.2, 0.25, 0.3, 0.4, 0.6, 0.7]), r = R.int(1, Math.min(4, N - 1)), q = 1 - pr;
        const P = nCr(N, r) * Math.pow(pr, r) * Math.pow(q, N - r);
        return { q: `Kebarangkalian seorang murid lulus ujian ialah ${pr}. ${N} orang murid dipilih secara rawak. Cari kebarangkalian tepat ${r} orang lulus. Beri jawapan kepada empat tempat perpuluhan.`,
          opts: opts(dp(P, 4), [{ t: dp(Math.pow(pr, r) * Math.pow(q, N - r), 4), why: `Darab juga dengan <sup>${N}</sup>C<sub>${r}</sub> = ${nCr(N, r)}.` }, { t: dp(nCr(N, r) * Math.pow(q, r) * Math.pow(pr, N - r), 4), why: 'p dan q tertukar: lulus (p) dikuasakan r.' }, { t: dp(nCr(N, r) * Math.pow(pr, r), 4), why: `Darab juga dengan q${AM.sup(N - r)}.` }]),
          steps: [S('Kenal pasti n, p dan q.', [`n = ${N},  p = ${pr},  q = ${dp(q, 2)}`]), S('Gunakan P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ.', [`P(X = ${r}) = <sup>${N}</sup>C<sub>${r}</sub>(${pr})${AM.sup(r)}(${dp(q, 2)})${AM.sup(N - r)}`], 'K1'), S('Kira.', [`= ${dp(P, 4)}`], 'N1')],
          ans: dp(P, 4), rel: [['5-4', '4.2']] };
      } },
      { id: '5-5-b', topic: '5.2', name: 'Min dan sisihan piawai binomial', paper: 1, gen() {
        const N = R.pick([20, 25, 40, 50, 80, 100]), pr = R.pick([0.1, 0.2, 0.25, 0.4, 0.5]), mu = N * pr, sd = Math.sqrt(N * pr * (1 - pr));
        const t = (a, b) => `μ = ${dp(a, 2).replace(/\.00$/, '')}, σ = ${dp(b, 3)}`;
        return { q: `X ~ B(${N}, ${pr}). Cari min dan sisihan piawai bagi X.`,
          opts: opts(t(mu, sd), [{ t: t(mu, N * pr * (1 - pr)), why: 'npq ialah varians; sisihan piawai ialah punca kuasa duanya.' }, { t: t(mu, Math.sqrt(N * pr)), why: 'σ = √(npq), termasuk q.' }, { t: t(N * (1 - pr), sd), why: 'Min ialah np.' }]),
          steps: [S('Min μ = np.', [`μ = ${N} × ${pr} = ${dp(mu, 2).replace(/\.00$/, '')}`], 'K1'), S('Sisihan piawai σ = √(npq).', [`σ = √(${N} × ${pr} × ${dp(1 - pr, 2)}) = √${dp(N * pr * (1 - pr), 2)}`, `σ = ${dp(sd, 3)}`], 'N1')],
          ans: t(mu, sd), rel: [['5-5', '5.3']] };
      } },
      { id: '5-5-c', topic: '5.3', name: 'Kebarangkalian taburan normal', paper: 2, gen() {
        const mu = R.int(40, 80), sg2 = R.pick([4, 5, 6, 8, 10]), zt = R.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), above = Math.random() < 0.5;
        const x = mu + zt * sg2 * (above ? 1 : -1), z = (x - mu) / sg2, P = above ? pz(z) : 1 - pz(z);
        return { q: `Jisim, X kg, sejenis buah bertaburan normal dengan min ${mu} kg dan sisihan piawai ${sg2} kg. Cari kebarangkalian sebiji buah yang dipilih secara rawak mempunyai jisim ${above ? 'lebih daripada' : 'kurang daripada'} ${x} kg.`,
          opts: opts(dp(P, 4), [{ t: dp(1 - P, 4), why: 'Lakar loceng dan lorek bahagian yang betul; ini pelengkapnya.' }, { t: dp(above ? pz(z / sg2 * 1) : 1 - pz(z / sg2), 4), why: 'Z = (X − μ)/σ; bahagi dengan σ sekali sahaja.' }, { t: dp(0.5 - Math.abs(0.5 - P), 4) === dp(P, 4) ? dp(P + 0.1, 4) : dp(0.5 - Math.abs(0.5 - P), 4), why: 'Semak arah ketaksamaan.' }]),
          steps: [S('Piawaikan X.', [`Z = (${x} − ${mu}) / ${sg2} = ${n(z)}`], 'K1'), S('Tulis kebarangkalian dalam sebutan Z.', [`P(X ${above ? '>' : '<'} ${x}) = P(Z ${above ? '>' : '<'} ${n(z)})${above ? '' : ` = P(Z > ${Math.abs(z)})`}`], 'K1'), S('Baca jadual / kalkulator.', [`= ${dp(P, 4)}`], 'N1')],
          ans: dp(P, 4), rel: [['5-5', '5.2']] };
      } }
    ]
  });

  /* ================= BAB 6 FUNGSI TRIGONOMETRI ================= */
  AM.add({
    form: 5, n: 6, name: 'Fungsi Trigonometri',
    topics: [
      { code: '6.1', name: 'Sudut positif dan sudut negatif', points: ['Sudut positif diukur lawan arah jam dari paksi-x positif; sudut negatif ikut arah jam.', 'Sudut boleh melebihi 360°: tolak 360° untuk mencari sudut setara.'],
        formulas: [['θ dan θ ± 360°', 'Sudut setara']],
        tip: 'Lawan jam = positif (macam membuka penutup botol).',
        ex: { t: '−60° setara dengan', lines: [['−60° + 360° = 300°', 'sudut positif setara']] } },
      { code: '6.2', name: 'Nisbah trigonometri', points: ['sek θ = 1/kos θ, kosek θ = 1/sin θ, kot θ = 1/tan θ.', 'Tanda mengikut sukuan: I semua positif, II sin positif, III tan positif, IV kos positif.', 'Sudut rujukan ialah sudut tirus dengan paksi-x.'],
        formulas: [['sek θ = 1/kos θ', 'Sekan'], ['kosek θ = 1/sin θ', 'Kosekan'], ['kot θ = 1/tan θ', 'Kotangen']],
        tip: 'Sukuan I hingga IV: "Semua Sihat Tapi Kurus" → Semua, Sin, Tan, Kos positif.',
        ex: { t: 'sin 150°', lines: [['Sukuan II, rujukan 30°', 'sin positif'], ['sin 150° = sin 30° = 0.5', 'nilai']] } },
      { code: '6.3', name: 'Graf fungsi sinus, kosinus dan tangen', points: ['y = a sin bx + c: amplitud |a|, kala 360°/b, anjakan tegak c.', 'Graf y = |sin x| memantulkan bahagian negatif ke atas paksi-x.', 'Bilangan penyelesaian persamaan = bilangan titik persilangan dua graf.'],
        formulas: [['Amplitud = |a|', 'Tinggi gelombang'], ['Kala = 360°/b', 'Panjang satu kitaran']],
        tip: 'a → tinggi, b → berapa kitaran dalam 360°, c → naik/turun.',
        ex: { t: 'y = 3 sin 2x', lines: [['Amplitud 3, kala 180°', 'baca a dan b']] } },
      { code: '6.4', name: 'Identiti asas', points: ['sin²θ + kos²θ = 1.', '1 + tan²θ = sek²θ dan 1 + kot²θ = kosek²θ.'],
        formulas: [['sin²θ + kos²θ = 1', 'Identiti asas'], ['1 + tan²θ = sek²θ', 'Bahagi dengan kos²θ']],
        tip: 'Satu identiti induk (sin² + kos² = 1); dua yang lain didapati dengan membahagi kos² atau sin².',
        ex: { t: 'Permudahkan 1 − sin²θ', lines: [['= kos²θ', 'identiti asas']] } },
      { code: '6.5', name: 'Rumus sudut majmuk dan sudut berganda', points: ['sin(A ± B) = sin A kos B ± kos A sin B.', 'kos(A ± B) = kos A kos B ∓ sin A sin B.', 'sin 2A = 2 sin A kos A; kos 2A = kos²A − sin²A; tan 2A = 2 tan A/(1 − tan²A).'],
        formulas: [['sin(A + B) = sin A kos B + kos A sin B', 'Sudut majmuk'], ['sin 2A = 2 sin A kos A', 'Sudut berganda'], ['tan 2A = 2 tan A/(1 − tan²A)', 'Sudut berganda tangen']],
        tip: 'Sin "campur" (sin kos + kos sin, tanda sama). Kos "kekal" (kos kos − sin sin, tanda terbalik).',
        ex: { t: 'sin A = 3/5 (tirus)', lines: [['kos A = 4/5', 'segi tiga 3-4-5'], ['sin 2A = 2(3/5)(4/5) = 24/25', 'sudut berganda']] } },
      { code: '6.6', name: 'Aplikasi fungsi trigonometri', points: ['Selesaikan persamaan trigonometri: cari sudut rujukan, kemudian sukuan yang memenuhi tanda.', 'Bagi persamaan kuadratik dalam sin x atau kos x, faktorkan dahulu.', 'Semak julat jawapan yang diminta, contohnya 0° ≤ x ≤ 360°.'],
        formulas: [['Rujukan α: sukuan II = 180° − α, III = 180° + α, IV = 360° − α', 'Sudut dalam setiap sukuan']],
        tip: 'Langkah: (1) sudut rujukan, (2) tanda → sukuan, (3) tulis semua sudut dalam julat.',
        ex: { t: 'sin x = 0.5, 0° ≤ x ≤ 360°', lines: [['α = 30°', 'rujukan'], ['x = 30°, 150°', 'sukuan I dan II']] } }
    ],
    gens: [
      { id: '5-6-a', topic: '6.6', name: 'Persamaan trigonometri asas', paper: 1, gen() {
        const T = [['2 sin x = 1', 'sin x = 1/2', 30, [30, 150]], ['2 sin x + 1 = 0', 'sin x = −1/2', 30, [210, 330]], ['2 kos x = 1', 'kos x = 1/2', 60, [60, 300]], ['2 kos x + 1 = 0', 'kos x = −1/2', 60, [120, 240]], ['tan x = 1', 'tan x = 1', 45, [45, 225]], ['tan x + 1 = 0', 'tan x = −1', 45, [135, 315]], ['2 sin x = √3', 'sin x = √3/2', 60, [60, 120]], ['2 kos x = √3', 'kos x = √3/2', 30, [30, 330]]];
        const [eq, red, a, sol] = R.pick(T), f = (arr) => 'x = ' + arr.map((v) => v + '°').join(', ');
        const quad = (s) => s.map((v) => (v < 90 ? 'I' : v < 180 ? 'II' : v < 270 ? 'III' : 'IV')).join(' dan ');
        return { q: `Selesaikan ${eq} untuk 0° ≤ x ≤ 360°.`,
          opts: opts(f(sol), [{ t: f([a]), why: 'Ada dua penyelesaian dalam julat 0° hingga 360°.' }, { t: f([a, 180 + a]), why: 'Semak sukuan mengikut tanda nisbah.' }, { t: f([180 - a, 360 - a]), why: 'Tentukan sukuan berdasarkan tanda nisbah trigonometri.' }]),
          steps: [S('Jadikan nisbah trigonometri perkara rumus.', [red], 'K1'), S('Cari sudut rujukan.', [`α = ${a}°`]), S(`Tanda nisbah menentukan sukuan ${quad(sol)}.`, [f(sol)], 'N1')],
          ans: f(sol), rel: [['5-6', '6.2']] };
      } },
      { id: '5-6-b', topic: '6.2', name: 'Nisbah trigonometri dalam sukuan', paper: 1, gen() {
        const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), qd = R.pick([2, 3, 4]);
        const sS = qd === 2 ? 1 : -1, cS = qd === 4 ? 1 : -1, tS = qd === 3 ? 1 : -1;
        const range = { 2: '90° < θ < 180°', 3: '180° < θ < 270°', 4: '270° < θ < 360°' }[qd];
        const ask = R.pick(['tan', 'kos', 'kot']);
        const val = ask === 'tan' ? fr(tS * a, b) : ask === 'kos' ? fr(cS * b, c) : fr(tS * b, a);
        const wrong = ask === 'tan' ? fr(-tS * a, b) : ask === 'kos' ? fr(-cS * b, c) : fr(-tS * b, a);
        return { q: `Diberi sin θ = ${fr(sS * a, c)} dan ${range}. Cari nilai ${ask} θ.`,
          opts: opts(val, [{ t: wrong, why: `Dalam sukuan ${['', '', 'II', 'III', 'IV'][qd]}, semak tanda ${ask}.` }, { t: ask === 'tan' ? fr(tS * b, a) : ask === 'kos' ? fr(cS * a, c) : fr(tS * a, b), why: 'Sisi bertentangan dan bersebelahan tertukar.' }, { t: ask === 'tan' ? fr(tS * a, c) : ask === 'kos' ? fr(cS * c, b) : fr(tS * c, a), why: 'Gunakan sisi yang betul daripada segi tiga ' + [a, b, c].join('-') + '.' }]),
          steps: [S('Lukis segi tiga rujukan dan cari sisi ketiga.', [`bertentangan = ${a}, hipotenus = ${c}, bersebelahan = √(${c}² − ${a}²) = ${b}`], 'K1'),
            S(`Tentukan tanda dalam sukuan ${['', '', 'II', 'III', 'IV'][qd]}.`, [`sin ${sS > 0 ? '+' : '−'}, kos ${cS > 0 ? '+' : '−'}, tan ${tS > 0 ? '+' : '−'}`]),
            S(`Kira ${ask} θ.`, [`${ask} θ = ${val}`], 'N1')],
          ans: `${ask} θ = ${val}`, rel: [['5-6', '6.4']] };
      } },
      { id: '5-6-c', topic: '6.5', name: 'Sudut majmuk sin(A + B)', paper: 2, gen() {
        const T = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
        const t1 = R.pick(T), t2 = R.pick(T.filter((t) => t !== t1));
        const sA = [t1[0], t1[2]], cA = [t1[1], t1[2]], cB = [t2[1], t2[2]], sB = [t2[0], t2[2]];
        const num = sA[0] * cB[0] + cA[0] * sB[0], den = t1[2] * t2[2];
        const numM = sA[0] * cB[0] - cA[0] * sB[0];
        return { q: `Diberi sin A = ${fr(sA[0], sA[1])} dan kos B = ${fr(cB[0], cB[1])}, dengan A dan B sudut tirus. Cari nilai sin(A + B).`,
          opts: opts(fr(num, den), [{ t: fr(numM, den), why: 'sin(A + B) menggunakan tambah: sin A kos B + kos A sin B.' }, { t: fr(sA[0] * cB[0], den), why: 'Tambah juga kos A sin B.' }, { t: fr(cA[0] * cB[0] - sA[0] * sB[0], den), why: 'itu kos(A + B).' }]),
          steps: [S('Cari kos A dan sin B menggunakan segi tiga tegak.', [`kos A = ${fr(cA[0], cA[1])},  sin B = ${fr(sB[0], sB[1])}`], 'K1'),
            S('Gunakan sin(A + B) = sin A kos B + kos A sin B.', [`= (${fr(sA[0], sA[1])})(${fr(cB[0], cB[1])}) + (${fr(cA[0], cA[1])})(${fr(sB[0], sB[1])})`], 'K1'),
            S('Kira.', [`= ${fr(sA[0] * cB[0], den)} + ${fr(cA[0] * sB[0], den)} = ${fr(num, den)}`], 'N1')],
          ans: fr(num, den), rel: [['5-6', '6.4']] };
      } },
      { id: '5-6-d', topic: '6.5', name: 'tan 2A daripada tan A', paper: 1, gen() {
        let a, b; do { a = R.int(1, 5); b = R.int(2, 7); } while (a === b || gcd(a, b) !== 1);
        const num = 2 * a * b, den = b * b - a * a;
        return { q: `Diberi tan A = ${fr(a, b)}. Cari nilai tan 2A.`,
          opts: opts(fr(num, den), [{ t: fr(2 * a, b), why: 'tan 2A ≠ 2 tan A; guna rumus sudut berganda.' }, { t: fr(num, b * b + a * a), why: 'Penyebut ialah 1 − tan²A.' }, { t: fr(2 * a * a, den), why: 'Pengangka ialah 2 tan A.' }]),
          steps: [S('Gunakan tan 2A = 2 tan A / (1 − tan²A).', [`tan 2A = 2(${fr(a, b)}) / (1 − (${fr(a, b)})²)`], 'K1'), S('Permudahkan.', [`= ${fr(2 * a, b)} ÷ ${fr(den, b * b)}`, `= ${fr(num, den)}`], 'N1')],
          ans: fr(num, den), rel: [['5-6', '6.4']] };
      } },
      { id: '5-6-e', topic: '6.3', name: 'Amplitud dan kala graf', paper: 1, gen() {
        const a = R.nz(-4, 4), b = R.pick([1, 2, 3, 4]), c = R.int(-2, 3), f = R.pick(['sin', 'kos']);
        const t = (amp, per) => `amplitud ${amp}, kala ${per}°`;
        return { q: `Nyatakan amplitud dan kala bagi graf y = ${a === 1 ? '' : a === -1 ? '−' : n(a) + ' '}${f} ${b === 1 ? '' : b}x ${c ? sg(c) : ''}.`,
          opts: opts(t(Math.abs(a), 360 / b), [{ t: t(Math.abs(a) + Math.abs(c), 360 / b), why: 'Pemalar c menganjak graf, bukan mengubah amplitud.' }, { t: t(Math.abs(a), 360 * b), why: 'Kala = 360°/b.' }, { t: t(b, 360 / Math.abs(a)), why: 'Amplitud daripada a, kala daripada b.' }]),
          steps: [S('Amplitud = |a|.', [`|${n(a)}| = ${Math.abs(a)}`], 'K1'), S('Kala = 360°/b.', [`360°/${b} = ${360 / b}°`], 'N1')],
          ans: t(Math.abs(a), 360 / b), rel: [['5-6', '6.6']] };
      } }
    ]
  });

  /* ================= BAB 7 PENGATURCARAAN LINEAR ================= */
  AM.add({
    form: 5, n: 7, name: 'Pengaturcaraan Linear',
    topics: [
      { code: '7.1', name: 'Model pengaturcaraan linear', points: ['Tukar setiap kekangan dalam ayat kepada ketaksamaan linear.', '"Tidak lebih daripada" → ≤; "sekurang-kurangnya" → ≥; "melebihi" → >.', 'Rantau tersaur ialah kawasan yang memenuhi semua ketaksamaan.', 'Garis putus untuk < dan >; garis penuh untuk ≤ dan ≥.'],
        formulas: [['ax + by ≤ c', 'Kekangan'], ['k = px + qy', 'Fungsi objektif']],
        tip: '"Tidak lebih" = paling banyak = ≤. "Tidak kurang" = paling sedikit = ≥.',
        ex: { t: 'Bilangan x tidak melebihi dua kali y', lines: [['x ≤ 2y', 'ketaksamaan']] } },
      { code: '7.2', name: 'Aplikasi pengaturcaraan linear', points: ['Nilai maksimum atau minimum fungsi objektif berlaku pada bucu rantau tersaur.', 'Kira nilai k = px + qy pada setiap bucu, atau gunakan garis objektif.', 'Jawapan mesti nombor bulat jika x dan y mewakili kuantiti barang.'],
        formulas: [['Uji setiap bucu dalam k = px + qy', 'Kaedah bucu']],
        tip: 'Maksimum? Gerakkan garis objektif sejauh mungkin dari asalan; titik terakhir disentuh ialah jawapannya.',
        ex: { t: 'Bucu (0, 4), (3, 2), (5, 0); k = 2x + 3y', lines: [['k = 12, 12, 10', 'uji bucu'], ['Maksimum 12', 'nilai terbesar']] } }
    ],
    gens: [
      { id: '5-7-a', topic: '7.1', name: 'Bentuk ketaksamaan daripada ayat', paper: 1, gen() {
        const k = R.int(2, 5), M = R.int(20, 80), item = R.pick([['kek', 'biskut'], ['baju', 'seluar'], ['kerusi', 'meja']]);
        const T = R.pick([
          [`Bilangan ${item[0]} (x) tidak melebihi ${k} kali bilangan ${item[1]} (y).`, `x ≤ ${k}y`, [`x ≥ ${k}y`, `${k}x ≤ y`, `x < ${k}y`]],
          [`Jumlah bilangan ${item[0]} (x) dan ${item[1]} (y) sekurang-kurangnya ${M}.`, `x + y ≥ ${M}`, [`x + y ≤ ${M}`, `x + y > ${M}`, `xy ≥ ${M}`]],
          [`Bilangan ${item[1]} (y) melebihi bilangan ${item[0]} (x) sekurang-kurangnya ${k}.`, `y − x ≥ ${k}`, [`x − y ≥ ${k}`, `y − x ≤ ${k}`, `y ≥ ${k}x`]]]);
        return { q: `Tulis ketaksamaan yang mewakili kekangan berikut: ${T[0]}`,
          opts: opts(T[1], T[2].map((t) => ({ t, why: '"Tidak melebihi" = ≤, "sekurang-kurangnya" = ≥. Semak juga pemboleh ubah mana yang didarab.' }))),
          steps: [S('Kenal pasti kata kunci perbandingan.', [T[0].includes('tidak melebihi') ? '"tidak melebihi" → ≤' : '"sekurang-kurangnya" → ≥'], 'K1'), S('Tulis ketaksamaan.', [T[1]], 'N1')],
          ans: T[1], rel: [['5-7', '7.2']] };
      } },
      { id: '5-7-b', topic: '7.2', name: 'Nilai maksimum fungsi objektif', paper: 2, gen() {
        let V; do { V = [[0, R.int(3, 8)], [R.int(2, 5), R.int(2, 6)], [R.int(5, 9), R.int(1, 3)], [R.int(6, 10), 0]]; } while (V[2][0] <= V[1][0] || V[3][0] < V[2][0]);
        const pp = R.int(2, 9), q = R.int(2, 9), val = V.map(([x, y]) => pp * x + q * y), mx = Math.max(...val), at = V[val.indexOf(mx)];
        const mn = Math.min(...val.slice(1, 3));
        return { q: `Bucu-bucu rantau tersaur ialah ${V.map((v) => `(${v[0]}, ${v[1]})`).join(', ')} dan (0, 0). Cari nilai maksimum k = ${pp}x + ${q}y.`,
          opts: opts(`${mx} pada (${at[0]}, ${at[1]})`, [{ t: `${mn} pada (${V[val.indexOf(mn)][0]}, ${V[val.indexOf(mn)][1]})`, why: 'Uji SEMUA bucu dan pilih nilai terbesar.' }, { t: `${pp * at[1] + q * at[0]} pada (${at[0]}, ${at[1]})`, why: 'Pekali x dan y tertukar semasa mengganti.' }, { t: `${pp * V[3][0] + q * V[0][1]}`, why: 'Titik itu di luar rantau; guna bucu sebenar.' }]),
          steps: [S('Gantikan setiap bucu ke dalam k = ' + pp + 'x + ' + q + 'y.', V.map(([x, y], i) => `(${x}, ${y}): k = ${pp}(${x}) + ${q}(${y}) = ${val[i]}`), 'K1'), S('Pilih nilai terbesar.', [`k maksimum = ${mx} pada (${at[0]}, ${at[1]})`], 'N1')],
          ans: `${mx} pada (${at[0]}, ${at[1]})`, rel: [['5-7', '7.1'], ['4-3', '3.1']] };
      } },
      { id: '5-7-c', topic: '7.2', name: 'Titik persilangan dua kekangan', paper: 1, gen() {
        const x0 = R.int(2, 12), y0 = R.int(2, 12), a = R.int(1, 4), b = R.int(1, 3);
        const S1 = x0 + y0, S2 = a * x0 + b * y0 + (a === b ? x0 : 0), A2 = a === b ? a + 1 : a;
        return { q: `Cari titik persilangan garis x + y = ${S1} dan ${A2 === 1 ? '' : A2}x + ${b === 1 ? '' : b}y = ${A2 * x0 + b * y0}.`,
          opts: opts(`(${x0}, ${y0})`, [{ t: `(${y0}, ${x0})`, why: 'x dan y tertukar.' }, { t: `(${x0 + 1}, ${y0 - 1})`, why: 'Semak dengan menggantikan ke dalam kedua-dua persamaan.' }, { t: `(${S1}, 0)`, why: 'Itu pintasan, bukan persilangan.' }]),
          steps: [S(`Darab persamaan pertama dengan ${b} dan tolak.`, [`(${A2} − ${b})x = ${A2 * x0 + b * y0} − ${b * S1}`, `x = ${x0}`], 'K1'), S('Gantikan.', [`y = ${S1} − ${x0} = ${y0}`, `(${x0}, ${y0})`], 'N1')],
          ans: `(${x0}, ${y0})`, rel: [['5-7', '7.2']] };
      } }
    ]
  });

  /* ================= BAB 8 KINEMATIK GERAKAN LINEAR ================= */
  AM.add({
    form: 5, n: 8, name: 'Kinematik Gerakan Linear',
    topics: [
      { code: '8.1', name: 'Sesaran, halaju dan pecutan', points: ['Sesaran s ialah kedudukan relatif kepada titik tetap O.', 'Halaju v ialah kadar perubahan sesaran; pecutan a ialah kadar perubahan halaju.', 'Halaju awal: t = 0. Rehat seketika: v = 0. Halaju maksimum/minimum: a = 0.'],
        formulas: [['v = ds/dt', 'Halaju'], ['a = dv/dt', 'Pecutan']],
        tip: 's → v → a: bezakan ke kanan. a → v → s: kamirkan ke kiri.',
        ex: { t: 's = t² − 4t', lines: [['v = 2t − 4', 'bezakan'], ['Rehat apabila t = 2', 'v = 0']] } },
      { code: '8.2', name: 'Pembezaan dalam kinematik', points: ['Bezakan s untuk mendapat v, dan v untuk mendapat a.', 'Halaju minimum/maksimum apabila a = 0.'],
        formulas: [['v = ds/dt, a = dv/dt', 'Pembezaan']],
        tip: 'Kata kunci "seketika berhenti" = v = 0. "Halaju maksimum" = a = 0.',
        ex: { t: 'v = 3t² − 12t', lines: [['a = 6t − 12', 'bezakan'], ['a = 0 → t = 2', 'halaju minimum']] } },
      { code: '8.3', name: 'Pengamiran dalam kinematik', points: ['Kamirkan a untuk mendapat v, dan v untuk mendapat s.', 'Gunakan syarat awal (contohnya s = 0 apabila t = 0) untuk mencari pemalar.', 'Jarak dilalui ≠ sesaran jika zarah berpatah balik; pecahkan selang di titik v = 0.'],
        formulas: [['s = ∫ v dt', 'Sesaran'], ['v = ∫ a dt', 'Halaju']],
        tip: 'Jumlah jarak: cari bila v = 0 dalam selang, kira setiap bahagian berasingan, tambah nilai mutlak.',
        ex: { t: 'v = 2t, s = 0 apabila t = 0', lines: [['s = t² + c, c = 0', 'kamirkan'], ['s = t²', 'sesaran']] } },
      { code: '8.4', name: 'Aplikasi kinematik', points: ['Lukis garis nombor gerakan untuk melihat arah zarah.', 'Halaju positif bergerak ke kanan, negatif ke kiri.'],
        formulas: [['Jarak = |s(t₁) − s(0)| + |s(t₂) − s(t₁)|', 'Apabila zarah berpatah balik pada t₁']],
        tip: 'Sentiasa semak sama ada zarah berpatah balik sebelum mengira jarak.',
        ex: { t: 'v = t − 2, 0 ≤ t ≤ 4', lines: [['Patah balik pada t = 2', 'v = 0'], ['Jarak = 2 + 2 = 4 m', 'jumlahkan']] } }
    ],
    gens: [
      { id: '5-8-a', topic: '8.2', name: 'Rehat seketika (v = 0)', paper: 1, gen() {
        let t1 = R.int(1, 5), t2 = R.int(2, 8); while (t2 === t1) t2 = R.int(2, 8);
        const lo = Math.min(t1, t2), hi = Math.max(t1, t2);
        const f = (a, b) => `t = ${a} s dan t = ${b} s`;
        return { q: `Halaju sebuah zarah yang bergerak di sepanjang garis lurus diberi oleh v = ${poly([[1, 2], [-(lo + hi), 1], [lo * hi, 0]], 't')} m s⁻¹, dengan t dalam saat. Cari masa apabila zarah itu berhenti seketika.`,
          opts: opts(f(lo, hi), [{ t: f(-lo, -hi).replace(/−/g, '−'), why: 'Faktor (t − a) = 0 memberi t = a; masa tidak negatif.' }, { t: `t = ${(lo + hi) / 2} s`, why: 'itu masa apabila pecutan sifar, bukan halaju sifar.' }, { t: `t = ${lo * hi} s`, why: 'Selesaikan v = 0 dengan pemfaktoran.' }]),
          steps: [S('Berhenti seketika apabila v = 0.', [`${poly([[1, 2], [-(lo + hi), 1], [lo * hi, 0]], 't')} = 0`], 'K1'), S('Faktorkan.', [`(t − ${lo})(t − ${hi}) = 0`, f(lo, hi)], 'N1')],
          ans: f(lo, hi), rel: [['4-2', '2.1']] };
      } },
      { id: '5-8-b', topic: '8.2', name: 'Halaju minimum', paper: 2, gen() {
        const h = R.int(1, 4), c = R.int(3 * h * h - 8, 3 * h * h + 8);
        const vmin = c - 3 * h * h;
        return { q: `Sesaran sebuah zarah dari titik tetap O diberi oleh s = ${poly([[1, 3], [-3 * h, 2], [c, 1]], 't')} m, dengan t dalam saat. Cari halaju minimum zarah itu.`,
          opts: opts(`${n(vmin)} m s⁻¹`, [{ t: `${n(c)} m s⁻¹`, why: 'itu halaju awal (t = 0). Halaju minimum apabila a = 0.' }, { t: `${n(h * h * h - 3 * h * h * h + c * h)} m s⁻¹`, why: 'itu sesaran pada t = ' + h + '; ganti ke dalam v.' }, { t: `${n(c - 6 * h * h)} m s⁻¹`, why: 'Semak semula penggantian t ke dalam v.' }]),
          steps: [S('Bezakan s untuk mendapat v, dan v untuk mendapat a.', [`v = ${poly([[3, 2], [-6 * h, 1], [c, 0]], 't')}`, `a = ${poly([[6, 1], [-6 * h, 0]], 't')}`], 'K1'), S('Halaju minimum apabila a = 0.', [`${poly([[6, 1], [-6 * h, 0]], 't')} = 0,  t = ${h}`], 'K1'), S(`Ganti t = ${h} ke dalam v.`, [`v = 3(${h})² − ${6 * h}(${h}) ${sg(c)} = ${n(vmin)} m s⁻¹`], 'N1')],
          ans: `${n(vmin)} m s⁻¹`, rel: [['5-2', '2.4']] };
      } },
      { id: '5-8-c', topic: '8.3', name: 'Sesaran daripada halaju', paper: 1, gen() {
        const a = 3 * R.int(1, 2), b = 2 * R.nz(-4, 4), c = R.int(-5, 8), k = R.int(1, 4);
        const s = (a / 3) * k * k * k + (b / 2) * k * k + c * k;
        return { q: `Halaju sebuah zarah diberi oleh v = ${poly([[a, 2], [b, 1], [c, 0]], 't')} m s⁻¹. Zarah itu bermula dari O. Cari sesarannya dari O selepas ${k} saat.`,
          opts: opts(`${n(s)} m`, [{ t: `${n(a * k * k + b * k + c)} m`, why: 'itu halaju pada t = ' + k + '; kamirkan untuk sesaran.' }, { t: `${n(2 * a * k + b)} m`, why: 'Itu pecutan; sesaran memerlukan pengamiran.' }, { t: `${n(a * k * k * k + b * k * k + c * k)} m`, why: 'Bahagi dengan kuasa baharu semasa mengamir.' }]),
          steps: [S('Kamirkan v.', [`s = ${poly([[a / 3, 3], [b / 2, 2], [c, 1]], 't')} + c₁`], 'K1'), S('Bermula dari O: s = 0 apabila t = 0, maka c₁ = 0.', ['c₁ = 0']), S(`Ganti t = ${k}.`, [`s = ${n(s)} m`], 'N1')],
          ans: `${n(s)} m`, rel: [['5-3', '3.2']] };
      } }
    ]
  });
})();
