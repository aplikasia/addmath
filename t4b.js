/* Tingkatan 4: Bab 6–10 */
(function () {
  const { R, n, p, fr, ft, poly, sg, dp, surd, opts, gcd, vec } = AM;
  const S = (why, lines, mark) => ({ why, lines: [].concat(lines), mark });

  /* ================= BAB 6 HUKUM LINEAR ================= */
  AM.add({
    form: 4, n: 6, name: 'Hukum Linear',
    topics: [
      { code: '6.1', name: 'Hubungan linear dan tak linear', points: [
          'Data yang diplot membentuk garis lurus menunjukkan hubungan linear.',
          'Garis lurus penyuaian terbaik melalui seberapa banyak titik dengan bilangan titik di atas dan di bawah garis hampir sama.',
          'Persamaan garis lurus: Y = mX + c, dengan m kecerunan dan c pintasan-Y.',
          'Kecerunan m = (Y₂ − Y₁)/(X₂ − X₁) daripada dua titik pada garis.'],
        formulas: [['Y = mX + c', 'Bentuk linear'], ['m = (Y₂ − Y₁)/(X₂ − X₁)', 'Kecerunan']],
        tip: 'Pilih dua titik yang JAUH antara satu sama lain pada garis penyuaian untuk kecerunan yang lebih tepat.',
        ex: { t: 'Garis melalui (1, 5) dan (3, 11)', lines: [['m = (11 − 5)/(3 − 1) = 3', 'kecerunan'], ['5 = 3(1) + c, c = 2', 'pintasan'], ['Y = 3X + 2', 'persamaan']] } },
      { code: '6.2', name: 'Hukum linear dan hubungan tak linear', points: [
          'Tukarkan persamaan tak linear kepada bentuk Y = mX + c supaya graf menjadi garis lurus.',
          'y = ax² + bx: bahagi dengan x → y/x = ax + b. Plot y/x melawan x.',
          'y = abˣ: ambil log → log y = (log b)x + log a. Plot log y melawan x.',
          'y = axⁿ: log y = n log x + log a. Plot log y melawan log x.'],
        formulas: [['y/x = ax + b', 'Daripada y = ax² + bx'], ['log₁₀ y = (log₁₀ b)x + log₁₀ a', 'Daripada y = abˣ'], ['log₁₀ y = n log₁₀ x + log₁₀ a', 'Daripada y = axⁿ']],
        tip: 'Kenal pasti X dan Y dahulu: semua yang mengandungi pemboleh ubah tak diketahui di kiri ialah Y, yang didarab dengan m ialah X.',
        ex: { t: 'y = 2(3ˣ)', lines: [['log y = x log 3 + log 2', 'ambil log'], ['Y = log y, X = x', 'kenal pasti'], ['m = log 3, c = log 2', 'kecerunan dan pintasan']] } },
      { code: '6.3', name: 'Aplikasi hukum linear', points: [
          'Daripada graf garis lurus, baca kecerunan dan pintasan-Y untuk mencari pemalar.',
          'Gunakan graf untuk menganggar nilai y bagi nilai x tertentu.',
          'Sentiasa tukar balik daripada log: jika log₁₀ a = c maka a = 10ᶜ.'],
        formulas: [['a = 10ᶜ', 'Jika pintasan-Y ialah log₁₀ a'], ['b = 10ᵐ', 'Jika kecerunan ialah log₁₀ b']],
        tip: 'Pintasan dan kecerunan yang ditemui ialah log; jangan lupa antilog (10 kuasa) untuk mendapat a dan b.',
        ex: { t: 'Pintasan log y = 0.301', lines: [['log a = 0.301', 'baca pintasan'], ['a = 10⁰·³⁰¹ = 2', 'antilog']] } }
    ],
    gens: [
      { id: '4-6-a', topic: '6.2', name: 'y = ax² + bx daripada graf y/x', paper: 2, gen() {
        const a = R.nz(-4, 5), b = R.nz(-8, 9);
        let x1 = R.int(1, 3), x2 = R.int(5, 9);
        const y1 = a * x1 + b, y2 = a * x2 + b;
        const ab = (u, v) => `a = ${n(u)}, b = ${n(v)}`;
        return {
          q: `Pemboleh ubah x dan y dihubungkan oleh y = ax² + bx. Graf y/x melawan x ialah garis lurus yang melalui (${x1}, ${n(y1)}) dan (${x2}, ${n(y2)}). Cari nilai a dan b.`,
          opts: opts(ab(a, b), [{ t: ab(b, a), why: 'Kecerunan ialah a dan pintasan ialah b; tertukar.' }, { t: ab(a, y1), why: `Pintasan-Y ialah nilai apabila x = 0, bukan ${n(y1)}.` }, { t: ab(ft(x2 - x1, y2 - y1), b), why: 'Kecerunan = (Y₂ − Y₁)/(X₂ − X₁); pecahan terbalik.' }]),
          steps: [S('Bahagi persamaan dengan x untuk mendapat bentuk linear.', ['y/x = ax + b', 'Y = y/x,  X = x,  m = a,  c = b'], 'K1'),
            S('Kira kecerunan.', [`a = (${n(y2)} − ${p(y1)}) / (${x2} − ${x1}) = ${n(y2 - y1)}/${x2 - x1} = ${n(a)}`], 'K1'),
            S('Gantikan satu titik untuk mencari pintasan b.', [`${n(y1)} = ${n(a)}(${x1}) + b`, `b = ${n(b)}`], 'N1')],
          ans: ab(a, b), rel: [['4-6', '6.1']] };
      } },
      { id: '4-6-b', topic: '6.2', name: 'y = abˣ daripada graf log y', paper: 2, gen() {
        const a = R.pick([2, 3, 4, 5, 6]), b = R.pick([2, 3, 5]);
        const c = Math.log10(a), m = Math.log10(b);
        const ab = (u, v) => `a = ${u}, b = ${v}`;
        return {
          q: `Pemboleh ubah x dan y dihubungkan oleh y = abˣ. Graf log₁₀ y melawan x ialah garis lurus dengan pintasan-Y ${dp(c, 3)} dan kecerunan ${dp(m, 3)}. Cari nilai a dan b.`,
          opts: opts(ab(a, b), [{ t: ab(b, a), why: 'Pintasan-Y memberi log a, kecerunan memberi log b; tertukar.' }, { t: ab(dp(c, 3), dp(m, 3)), why: 'Itu nilai log. Ambil antilog: a = 10ᶜ, b = 10ᵐ.' }, { t: ab(a, dp(Math.pow(10, m) * 10, 0)), why: 'b = 10 kuasa kecerunan, bukan 10 × 10ᵐ.' }]),
          steps: [S('Ambil log₁₀ kedua-dua belah.', ['log₁₀ y = log₁₀ a + x log₁₀ b', 'log₁₀ y = (log₁₀ b)x + log₁₀ a'], 'K1'),
            S('Bandingkan dengan Y = mX + c.', [`log₁₀ a = ${dp(c, 3)}`, `log₁₀ b = ${dp(m, 3)}`], 'K1'),
            S('Ambil antilog.', [`a = 10<sup>${dp(c, 3)}</sup> = ${a}`, `b = 10<sup>${dp(m, 3)}</sup> = ${b}`], 'N1')],
          ans: ab(a, b), rel: [['4-4', '4.3'], ['4-6', '6.3']] };
      } },
      { id: '4-6-c', topic: '6.1', name: 'Persamaan garis lurus penyuaian', paper: 1, gen() {
        const m = R.nz(-4, 5), c = R.nz(-9, 9), X1 = R.int(0, 3), X2 = R.int(5, 8);
        const Y1 = m * X1 + c, Y2 = m * X2 + c;
        const eq = (u, v) => `Y = ${poly([[u, 1], [v, 0]], 'X')}`;
        return {
          q: `Garis lurus penyuaian terbaik bagi graf Y melawan X melalui titik (${X1}, ${n(Y1)}) dan (${X2}, ${n(Y2)}). Cari persamaan garis itu.`,
          opts: opts(eq(m, c), [{ t: eq(-m, c), why: 'Semak tanda kecerunan.' }, { t: eq(m, Y1), why: 'Pintasan-Y ialah nilai Y apabila X = 0.' }, { t: eq(c, m), why: 'Kecerunan dan pintasan tertukar.' }]),
          steps: [S('Kira kecerunan.', [`m = (${n(Y2)} − ${p(Y1)}) / (${X2} − ${X1}) = ${n(m)}`], 'K1'),
            S('Gantikan satu titik ke dalam Y = mX + c.', [`${n(Y1)} = ${n(m)}(${X1}) + c`, `c = ${n(c)}`], 'K1'),
            S('Tulis persamaan.', [eq(m, c)], 'N1')],
          ans: eq(m, c), rel: [['4-7', '7.2']] };
      } }
    ]
  });

  /* ================= BAB 7 GEOMETRI KOORDINAT ================= */
  AM.add({
    form: 4, n: 7, name: 'Geometri Koordinat',
    topics: [
      { code: '7.1', name: 'Pembahagi tembereng garis', points: [
          'Titik P yang membahagi AB dalam nisbah m : n (dari A) diberi oleh rumus pembahagi.',
          'Titik tengah ialah kes khas apabila m = n.',
          'Perhatikan susunan nisbah: m bersama koordinat B, n bersama koordinat A.'],
        formulas: [['P = ((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n))', 'Rumus pembahagi, AP : PB = m : n'], ['M = ((x₁ + x₂)/2, (y₁ + y₂)/2)', 'Titik tengah']],
        tip: 'Silang: n darab A, m darab B. Nombor nisbah "melintang" ke titik di hujung bertentangan.',
        ex: { t: 'A(1, 2), B(7, 8), AP : PB = 1 : 2', lines: [['x = (2(1) + 1(7))/3 = 3', 'koordinat-x'], ['y = (2(2) + 1(8))/3 = 4', 'koordinat-y'], ['P(3, 4)', 'jawapan']] } },
      { code: '7.2', name: 'Garis lurus selari dan serenjang', points: [
          'Dua garis selari mempunyai kecerunan sama: m₁ = m₂.',
          'Dua garis serenjang memenuhi m₁m₂ = −1.',
          'Persamaan garis melalui (x₁, y₁) dengan kecerunan m: y − y₁ = m(x − x₁).'],
        formulas: [['m₁ = m₂', 'Selari'], ['m₁ × m₂ = −1', 'Serenjang'], ['y − y₁ = m(x − x₁)', 'Persamaan garis']],
        tip: 'Serenjang: terbalikkan dan tukar tanda. Kecerunan 2/3 menjadi −3/2.',
        ex: { t: 'Garis melalui (1, 2) serenjang dengan y = 2x + 5', lines: [['m = −1/2', 'serenjang'], ['y − 2 = −1/2 (x − 1)', 'gantikan'], ['2y = −x + 5', 'permudahkan']] } },
      { code: '7.3', name: 'Luas poligon', points: [
          'Luas poligon dengan bucu diketahui dikira dengan kaedah petua kasut (shoelace).',
          'Senaraikan bucu mengikut tertib (lawan atau ikut arah jam), ulang bucu pertama di hujung.',
          'Ambil nilai mutlak dan darab dengan ½.',
          'Luas = 0 bermaksud ketiga-tiga titik adalah segaris.'],
        formulas: [['Luas = ½ |(x₁y₂ + x₂y₃ + x₃y₁) − (x₂y₁ + x₃y₂ + x₁y₃)|', 'Luas segi tiga']],
        tip: 'Darab menyerong ke bawah kanan dahulu (tambah), kemudian ke atas kanan (tolak). Jangan lupa ½.',
        ex: { t: '(0, 0), (4, 0), (0, 3)', lines: [['½ |(0 + 12 + 0) − (0 + 0 + 0)|', 'petua kasut'], ['= 6 unit²', 'jawapan']] } },
      { code: '7.4', name: 'Persamaan lokus', points: [
          'Lokus ialah laluan titik yang bergerak mengikut syarat tertentu.',
          'Gunakan rumus jarak √[(x − x₁)² + (y − y₁)²] untuk menulis syarat.',
          'Kuasaduakan kedua-dua belah untuk menghapuskan punca kuasa dua, kemudian kembangkan.'],
        formulas: [['PA = √[(x − x₁)² + (y − y₁)²]', 'Jarak dua titik'], ['PA : PB = m : n ⇒ n²PA² = m²PB²', 'Lokus nisbah jarak']],
        tip: 'Lokus jarak tetap dari satu titik = bulatan. Lokus jarak sama dari dua titik = pembahagi dua sama serenjang.',
        ex: { t: 'Jarak P dari A(1, 2) ialah 3', lines: [['(x − 1)² + (y − 2)² = 9', 'kuasaduakan'], ['x² + y² − 2x − 4y − 4 = 0', 'kembangkan']] } }
    ],
    gens: [
      { id: '4-7-a', topic: '7.1', name: 'Titik pembahagi tembereng', paper: 1, gen() {
        const m = R.int(1, 3), nn = R.int(1, 4), dx = R.nz(-3, 3), dy = R.nz(-3, 3), x1 = R.int(-5, 5), y1 = R.int(-5, 5);
        const x2 = x1 + (m + nn) * dx, y2 = y1 + (m + nn) * dy, px = x1 + m * dx, py = y1 + m * dy;
        const pt = (u, v) => `(${n(u)}, ${n(v)})`;
        return {
          q: `Titik P membahagi tembereng garis yang menyambungkan A${pt(x1, y1)} dan B${pt(x2, y2)} dengan keadaan AP : PB = ${m} : ${nn}. Cari koordinat P.`,
          opts: opts(pt(px, py), [{ t: pt(x1 + nn * dx, y1 + nn * dy), why: 'Nisbah tertukar: n didarab dengan koordinat A, m dengan koordinat B.' }, { t: `(${ft(x1 + x2, 2)}, ${ft(y1 + y2, 2)})`, why: 'itu titik tengah; nisbah bukan 1 : 1.' }, { t: pt(px + dx, py - dy), why: 'Semak semula pengiraan.' }]),
          steps: [S('Gunakan rumus pembahagi dengan m = ' + m + ', n = ' + nn + '.', [`x = [${nn}(${n(x1)}) + ${m}(${n(x2)})] / ${m + nn}`, `y = [${nn}(${n(y1)}) + ${m}(${n(y2)})] / ${m + nn}`], 'K1'),
            S('Kira.', [`x = ${n(nn * x1 + m * x2)}/${m + nn} = ${n(px)}`, `y = ${n(nn * y1 + m * y2)}/${m + nn} = ${n(py)}`, `P${pt(px, py)}`], 'N1')],
          ans: `P${pt(px, py)}`, rel: [['4-7', '7.2']] };
      } },
      { id: '4-7-b', topic: '7.2', name: 'Persamaan garis serenjang', paper: 1, gen() {
        const m = R.nz(-4, 4), c = R.nz(-6, 6), x0 = R.int(-5, 5), y0 = R.int(-5, 5);
        const K = x0 + m * y0;
        const L = (u, v) => `${poly([[1, 1]], 'x')} ${u < 0 ? '−' : '+'} ${Math.abs(u) === 1 ? '' : Math.abs(u)}y = ${n(v)}`;
        return {
          q: `Cari persamaan garis lurus yang melalui (${n(x0)}, ${n(y0)}) dan berserenjang dengan garis y = ${poly([[m, 1], [c, 0]])}.`,
          opts: opts(L(m, K), [{ t: `y = ${poly([[m, 1], [y0 - m * x0, 0]])}`, why: 'itu garis SELARI. Serenjang memerlukan m₁m₂ = −1.' }, { t: L(-m, x0 - m * y0), why: 'Kecerunan serenjang ialah −1/m; tanda tersilap.' }, { t: L(m, x0 - m * y0), why: 'Semak semula pengembangan sebelah kanan.' }]),
          steps: [S('Cari kecerunan garis serenjang.', [`m₁ = ${n(m)},  m₂ = −1/${p(m)} = ${ft(-1, m)}`], 'K1'),
            S('Gunakan y − y₁ = m(x − x₁).', [`y − ${p(y0)} = ${ft(-1, m)}(x − ${p(x0)})`], 'K1'),
            S(`Darab dengan ${n(m)} dan susun semula.`, [`${n(m)}y ${sg(-m * y0)} = −x ${sg(x0)}`, L(m, K)], 'N1')],
          ans: L(m, K), rel: [['4-7', '7.1']] };
      } },
      { id: '4-7-c', topic: '7.3', name: 'Luas segi tiga', paper: 1, gen() {
        let P, A2;
        do { P = [[R.int(-5, 5), R.int(-5, 5)], [R.int(-5, 5), R.int(-5, 5)], [R.int(-5, 5), R.int(-5, 5)]];
          A2 = (P[0][0] * P[1][1] + P[1][0] * P[2][1] + P[2][0] * P[0][1]) - (P[1][0] * P[0][1] + P[2][0] * P[1][1] + P[0][0] * P[2][1]); } while (A2 === 0);
        const s1 = P[0][0] * P[1][1] + P[1][0] * P[2][1] + P[2][0] * P[0][1], s2 = P[1][0] * P[0][1] + P[2][0] * P[1][1] + P[0][0] * P[2][1];
        const area = Math.abs(A2) / 2, fa = (v) => (v % 1 ? v.toFixed(1) : String(v)) + ' unit²';
        const pt = (q) => `(${n(q[0])}, ${n(q[1])})`;
        return {
          q: `Cari luas segi tiga dengan bucu ${pt(P[0])}, ${pt(P[1])} dan ${pt(P[2])}.`,
          opts: opts(fa(area), [{ t: fa(Math.abs(A2)), why: 'Jangan lupa darab dengan ½.' }, { t: fa(Math.abs(s1 + s2) / 2), why: 'Hasil darab arah kedua mesti DITOLAK.' }, { t: fa(area + 1), why: 'Semak semula hasil darab menyerong.' }]),
          steps: [S('Susun koordinat dan ulang titik pertama.', [`½ | ${n(P[0][0])}  ${n(P[1][0])}  ${n(P[2][0])}  ${n(P[0][0])} |`, `   | ${n(P[0][1])}  ${n(P[1][1])}  ${n(P[2][1])}  ${n(P[0][1])} |`], 'K1'),
            S('Darab menyerong dan tolak.', [`= ½ |(${n(s1)}) − (${n(s2)})|`, `= ½ |${n(A2)}|`], 'K1'),
            S('Kira luas.', [`= ${fa(area)}`], 'N1')],
          ans: fa(area), rel: [['4-7', '7.1']] };
      } },
      { id: '4-7-d', topic: '7.4', name: 'Persamaan lokus jarak tetap', paper: 2, gen() {
        const a = R.nz(-4, 4), b = R.nz(-4, 4), r = R.int(2, 6), K = a * a + b * b - r * r;
        const eq = (u, v, w) => `${poly([[1, 2]])} + y² ${sg(u)}x ${sg(v)}y ${sg(w)} = 0`.replace(/\+ 0x |\+ 0y /g, '');
        return {
          q: `Titik P(x, y) bergerak dengan keadaan jaraknya dari titik A(${n(a)}, ${n(b)}) sentiasa ${r} unit. Cari persamaan lokus P.`,
          opts: opts(eq(-2 * a, -2 * b, K), [{ t: eq(2 * a, 2 * b, K), why: '(x − a)² = x² − 2ax + a²; tanda sebutan x tersilap.' }, { t: eq(-2 * a, -2 * b, a * a + b * b - r), why: `Jarak ${r} mesti dikuasaduakan: ${r}² = ${r * r}.` }, { t: eq(-a, -b, K), why: '(x − a)² memberi sebutan −2ax, bukan −ax.' }]),
          steps: [S('Tulis syarat PA = ' + r + '.', [`√[(x ${sg(-a)})² + (y ${sg(-b)})²] = ${r}`], 'K1'),
            S('Kuasaduakan kedua-dua belah.', [`(x ${sg(-a)})² + (y ${sg(-b)})² = ${r * r}`], 'K1'),
            S('Kembangkan dan permudahkan.', [`x² ${sg(-2 * a)}x + ${a * a} + y² ${sg(-2 * b)}y + ${b * b} = ${r * r}`, eq(-2 * a, -2 * b, K)], 'N1')],
          ans: eq(-2 * a, -2 * b, K), rel: [['4-7', '7.2']] };
      } }
    ]
  });

  /* ================= BAB 8 VEKTOR ================= */
  AM.add({
    form: 4, n: 8, name: 'Vektor',
    topics: [
      { code: '8.1', name: 'Vektor', points: [
          'Vektor mempunyai magnitud dan arah; skalar hanya magnitud.',
          'Vektor ditulis sebagai AB dengan anak panah, a (huruf tebal), atau dalam bentuk lajur.',
          'Dua vektor selari jika satu ialah gandaan skalar yang lain: a = kb.',
          'Jika a dan b tidak selari dan ha = kb, maka h = k = 0.'],
        formulas: [['a = kb', 'Syarat vektor selari'], ['−AB = BA', 'Vektor negatif, arah bertentangan']],
        tip: 'Selari = gandaan. Bandingkan komponen i dan j untuk mendapat nilai k yang sama.',
        ex: { t: 'a = 2i + 3j selari dengan b = 6i + kj', lines: [['b = 3a', 'komponen i: 6 = 3(2)'], ['k = 3(3) = 9', 'komponen j']] } },
      { code: '8.2', name: 'Penambahan dan penolakan vektor', points: [
          'Hukum segi tiga: AB + BC = AC.',
          'Hukum segi empat selari: jumlah dua vektor ialah pepenjuru segi empat selari.',
          'Penolakan: a − b = a + (−b).',
          'Gunakan hukum segi tiga untuk mengungkapkan vektor dalam sebutan vektor lain.'],
        formulas: [['AB + BC = AC', 'Hukum segi tiga'], ['AB = OB − OA', 'Vektor daripada vektor kedudukan']],
        tip: 'Laluan vektor: dari A ke C boleh melalui mana-mana titik; tambah setiap langkah mengikut arah.',
        ex: { t: 'OA = 2i + j, OB = 5i + 3j', lines: [['AB = OB − OA', 'hukum segi tiga'], ['= 3i + 2j', 'tolak komponen']] } },
      { code: '8.3', name: 'Vektor dalam satah Cartes', points: [
          'Vektor xi + yj mempunyai magnitud |r| = √(x² + y²).',
          'Vektor unit dalam arah r ialah r/|r|.',
          'Vektor kedudukan titik P(x, y) ialah OP = xi + yj.',
          'Tambah, tolak dan darab skalar dilakukan pada setiap komponen.'],
        formulas: [['|xi + yj| = √(x² + y²)', 'Magnitud'], ['r̂ = r / |r|', 'Vektor unit']],
        tip: 'Vektor unit = vektor dibahagi panjangnya sendiri, supaya panjangnya menjadi 1.',
        ex: { t: 'r = 3i − 4j', lines: [['|r| = √(9 + 16) = 5', 'magnitud'], ['r̂ = (3i − 4j)/5', 'vektor unit']] } }
    ],
    gens: [
      { id: '4-8-a', topic: '8.3', name: 'Magnitud dan vektor unit', paper: 1, gen() {
        const [x, y, r] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]);
        const X = x * R.sign(), Y = y * R.sign(), sw = Math.random() < 0.5;
        const vx = sw ? Y : X, vy = sw ? X : Y;
        const v = (u, w, d) => `(1/${d})(${vec(u, w)})`;
        return {
          q: `Diberi r = ${vec(vx, vy)}. Cari vektor unit dalam arah r.`,
          opts: opts(v(vx, vy, r), [{ t: v(vx, vy, r * r), why: 'Bahagi dengan magnitud |r| = ' + r + ', bukan |r|².' }, { t: v(vx, vy, Math.abs(vx) + Math.abs(vy)), why: 'Magnitud ialah √(x² + y²), bukan x + y.' }, { t: v(vy, vx, r), why: 'Komponen i dan j tertukar.' }]),
          steps: [S('Kira magnitud.', [`|r| = √(${p(vx)}² + ${p(vy)}²) = √${r * r} = ${r}`], 'K1'),
            S('Bahagi vektor dengan magnitudnya.', [`r̂ = ${v(vx, vy, r)}`], 'N1')],
          ans: v(vx, vy, r), rel: [['4-8', '8.2']] };
      } },
      { id: '4-8-b', topic: '8.2', name: 'Gabungan linear vektor', paper: 1, gen() {
        const a1 = R.nz(-5, 5), a2 = R.nz(-5, 5), b1 = R.nz(-5, 5), b2 = R.nz(-5, 5), h = R.int(2, 4), k = R.int(1, 3);
        const X = h * a1 - k * b1, Y = h * a2 - k * b2;
        const V = vec;
        return {
          q: `Diberi a = ${V(a1, a2)} dan b = ${V(b1, b2)}. Ungkapkan ${h}a − ${k === 1 ? '' : k}b dalam sebutan i dan j.`,
          opts: opts(V(X, Y), [{ t: V(h * a1 + k * b1, h * a2 + k * b2), why: 'b mesti ditolak, bukan ditambah.' }, { t: V(h * a1 - b1, h * a2 - b2), why: `b mesti didarab dengan ${k} juga.` }, { t: V(X, -Y), why: 'Semak tanda komponen j.' }]),
          steps: [S('Darab setiap vektor dengan skalar.', [`${h}a = ${V(h * a1, h * a2)}`, `${k}b = ${V(k * b1, k * b2)}`], 'K1'),
            S('Tolak komponen sepadan.', [`${h}a − ${k}b = (${n(h * a1)} − ${p(k * b1)})i + (${n(h * a2)} − ${p(k * b2)})j`, `= ${V(X, Y)}`], 'N1')],
          ans: V(X, Y), rel: [['4-8', '8.3']] };
      } },
      { id: '4-8-c', topic: '8.1', name: 'Vektor selari', paper: 1, gen() {
        const u = R.nz(-4, 4), w = R.nz(-6, 6), t = R.pick([2, 3, -2, 3]);
        const k = w * t;
        return {
          q: `Diberi vektor p = ${vec(u, w)} dan q = ${vec(u * t, 0)} + kj. Jika p selari dengan q, cari nilai k.`,
          opts: opts(`k = ${n(k)}`, [{ t: `k = ${n(-k)}`, why: 'Gandaan skalar mesti sama bagi kedua-dua komponen, termasuk tanda.' }, { t: `k = ${ft(w, t)}`, why: `q = ${n(t)}p, jadi k = ${n(t)} × ${n(w)}, bukan ${n(w)} ÷ ${n(t)}.` }, { t: `k = ${n(w + t)}`, why: 'Vektor selari ialah gandaan, bukan tambahan.' }]),
          steps: [S('Vektor selari: q = λp.', [`${vec(u * t, 0)} + kj = λ(${vec(u, w)})`], 'K1'),
            S('Bandingkan komponen i.', [`${n(u * t)} = ${n(u)}λ,  λ = ${n(t)}`], 'K1'),
            S('Bandingkan komponen j.', [`k = ${n(t)} × ${p(w)} = ${n(k)}`], 'N1')],
          ans: `k = ${n(k)}`, rel: [['4-8', '8.2']] };
      } }
    ]
  });

  /* ================= BAB 9 PENYELESAIAN SEGI TIGA ================= */
  const sin = (d) => Math.sin((d * Math.PI) / 180), cos = (d) => Math.cos((d * Math.PI) / 180);
  AM.add({
    form: 4, n: 9, name: 'Penyelesaian Segi Tiga',
    topics: [
      { code: '9.1', name: 'Petua sinus', points: [
          'Gunakan petua sinus apabila diberi dua sudut dan satu sisi, atau dua sisi dan sudut bukan kandungan.',
          'a/sin A = b/sin B = c/sin C, dengan sisi a bertentangan sudut A.',
          'Kes berambiguiti: dua sisi dan sudut bukan kandungan boleh memberi dua segi tiga (sudut tirus dan cakah).'],
        formulas: [['a/sin A = b/sin B = c/sin C', 'Petua sinus']],
        tip: 'Pasangan sisi dan sudut bertentangan ialah kunci. Ada satu pasangan lengkap? Guna petua sinus.',
        ex: { t: 'A = 40°, B = 60°, a = 8 cm', lines: [['b = 8 sin 60° / sin 40°', 'petua sinus'], ['b = 10.78 cm', 'kira']] } },
      { code: '9.2', name: 'Petua kosinus', points: [
          'Gunakan petua kosinus apabila diberi dua sisi dan sudut kandungan, atau ketiga-tiga sisi.',
          'a² = b² + c² − 2bc kos A.',
          'Untuk mencari sudut: kos A = (b² + c² − a²)/2bc.'],
        formulas: [['a² = b² + c² − 2bc kos A', 'Mencari sisi'], ['kos A = (b² + c² − a²)/2bc', 'Mencari sudut']],
        tip: 'Tiada pasangan lengkap? Guna petua kosinus. Sudut yang dicari ialah yang BERTENTANGAN dengan sisi di sebelah kiri.',
        ex: { t: 'b = 5, c = 7, A = 60°', lines: [['a² = 25 + 49 − 2(5)(7) kos 60°', 'gantikan'], ['a² = 39, a = 6.245', 'kira']] } },
      { code: '9.3', name: 'Luas segi tiga', points: [
          'Luas = ½ ab sin C, dengan C sudut kandungan antara sisi a dan b.',
          'Rumus Heron: Luas = √[s(s − a)(s − b)(s − c)], s = (a + b + c)/2.'],
        formulas: [['Luas = ½ ab sin C', 'Dua sisi dan sudut kandungan'], ['Luas = √[s(s − a)(s − b)(s − c)]', 'Rumus Heron']],
        tip: 'Sudut dalam rumus luas mesti berada DI ANTARA dua sisi yang digunakan.',
        ex: { t: 'a = 6, b = 8, C = 30°', lines: [['½(6)(8) sin 30°', 'gantikan'], ['= 12 unit²', 'kira']] } },
      { code: '9.4', name: 'Aplikasi penyelesaian segi tiga', points: [
          'Lakar rajah dan labelkan sisi serta sudut yang diketahui.',
          'Pilih petua sinus atau kosinus mengikut maklumat yang ada.',
          'Beri jawapan betul kepada dua tempat perpuluhan atau seperti dikehendaki soalan.'],
        formulas: [['A + B + C = 180°', 'Hasil tambah sudut segi tiga']],
        tip: 'Simpan nilai penuh dalam kalkulator; bundarkan hanya pada jawapan akhir.',
        ex: { t: 'Dua sudut 50° dan 70°', lines: [['Sudut ketiga = 180° − 120° = 60°', 'hasil tambah sudut']] } }
    ],
    gens: [
      { id: '4-9-a', topic: '9.1', name: 'Petua sinus mencari sisi', paper: 1, gen() {
        const A = R.int(30, 70), B = R.int(35, 80), a = R.int(5, 15);
        const b = (a * sin(B)) / sin(A);
        const cm = (v) => dp(v, 2) + ' cm';
        return {
          q: `Dalam segi tiga ABC, ∠A = ${A}°, ∠B = ${B}° dan BC = ${a} cm. Cari panjang AC.`,
          opts: opts(cm(b), [{ t: cm((a * sin(A)) / sin(B)), why: 'Sisi AC bertentangan ∠B; nisbah sinus terbalik.' }, { t: cm((a * cos(B)) / cos(A)), why: 'Petua sinus menggunakan sin, bukan kos.' }, { t: cm((a * B) / A), why: 'Sudut tidak boleh digunakan terus tanpa sinus.' }]),
          steps: [S('BC = a bertentangan ∠A, AC = b bertentangan ∠B. Guna petua sinus.', [`AC / sin ${B}° = ${a} / sin ${A}°`], 'K1'),
            S('Jadikan AC perkara rumus dan kira.', [`AC = ${a} sin ${B}° / sin ${A}°`, `AC = ${cm(b)}`], 'N1')],
          ans: `AC = ${cm(b)}`, rel: [['4-9', '9.2']] };
      } },
      { id: '4-9-b', topic: '9.2', name: 'Petua kosinus mencari sisi', paper: 1, gen() {
        const b = R.int(4, 12), c = R.int(4, 12), A = R.int(35, 130);
        const a2 = b * b + c * c - 2 * b * c * cos(A), a = Math.sqrt(a2);
        const cm = (v) => dp(v, 2) + ' cm';
        return {
          q: `Dalam segi tiga ABC, AB = ${c} cm, AC = ${b} cm dan ∠BAC = ${A}°. Cari panjang BC.`,
          opts: opts(cm(a), [{ t: cm(Math.sqrt(b * b + c * c + 2 * b * c * cos(A))), why: 'Petua kosinus menolak 2bc kos A.' }, { t: cm(Math.sqrt(Math.abs(b * b + c * c - b * c * cos(A)))), why: 'Jangan lupa faktor 2 dalam 2bc kos A.' }, { t: cm(a2), why: 'Itu nilai BC²; ambil punca kuasa dua.' }]),
          steps: [S('Dua sisi dan sudut kandungan diberi. Guna petua kosinus.', [`BC² = ${b}² + ${c}² − 2(${b})(${c}) kos ${A}°`], 'K1'),
            S('Kira.', [`BC² = ${dp(a2, 4)}`, `BC = ${cm(a)}`], 'N1')],
          ans: `BC = ${cm(a)}`, rel: [['4-9', '9.3']] };
      } },
      { id: '4-9-c', topic: '9.2', name: 'Petua kosinus mencari sudut', paper: 1, gen() {
        let a, b, c; do { a = R.int(4, 14); b = R.int(4, 14); c = R.int(4, 14); } while (a >= b + c || b >= a + c || c >= a + b);
        const cA = (b * b + c * c - a * a) / (2 * b * c), A = (Math.acos(cA) * 180) / Math.PI;
        const dg = (v) => dp(v, 2) + '°';
        return {
          q: `Sebuah segi tiga ABC mempunyai BC = ${a} cm, AC = ${b} cm dan AB = ${c} cm. Cari ∠BAC.`,
          opts: opts(dg(A), [{ t: dg((Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))) * 180) / Math.PI), why: 'itu ∠ABC. Sudut A bertentangan sisi BC.' }, { t: dg((Math.acos(Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (b * c)))) * 180) / Math.PI || 0), why: 'Penyebut ialah 2bc.' }, { t: dg(180 - A), why: 'Semak tanda kos A daripada pengiraan.' }]),
          steps: [S('∠BAC bertentangan BC. Guna petua kosinus untuk sudut.', [`kos A = (${b}² + ${c}² − ${a}²) / 2(${b})(${c})`], 'K1'),
            S('Kira.', [`kos A = ${n(b * b + c * c - a * a)}/${2 * b * c} = ${dp(cA, 4)}`, `∠BAC = ${dg(A)}`], 'N1')],
          ans: `∠BAC = ${dg(A)}`, rel: [['4-9', '9.3']] };
      } },
      { id: '4-9-d', topic: '9.3', name: 'Luas segi tiga ½ab sin C', paper: 1, gen() {
        const a = R.int(4, 15), b = R.int(4, 15), C = R.int(25, 150), L = 0.5 * a * b * sin(C);
        const u = (v) => dp(v, 2) + ' cm²';
        return {
          q: `Dalam segi tiga PQR, PQ = ${a} cm, QR = ${b} cm dan ∠PQR = ${C}°. Cari luas segi tiga PQR.`,
          opts: opts(u(L), [{ t: u(a * b * sin(C)), why: 'Jangan lupa ½.' }, { t: u(Math.abs(0.5 * a * b * cos(C))), why: 'Rumus luas menggunakan sin C.' }, { t: u(0.5 * a * b), why: 'Sudut kandungan perlu digunakan.' }]),
          steps: [S('∠PQR ialah sudut kandungan antara PQ dan QR.', [`Luas = ½ × ${a} × ${b} × sin ${C}°`], 'K1'),
            S('Kira.', [`Luas = ${u(L)}`], 'N1')],
          ans: u(L), rel: [['4-9', '9.1']] };
      } }
    ]
  });

  /* ================= BAB 10 NOMBOR INDEKS ================= */
  AM.add({
    form: 4, n: 10, name: 'Nombor Indeks',
    topics: [
      { code: '10.1', name: 'Nombor indeks', points: [
          'Nombor indeks mengukur perubahan sesuatu kuantiti berbanding tahun asas.',
          'I = Q₁/Q₀ × 100, dengan Q₀ kuantiti pada tahun asas dan Q₁ pada tahun tertentu.',
          'I > 100 bermaksud kenaikan; I < 100 bermaksud penurunan.',
          'Indeks tahun asas sentiasa 100.'],
        formulas: [['I = Q₁/Q₀ × 100', 'Nombor indeks'], ['I(C asas A) = I(B asas A) × I(C asas B) / 100', 'Indeks berantai']],
        tip: 'Tahun SEMASA di atas, tahun ASAS di bawah. Asas = 100.',
        ex: { t: 'Harga RM20 (2020) naik ke RM25 (2023)', lines: [['I = 25/20 × 100', 'gantikan'], ['I = 125', 'kenaikan 25%']] } },
      { code: '10.2', name: 'Indeks gubahan', points: [
          'Indeks gubahan ialah purata berpemberat bagi beberapa nombor indeks.',
          'Ī = ΣIᵢwᵢ / Σwᵢ, dengan w pemberat (kepentingan relatif).',
          'Pemberat boleh diberi sebagai nombor, peratus atau sudut carta pai.'],
        formulas: [['Ī = ΣIw / Σw', 'Indeks gubahan']],
        tip: 'Darab setiap indeks dengan pemberatnya, jumlahkan, kemudian bahagi dengan jumlah pemberat.',
        ex: { t: 'I = 110, 120 dengan w = 3, 2', lines: [['Ī = (110×3 + 120×2)/(3 + 2)', 'gantikan'], ['= 114', 'kira']] } }
    ],
    gens: [
      { id: '4-10-a', topic: '10.1', name: 'Harga daripada nombor indeks', paper: 1, gen() {
        const P0 = R.int(4, 40) * 5, I = R.pick([105, 110, 115, 120, 125, 130, 140, 150, 80, 90, 95]);
        const y0 = R.int(2018, 2021), y1 = y0 + R.int(2, 4), P1 = (P0 * I) / 100;
        const rm = (v) => 'RM' + (v % 1 ? v.toFixed(2) : v);
        return {
          q: `Harga sejenis barang pada tahun ${y0} ialah ${rm(P0)}. Nombor indeks harga barang itu pada tahun ${y1} berasaskan tahun ${y0} ialah ${I}. Cari harga barang itu pada tahun ${y1}.`,
          opts: opts(rm(P1), [{ t: rm((P0 * 100) / I), why: 'P₁ = I × P₀ / 100; pecahan terbalik.' }, { t: rm(P0 + I), why: 'Nombor indeks bukan ditambah terus kepada harga.' }, { t: rm(P0 * I), why: 'Bahagi dengan 100.' }]),
          steps: [S('Gunakan I = P₁/P₀ × 100.', [`${I} = P₁ / ${P0} × 100`], 'K1'),
            S('Jadikan P₁ perkara rumus.', [`P₁ = ${I} × ${P0} / 100 = ${rm(P1)}`], 'N1')],
          ans: rm(P1), rel: [['4-10', '10.2']] };
      } },
      { id: '4-10-b', topic: '10.2', name: 'Indeks gubahan', paper: 2, gen() {
        const k = R.int(3, 4), names = ['A', 'B', 'C', 'D'];
        const I = [], w = [];
        for (let i = 0; i < k; i++) { I.push(R.pick([95, 100, 105, 110, 112, 115, 120, 125, 130, 135])); w.push(R.int(1, 6)); }
        const sIw = I.reduce((s0, v, i) => s0 + v * w[i], 0), sw = w.reduce((a0, b0) => a0 + b0, 0), Ib = sIw / sw;
        const f = (v) => dp(v, 2);
        return {
          q: `Jadual menunjukkan nombor indeks dan pemberat bagi ${k} bahan: ${I.map((v, i) => `${names[i]} (I = ${v}, pemberat ${w[i]})`).join(', ')}. Cari indeks gubahan.`,
          opts: opts(f(Ib), [{ t: f(I.reduce((a0, b0) => a0 + b0, 0) / k), why: 'Purata biasa mengabaikan pemberat.' }, { t: f(sIw / k), why: `Bahagi dengan jumlah pemberat (${sw}), bukan bilangan bahan.` }, { t: f(sIw), why: 'Bahagi dengan Σw.' }]),
          steps: [S('Kira ΣIw.', [I.map((v, i) => `${v}(${w[i]})`).join(' + ') + ` = ${sIw}`], 'K1'),
            S('Kira Σw.', [w.join(' + ') + ` = ${sw}`]),
            S('Gunakan Ī = ΣIw / Σw.', [`Ī = ${sIw} / ${sw} = ${f(Ib)}`], 'N1')],
          ans: `Ī = ${f(Ib)}`, rel: [['4-10', '10.1']] };
      } },
      { id: '4-10-c', topic: '10.1', name: 'Indeks berantai', paper: 1, gen() {
        const i1 = R.pick([110, 120, 125, 130, 150, 80]), i2 = R.pick([110, 120, 125, 140, 90]);
        const y0 = R.int(2014, 2018), y1 = y0 + 2, y2 = y1 + 3, r = (i1 * i2) / 100;
        const f = (v) => (v % 1 ? v.toFixed(1) : String(v));
        return {
          q: `Indeks harga suatu barang pada tahun ${y1} berasaskan tahun ${y0} ialah ${i1}, dan pada tahun ${y2} berasaskan tahun ${y1} ialah ${i2}. Cari indeks harga pada tahun ${y2} berasaskan tahun ${y0}.`,
          opts: opts(f(r), [{ t: f(i1 + i2 - 100), why: 'Indeks berantai didarab, bukan ditambah.' }, { t: f(i1 * i2), why: 'Bahagi hasil darab dengan 100.' }, { t: f((i1 * 100) / i2), why: 'Darab kedua-dua indeks.' }]),
          steps: [S('Gunakan indeks berantai.', [`I(${y2}/${y0}) = I(${y1}/${y0}) × I(${y2}/${y1}) / 100`], 'K1'),
            S('Kira.', [`= ${i1} × ${i2} / 100 = ${f(r)}`], 'N1')],
          ans: f(r), rel: [['4-10', '10.2']] };
      } }
    ]
  });
})();
