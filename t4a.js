/* Tingkatan 4: Bab 1–5 */
(function () {
  const { R, n, p, fr, ft, poly, sg, xm, dp, surd, opts, MI, gcd } = AM;
  const S = (why, lines, mark) => ({ why, lines: [].concat(lines), mark });

  /* ================= BAB 1 FUNGSI ================= */
  AM.add({
    form: 4, n: 1, name: 'Fungsi',
    topics: [
      { code: '1.1', name: 'Fungsi', points: [
          'Fungsi ialah hubungan di mana setiap objek mempunyai tepat satu imej. Hubungan satu kepada satu dan banyak kepada satu ialah fungsi.',
          'Ujian garis mencancang: jika garis mencancang memotong graf lebih daripada sekali, graf itu bukan fungsi.',
          'Domain ialah set objek, kodomain set imej yang mungkin, dan julat ialah set imej sebenar.',
          'Bagi f(x) = |x − a|, graf berbentuk V dengan bucu di (a, 0); nilai mutlak sentiasa ≥ 0.'],
        formulas: [['f : x → ax + b', 'Tatatanda fungsi; f(x) ialah imej bagi x'], ['|x| = x jika x ≥ 0, |x| = −x jika x < 0', 'Takrif nilai mutlak']],
        tip: 'Objek → masuk, imej → keluar. Bayangkan fungsi sebagai mesin: satu input hanya boleh keluar satu output.',
        ex: { t: 'f(x) = 3x − 2, cari f(4) dan nilai x jika f(x) = 13', lines: [['f(4) = 3(4) − 2 = 10', 'gantikan x = 4'], ['3x − 2 = 13', 'samakan dengan 13'], ['x = 5', 'selesaikan']] } },
      { code: '1.2', name: 'Fungsi gubahan', points: [
          'gf(x) bermaksud f dilaksanakan dahulu, kemudian g: gf(x) = g[f(x)].',
          'Secara umum gf(x) ≠ fg(x); susunan penting.',
          'f²(x) = ff(x), iaitu f dilaksanakan dua kali.',
          'Untuk mencari g apabila gf dan f diberi, gantikan f(x) dengan pemboleh ubah baru.'],
        formulas: [['gf(x) = g[f(x)]', 'Fungsi gubahan, f dahulu'], ['f²(x) = f[f(x)]', 'Gubahan fungsi dengan dirinya']],
        tip: 'Baca dari KANAN ke kiri: dalam gf(x), huruf paling dekat dengan x (iaitu f) bertindak dahulu.',
        ex: { t: 'f(x) = x + 1, g(x) = 2x. Cari gf(3).', lines: [['f(3) = 3 + 1 = 4', 'f dahulu'], ['gf(3) = g(4) = 2(4) = 8', 'kemudian g']] } },
      { code: '1.3', name: 'Fungsi songsang', points: [
          'Fungsi songsang f⁻¹ wujud jika f ialah fungsi satu kepada satu.',
          'Jika f(a) = b, maka f⁻¹(b) = a.',
          'Cara mencari f⁻¹(x): tulis y = f(x), jadikan x perkara rumus, kemudian tukar y kepada x.',
          'Graf f dan f⁻¹ ialah pantulan antara satu sama lain pada garis y = x.'],
        formulas: [['f⁻¹f(x) = ff⁻¹(x) = x', 'Gubahan dengan songsangan'], ['y = f(x) ⇔ x = f⁻¹(y)', 'Hubungan fungsi dan songsangan']],
        tip: 'Songsang = undur langkah. Jika f "darab 2 kemudian tambah 3", maka f⁻¹ "tolak 3 kemudian bahagi 2".',
        ex: { t: 'f(x) = 2x + 3. Cari f⁻¹(x).', lines: [['y = 2x + 3', 'tulis y = f(x)'], ['x = (y − 3)/2', 'jadikan x perkara rumus'], ['f⁻¹(x) = (x − 3)/2', 'tukar y kepada x']] } }
    ],
    gens: [
      { id: '4-1-a', topic: '1.2', name: 'Nilai fungsi gubahan gf(k)', paper: 1, gen() {
        const a = R.nz(-4, 5), b = R.nz(-6, 6), c = R.nz(-3, 4), d = R.nz(-5, 5), k = R.nz(-3, 4);
        const fk = a * k + b, ans = c * fk + d, gk = c * k + d, fg = a * gk + b;
        return {
          q: `Diberi f(x) = ${poly([[a, 1], [b, 0]])} dan g(x) = ${poly([[c, 1], [d, 0]])}. Cari nilai gf(${n(k)}).`,
          opts: opts(n(ans), [{ t: n(fg), why: `itu nilai fg(${n(k)}). Dalam gf, fungsi f dilaksanakan dahulu.` }, { t: n(fk + gk), why: 'f(k) + g(k) bukan fungsi gubahan.' }, { t: n(fk * gk), why: 'f(k) × g(k) bukan fungsi gubahan.' }]),
          steps: [S('Kira f dahulu kerana gf(x) = g[f(x)].', [`f(${n(k)}) = ${p(a)}(${n(k)}) ${sg(b)}`, `= ${n(fk)}`], 'K1'),
            S(`Gantikan f(${n(k)}) ke dalam g.`, [`gf(${n(k)}) = g(${n(fk)})`, `= ${p(c)}(${n(fk)}) ${sg(d)}`, `= ${n(ans)}`], 'N1')],
          ans: `gf(${n(k)}) = ${n(ans)}`, rel: [['4-1', '1.3']] };
      } },
      { id: '4-1-b', topic: '1.2', name: 'Ungkapan fungsi gubahan', paper: 2, gen() {
        const a = R.nz(-3, 3), b = R.nz(-4, 4), c = R.nz(-5, 5);
        const A = a * a, B = 2 * a * b, C = b * b + c;
        return {
          q: `Diberi f(x) = ${poly([[a, 1], [b, 0]])} dan g(x) = x² ${sg(c)}. Cari gf(x).`,
          opts: opts(poly([[A, 2], [B, 1], [C, 0]]), [
            { t: poly([[a, 2], [a * c + b, 0]]), why: 'itu fg(x) = f[g(x)]. Untuk gf, gantikan f(x) ke dalam g.' },
            { t: poly([[A, 2], [b * b + c, 0]]), why: `(${poly([[a, 1], [b, 0]])})² ≠ ${poly([[A, 2]])} + ${b * b}. Jangan lupa sebutan tengah 2ab.` },
            { t: poly([[a, 2], [b + c, 0]]), why: 'x dalam g mesti diganti dengan seluruh f(x), kemudian dikuasaduakan.' }]),
          steps: [S('Tulis gf(x) = g[f(x)], iaitu gantikan x dalam g dengan f(x).', [`gf(x) = g(${poly([[a, 1], [b, 0]])})`, `= (${poly([[a, 1], [b, 0]])})² ${sg(c)}`], 'K1'),
            S('Kembangkan (px + q)² = p²x² + 2pqx + q².', [`= ${poly([[A, 2], [B, 1], [b * b, 0]])} ${sg(c)}`], 'K1'),
            S('Permudahkan.', [`gf(x) = ${poly([[A, 2], [B, 1], [C, 0]])}`], 'N1')],
          ans: `gf(x) = ${poly([[A, 2], [B, 1], [C, 0]])}`, rel: [['4-2', '2.1']] };
      } },
      { id: '4-1-c', topic: '1.3', name: 'Nilai fungsi songsang', paper: 1, gen() {
        const a = R.nz(-5, 5) || 2, b = R.nz(-9, 9), x0 = R.nz(-5, 6);
        const A = a === 1 || a === -1 ? a * 2 : a;
        const k = A * x0 + b;
        return {
          q: `Diberi f(x) = ${poly([[A, 1], [b, 0]])}. Cari nilai f⁻¹(${n(k)}).`,
          opts: opts(n(x0), [{ t: n(A * k + b), why: `itu f(${n(k)}), bukan f⁻¹(${n(k)}).` }, { t: ft(k + b, A), why: 'Pemalar perlu DITOLAK dahulu, bukan ditambah.' }, { t: ft(1, k), why: 'f⁻¹ bukan bermaksud 1/f.' }]),
          steps: [S(`Katakan f⁻¹(${n(k)}) = m, maka f(m) = ${n(k)}.`, [`${poly([[A, 1], [b, 0]]).replace(/x/g, 'm')} = ${n(k)}`], 'K1'),
            S('Selesaikan persamaan linear.', [`${A === 1 ? '' : p(A)}m = ${n(k)} ${sg(-b)} = ${n(k - b)}`, `m = ${n(x0)}`], 'N1')],
          ans: `f⁻¹(${n(k)}) = ${n(x0)}`, rel: [['4-1', '1.2']] };
      } },
      { id: '4-1-d', topic: '1.3', name: 'Ungkapan fungsi songsang (pecahan)', paper: 2, gen() {
        let a = R.nz(-4, 5), b = R.nz(-6, 6), c = R.nz(-5, 5);
        if (a * c === b) b += 1;
        const top = (u, v) => poly([[u, 1], [v, 0]]);
        const correct = `(${top(-c, b)})/(x ${sg(-a)}), x ≠ ${n(a)}`;
        return {
          q: `Diberi f(x) = (${top(a, b)})/(x ${sg(c)}), x ≠ ${n(-c)}. Cari f⁻¹(x).`,
          opts: opts(correct, [
            { t: `(x ${sg(c)})/(${top(a, b)})`, why: 'Songsang bukan salingan (terbalikkan pecahan).' },
            { t: `(${top(c, -b)})/(x ${sg(-a)}), x ≠ ${n(a)}`, why: 'Tanda pengangka tersilap semasa mengumpul sebutan x.' },
            { t: `(${top(-c, b)})/(x ${sg(a)}), x ≠ ${n(-a)}`, why: 'Penyebut sepatutnya y − a, bukan y + a.' }]),
          steps: [S('Tulis y = f(x).', [`y = (${top(a, b)})/(x ${sg(c)})`]),
            S('Darab silang.', [`y(x ${sg(c)}) = ${top(a, b)}`, `xy ${sg(c)}y = ${top(a, b)}`], 'K1'),
            S('Kumpulkan sebutan x di sebelah kiri dan faktorkan x.', [`xy ${sg(-a)}x = ${poly([[-c, 1], [b, 0]], 'y')}`, `x(y ${sg(-a)}) = ${poly([[-c, 1], [b, 0]], 'y')}`], 'K1'),
            S('Jadikan x perkara rumus, kemudian tukar y kepada x.', [`x = (${poly([[-c, 1], [b, 0]], 'y')})/(y ${sg(-a)})`, `f⁻¹(x) = ${correct}`], 'N1')],
          ans: `f⁻¹(x) = ${correct}`, rel: [['4-1', '1.2']] };
      } }
    ]
  });

  /* ================= BAB 2 FUNGSI KUADRATIK ================= */
  AM.add({
    form: 4, n: 2, name: 'Fungsi Kuadratik',
    topics: [
      { code: '2.1', name: 'Persamaan dan ketaksamaan kuadratik', points: [
          'Bentuk am persamaan kuadratik: ax² + bx + c = 0, dengan a ≠ 0.',
          'Tiga kaedah: pemfaktoran, penyempurnaan kuasa dua dan rumus kuadratik.',
          'Jika α dan β ialah punca, persamaannya x² − (α + β)x + αβ = 0.',
          'Ketaksamaan kuadratik diselesaikan dengan lakaran graf, garis nombor atau jadual tanda.'],
        formulas: [['x = [−b ± √(b² − 4ac)] / 2a', 'Rumus kuadratik'], ['α + β = −b/a,  αβ = c/a', 'Hasil tambah dan hasil darab punca'], ['x² − (α + β)x + αβ = 0', 'Persamaan daripada punca']],
        tip: 'Kurang: Kurung, Lebih: Luar. (x − p)(x − q) < 0 → p < x < q (terkurung). (x − p)(x − q) > 0 → x < p atau x > q (di luar).',
        ex: { t: 'Selesaikan x² + 6x + 5 = 0 dengan penyempurnaan kuasa dua', lines: [['x² + 6x = −5', 'pindah pemalar'], ['x² + 6x + 3² = −5 + 3²', 'tambah (b/2)²'], ['(x + 3)² = 4', 'kuasa dua sempurna'], ['x + 3 = ±2', 'punca kuasa dua'], ['x = −1 atau x = −5', 'jawapan']] } },
      { code: '2.2', name: 'Jenis punca', points: [
          'Pembeza b² − 4ac menentukan jenis punca tanpa menyelesaikan persamaan.',
          'Graf memotong paksi-x di dua titik, menyentuh di satu titik, atau tidak menyentuh langsung.',
          'Soalan "cari julat nilai k" bermula dengan menulis syarat pembeza yang betul.',
          'Garis lurus menyentuh lengkung (tangen) juga menggunakan b² − 4ac = 0.'],
        formulas: [['b² − 4ac > 0', 'Dua punca nyata berbeza'], ['b² − 4ac = 0', 'Dua punca nyata sama'], ['b² − 4ac < 0', 'Tiada punca nyata']],
        tip: 'Lebih: Lain. Sama: Sama. Kurang: Kosong. Pembeza > 0 dua punca lain, = 0 punca sama, < 0 kosong (tiada punca nyata).',
        ex: { t: 'Tentukan jenis punca 2x² − 3x + 5 = 0', lines: [['b² − 4ac = (−3)² − 4(2)(5)', 'gantikan a = 2, b = −3, c = 5'], ['= 9 − 40 = −31 < 0', 'kira'], ['Tiada punca nyata', 'kesimpulan']] } },
      { code: '2.3', name: 'Fungsi kuadratik dan graf', points: [
          'Bentuk verteks f(x) = a(x − h)² + k memberi verteks (h, k) dan paksi simetri x = h.',
          'a > 0: graf ∪, verteks titik minimum. a < 0: graf ∩, verteks titik maksimum.',
          'Nilai |a| yang besar menjadikan graf lebih sempit; c dalam bentuk am ialah pintasan-y.',
          'Tukar bentuk am kepada bentuk verteks dengan penyempurnaan kuasa dua.'],
        formulas: [['f(x) = a(x − h)² + k', 'Bentuk verteks, verteks (h, k)'], ['x = −b / 2a', 'Paksi simetri'], ['f(x) = ax² + bx + c', 'Bentuk am, pintasan-y = c']],
        tip: 'Tanda dalam kurungan terbalik: (x − 2)² beranjak ke KANAN 2 unit. Nilai k di luar kurungan ikut tanda: −3 bermaksud TURUN 3 unit.',
        ex: { t: 'Ungkapkan x² − 4x + 7 dalam bentuk (x − h)² + k', lines: [['x² − 4x + (−2)² − (−2)² + 7', 'tambah dan tolak (b/2)²'], ['(x − 2)² − 4 + 7', 'kuasa dua sempurna'], ['(x − 2)² + 3', 'verteks (2, 3), minimum']] } }
    ],
    gens: [
      { id: '4-2-a', topic: '2.1', name: 'Selesaikan dengan pemfaktoran', paper: 1, gen() {
        let r1 = R.nz(-7, 7), r2 = R.nz(-7, 7); while (r2 === r1) r2 = R.nz(-7, 7);
        const B = -(r1 + r2), C = r1 * r2;
        const pair = (u, v) => `x = ${n(Math.min(u, v))} atau x = ${n(Math.max(u, v))}`;
        return {
          q: `Selesaikan persamaan kuadratik ${poly([[1, 2], [B, 1], [C, 0]])} = 0.`,
          opts: opts(pair(r1, r2), [{ t: pair(-r1, -r2), why: 'Punca ialah nilai yang menjadikan setiap faktor sifar: (x − p) = 0 memberi x = p, bukan −p.' }, { t: pair(r1, -r2), why: 'Semak semula tanda salah satu faktor.' }, { t: pair(-r1, r2), why: 'Semak semula tanda salah satu faktor.' }]),
          steps: [S(`Cari dua nombor yang hasil darabnya ${n(C)} dan hasil tambahnya ${n(B)}.`, [`${n(-r1)} × ${p(-r2)} = ${n(C)},  ${n(-r1)} + ${p(-r2)} = ${n(B)}`]),
            S('Faktorkan.', [`${xm(r1)}${xm(r2)} = 0`], 'K1'),
            S('Samakan setiap faktor dengan sifar.', [`${xm(r1).slice(1, -1)} = 0  atau  ${xm(r2).slice(1, -1)} = 0`, pair(r1, r2)], 'N1')],
          ans: pair(r1, r2), rel: [['4-2', '2.2']] };
      } },
      { id: '4-2-b', topic: '2.1', name: 'Rumus kuadratik', paper: 1, gen() {
        let a, b, c, D;
        do { a = R.int(1, 4); b = R.nz(-9, 9); c = R.nz(-8, 8); D = b * b - 4 * a * c; } while (D <= 0 || Math.sqrt(D) % 1 === 0);
        const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
        const fm = (u, v) => `x = ${dp(Math.max(u, v), 3)} atau x = ${dp(Math.min(u, v), 3)}`;
        return {
          q: `Selesaikan ${poly([[a, 2], [b, 1], [c, 0]])} = 0. Beri jawapan betul kepada tiga tempat perpuluhan.`,
          opts: opts(fm(x1, x2), [{ t: fm(-x1, -x2), why: 'Rumus menggunakan −b. Tanda b tersilap.' }, { t: fm(x1 * 2, x2 * 2), why: 'Seluruh pengangka mesti dibahagi dengan 2a, bukan a.' }, { t: fm((-b + Math.sqrt(D)) / 2, (-b - Math.sqrt(D)) / 2), why: 'Penyebut ialah 2a, bukan 2.' }]),
          steps: [S('Kenal pasti a, b dan c.', [`a = ${a},  b = ${n(b)},  c = ${n(c)}`]),
            S('Gantikan ke dalam rumus kuadratik.', [`x = [${n(-b)} ± √(${p(b)}² − 4(${a})(${n(c)}))] / 2(${a})`, `x = [${n(-b)} ± √${D}] / ${2 * a}`], 'K1'),
            S('Kira kedua-dua punca.', [fm(x1, x2)], 'N1')],
          ans: fm(x1, x2), rel: [['4-2', '2.2']] };
      } },
      { id: '4-2-c', topic: '2.1', name: 'Bentuk persamaan daripada punca', paper: 1, gen() {
        let r1 = R.nz(-6, 6), r2 = R.nz(-6, 6); while (r1 === -r2) r2 = R.nz(-6, 6);
        const s = r1 + r2, pr = r1 * r2;
        return {
          q: `Bentukkan persamaan kuadratik yang mempunyai punca ${n(r1)} dan ${n(r2)}. Tulis dalam bentuk am.`,
          opts: opts(poly([[1, 2], [-s, 1], [pr, 0]]) + ' = 0', [
            { t: poly([[1, 2], [s, 1], [pr, 0]]) + ' = 0', why: 'Persamaannya x² − (HTP)x + (HDP) = 0. Tanda hasil tambah punca tersilap.' },
            { t: poly([[1, 2], [-s, 1], [-pr, 0]]) + ' = 0', why: 'Hasil darab punca tidak berubah tanda.' },
            { t: poly([[1, 2], [-pr, 1], [s, 0]]) + ' = 0', why: 'Hasil tambah dan hasil darab tertukar tempat.' }]),
          steps: [S('Kira hasil tambah punca (HTP) dan hasil darab punca (HDP).', [`HTP = ${n(r1)} + ${p(r2)} = ${n(s)}`, `HDP = ${n(r1)} × ${p(r2)} = ${n(pr)}`], 'K1'),
            S('Gantikan dalam x² − (HTP)x + (HDP) = 0.', [`x² − (${n(s)})x + (${n(pr)}) = 0`, `${poly([[1, 2], [-s, 1], [pr, 0]])} = 0`], 'N1')],
          ans: poly([[1, 2], [-s, 1], [pr, 0]]) + ' = 0', rel: [['4-2', '2.1']] };
      } },
      { id: '4-2-d', topic: '2.1', name: 'Ketaksamaan kuadratik', paper: 1, gen() {
        let r1 = R.nz(-6, 6), r2 = R.nz(-6, 6); while (r2 === r1) r2 = R.nz(-6, 6);
        const lo = Math.min(r1, r2), hi = Math.max(r1, r2), less = Math.random() < 0.5;
        const inside = `${n(lo)} < x < ${n(hi)}`, outside = `x < ${n(lo)} atau x > ${n(hi)}`;
        const correct = less ? inside : outside;
        return {
          q: `Cari julat nilai x bagi ${poly([[1, 2], [-(r1 + r2), 1], [r1 * r2, 0]])} ${less ? '<' : '>'} 0.`,
          opts: opts(correct, [{ t: less ? outside : inside, why: less ? 'Tanda < memberi jawapan terkurung di antara dua punca.' : 'Tanda > memberi jawapan di luar dua punca.' },
            { t: less ? `${n(-hi)} < x < ${n(-lo)}` : `x < ${n(-hi)} atau x > ${n(-lo)}`, why: 'Nilai genting ialah punca faktor; tanda tersilap.' },
            { t: less ? `x < ${n(hi)}` : `x > ${n(hi)}`, why: 'Ketaksamaan kuadratik mempunyai dua nilai genting.' }]),
          steps: [S('Faktorkan ungkapan.', [`${xm(lo)}${xm(hi)} ${less ? '<' : '>'} 0`], 'K1'),
            S('Cari nilai genting.', [`x = ${n(lo)},  x = ${n(hi)}`]),
            S(`Lakar graf ∪. Bahagian ${less ? 'di bawah' : 'di atas'} paksi-x ialah ${less ? '< 0' : '> 0'}.`, [less ? 'Ambil bahagian di antara dua punca' : 'Ambil dua bahagian di luar punca'], undefined),
            S('Tulis julat.', [correct], 'N1')],
          sketch: { lo, hi, less }, ans: correct, rel: [['4-2', '2.3']] };
      } },
      { id: '4-2-e', topic: '2.2', name: 'Julat nilai k daripada jenis punca', paper: 1, gen() {
        const c = R.int(2, 7), C = c * c, mode = R.pick(['tiada', 'dua', 'sama']);
        const rel = mode === 'tiada' ? '<' : mode === 'dua' ? '>' : '=';
        const inside = `${n(-2 * c)} < k < ${2 * c}`, outside = `k < ${n(-2 * c)} atau k > ${2 * c}`, eq = `k = ±${2 * c}`;
        const correct = mode === 'tiada' ? inside : mode === 'dua' ? outside : eq;
        const phrase = mode === 'tiada' ? 'tidak mempunyai punca nyata' : mode === 'dua' ? 'mempunyai dua punca nyata yang berbeza' : 'mempunyai dua punca yang sama';
        const steps = [S('Bandingkan dengan ax² + bx + c = 0.', [`a = 1,  b = k,  c = ${C}`]),
          S(`Tulis syarat: ${phrase}.`, [`b² − 4ac ${rel} 0`], 'K1'),
          S('Gantikan a, b dan c.', [`k² − 4(1)(${C}) ${rel} 0`, `k² − ${4 * C} ${rel} 0`]),
          S('Faktorkan beza dua kuasa dua.', [`(k + ${2 * c})(k − ${2 * c}) ${rel} 0`], 'K1')];
        if (mode !== 'sama') steps.push(S(`Lakar graf ∪ bagi y = (k + ${2 * c})(k − ${2 * c}); ambil bahagian ${mode === 'tiada' ? 'di bawah' : 'di atas'} paksi.`, [correct], 'N1'));
        else steps.push(S('Selesaikan.', [correct], 'N1'));
        return {
          q: `Persamaan kuadratik x² + kx + ${C} = 0 ${phrase}. Cari ${mode === 'sama' ? 'nilai-nilai' : 'julat nilai'} k.`,
          opts: opts(correct, [{ t: mode === 'tiada' ? outside : inside, why: mode === 'tiada' ? 'itu syarat dua punca berbeza (b² − 4ac > 0).' : 'itu syarat tiada punca nyata (b² − 4ac < 0).' },
            { t: mode === 'sama' ? `k = ±${c}` : mode === 'tiada' ? `${n(-c)} < k < ${c}` : `k < ${n(-c)} atau k > ${c}`, why: `4ac = 4 × ${C} = ${4 * C}, jadi punca kuasa duanya ${2 * c}, bukan ${c}.` },
            { t: mode === 'sama' ? inside : eq, why: 'Semak syarat pembeza bagi jenis punca yang diberi.' }]),
          steps, sketch: mode !== 'sama' ? { lo: -2 * c, hi: 2 * c, less: mode === 'tiada', v: 'k' } : null,
          ans: correct, rel: [['4-2', '2.1'], ['4-3', '3.2']] };
      } },
      { id: '4-2-f', topic: '2.3', name: 'Verteks dengan penyempurnaan kuasa dua', paper: 2, gen() {
        const h = R.nz(-5, 5), k = R.nz(-9, 9);
        const B = -2 * h, C = h * h + k;
        const v = (x, y) => `(${n(x)}, ${n(y)}), titik minimum`;
        return {
          q: `Ungkapkan f(x) = ${poly([[1, 2], [B, 1], [C, 0]])} dalam bentuk (x − h)² + k. Seterusnya, nyatakan verteks graf dan jenisnya.`,
          opts: opts(v(h, k), [{ t: v(-h, k), why: 'Verteks bagi (x − h)² + k ialah (h, k); tanda h terbalik daripada kurungan.' }, { t: v(h, -k), why: 'Nilai k diambil terus dengan tandanya.' }, { t: `(${n(h)}, ${n(k)}), titik maksimum`, why: 'Pekali x² positif, jadi graf ∪ dan verteks titik minimum.' }]),
          steps: [S('Tambah dan tolak (b/2)², dengan b/2 = ' + n(-h) + '.', [`f(x) = x² ${sg(B)}x + (${n(-h)})² − (${n(-h)})² ${sg(C)}`], 'K1'),
            S('Tulis sebagai kuasa dua sempurna dan permudahkan.', [`f(x) = ${xm(h)}² − ${h * h} ${sg(C)}`, `f(x) = ${xm(h)}² ${sg(k)}`], 'K1'),
            S('Baca verteks (h, k). Pekali x² positif, maka graf ∪.', [`Verteks = ${v(h, k)}`], 'N1')],
          ans: `f(x) = ${xm(h)}² ${sg(k)}; verteks ${v(h, k)}`, rel: [['4-2', '2.1']] };
      } }
    ]
  });

  /* ================= BAB 3 SISTEM PERSAMAAN ================= */
  AM.add({
    form: 4, n: 3, name: 'Sistem Persamaan',
    topics: [
      { code: '3.1', name: 'Sistem persamaan linear dalam tiga pemboleh ubah', points: [
          'Sistem tiga persamaan linear dalam x, y, z boleh mempunyai satu penyelesaian, tiada, atau tak terhingga.',
          'Kaedah penghapusan: hapuskan satu pemboleh ubah daripada dua pasangan persamaan untuk mendapat dua persamaan dua pemboleh ubah.',
          'Kaedah penggantian: jadikan satu pemboleh ubah perkara rumus, kemudian gantikan.',
          'Labelkan persamaan (1), (2), (3) supaya jalan kerja mudah disemak.'],
        formulas: [['(1) + (2), (1) − (3)', 'Hapuskan pemboleh ubah yang sama pekali']],
        tip: 'Hapus satu, tinggal dua, selesai dua, ganti balik: 3 → 2 → 1.',
        ex: { t: 'x + y + z = 6, x − y + z = 2, x + y − z = 0', lines: [['(1) − (2): 2y = 4, y = 2', 'hapus x dan z'], ['(1) − (3): 2z = 6, z = 3', 'hapus x dan y'], ['x = 6 − 2 − 3 = 1', 'ganti dalam (1)']] } },
      { code: '3.2', name: 'Persamaan serentak linear dan tak linear', points: [
          'Jadikan satu pemboleh ubah dalam persamaan linear sebagai perkara rumus.',
          'Gantikan ke dalam persamaan tak linear untuk mendapat persamaan kuadratik.',
          'Selesaikan persamaan kuadratik, kemudian cari nilai pemboleh ubah yang satu lagi menggunakan persamaan linear.',
          'Biasanya ada dua pasangan penyelesaian; tulis secara berpasangan.'],
        formulas: [['y = mx + c → gantikan', 'Langkah utama kaedah penggantian']],
        tip: 'Linear jadi kunci: buka kunci (jadikan perkara rumus) pada persamaan linear, bukan pada yang tak linear.',
        ex: { t: 'y = x + 1 dan x² + y² = 13', lines: [['x² + (x + 1)² = 13', 'gantikan y'], ['2x² + 2x − 12 = 0 → x² + x − 6 = 0', 'permudahkan'], ['(x + 3)(x − 2) = 0', 'faktorkan'], ['x = 2, y = 3 atau x = −3, y = −2', 'pasangan penyelesaian']] } }
    ],
    gens: [
      { id: '4-3-a', topic: '3.1', name: 'Tiga persamaan linear', paper: 2, gen() {
        let x, y, z, a2, b2, a3, b3, A4, B4, A5, B5;
        do {
          x = R.int(-3, 5); y = R.int(-3, 5); z = R.int(-3, 5);
          a2 = R.nz(-3, 3); b2 = R.nz(-3, 3); a3 = R.nz(-3, 4); b3 = R.nz(-3, 4);
          A4 = 1 + a2; B4 = 1 + b2; A5 = a3 - 1; B5 = b3 - 1;
        } while (A4 * B5 - A5 * B4 === 0 || B4 === 0 || B5 === 0);
        const s1 = x + y + z, s2 = a2 * x + b2 * y - z, s3 = a3 * x + b3 * y + z;
        const C4 = s1 + s2, C5 = s3 - s1, Dx = A4 * B5 - A5 * B4, Cx = C4 * B5 - C5 * B4;
        const sol = (u, v, w) => `x = ${n(u)}, y = ${n(v)}, z = ${n(w)}`;
        return {
          q: `Selesaikan persamaan serentak berikut:<br>x + y + z = ${n(s1)}<br>${poly([[a2, 1]], 'x')} ${poly([[b2, 1]], 'y').replace(/^([^−])/, '+ $1').replace(/^−/, '− ')} − z = ${n(s2)}<br>${poly([[a3, 1]], 'x')} ${poly([[b3, 1]], 'y').replace(/^([^−])/, '+ $1').replace(/^−/, '− ')} + z = ${n(s3)}`,
          opts: opts(sol(x, y, z), [{ t: sol(y, x, z), why: 'Nilai x dan y tertukar. Semak dengan menggantikan ke dalam persamaan asal.' }, { t: sol(x, y, -z), why: 'Tanda z tersilap semasa menggantikan balik.' }, { t: sol(-x, y, s1 + x - y), why: 'Semak semula langkah penghapusan; tanda tersilap.' }]),
          steps: [S('Labelkan persamaan (1), (2) dan (3).', ['(1), (2), (3)']),
            S('(1) + (2) untuk menghapuskan z.', [`${poly([[A4, 1]], 'x')} ${B4 < 0 ? '−' : '+'} ${Math.abs(B4) === 1 ? '' : Math.abs(B4)}y = ${n(C4)}   ... (4)`], 'K1'),
            S('(3) − (1) untuk menghapuskan z.', [`${A5 === 0 ? '' : poly([[A5, 1]], 'x') + ' '}${A5 === 0 ? poly([[B5, 1]], 'y') : (B5 < 0 ? '− ' : '+ ') + (Math.abs(B5) === 1 ? '' : Math.abs(B5)) + 'y'} = ${n(C5)}   ... (5)`], 'K1'),
            S(`Hapuskan y: (4) × ${p(B5)} − (5) × ${p(B4)}.`, [`${n(Dx)}x = ${n(Cx)}`, `x = ${n(x)}`], 'K1'),
            S('Gantikan x ke dalam (4) untuk mendapat y, kemudian ke dalam (1) untuk mendapat z.', [`y = ${n(y)}`, `z = ${n(s1)} − ${p(x)} − ${p(y)} = ${n(z)}`], 'N1')],
          ans: sol(x, y, z), rel: [['4-3', '3.2']] };
      } },
      { id: '4-3-b', topic: '3.2', name: 'Persamaan linear dan tak linear', paper: 2, gen() {
        let r1 = R.nz(-5, 5), r2 = R.nz(-5, 5); while (r2 === r1) r2 = R.nz(-5, 5);
        // y = x + M, xy = P  → x² + Mx − P = 0 dengan punca r1, r2
        const M = -(r1 + r2), P = -r1 * r2;
        const pr = (u) => `(${n(u)}, ${n(u + M)})`;
        const correct = `x = ${n(r1)}, y = ${n(r1 + M)} atau x = ${n(r2)}, y = ${n(r2 + M)}`;
        return {
          q: `Selesaikan persamaan serentak y − x = ${n(M)} dan xy = ${n(P)}.`,
          opts: opts(correct, [{ t: `x = ${n(r1 + M)}, y = ${n(r1)} atau x = ${n(r2 + M)}, y = ${n(r2)}`, why: 'Nilai x dan y tertukar. Semak: y − x mesti sama dengan ' + n(M) + '.' },
            { t: `x = ${n(-r1)}, y = ${n(-r1 + M)} atau x = ${n(-r2)}, y = ${n(-r2 + M)}`, why: 'Tanda punca persamaan kuadratik tersilap.' },
            { t: `x = ${n(r1)}, y = ${n(r1 + M)} sahaja`, why: 'Persamaan kuadratik memberi dua nilai x, jadi ada dua pasangan penyelesaian.' }]),
          steps: [S('Jadikan y perkara rumus dalam persamaan linear.', [`y = x ${sg(M)}   ... (1)`]),
            S('Gantikan (1) ke dalam xy = ' + n(P) + '.', [`x(x ${sg(M)}) = ${n(P)}`, `${poly([[1, 2], [M, 1], [-P, 0]])} = 0`], 'K1'),
            S('Faktorkan dan selesaikan.', [`${xm(r1)}${xm(r2)} = 0`, `x = ${n(r1)} atau x = ${n(r2)}`], 'K1'),
            S('Gantikan setiap nilai x ke dalam (1).', [`x = ${n(r1)}: y = ${n(r1 + M)}`, `x = ${n(r2)}: y = ${n(r2 + M)}`], 'N1')],
          ans: correct + '  ' + pr(r1) + ', ' + pr(r2), rel: [['4-2', '2.1']] };
      } }
    ]
  });

  /* ================= BAB 4 INDEKS, SURD DAN LOGARITMA ================= */
  AM.add({
    form: 4, n: 4, name: 'Indeks, Surd dan Logaritma',
    topics: [
      { code: '4.1', name: 'Hukum indeks', points: [
          'aᵐ × aⁿ = aᵐ⁺ⁿ,  aᵐ ÷ aⁿ = aᵐ⁻ⁿ,  (aᵐ)ⁿ = aᵐⁿ.',
          'a⁰ = 1,  a⁻ⁿ = 1/aⁿ,  a^(1/n) = ⁿ√a.',
          'Untuk menyelesaikan persamaan indeks, ungkapkan kedua-dua belah dalam asas yang sama, kemudian samakan indeks.',
          'Jika asas tidak dapat disamakan, ambil logaritma kedua-dua belah.'],
        formulas: [['aᵐ = aⁿ ⇒ m = n', 'Samakan indeks bagi asas sama'], ['(aᵐ)ⁿ = aᵐⁿ', 'Kuasa bagi kuasa']],
        tip: 'Darab → tambah indeks, bahagi → tolak indeks, kuasa → darab indeks. "DaTa, BaTo, KuDa".',
        ex: { t: 'Selesaikan 2ˣ⁺¹ = 8', lines: [['2ˣ⁺¹ = 2³', 'asas sama'], ['x + 1 = 3', 'samakan indeks'], ['x = 2', 'jawapan']] } },
      { code: '4.2', name: 'Hukum surd', points: [
          'Surd ialah punca kuasa yang tidak dapat dipermudah menjadi nombor nisbah, contohnya √2.',
          '√a × √b = √(ab) dan √a ÷ √b = √(a/b).',
          'Permudahkan surd dengan mengeluarkan faktor kuasa dua sempurna: √12 = 2√3.',
          'Rasionalkan penyebut dengan mendarab konjugat: (√a + b)(√a − b) = a − b².'],
        formulas: [['√a × √a = a', 'Kuasa dua surd'], ['(√a + b)(√a − b) = a − b²', 'Konjugat merasionalkan penyebut']],
        tip: 'Konjugat = tukar tanda tengah. Penyebut √a + b → darab dengan √a − b, supaya √ hilang.',
        ex: { t: 'Rasionalkan 2/(√5 − 1)', lines: [['2(√5 + 1) / [(√5 − 1)(√5 + 1)]', 'darab konjugat'], ['2(√5 + 1) / (5 − 1)', 'a − b²'], ['(√5 + 1)/2', 'permudahkan']] } },
      { code: '4.3', name: 'Hukum logaritma', points: [
          'logₐ N = x ⇔ aˣ = N, dengan a > 0, a ≠ 1, N > 0.',
          'logₐ mn = logₐ m + logₐ n,  logₐ (m/n) = logₐ m − logₐ n,  logₐ mⁿ = n logₐ m.',
          'logₐ a = 1 dan logₐ 1 = 0.',
          'Tukar asas: logₐ b = log<sub>c</sub> b / log<sub>c</sub> a.'],
        formulas: [['logₐ N = x ⇔ aˣ = N', 'Takrif logaritma'], ['logₐ b = log<sub>c</sub> b / log<sub>c</sub> a', 'Rumus tukar asas'], ['logₐ mⁿ = n logₐ m', 'Hukum kuasa']],
        tip: 'Log tukar darab jadi tambah, bahagi jadi tolak, kuasa jadi darab di depan.',
        ex: { t: 'Cari nilai log₂ 32', lines: [['2ˣ = 32 = 2⁵', 'tukar ke bentuk indeks'], ['x = 5', 'samakan indeks']] } },
      { code: '4.4', name: 'Aplikasi indeks, surd dan logaritma', points: [
          'Pertumbuhan atau susutan eksponen: A = P(1 + r)ⁿ.',
          'Gunakan logaritma untuk mencari n (masa) dalam persamaan eksponen.',
          'Pastikan jawapan logaritma memenuhi syarat N > 0 dalam persamaan asal.'],
        formulas: [['A = P(1 + r)ⁿ', 'Pertumbuhan majmuk'], ['n = log(A/P) / log(1 + r)', 'Mencari tempoh']],
        tip: 'Bila pemboleh ubah berada di indeks, ambil log kedua-dua belah untuk menurunkannya.',
        ex: { t: '3ˣ = 20', lines: [['x log 3 = log 20', 'ambil log'], ['x = 2.727', 'kira']] } }
    ],
    gens: [
      { id: '4-4-a', topic: '4.1', name: 'Persamaan indeks asas sama', paper: 1, gen() {
        let b, k, P, r, s, x0, q;
        do { b = R.pick([2, 3, 5]); k = b === 2 ? R.pick([2, 3]) : 2; P = R.int(1, 4); r = R.int(1, 3); s = R.int(-3, 3); x0 = R.int(-3, 5); q = k * (r * x0 + s) - P * x0; } while (P === k * r || Math.abs(q) > 12);
        const B = Math.pow(b, k);
        const lin = (c1, c0) => poly([[c1, 1], [c0, 0]]);
        const wr = (P - r) !== 0 && (s - q) % (P - r) === 0 ? (s - q) / (P - r) : null;
        return {
          q: `Selesaikan persamaan ${b}<sup>${lin(P, q)}</sup> = ${B}<sup>${lin(r, s)}</sup>.`,
          opts: opts(`x = ${n(x0)}`, [{ t: wr !== null ? `x = ${n(wr)}` : `x = ${n(x0 + 1)}`, why: `${B} mesti ditulis sebagai ${b}${AM.sup(k)} dahulu; indeks sebelah kanan didarab dengan ${k}.` }, { t: `x = ${n(-x0)}`, why: 'Semak tanda semasa memindahkan sebutan.' }, { t: `x = ${n(x0 + 2)}`, why: 'Semak semula pengembangan k(rx + s).' }]),
          steps: [S(`Tulis ${B} dalam asas ${b}.`, [`${b}<sup>${lin(P, q)}</sup> = (${b}${AM.sup(k)})<sup>${lin(r, s)}</sup> = ${b}<sup>${lin(k * r, k * s)}</sup>`], 'K1'),
            S('Asas sama, maka samakan indeks.', [`${lin(P, q)} = ${lin(k * r, k * s)}`], 'K1'),
            S('Selesaikan persamaan linear.', [`${n(P - k * r)}x = ${n(k * s - q)}`, `x = ${n(x0)}`], 'N1')],
          ans: `x = ${n(x0)}`, rel: [['4-4', '4.3']] };
      } },
      { id: '4-4-b', topic: '4.2', name: 'Rasionalkan penyebut', paper: 1, gen() {
        let a, b, d;
        do { a = R.pick([2, 3, 5, 6, 7, 10, 11, 13]); b = R.int(1, 3); d = a - b * b; } while (d === 0);
        const m = R.int(2, 12);
        const g = gcd(m, d), num = m / g, den = d / g;
        const show = (nu, de, op) => { const sgn = de < 0 ? -1 : 1; nu *= sgn; de *= sgn; const body = `${nu === 1 ? '' : nu === -1 ? MI : n(nu)}(√${a} ${op} ${b})`; return de === 1 ? body : `${body}/${de}`; };
        const correct = show(num, den, '−');
        return {
          q: `Ungkapkan ${m}/(√${a} + ${b}) dalam bentuk penyebut nisbah.`,
          opts: opts(correct, [{ t: show(num, den, '+'), why: 'Darab dengan konjugat √a − b; tanda dalam kurungan pengangka mesti negatif.' }, { t: show(m, a + b * b, '−'), why: `(√${a} + ${b})(√${a} − ${b}) = ${a} − ${b * b}, bukan ${a} + ${b * b}.` }, { t: show(m, a - b, '−'), why: `b mesti dikuasaduakan: ${a} − ${b}² = ${d}.` }]),
          steps: [S('Darab pengangka dan penyebut dengan konjugat penyebut.', [`${m}/(√${a} + ${b}) × (√${a} − ${b})/(√${a} − ${b})`], 'K1'),
            S('Permudahkan penyebut menggunakan (√a + b)(√a − b) = a − b².', [`= ${m}(√${a} − ${b}) / (${a} − ${b * b})`, `= ${m}(√${a} − ${b}) / ${n(d)}`], 'K1'),
            S('Permudahkan.', [`= ${correct}`], 'N1')],
          ans: correct, rel: [['4-4', '4.1']] };
      } },
      { id: '4-4-c', topic: '4.3', name: 'Permudahkan ungkapan logaritma', paper: 1, gen() {
        const b = R.pick([2, 3, 5]), i = R.int(1, 3), j = R.int(1, 3), m = R.pick([3, 6, 7, 10, 11].filter((v) => v % b !== 0));
        const X = m * Math.pow(b, i), Y = Math.pow(b, j), Z = m;
        return {
          q: `Tanpa menggunakan kalkulator, cari nilai log<sub>${b}</sub> ${X} + log<sub>${b}</sub> ${Y} − log<sub>${b}</sub> ${Z}.`,
          opts: opts(String(i + j), [{ t: String(i + j + 1), why: 'Semak semula kuasa asas yang memberi hasil gabungan.' }, { t: String(X * Y / Z), why: `itu nombor dalam log. log<sub>${b}</sub> ${X * Y / Z} = ${i + j}.` }, { t: String(i * j), why: 'Hukum hasil darab menjadikan log ditambah, bukan didarab.' }]),
          steps: [S('Gabungkan menggunakan hukum hasil darab dan hasil bahagi.', [`log<sub>${b}</sub> (${X} × ${Y} / ${Z})`], 'K1'),
            S('Permudahkan nombor dalam log.', [`= log<sub>${b}</sub> ${X * Y / Z} = log<sub>${b}</sub> ${b}${AM.sup(i + j)}`], 'K1'),
            S('Gunakan logₐ aⁿ = n.', [`= ${i + j}`], 'N1')],
          ans: String(i + j), rel: [['4-4', '4.1']] };
      } },
      { id: '4-4-d', topic: '4.3', name: 'Persamaan logaritma', paper: 2, gen() {
        const b = R.pick([2, 3, 10]), mm = R.int(2, 5), x0 = R.int(1, 6), P = x0 * (mm - 1);
        return {
          q: `Selesaikan log<sub>${b}</sub> (x + ${P}) − log<sub>${b}</sub> x = log<sub>${b}</sub> ${mm}.`,
          opts: opts(`x = ${x0}`, [{ t: `x = ${ft(P, mm + 1)}`, why: '(x + p)/x = m memberi x + p = mx, jadi x = p/(m − 1).' }, { t: `x = ${P - mm}`, why: 'log (x + p) − log x bukan log (x + p − x); guna hukum hasil bahagi.' }, { t: `x = ${P * mm}`, why: 'Semak semula langkah darab silang.' }]),
          steps: [S('Gabungkan sebelah kiri dengan hukum hasil bahagi.', [`log<sub>${b}</sub> [(x + ${P})/x] = log<sub>${b}</sub> ${mm}`], 'K1'),
            S('Asas sama, maka samakan nombor dalam log.', [`(x + ${P})/x = ${mm}`, `x + ${P} = ${mm}x`], 'K1'),
            S('Selesaikan dan semak x > 0.', [`${mm - 1 === 1 ? '' : mm - 1}x = ${P}`, `x = ${x0}`], 'N1')],
          ans: `x = ${x0}`, rel: [['4-4', '4.4']] };
      } },
      { id: '4-4-e', topic: '4.3', name: 'Ungkap logaritma dalam sebutan p dan q', paper: 1, gen() {
        const b = R.pick([5, 7, 10]), i = R.int(1, 3), j = R.int(0, 2), plusOne = Math.random() < 0.5;
        const N = Math.pow(2, i) * Math.pow(3, j) * (plusOne ? b : 1);
        const expr = (u, v, w) => [u ? (u === 1 ? 'p' : u + 'p') : '', v ? (v === 1 ? 'q' : v + 'q') : '', w ? String(w) : ''].filter(Boolean).join(' + ');
        const correct = expr(i, j, plusOne ? 1 : 0);
        return {
          q: `Diberi log<sub>${b}</sub> 2 = p dan log<sub>${b}</sub> 3 = q. Ungkapkan log<sub>${b}</sub> ${N} dalam sebutan p dan q.`,
          opts: opts(correct, [{ t: expr(j, i, plusOne ? 1 : 0) || '0', why: 'Kuasa 2 dan kuasa 3 tertukar.' }, { t: expr(i, j, plusOne ? 0 : 1) || '1', why: `Semak sama ada ${N} mengandungi faktor ${b}; log<sub>${b}</sub> ${b} = 1.` }, { t: (i * j ? (i * j) + 'pq' : 'pq') + (plusOne ? ' + 1' : ''), why: 'Hukum hasil darab menambah log, bukan mendarab p dan q.' }]),
          steps: [S(`Faktorkan ${N} kepada kuasa 2, 3${plusOne ? ' dan ' + b : ''}.`, [`${N} = 2${AM.sup(i)}${j ? ' × 3' + AM.sup(j) : ''}${plusOne ? ' × ' + b : ''}`], 'K1'),
            S('Gunakan hukum hasil darab dan hukum kuasa.', [`log<sub>${b}</sub> ${N} = ${i} log<sub>${b}</sub> 2${j ? ' + ' + j + ' log<sub>' + b + '</sub> 3' : ''}${plusOne ? ' + log<sub>' + b + '</sub> ' + b : ''}`], 'K1'),
            S('Gantikan p, q dan log<sub>a</sub> a = 1.', [`= ${correct}`], 'N1')],
          ans: correct, rel: [['4-4', '4.1']] };
      } }
    ]
  });

  /* ================= BAB 5 JANJANG ================= */
  AM.add({
    form: 4, n: 5, name: 'Janjang',
    topics: [
      { code: '5.1', name: 'Janjang aritmetik', points: [
          'Janjang aritmetik (JA) mempunyai beza sepunya d yang tetap: d = T₂ − T₁.',
          'Sebutan ke-n: Tₙ = a + (n − 1)d.',
          'Hasil tambah n sebutan pertama: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).',
          'Sebutan ke-n juga boleh didapati daripada Tₙ = Sₙ − Sₙ₋₁.'],
        formulas: [['Tₙ = a + (n − 1)d', 'Sebutan ke-n JA'], ['Sₙ = n/2 [2a + (n − 1)d]', 'Hasil tambah n sebutan JA'], ['Sₙ = n/2 (a + l)', 'Jika sebutan terakhir l diketahui']],
        tip: 'Sebutan ke-n: tambah d sebanyak (n − 1) kali, kerana sebutan pertama sudah ada.',
        ex: { t: 'JA: 3, 7, 11, ... Cari T₁₀', lines: [['a = 3, d = 4', 'kenal pasti'], ['T₁₀ = 3 + 9(4) = 39', 'gantikan']] } },
      { code: '5.2', name: 'Janjang geometri', points: [
          'Janjang geometri (JG) mempunyai nisbah sepunya r yang tetap: r = T₂ / T₁.',
          'Sebutan ke-n: Tₙ = arⁿ⁻¹.',
          'Sₙ = a(rⁿ − 1)/(r − 1) untuk r > 1, atau a(1 − rⁿ)/(1 − r) untuk r < 1.',
          'Hasil tambah hingga ketakterhinggaan S∞ = a/(1 − r) hanya wujud jika −1 < r < 1.'],
        formulas: [['Tₙ = arⁿ⁻¹', 'Sebutan ke-n JG'], ['Sₙ = a(1 − rⁿ)/(1 − r)', 'Hasil tambah n sebutan JG'], ['S∞ = a/(1 − r), |r| < 1', 'Hasil tambah ketakterhinggaan']],
        tip: 'Aritmetik: Ada Tambah (d). Geometri: Gandaan (r). Perpuluhan berulang seperti 0.333... ialah S∞ suatu JG.',
        ex: { t: 'JG: 2, 6, 18, ... Cari T₅', lines: [['a = 2, r = 3', 'kenal pasti'], ['T₅ = 2(3)⁴ = 162', 'gantikan']] } }
    ],
    gens: [
      { id: '4-5-a', topic: '5.1', name: 'Sebutan ke-n janjang aritmetik', paper: 1, gen() {
        const a = R.int(-10, 15), d = R.nz(-6, 7), k = R.int(8, 25), T = a + (k - 1) * d;
        return {
          q: `Diberi janjang aritmetik ${n(a)}, ${n(a + d)}, ${n(a + 2 * d)}, ... Cari sebutan ke-${k}.`,
          opts: opts(n(T), [{ t: n(a + k * d), why: 'Tₙ = a + (n − 1)d, bukan a + nd.' }, { t: n(a + (k - 2) * d), why: 'Gunakan (n − 1), bukan (n − 2).' }, { t: n(k * d), why: 'Sebutan pertama a perlu ditambah.' }]),
          steps: [S('Kenal pasti a dan d.', [`a = ${n(a)},  d = ${n(a + d)} − ${p(a)} = ${n(d)}`], 'K1'),
            S('Gunakan Tₙ = a + (n − 1)d.', [`T<sub>${k}</sub> = ${n(a)} + (${k} − 1)(${n(d)})`, `= ${n(a)} ${sg((k - 1) * d)}`, `= ${n(T)}`], 'N1')],
          ans: `T<sub>${k}</sub> = ${n(T)}`, rel: [['4-5', '5.2']] };
      } },
      { id: '4-5-b', topic: '5.1', name: 'Hasil tambah janjang aritmetik', paper: 1, gen() {
        const a = R.int(-5, 12), d = R.nz(-4, 6), k = R.int(10, 30), Sn = (k * (2 * a + (k - 1) * d)) / 2;
        return {
          q: `Cari hasil tambah ${k} sebutan pertama bagi janjang aritmetik ${n(a)}, ${n(a + d)}, ${n(a + 2 * d)}, ...`,
          opts: opts(n(Sn), [{ t: n((k * (a + (k - 1) * d)) / 2), why: 'Rumus menggunakan 2a, bukan a.' }, { t: n(k * (2 * a + (k - 1) * d)), why: 'Jangan lupa darab dengan n/2.' }, { t: n(((k + 1) * (2 * a + k * d)) / 2), why: 'Itu hasil tambah ' + (k + 1) + ' sebutan.' }]),
          steps: [S('Kenal pasti a, d dan n.', [`a = ${n(a)},  d = ${n(d)},  n = ${k}`]),
            S('Gunakan Sₙ = n/2 [2a + (n − 1)d].', [`S<sub>${k}</sub> = ${k}/2 [2(${n(a)}) + (${k - 1})(${n(d)})]`, `= ${k}/2 [${n(2 * a + (k - 1) * d)}]`], 'K1'),
            S('Kira.', [`S<sub>${k}</sub> = ${n(Sn)}`], 'N1')],
          ans: `S<sub>${k}</sub> = ${n(Sn)}`, rel: [['4-5', '5.2']] };
      } },
      { id: '4-5-c', topic: '5.2', name: 'Sebutan ke-n janjang geometri', paper: 1, gen() {
        const a = R.nz(-5, 6), r = R.pick([2, 3, -2, -3]), k = R.int(4, 8), T = a * Math.pow(r, k - 1);
        return {
          q: `Diberi janjang geometri ${n(a)}, ${n(a * r)}, ${n(a * r * r)}, ... Cari sebutan ke-${k}.`,
          opts: opts(n(T), [{ t: n(a * Math.pow(r, k)), why: 'Tₙ = arⁿ⁻¹, bukan arⁿ.' }, { t: n(Math.pow(a * r, k - 1)), why: 'Hanya r dikuasakan, bukan ar.' }, { t: n(-T), why: 'Semak tanda: r negatif dengan kuasa genap memberi nilai positif.' }]),
          steps: [S('Kenal pasti a dan r.', [`a = ${n(a)},  r = ${n(a * r)} ÷ ${p(a)} = ${n(r)}`], 'K1'),
            S('Gunakan Tₙ = arⁿ⁻¹.', [`T<sub>${k}</sub> = ${n(a)}(${n(r)})${AM.sup(k - 1)}`, `= ${n(T)}`], 'N1')],
          ans: `T<sub>${k}</sub> = ${n(T)}`, rel: [['4-5', '5.1']] };
      } },
      { id: '4-5-d', topic: '5.2', name: 'Hasil tambah hingga ketakterhinggaan', paper: 1, gen() {
        const q = R.pick([2, 3, 4, 5]), pp = R.pick([1, -1, ...(q > 3 ? [2, 3] : [1])].filter((v) => Math.abs(v) < q));
        const a = (q - pp) * R.int(1, 6);
        const Sinf = (a * q) / (q - pp);
        return {
          q: `Diberi janjang geometri dengan sebutan pertama ${a} dan nisbah sepunya ${ft(pp, q)}. Cari hasil tambah hingga ketakterhinggaan.`,
          opts: opts(fr(a * q, q - pp), [{ t: fr(a * q, q + pp), why: 'Penyebut ialah 1 − r, bukan 1 + r.' }, { t: String(a), why: 'S∞ ialah a/(1 − r), bukan a.' }, { t: fr(a * pp, q - pp), why: 'Pengangka ialah a, bukan ar.' }]),
          steps: [S('Semak |r| < 1, maka S∞ wujud.', [`r = ${ft(pp, q)}`]),
            S('Gunakan S∞ = a/(1 − r).', [`S∞ = ${a} ÷ (1 − ${pp < 0 ? '(' + ft(pp, q) + ')' : ft(pp, q)})`, `= ${a} ÷ ${fr(q - pp, q)}`], 'K1'),
            S('Permudahkan.', [`S∞ = ${fr(a * q, q - pp)}`], 'N1')],
          ans: `S∞ = ${fr(a * q, q - pp)}`, val: Sinf, rel: [['4-5', '5.1']] };
      } }
    ]
  });
})();
