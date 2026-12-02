/* AddMath SPM: aplikasi utama */
(function () {
  'use strict';
  const CFG = window.AM_CONFIG || {};
  const FBV = '10.12.2';
  const app = document.getElementById('app');
  const LV = ['Belum', 'Cuba', 'Biasa', 'Mahir', 'Kuasai'];
  const CH = AM.CH;
  const CHK = (c) => c.form + '-' + c.n;
  const chByKey = {}; CH.forEach((c) => { chByKey[CHK(c)] = c; });
  const genById = {}; CH.forEach((c) => c.gens.forEach((g) => { genById[g.id] = g; g.ch = CHK(c); }));
  const chapters = (f) => CH.filter((c) => c.form === f).sort((a, b) => a.n - b.n);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const yday = () => { const d = new Date(Date.now() - 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const arr = (v) => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : []);
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  let tt = 0;
  const toast = (m) => { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };
  const IC = {
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    graf: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M6 17c3-10 9-10 12 0"/></svg>',
    paper: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    fire: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
    chk: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    go: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#98A2B3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    bulb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>'
  };

  /* ---------------- profil dan simpanan ---------------- */
  let FB = null, U = null, P = null, LOCAL = false, saveT = 0, ADMIN = false;
  const ALL4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const blank = (name) => ({ name: name || '', form: 4, taught: { '4': [], '5': [] }, skills: {}, streak: { d: '', n: 0 }, classCode: '', teacher: false });
  const pkey = () => 'am.p.' + (LOCAL ? 'local' : U.uid);
  function save(now) {
    ls.set(pkey(), P);
    if (LOCAL || !FB) return;
    clearTimeout(saveT);
    const go = () => {
      const d = Object.assign({}, P, { updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
      if (!P._created) { d.createdAt = firebase.firestore.FieldValue.serverTimestamp(); }
      delete d.teacher; if (P._created) { delete d.form; delete d.classCode; }
      delete d._created;
      FB.db.collection('am_users').doc(U.uid).set(d, { merge: true }).then(() => { if (!P._created) { P._created = true; ls.set(pkey(), P); } }).catch(() => {});
      pushMember();
    };
    if (now) go(); else saveT = setTimeout(go, 1500);
  }
  function pushMember() {
    if (LOCAL || !FB || !P.classCode) return;
    const ch = {};
    CH.forEach((c) => { const s = chStat(CHK(c)); if (s.tried) ch[CHK(c)] = Math.round(s.pct); });
    const weak = Object.keys(P.skills).filter((id) => genById[id] && lvl(id) <= 1 && (P.skills[id].a || 0) >= 2).slice(0, 5).map((id) => genById[id].name);
    FB.db.collection('am_classes').doc(P.classCode).collection('members').doc(U.uid)
      .set({ name: P.name.slice(0, 60), form: P.form, ch, weak, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }).catch(() => {});
  }

  /* ---------------- penguasaan ---------------- */
  const lvl = (id) => lvlOf(P.skills, id);
  function lvlOf(skills, id) {
    const r = (skills || {})[id]; if (!r || !r.a) return 0;
    const s = r.r || '', l5 = s.slice(-5), c5 = (l5.match(/1/g) || []).length, c3 = (s.slice(-3).match(/1/g) || []).length;
    if (r.a >= 8 && l5.length === 5 && c5 === 5) return 4;
    if (r.a >= 5 && c5 >= 4) return 3;
    if (c3 >= 2) return 2;
    return 1;
  }
  function record(id, ok) {
    const r = P.skills[id] || { a: 0, c: 0, r: '' };
    r.a = (r.a || 0) + 1; r.c = (r.c || 0) + (ok ? 1 : 0); r.r = ((r.r || '') + (ok ? '1' : '0')).slice(-8);
    P.skills[id] = r;
  }
  function chStat(key) {
    const c = chByKey[key]; const ls0 = c.gens.map((g) => lvl(g.id));
    const tried = ls0.some((v) => v > 0), pct = (ls0.reduce((a, b) => a + b, 0) / (ls0.length * 4)) * 100;
    const tp = !tried ? 0 : pct < 15 ? 1 : pct < 35 ? 2 : pct < 55 ? 3 : pct < 75 ? 4 : pct < 90 ? 5 : 6;
    return { tried, pct, tp, counts: [0, 1, 2, 3, 4].map((k) => ls0.filter((v) => v === k).length) };
  }
  const taught = (f) => (f === 4 && P.form === 5 ? ALL4 : (P.taught[String(f)] || []));
  const isTaught = (key) => { const [f, n] = key.split('-').map(Number); return taught(f).indexOf(n) >= 0; };
  const tpTag = (s) => !s.tried ? '<span class="tag t0">Baru</span>' : `<span class="tag ${s.tp >= 5 ? 'tpC' : s.tp >= 3 ? 'tpB' : 'tpA'}">TP${s.tp}</span>`;
  const lvTag = (k) => `<span class="tag t${k}">${LV[k]}</span>`;
  function bumpStreak() {
    const t = today(), s = P.streak || { d: '', n: 0 };
    if (s.d === t) return;
    P.streak = { d: t, n: s.d === yday() ? (s.n || 0) + 1 : 1 };
  }
  const streakN = () => { const s = P.streak || {}; return s.d === today() || s.d === yday() ? s.n || 0 : 0; };

  /* ---------------- pemilihan soalan ---------------- */
  function weighted(pool, k, wfn) {
    const out = [], counts = {};
    for (let i = 0; i < k && pool.length; i++) {
      const ws = pool.map((g) => Math.max(0.05, wfn(g) / (1 + (counts[g.id] || 0) * 2)));
      let r = Math.random() * ws.reduce((a, b) => a + b, 0), j = 0;
      while (r > ws[j] && j < ws.length - 1) { r -= ws[j]; j++; }
      out.push(pool[j]); counts[pool[j].id] = (counts[pool[j].id] || 0) + 1;
    }
    return out;
  }
  function dailyPool() {
    const keys = []; [4, 5].forEach((f) => { if (f === 5 && P.form === 4) return; chapters(f).forEach((c) => { if (isTaught(CHK(c))) keys.push(CHK(c)); }); });
    const use = keys.length ? keys : chapters(P.form).map(CHK);
    const cur = use.filter((k) => k[0] === String(P.form)), rev = use.filter((k) => k[0] !== String(P.form));
    return { cur, rev, all: use };
  }
  function pickDaily(k) {
    const d = dailyPool();
    const gs = (keys) => [].concat(...keys.map((key) => chByKey[key].gens));
    const w = (g) => 5 - lvl(g.id);
    if (!d.rev.length) return weighted(gs(d.cur), k, w);
    const a = Math.round(k * 0.6);
    return weighted(gs(d.cur), a, w).concat(weighted(gs(d.rev), k - a, w));
  }

  /* ---------------- paparan matematik ---------------- */
  function sketch(sk) {
    if (!sk) return '';
    const v = sk.v || 'x', lo = sk.lo, hi = sk.hi;
    const shade = sk.less ? '<path d="M83 70 Q135 130 187 70 Z" fill="#C9D3FF"/>' : '<path d="M30 0 Q60 70 83 70 L30 70 Z M187 70 Q210 70 240 0 L240 70 Z" fill="#C9D3FF"/>';
    return `<svg width="270" height="130" viewBox="0 0 270 130" role="img" aria-label="Lakaran graf: memotong paksi-${v} pada ${esc(AM.n(lo))} dan ${esc(AM.n(hi))}">${shade}<line x1="10" y1="70" x2="260" y2="70" stroke="#667085" stroke-width="1.5"/><path d="M45 10 Q135 190 225 10" fill="none" stroke="#2F48C4" stroke-width="2.5"/><circle cx="83" cy="70" r="3.5" fill="#101828"/><circle cx="187" cy="70" r="3.5" fill="#101828"/><text x="68" y="62" font-size="13" font-weight="700">${AM.n(lo)}</text><text x="190" y="62" font-size="13" font-weight="700">${AM.n(hi)}</text><text x="250" y="88" font-size="13" font-style="italic" fill="#475467">${v}</text></svg>`;
  }
  function stepsHTML(item, all) {
    const q = item.data, upto = all ? q.steps.length : item.step;
    let h = '';
    q.steps.slice(0, upto).forEach((s, i) => {
      h += `<div class="step"><span class="n">${i + 1}</span><span class="b"><span class="row sp" style="align-items:flex-start"><span class="w">${s.why}</span>${s.mark ? `<span class="mk">${s.mark}</span>` : ''}</span><span class="math">${s.lines.map((l) => `<span>${l}</span>`).join('')}</span>${(/Lakar/.test(s.why) && q.sketch) ? sketch(q.sketch) : ''}</span></div>`;
    });
    const marks = q.steps.filter((s) => s.mark).length;
    return h + (upto >= q.steps.length ? `<div class="ansbox">∴ ${q.ans}${marks ? `  (${marks} markah)` : ''}</div>` : '');
  }
  function extrasHTML(g) {
    const c = chByKey[g.ch], t = c.topics.find((x) => x.code === g.topic) || c.topics[0];
    const rel = (g.rel || []).map(([k, code]) => { const cc = chByKey[k]; if (!cc) return ''; const tt0 = cc.topics.find((x) => x.code === code); return `<a class="rel" href="#/nota/${k}/${code}"><span class="tag t2">T${cc.form} ${code}</span><span style="flex:1"><b style="font-size:13px">${esc(tt0 ? tt0.name : cc.name)}</b><br><span class="mut sm">Bab ${cc.n} ${esc(cc.name)}</span></span>${IC.go}</a>`; }).join('');
    return `<div class="card"><h2>Rumus yang terlibat</h2>${t.formulas.map(([f, m]) => `<div class="fml"><b>${f}</b><span class="mut sm">${m}</span></div>`).join('')}</div>
      <div class="tip"><h2 class="row">${IC.bulb}Tips mengingat</h2><span style="font-size:13px;line-height:1.5">${t.tip}</span></div>
      <div class="card" style="gap:4px"><h2 style="margin-bottom:4px">Bab yang terlibat</h2><a class="rel" href="#/nota/${g.ch}/${t.code}"><span class="tag t2">T${c.form} ${t.code}</span><span style="flex:1"><b style="font-size:13px">${esc(t.name)}</b><br><span class="mut sm">Bab ${c.n} ${esc(c.name)} · baca nota</span></span>${IC.go}</a>${rel}</div>`;
  }

  /* ---------------- sesi latihan ---------------- */
  let SES = null;
  function makeItem(g) {
    const data = g.gen();
    return { gid: g.id, data, order: AM.R.shuffle(data.opts.map((o, i) => i)), pick: null, checked: false, step: 1, hint: false };
  }
  function startSession(kind, title, gens, back) {
    SES = { kind, title, items: gens.map(makeItem), i: 0, back: back || '#/', t0: Date.now() };
    location.hash = '#/latihan';
    render();
  }
  function srcStart(src) {
    if (src === 'daily') return startSession('latihan', 'Latihan hari ini', pickDaily(10), '#/');
    const [kind, a, b] = src.split(':');
    if (kind === 'bab') { const c = chByKey[a]; return startSession('latihan', 'Bab ' + c.n + ' ' + c.name, weighted(c.gens, 8, (g) => 5 - lvl(g.id)), '#/bab/' + a); }
    if (kind === 'topic') { const c = chByKey[a]; let gs = c.gens.filter((g) => g.topic === b); if (!gs.length) gs = c.gens; return startSession('latihan', 'Tajuk ' + b, weighted(gs, 6, (g) => 5 - lvl(g.id)), '#/nota/' + a + '/' + b); }
    if (kind === 'gen') { const g = genById[a]; return startSession('latihan', g.name, [g, g, g, g, g], '#/bab/' + g.ch); }
  }

  /* ---------------- paparan ---------------- */
  const navOn = (r) => ['', 'graf', 'trial', 'akaun', 'guru'].indexOf(r) >= 0;
  function nav(active) {
    const t = (h, ic, lb, k) => `<a href="${h}" class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''}>${ic}${lb}</a>`;
    return `<nav class="nav"><div><span class="brand"><span>∑</span>AddMath</span>${t('#/', IC.home, 'Utama', '')}${t('#/graf', IC.graf, 'Graf', 'graf')}${t('#/trial', IC.paper, 'Trial SPM', 'trial')}${t('#/akaun', IC.user, 'Akaun', 'akaun')}</div></nav>`;
  }
  let PARENT = null;
  const top = (k, t, back) => { if (back) PARENT = back; return topH(k, t, back); };
  const topH = (k, t, back) => `<div class="top">${back ? `<a class="back" href="${back}" data-act="goBack" data-v="${back}" aria-label="Kembali">${IC.back}</a>` : ''}<div style="flex:1;min-width:0"><div class="k">${k}</div><h1>${t}</h1></div></div>`;
  let homeForm = null, homeEdit = false;

  const V = {};
  V.login = () => `<div class="wrap" style="padding-top:48px;gap:18px">
      <div style="width:56px;height:56px;border-radius:16px;background:var(--pri);color:#fff;font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center">∑</div>
      <div><div class="k mut" style="font-weight:700;letter-spacing:.08em;font-size:12px">MATEMATIK TAMBAHAN KSSM</div><h1 style="margin:6px 0 0;font-size:28px;font-weight:800;line-height:1.2">Latihan AddMath Tingkatan 4 dan 5</h1></div>
      <p class="mut" style="font-size:15px;margin:0">Nota ringkas setiap bab, soalan tanpa had dengan jalan kerja penuh mengikut format SPM, dan kertas Trial SPM.</p>
      <button class="btn" data-act="google">Log masuk dengan Google</button>
      <button class="lnk" data-act="local" style="align-self:center">Teruskan tanpa akaun (kemajuan disimpan dalam peranti ini sahaja)</button>
      <p class="mut sm center" id="lerr"></p></div>`;

  V.daftar = (edit) => {
    const f = V._df || (V._df = { name: P.name || (U && U.displayName ? String(U.displayName).split(' ').slice(0, 2).join(' ') : ''), form: P.form, teacher: !!P.teacher, t: { '4': (P.taught['4'] || []).slice(), '5': (P.taught['5'] || []).slice() } });
    const list = chapters(f.form), T = f.t[String(f.form)];
    return `${top(edit ? 'Akaun' : 'Selamat datang', edit ? 'Ubah profil' : 'Daftar', edit ? '#/akaun' : '')}
    <div class="wrap" style="gap:16px">
      ${edit ? '' : '<p class="mut" style="margin:0;font-size:14px">Beritahu kami sedikit tentang diri anda supaya latihan ikut silibus tingkatan anda.</p>'}
      <label class="f">${f.teacher ? 'Nama (dipaparkan kepada murid)' : 'Nama panggilan'}<input class="inp" id="dfName" maxlength="40" placeholder="${f.teacher ? 'Contoh: Cikgu Aminah' : 'Contoh: Aqil Zakwan'}" value="${esc(f.name)}"></label>
      ${edit && !ADMIN ? `<div class="card" style="gap:4px"><span style="font-size:13px;font-weight:700">Tingkatan</span><b>Tingkatan ${P.form}</b><span class="mut sm">Tingkatan dan kelas ditetapkan oleh admin.</span></div>` : `<div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:13px;font-weight:700">${f.teacher ? 'Tingkatan paparan utama' : 'Tingkatan'}</span>${edit ? '' : '<span class="mut sm">Pilih dengan teliti. Selepas mendaftar, hanya admin boleh menukar tingkatan.</span>'}
        ${[[4, 'Tingkatan 4', '10 bab, dari Fungsi hingga Nombor Indeks'], [5, 'Tingkatan 5 (SPM)', '8 bab Tingkatan 5, ulang kaji Tingkatan 4 dan kertas Trial SPM']].map(([v, t, s]) => `<button class="pick ${f.form === v ? 'on' : ''}" data-act="dfForm" data-v="${v}" aria-pressed="${f.form === v}"><span class="ic">T${v}</span><span><b style="font-size:15px">${t}</b><br><span class="mut sm">${s}</span></span></button>`).join('')}
      </div>`}
      ${f.teacher ? '<div class="tip" style="padding:10px 12px"><span style="font-size:13px">Akaun guru: kelas yang anda ajar ditetapkan oleh admin. Anda boleh mengajar lebih daripada satu kelas, termasuk Tingkatan 4 dan 5.</span></div>' : ''}
      <div style="display:${f.teacher ? 'none' : 'flex'};flex-direction:column;gap:8px"><span style="font-size:13px;font-weight:700">Tanda bab Tingkatan ${f.form} yang sudah diajar di sekolah</span>
        <div class="chips">${list.map((c) => `<button data-act="dfCh" data-v="${c.n}" class="${T.indexOf(c.n) >= 0 ? 'on' : ''}" aria-pressed="${T.indexOf(c.n) >= 0}" aria-label="Bab ${c.n} ${esc(c.name)}">${c.n}</button>`).join('')}</div>
        <span class="mut sm">${T.length ? 'Sudah diajar: ' + T.slice().sort((a, b) => a - b).map((n) => 'Bab ' + n).join(', ') + '. ' : 'Belum ada bab ditanda. '}Bab lain boleh dibaca awal, tetapi tidak masuk latihan harian dan Trial.</span>
      </div>
      ${f.form === 5 && !f.teacher ? '<div class="tip" style="padding:10px 12px"><span style="font-size:13px">Semua bab Tingkatan 4 dikira sudah dipelajari dan masuk ulang kaji, kerana SPM menguji kedua-dua tingkatan.</span></div>' : ''}
      <button class="btn" data-act="dfSave">${edit ? 'Simpan' : 'Mula belajar'}</button>
    </div>`;
  };

  V.home = () => {
    const f = homeForm || P.form; homeForm = f;
    const list = chapters(f), T = taught(f), hr = new Date().getHours();
    const greet = hr < 12 ? 'Selamat pagi' : hr < 15 ? 'Selamat tengah hari' : hr < 19 ? 'Selamat petang' : 'Selamat malam';
    const d = dailyPool();
    const card = (c, editing) => {
      const key = CHK(c), on = T.indexOf(c.n) >= 0, s = chStat(key);
      if (editing) return `<button class="ch" data-act="toggleTaught" data-f="${f}" data-v="${c.n}" aria-pressed="${on}"><span class="box ${on ? 'on' : ''}">${on ? IC.chk : ''}</span><span class="nm"><b>${c.n}. ${esc(c.name)}</b></span><span class="mut sm" style="font-weight:700">${on ? 'Sudah diajar' : 'Belum'}</span></button>`;
      return `<a class="ch ${on ? '' : 'later'}" href="#/bab/${key}"><span class="num">${c.n}</span><span class="nm"><b>${esc(c.name)}</b>${on ? `<span class="bar"><i style="width:${s.pct.toFixed(0)}%"></i></span>` : '<span class="mut sm">Belum diajar · boleh baca nota awal</span>'}</span>${on ? tpTag(s) : '<span class="tag t0">Akan datang</span>'}</a>`;
    };
    let h = `<div class="top" style="padding-top:20px"><div style="flex:1"><div class="mut" style="font-size:13px">${greet},</div><h1 style="font-size:22px">${esc(P.name || 'Pelajar')}</h1><div class="mut sm" style="font-weight:600">${P.teacher ? 'Akaun guru' : P.form === 4 ? 'Tingkatan 4' : 'Tingkatan 5 · calon SPM'}</div></div><span class="streak">${IC.fire}${streakN()} hari</span></div>
    <div class="wrap">
      ${MYCLS && MYCLS.live ? `<a class="ch" href="#/papan/${esc(MYCLS.id)}" style="background:var(--ok2);border:1.5px solid var(--ok)"><span class="num" style="background:var(--ok);color:#fff">●</span><span class="nm"><b>Kelas maya sedang berlangsung</b><span class="sm" style="color:var(--ok)">${esc(MYCLS.name || '')} · tekan untuk lihat papan</span></span>${IC.go}</a>${MYCLS.meet ? `<a class="btn g" href="${esc(MYCLS.meet)}" target="_blank" rel="noopener">Sertai video (Google Meet)</a>` : ''}` : ''}
      ${htHomeCard()}
      ${MYCLS && !MYCLS.live && MYCLS.batal && MYCLS.batal > Date.now() - 3600000 && (!MYCLS.next || MYCLS.batal < MYCLS.next) ? `<div class="card" style="gap:4px;border-color:#FDA29B;background:#FEF3F2"><span class="k" style="font-size:12px;font-weight:700;letter-spacing:.06em;color:#B42318">KELAS DIBATALKAN</span><b style="font-size:15px">${esc(fmtWhen(MYCLS.batal))}</b><span class="mut sm">Guru telah membatalkan kelas maya ini.</span></div>` : ''}
      ${MYCLS && !MYCLS.live && MYCLS.next && MYCLS.next + (MYCLS.dur || 60) * 60000 > Date.now() ? schedCard(MYCLS, MYCLS.id, false) : ''}
      ${P.teacher ? `<a class="ch" href="#/guru" style="background:var(--pri2);border:1.5px solid var(--pri)"><span class="num" style="background:var(--pri);color:#fff">${IC.user}</span><span class="nm"><b>Papan pemuka guru</b><span class="mut sm">Kelas, kod kelas dan kemajuan murid</span></span>${IC.go}</a>` : ''}
      <div class="hero"><span class="k">LATIHAN HARI INI</span><b>10 soalan · kira-kira 15 minit</b>
        <div class="row" style="flex-wrap:wrap;gap:8px"><span class="chip">${d.rev.length ? '6 soalan bab semasa' : 'bab yang sudah diajar'}</span>${d.rev.length ? '<span class="chip">4 soalan ulang kaji T4</span>' : ''}</div>
        <button class="btn a" data-act="start" data-src="daily">Mula latihan</button></div>
      <div class="seg" role="group" aria-label="Pilih tingkatan">${[4, 5].map((v) => `<button data-act="homeForm" data-v="${v}" class="${f === v ? 'on' : ''}" aria-pressed="${f === v}">Tingkatan ${v}</button>`).join('')}</div>
      <div class="row sp"><span style="display:flex;flex-direction:column"><span style="font-size:16px;font-weight:800">${f === 4 ? '10 bab Tingkatan 4' : 'Tingkatan 5'}</span><span class="mut sm">${f === 4 && P.form === 5 ? 'Semua dikira sudah diajar (ulang kaji SPM)' : T.length ? 'Sudah diajar: Bab ' + T.slice().sort((a, b) => a - b).join(', ') : 'Belum ada bab ditanda'}</span></span>
        ${f === 4 && P.form === 5 ? '' : `<button class="btn o" style="width:auto;flex:none;white-space:nowrap;padding:8px 12px;font-size:13px;${homeEdit ? 'background:var(--pri);color:#fff' : ''}" data-act="homeEdit" aria-pressed="${homeEdit}">${homeEdit ? 'Siap' : 'Ubah bab'}</button>`}</div>`;
    if (homeEdit) h += '<span class="mut sm" style="background:var(--pri2);color:var(--pri3);border-radius:10px;padding:8px 10px">Tekan bab untuk tanda sudah diajar atau belum. Tekan Siap bila selesai.</span>';
    if (f === 5 && !homeEdit) h += `<a class="ch" href="#/trial" style="background:var(--amb2);border:1.5px solid #F5B547"><span class="num" style="background:var(--amb);color:#1B1300">${IC.paper}</span><span class="nm"><b>Bina kertas Trial SPM</b><span class="sm" style="color:var(--ambk)">Campurkan bab Tingkatan 4 dan 5</span></span>${IC.go}</a>`;
    h += '<div class="chgrid">' + list.map((c) => card(c, homeEdit)).join('') + '</div>';
    if (f === 5 && !homeEdit) h += `<div style="padding-top:10px"><div style="font-size:15px;font-weight:800">Tingkatan 4 (juga diuji dalam SPM)</div><div class="mut sm">Kekalkan penguasaan dengan ulang kaji mingguan</div></div><div class="chgrid">` + chapters(4).map((c) => { const key = CHK(c), s = chStat(key); return `<a class="ch" href="#/bab/${key}"><span class="num" style="background:var(--bg);color:var(--mut)">${c.n}</span><span class="nm"><b>${esc(c.name)}</b><span class="bar"><i style="width:${s.pct.toFixed(0)}%"></i></span></span>${tpTag(s)}</a>`; }).join('') + '</div>';
    return h + '</div>' + nav('');
  };


  /* ---------------- Muat turun set latihan (PDF / Word) dalam format kertas peperiksaan ---------------- */
  const SKEMA = { on: false }; let DL = null;
  const qMarks = (data) => { const m = data.steps.filter((x) => x.mark).map((x) => x.mark); return m.length ? m : ['N1']; };
  const wordMath = (h) => String(h || '').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, (m0, a, b) => (/^[\w.−-]+$/.test(htmlText(a)) ? a : '(' + a + ')') + '/' + (/^[\w.−-]+$/.test(htmlText(b)) ? b : '(' + b + ')')).replace(/<(?!\/?(sup|sub|br|b|i)\b)[^>]*>/g, '');
  function paperHTML(items, o) {
    const W = !!o.word, M = (h) => W ? wordMath(h) : h;
    const tot = items.reduce((a, it) => a + qMarks(it.data).length, 0);
    const css = `@page{size:A4;margin:16mm 14mm 18mm 16mm}
      body{font-family:Arial,Helvetica,sans-serif;font-size:11.5pt;color:#000;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      h1{font-size:17pt;margin:0 0 2px;letter-spacing:.5px} h2{font-size:12.5pt;margin:14px 0 6px}
      .cov{border:2px solid #000;padding:12px 14px;margin-bottom:12px} .sm{font-size:9.5pt} .mut{color:#444}
      table{border-collapse:collapse} .ex td,.ex th{border:1px solid #000;padding:4px 8px;text-align:center;font-size:10pt}
      .q{width:100%;margin-top:10px;page-break-inside:auto} .q td{vertical-align:top}
      .qm{padding:2px 10px 8px 0} .qx{width:26mm;border-left:1.5pt solid #000;padding:2px 0 0 6px;font-size:9pt}
      .num{font-weight:bold;width:9mm} .mk{text-align:right;font-weight:bold;font-size:10pt;margin:4px 0}
      .work{border:1px solid #8CA3C7;margin-top:6px;background-color:#fff;background-image:linear-gradient(to right,#D5E0F0 1px,transparent 1px),linear-gradient(to bottom,#D5E0F0 1px,transparent 1px);background-size:5mm 5mm}
      .work,.wl{break-inside:avoid;page-break-inside:avoid}
      .wl td{border-bottom:1px dotted #777;height:0.75cm}
      .slot{margin:3px 0;white-space:nowrap} .box{display:inline-block;width:8mm;height:6mm;border:1px solid #000;vertical-align:middle;margin-left:4px}
      .ans{margin-top:6px} .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.9em;line-height:1.1;margin:0 2px} .fr span:first-child{border-bottom:1px solid #000;padding:0 2px}
      .pb{page-break-before:always} .sk td{border:1px solid #999;padding:4px 6px;vertical-align:top;font-size:10.5pt} .sk .m{width:16mm;text-align:center;font-weight:bold}
      .foot{text-align:center;font-size:9pt;margin-top:16px;color:#444}`;
    const B1 = 'border:1pt solid #000', box = `<td width="30" height="20" style="${B1};width:22pt;height:15pt;font-size:8pt">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>`;
    const wCover = `<table width="100%" cellpadding="8" cellspacing="0" style="border:2pt solid #000;border-collapse:collapse"><tr><td valign="top"><p style="margin:0;font-size:17pt"><b>MATEMATIK TAMBAHAN</b></p><p style="margin:0"><b>${esc(o.title)}</b></p><p style="margin:0;font-size:9.5pt">${esc(o.sub || '')}</p></td><td valign="top" align="right" style="font-size:9.5pt">Masa: ${esc(o.time || '-')}<br>${items.length} soalan · ${tot} markah</td></tr>
      <tr><td style="font-size:10pt">Nama: ________________________________</td><td style="font-size:10pt">Tingkatan: __________</td></tr><tr><td style="font-size:10pt">Sekolah: ______________________________</td><td style="font-size:10pt">Tarikh: ____________</td></tr></table>
      <p style="font-size:9.5pt;margin:10pt 0 2pt"><b>Arahan:</b></p><ol style="font-size:9.5pt;margin-top:0"><li>Jawab <b>semua</b> soalan.</li><li>Tunjukkan langkah-langkah penting dalam kerja mengira anda di ruang yang disediakan. Ini boleh membantu anda mendapat markah.</li><li>Rajah yang mengiringi soalan tidak dilukis mengikut skala kecuali dinyatakan.</li><li>Markah yang diperuntukkan bagi setiap soalan ditunjukkan dalam kurungan.</li><li>Anda dibenarkan menggunakan kalkulator saintifik.</li></ol>
      <p style="font-size:12.5pt;margin:10pt 0 4pt"><b>Untuk Kegunaan Pemeriksa</b></p>
      <table border="1" cellspacing="0" cellpadding="4" style="border-collapse:collapse;font-size:10pt"><tr><th style="${B1}">Soalan</th><th style="${B1}">Markah Penuh</th><th style="${B1};width:90pt">Markah Diperoleh</th></tr>${items.map((it, i) => `<tr><td align="center" style="${B1}">${i + 1}</td><td align="center" style="${B1}">${qMarks(it.data).length}</td><td style="${B1}">&nbsp;</td></tr>`).join('')}<tr><th style="${B1}">Jumlah</th><th style="${B1}">${tot}</th><td style="${B1}">&nbsp;</td></tr></table>`;
    const wGrid = (rows) => { const cell = '<td width="6%" style="border:0.5pt solid #B9CBE5;width:13pt;font-size:6pt;line-height:6pt">&nbsp;</td>'; const r = '<tr style="height:13pt">' + cell.repeat(16) + '</tr>'; return `<table width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;border:0.75pt solid #8CA3C7;margin-top:4pt;table-layout:fixed">${r.repeat(rows)}</table>`; };
    const wQ = (it, i) => { const d = it.data, ms = qMarks(d), g = genById[it.gid], c = chByKey[g.ch];
      return `<table width="100%" cellspacing="0" cellpadding="0" style="margin-top:12pt;border-collapse:collapse"><tr><td valign="top" width="5%"><b>${i + 1}</b></td>
        <td valign="top" width="73%" style="padding-right:8pt">${M(d.q)}<br><span style="font-size:9pt;color:#444">T${c.form} Bab ${c.n} · ${esc(c.name)}</span><p align="right" style="margin:4pt 0"><b>[${ms.length} markah]</b></p><p style="margin:0;font-size:9.5pt"><b>Jawapan / Cara kerja:</b></p>${wGrid(Math.max(7, ms.length * 3 + 2))}<p style="margin:6pt 0 0">Jawapan: ______________________________</p></td>
        <td valign="top" width="22%" style="border-left:1.5pt solid #000;padding-left:6pt;font-size:9pt"><b>Soalan ${i + 1}</b><table cellspacing="2" cellpadding="1" style="margin-top:4pt">${ms.map((m) => `<tr><td style="font-size:9pt;width:26pt">${m}</td>${box}</tr>`).join('')}<tr><td style="font-size:9pt"><b>Jumlah</b></td>${box}<td style="font-size:9pt">/ ${ms.length}</td></tr></table></td></tr></table>`; };
    const cover = W ? wCover : `<div class="cov"><table style="width:100%"><tr><td><h1>MATEMATIK TAMBAHAN</h1><div><b>${esc(o.title)}</b></div><div class="sm">${esc(o.sub || '')}</div></td><td style="text-align:right;vertical-align:top" class="sm">Masa: ${esc(o.time || '-')}<br>${items.length} soalan · ${tot} markah</td></tr></table>
      <table style="width:100%;margin-top:10px" class="sm"><tr><td style="padding:4px 0">Nama: ______________________________________</td><td>Tingkatan: __________</td></tr><tr><td style="padding:4px 0">Sekolah: ____________________________________</td><td>Tarikh: ____________</td></tr></table></div>
      <div class="sm"><b>Arahan:</b><ol style="margin:4px 0 0 18px;padding:0"><li>Jawab <b>semua</b> soalan.</li><li>Tunjukkan langkah-langkah penting dalam kerja mengira anda di ruang yang disediakan. Ini boleh membantu anda mendapat markah.</li><li>Rajah yang mengiringi soalan tidak dilukis mengikut skala kecuali dinyatakan.</li><li>Markah yang diperuntukkan bagi setiap soalan ditunjukkan dalam kurungan.</li><li>Anda dibenarkan menggunakan kalkulator saintifik.</li></ol></div>
      <h2>Untuk Kegunaan Pemeriksa</h2>
      <table class="ex"><tr><th>Soalan</th><th>Markah Penuh</th><th>Markah Diperoleh</th></tr>${items.map((it, i) => `<tr><td>${i + 1}</td><td>${qMarks(it.data).length}</td><td style="min-width:30mm"></td></tr>`).join('')}<tr><th>Jumlah</th><th>${tot}</th><th></th></tr></table>`;
    const qs = W ? '<br style="page-break-before:always" clear="all">' + items.map(wQ).join('') : items.map((it, i) => {
      const d = it.data, ms = qMarks(d), g = genById[it.gid], c = chByKey[g.ch];
      const rows = Math.max(6, ms.length * 3 + 3);
      const work = W ? `<table class="wl" style="width:100%">${'<tr><td>&nbsp;</td></tr>'.repeat(rows)}</table>` : `<div class="work" style="height:${Math.max(5, ms.length * 2.2 + 1.5).toFixed(1)}cm"></div>`;
      return `<table class="q"${i ? '' : ' style="page-break-before:always"'}><tr><td class="qm"><table style="width:100%"><tr><td class="num">${i + 1}</td><td>${M(d.q)}<div class="sm mut" style="margin-top:2px">T${c.form} Bab ${c.n} · ${esc(c.name)}</div><div class="mk">[${ms.length} markah]</div>
        <div class="sm"><b>Jawapan / Cara kerja:</b></div>${work}<div class="ans">Jawapan: ____________________________________</div></td></tr></table></td>
        <td class="qx"><div style="font-weight:bold;margin-bottom:4px">Soalan ${i + 1}</div>${ms.map((m) => `<div class="slot">${m}<span class="box"></span></div>`).join('')}<div class="slot" style="margin-top:6px;font-weight:bold">Jumlah<span class="box"></span> / ${ms.length}</div></td></tr></table>`;
    }).join('');
    const skema = o.skema ? `${W ? '<br style="page-break-before:always" clear="all">' : '<div class="pb"></div>'}<h1 style="margin-top:4px">SKEMA JAWAPAN</h1><div class="sm mut">${esc(o.title)} · K = markah kaedah, N = markah jawapan</div>
      ${items.map((it, i) => `<h2>Soalan ${i + 1} <span class="sm mut">(${qMarks(it.data).length} markah)</span></h2><table class="sk" border="1" cellspacing="0" cellpadding="4" style="width:100%;border-collapse:collapse">${it.data.steps.map((st) => `<tr><td>${M(st.why)}<div style="font-family:'Cambria Math','Times New Roman',serif">${st.lines.map(M).join('<br>')}</div></td><td class="m">${st.mark || ''}</td></tr>`).join('')}</table>`).join('')}` : '';
    const head = W ? `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(o.title)}</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>${css}</style></head>`
      : `<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.title)}</title><style>${css}@media screen{body{max-width:190mm;margin:12px auto;padding:0 10px}}</style></head>`;
    return `${head}<body>${cover}${qs}<div class="foot">— KERTAS SOALAN TAMAT —</div>${skema}</body></html>`;
  }
  function paperFile(items, o, kind) {
    const fn = ('AddMath ' + o.title).replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-');
    if (kind === 'word') {
      const blob = new Blob(['﻿', paperHTML(items, Object.assign({}, o, { word: true }))], { type: 'application/msword' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn + '.doc'; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast('Fail Word dimuat turun.'); return;
    }
    const html = paperHTML(items, o).replace('</body>', '<script>window.onload=function(){setTimeout(function(){window.print()},350)}<\/script></body>');
    const w = window.open('', '_blank');
    if (w) { w.document.open(); w.document.write(html); w.document.close(); toast('Pilih "Simpan sebagai PDF" dalam tetingkap cetak.'); return; }
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
    f.contentDocument.open(); f.contentDocument.write(paperHTML(items, o)); f.contentDocument.close();
    setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} setTimeout(() => f.remove(), 60000); }, 500);
    toast('Pilih "Simpan sebagai PDF" dalam tetingkap cetak.');
  }
  const dlCard = (kind, extra) => `<div class="card" style="gap:8px"><h2>Muat turun ${kind}</h2><span class="mut sm">Kertas seperti peperiksaan: ruang cara kerja berpetak, slot markah K/N dan jumlah markah setiap soalan, serta jadual markah pemeriksa.</span>${extra || ''}
    <label class="row" style="gap:8px;font-size:14px;font-weight:600"><input type="checkbox" data-act="dlSkema" ${SKEMA.on ? 'checked' : ''} style="width:20px;height:20px"> Sertakan skema jawapan (untuk guru / semakan)</label>
    <div class="grid2"><button class="btn o" data-act="dlGo" data-v="pdf">PDF / Cetak</button><button class="btn o" data-act="dlGo" data-v="word">Word (.doc)</button></div></div>`;
  V.bab = (key) => {
    const c = chByKey[key]; if (!c) return V.notfound();
    const s = chStat(key), on = isTaught(key);
    const cols = ['#E4E7EF', '#F5B547', '#8FA0EC', '#2F48C4', '#0B6B43'];
    return `${top('Tingkatan ' + c.form + ' · Bab ' + c.n, esc(c.name), '#/')}
    <div class="wrap">
      ${on ? '' : '<div class="tip" style="padding:10px 12px"><span style="font-size:13px">Bab ini belum ditanda sebagai sudah diajar. Anda masih boleh membaca nota dan mencuba latihan.</span></div>'}
      <div class="card"><div class="row sp"><h2>Penguasaan bab</h2><span style="font-size:22px;font-weight:800;color:var(--pri)">${s.pct.toFixed(0)}%</span></div>
        <div class="row" style="height:10px;border-radius:99px;overflow:hidden;gap:2px">${[4, 3, 2, 1, 0].map((k) => s.counts[k] ? `<span style="flex:${s.counts[k]};height:10px;background:${cols[k]}"></span>` : '').join('')}</div>
        <div class="row mut sm" style="flex-wrap:wrap;gap:6px 12px">${[4, 3, 2, 1, 0].map((k) => `<span>${LV[k]} ${s.counts[k]}</span>`).join('')}</div></div>
      <div class="grid2"><a class="btn o" href="#/nota/${key}/${c.topics[0].code}">Buka nota</a><button class="btn" data-act="start" data-src="bab:${key}">Latihan bab</button></div>
      ${(DL = { src: 'bab', key }, dlCard('set latihan bab', `<label class="f">Bilangan soalan<select class="inp" id="dlN">${[5, 10, 15, 20].map((n) => `<option value="${n}" ${n === 10 ? 'selected' : ''}>${n} soalan</option>`).join('')}</select></label>`))}
      <div class="h2" style="padding-top:6px">Kemahiran</div>
      <div class="chgrid">${c.gens.map((g) => `<button class="ch" data-act="start" data-src="gen:${g.id}" style="padding:10px 12px"><span class="mut sm" style="width:34px;font-weight:700">${g.topic}</span><span class="nm"><b style="font-size:13px;font-weight:600;line-height:1.3">${esc(g.name)}</b><span class="mut sm">Kertas ${g.paper}</span></span>${lvTag(lvl(g.id))}</button>`).join('')}</div>
    </div>` + nav('');
  };

  V.nota = (key, code) => {
    const c = chByKey[key]; if (!c) return V.notfound();
    const t = c.topics.find((x) => x.code === code) || c.topics[0];
    const n = c.topics.length;
    return `${top('Nota · Tingkatan ' + c.form + ' · Bab ' + c.n, esc(c.name), '#/bab/' + key)}
    <div class="wrap">
      <div class="tabs" style="grid-template-columns:repeat(${Math.min(n, 4)},minmax(0,1fr))">${c.topics.map((x) => `<a href="#/nota/${key}/${x.code}" class="${x.code === t.code ? 'on' : ''}" style="padding:8px 4px;border-radius:10px;border:1.5px solid ${x.code === t.code ? 'var(--pri)' : 'var(--line)'};background:${x.code === t.code ? 'var(--pri)' : '#fff'};color:${x.code === t.code ? '#fff' : 'var(--ink)'};display:flex;flex-direction:column;align-items:center;gap:1px" ${x.code === t.code ? 'aria-current="page"' : ''}><b style="font-size:13px">${x.code}</b><span style="font-size:10px;font-weight:600;text-align:center;line-height:1.25">${esc(x.name)}</span></a>`).join('')}</div>
      <div class="card"><h2>${t.code} ${esc(t.name)}</h2>${t.points.map((p) => `<div class="pt"><span>${p}</span></div>`).join('')}</div>
      <div class="card"><h2>Rumus</h2>${t.formulas.map(([f, m]) => `<div class="fml"><b>${f}</b><span class="mut sm">${m}</span></div>`).join('')}</div>
      ${t.ex ? `<div class="card"><h2>Contoh</h2><span class="mut" style="font-weight:600">${t.ex.t}</span>${t.ex.lines.map(([m, w]) => `<div class="row sp" style="align-items:baseline;gap:8px"><span style="font-family:'Cambria Math','Times New Roman',serif;font-size:17px">${m}</span><span class="mut sm" style="text-align:right">${w}</span></div>`).join('')}</div>` : ''}
      <div class="tip"><h2 class="row">${IC.bulb}Tips mengingat</h2><span style="font-size:13px;line-height:1.5">${t.tip}</span></div>
      <button class="btn" data-act="start" data-src="topic:${key}:${t.code}">Latihan tajuk ${t.code}</button>
    </div>` + nav('');
  };


  /* ---------------- Ruang kira-kira (kertas conteng berpetak) di bawah soalan ---------------- */
  let SPC = null, SPO = null;
  const DEVID = (() => { try { let d = sessionStorage.getItem('am.dev'); if (!d) { d = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('am.dev', d); } return d; } catch (e) { return Math.random().toString(36).slice(2, 10); } })();

  const spOn = () => { try { return localStorage.getItem('am.spOff') !== '1'; } catch (e) { return true; } };
  const SPCOL = ['#101828', '#2F48C4', '#D92D20'];
  function spEnc(st) { return st.map((x) => (Math.max(0, SPCOL.indexOf(x.c))) + (x.er ? 'e' : '') + ':' + x.p.map((q) => q[0] + ',' + q[1]).join(' ')).join(';'); }
  function spDec(d) { if (!d) return []; return String(d).split(';').filter(Boolean).map((t) => { const [h, b] = t.split(':'); return { c: SPCOL[parseInt(h, 10)] || SPCOL[0], er: h.indexOf('e') >= 0, p: (b || '').split(' ').filter(Boolean).map((q) => q.split(',').map(Number)) }; }).filter((x) => x.p.length); }
  /* Kertas bernombor: lebar 1000 unit, tinggi PGH unit; kertas tidak bergerak semasa menulis */
  const PGH = 750;
  function spNorm(sp) { if (!sp.pages) { sp.pages = [sp.s || []]; sp.pg = 0; } if (!sp.pages.length) sp.pages.push([]); sp.pg = Math.max(0, Math.min(sp.pg || 0, sp.pages.length - 1)); sp.s = sp.pages[sp.pg]; return sp; }
  function spEncAll(sp) { spNorm(sp); return '@' + sp.pg + '|' + sp.pages.map(spEnc).join('|'); }
  function spDecAll(d) { d = String(d || ''); if (d.charAt(0) !== '@') return { pg: 0, pages: [spDec(d)], old: true }; const parts = d.split('|'), pages = parts.slice(1).map(spDec); if (!pages.length) pages.push([]); return { pg: Math.min(parseInt(parts[0].slice(1), 10) || 0, pages.length - 1), pages }; }
  function spSetAll(sp, d) { const x = spDecAll(d), changed = !sp.pages || x.pages.length !== sp.pages.length || x.pg !== sp.pg; sp.pages = x.pages; sp.pg = x.pg; sp.s = sp.pages[sp.pg]; return changed; }
  const spEmpty = (sp) => spNorm(sp).pages.every((p) => !p.length);
  function spPaint(g, strokes, k, W, H) {
    g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    strokes.forEach((st) => { g.globalCompositeOperation = st.er ? 'destination-out' : 'source-over'; g.strokeStyle = st.c; g.lineWidth = st.er ? 22 : 2.6; g.beginPath(); g.moveTo(st.p[0][0] * k, st.p[0][1] * k); if (st.p.length === 1) g.lineTo(st.p[0][0] * k + 0.1, st.p[0][1] * k + 0.1); for (let i = 1; i < st.p.length; i++) g.lineTo(st.p[i][0] * k, st.p[i][1] * k); g.stroke(); });
    g.globalCompositeOperation = 'source-over';
  }
  /* opt.share: 'murid' | 'guru' (dalam kelas maya) */
  function scratchHTML(obj, opt) {
    SPC = spNorm(obj.sp || (obj.sp = { pages: [[]], pg: 0, c: '#101828', er: false }));
    SPO = opt || {};
    if (SPO.pad && !SPO.solo) {
      if (!SPC.pid) SPC.pid = Math.random().toString(36).slice(2, 10);
      SPC.qt = htmlText(SPO.q || ''); SPC.mode = SPO.pad === 'kelas' ? 'kelas' : SPO.kind === 'Trial SPM' ? 'trial' : 'latihan';
      SPC.code = SPO.pad === 'kelas' && BD ? BD.code : ''; SPC.label = SPO.pad === 'kelas' && BD && BD.cls ? 'Kelas ' + (BD.cls.name || BD.code) : (SPO.kind || 'Latihan');
      if (padOn()) {
        const base = SPO.push, sp0 = SPC; SPO.sync = true;
        SPO.push = base ? (sp) => { base(sp); padPush(sp); } : padPush;
        if (PAD.last !== SPC.pid) setTimeout(() => padPush(sp0), 50);
      }
    }
    const on = spOn() || SPC.full, F = !!SPC.full, sh = SPO.share;
    const padBtn = !SPO.solo && !LOCAL && FB && SPO.pad ? `<button class="scr-b ${padAlive() ? 'on' : ''}" data-act="padOpen">${padAlive() ? 'Peranti kedua ✓' : 'Peranti kedua'}</button>` : '';
    const shBtn = sh ? `<button class="scr-b ${SPC.sharing ? 'on' : ''}" data-act="spShare">${SPC.sharing ? (sh === 'guru' ? 'Henti tunjuk murid' : 'Henti tunjuk guru') : (sh === 'guru' ? 'Tunjuk kepada murid' : 'Tunjuk kepada guru')}</button>` : '';
    return `<div class="card scr ${F ? 'full' : ''}" id="scrCard">
      <div class="row scr-bar"><b style="font-size:13px;flex:1;white-space:nowrap">${SPO.tag ? '<span class="tag t1" style="padding:1px 8px;font-size:11px;margin-right:6px">' + esc(SPO.tag) + '</span>' : ''}Ruang kira-kira${SPC.sharing ? ' <span class="tag t4" style="padding:1px 6px;font-size:10px">' + (sh === 'guru' ? 'murid sedang melihat' : 'guru boleh melihat') + '</span>' : ''}</b>
        ${on ? `${[['#101828', 'Hitam'], ['#2F48C4', 'Biru'], ['#D92D20', 'Merah']].map(([c, n]) => `<button class="scr-c" data-act="spPen" data-v="${c}" style="background:${c}" aria-pressed="${!SPC.er && SPC.c === c}" aria-label="Pen ${n}"></button>`).join('')}
        <button class="scr-b ${SPC.er ? 'on' : ''}" data-act="spErase" aria-pressed="${!!SPC.er}">Pemadam</button><button class="scr-b" data-act="spUndo">Buat asal</button><button class="scr-b" data-act="spClear">Kosongkan</button>
        ${SPO.solo === 'pad' ? `<button class="scr-b" data-act="padStop">Tutup peranti kedua</button>` : SPO.solo ? `<a class="scr-b" href="#/papan/${esc(SPO.solo)}" style="text-decoration:none">‹ Keluar</a>` : ''}${padBtn}${shBtn}${SPO.item && canSend() ? `<button class="scr-b ${SPO.item.sent ? 'on' : ''}" data-act="spSend" ${SPO.item.sending ? 'disabled' : ''}>${SPO.item.sending ? 'Menghantar…' : SPO.item.sent ? 'Dihantar ✓ · hantar lagi' : 'Hantar kepada guru'}</button>` : ''}${SPO.solo ? '' : `<button class="scr-b" data-act="spFull">${F ? 'Tutup skrin penuh' : 'Skrin penuh'}</button>`}` : ''}
        ${F ? '' : `<button class="lnk" data-act="spToggle" style="padding:0 0 0 4px">${on ? 'Sembunyi' : 'Buka'}</button>`}</div>
      ${F && SPO.q ? `<div class="scr-q">${SPO.q}</div>` : ''}
      ${on ? `<div class="scr-wrap" id="scrWrap"><canvas id="spc" class="scr-cv" aria-label="Ruang kira-kira, kertas ${SPC.pg + 1} daripada ${SPC.pages.length}"></canvas></div>
        <div class="row sp scr-pages"><span class="row" style="gap:6px"><button class="scr-b" data-act="spPg" data-v="-1" ${SPC.pg > 0 ? '' : 'disabled'} aria-label="Kertas sebelum">‹</button><b style="font-size:13px;white-space:nowrap">Kertas ${SPC.pg + 1} / ${SPC.pages.length}</b><button class="scr-b" data-act="spPg" data-v="1" ${SPC.pg < SPC.pages.length - 1 ? '' : 'disabled'} aria-label="Kertas seterusnya">›</button></span>
          <span class="mut sm scr-hint">${F ? 'Kertas tidak bergerak semasa menulis.' : 'Tidak disimpan selepas soalan ini.'}</span><button class="scr-b" data-act="spNewPg">+ Kertas baru</button></div>` : ''}</div>`;
  }
  let spSyncT = 0;
  function spChanged() { if (!SPC || !SPO || !SPO.push || !(SPC.sharing || SPO.sync)) return; const sp = SPC, push = SPO.push; clearTimeout(spSyncT); spSyncT = setTimeout(() => push(sp), 600); }
  function spMount() {
    const cv = document.getElementById('spc'); if (!cv || !SPC) return;
    const sp = spNorm(SPC), wrap = document.getElementById('scrWrap'), dpr = window.devicePixelRatio || 1, g = cv.getContext('2d');
    let W = 0, H = 0, k = 1;
    const size = () => {
      const aw = wrap ? wrap.clientWidth : cv.parentElement.clientWidth; if (!aw) return;
      let w = aw; if (sp.full && wrap) { const ah = wrap.clientHeight; if (ah > 60) w = Math.min(aw, Math.floor(ah * 1000 / PGH)); }
      W = Math.max(200, w - 2); H = Math.round(W * PGH / 1000); k = W / 1000;
      cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); spPaint(g, sp.s, k, W, H);
    };
    size(); cv._full = () => spPaint(g, sp.s, k, W, H); sp.wpx = () => W;
    const style = (st) => { g.globalCompositeOperation = st.er ? 'destination-out' : 'source-over'; g.strokeStyle = st.c; g.lineWidth = st.er ? 22 : 2.6; g.lineCap = 'round'; g.lineJoin = 'round'; };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(W, e.clientX - r.left)) / k), Math.round(Math.max(0, Math.min(H, e.clientY - r.top)) / k)]; };
    let cur = null;
    /* halang halaman bergerak (skrol, zum, tarik) semasa menulis di atas kertas */
    const stop = (e) => { if (e.cancelable) e.preventDefault(); };
    cv.addEventListener('touchstart', stop, { passive: false }); cv.addEventListener('touchmove', stop, { passive: false });
    cv.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'pen') sp.pen = true;
      if (sp.pen && e.pointerType === 'touch') return; /* tapak tangan diabaikan bila pen digunakan */
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      cur = { c: sp.c, er: sp.er, p: [pos(e)] }; sp.s.push(cur); style(cur); g.beginPath(); g.moveTo(cur.p[0][0] * k, cur.p[0][1] * k); g.lineTo(cur.p[0][0] * k + 0.1, cur.p[0][1] * k + 0.1); g.stroke();
    });
    cv.addEventListener('pointermove', (e) => {
      if (!cur || (sp.pen && e.pointerType === 'touch')) return; e.preventDefault();
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (evs.length ? evs : [e])) { const q = pos(ev), l = cur.p[cur.p.length - 1]; if (Math.abs(q[0] - l[0]) + Math.abs(q[1] - l[1]) < 2) continue; cur.p.push(q); style(cur); g.beginPath(); g.moveTo(l[0] * k, l[1] * k); g.lineTo(q[0] * k, q[1] * k); g.stroke(); }
    });
    const end = () => { if (cur) { cur = null; spChanged(); } }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    let rz = 0; const onR = () => { if (!document.body.contains(cv)) { window.removeEventListener('resize', onR); return; } clearTimeout(rz); rz = setTimeout(size, 150); }; window.addEventListener('resize', onR);
  }
  /* Lukis kerja orang lain (baca sahaja) */
  function spView(cv, d, hU) {
    if (!cv) return; const W = cv.clientWidth; if (!W) return; const k = W / 1000, dpr = window.devicePixelRatio || 1, x = spDecAll(d);
    if (x.old) { const H = Math.max(120, Math.round((hU || 300) * k)); cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); spPaint(g, x.pages[0], k, W, H); return; }
    const L = x.pages.map((p, i) => i).filter((i) => x.pages[i].length || i === 0), Hp = Math.round(PGH * k), gap = 26, H = L.length * Hp + (L.length - 1) * gap;
    cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const tmp = document.createElement('canvas'); tmp.width = Math.round(W * dpr); tmp.height = Math.round(Hp * dpr); const tg = tmp.getContext('2d'); tg.setTransform(dpr, 0, 0, dpr, 0, 0);
    L.forEach((i, n) => { const y = n * (Hp + gap); spPaint(tg, x.pages[i], k, W, Hp); g.drawImage(tmp, 0, y, W, Hp); if (n) { g.fillStyle = '#EEF1FA'; g.fillRect(0, y - gap, W, gap); } if (L.length > 1) { g.fillStyle = '#2F48C4'; g.font = '600 12px Inter, Arial, sans-serif'; g.fillText('Kertas ' + (i + 1), 8, y + 16); } });
  }

  /* ---------------- Peranti kedua: tempat TULIS yang sentiasa aktif (am_pad/{uid}) ----------------
     Peranti kedua kekal di #/pad sehingga "Tutup peranti kedua". Peranti pertama menyelaraskan secara automatik
     setiap kali ruang kira-kira dibuka (latihan, Trial, kelas maya). */
  const padDevFlag = () => { try { return localStorage.getItem('am.padDev') === '1'; } catch (e) { return false; } };
  const padTab = () => { try { return sessionStorage.getItem('am.padTab') === '1'; } catch (e) { return false; } };
  const PAD = { onAt: 0, unsub: null, last: null, doc: null, obj: null, hb: null, wasAlive: false };
  const padLink = () => APPURL + '#/pad';
  const padAlive = () => !!(PAD.doc && PAD.doc.seen && Date.now() - PAD.doc.seen < 75000);
  const padOn = () => !LOCAL && FB && U && (padAlive() || Date.now() - PAD.onAt < 600000);
  function padRef() { return FB.db.collection('am_pad').doc(U.uid); }
  function padWatch() {
    if (PAD.unsub || LOCAL || !FB || !U) return;
    PAD.unsub = padRef().onSnapshot((d) => {
      const x = d.exists ? d.data() : null; PAD.doc = x;
      const r = route().r, alive = padAlive();
      if (r === 'pad') {
        if (!x || x.dev === DEVID) return;
        if (!x.pid || x.pid === 'idle') { if (PAD.obj) { PAD.obj = null; render(); } return; }
        if (!PAD.obj || PAD.obj.sp.pid !== x.pid) { PAD.obj = padObjFrom(x); render(); return; }
        padApply(PAD.obj.sp, x); return;
      }
      if (alive !== PAD.wasAlive) { PAD.wasAlive = alive; if (document.getElementById('scrCard')) render(); if (alive) padSyncNow(); }
      if (!x || x.dev === DEVID) return;
      if (SPC && SPC.pid && SPC.pid === x.pid) padApply(SPC, x);
    }, () => {});
  }
  setInterval(() => { const a = padAlive(); if (a !== PAD.wasAlive) { PAD.wasAlive = a; if (document.getElementById('scrCard') && route().r !== 'pad') render(); } }, 20000);
  const padObjFrom = (x) => ({ sp: { pages: spDecAll(x.d).pages, pg: spDecAll(x.d).pg, c: '#101828', er: false, full: true, pid: x.pid, qt: x.q, lastAt: x.at, sharing: !!x.show, mode: x.mode || 'latihan', code: x.code || '', label: x.label || '' } });
  function padApply(sp, x) {
    if (sp.lastAt && x.at <= sp.lastAt) return; sp.lastAt = x.at; const pgChanged = spSetAll(sp, x.d);
    const shareChanged = typeof x.show === 'boolean' && x.show !== !!sp.sharing; if (shareChanged) sp.sharing = x.show;
    /* peranti pertama dalam kelas: teruskan kepada guru / peranti /tulis */
    if (route().r === 'papan' && SPO && SPO.share === 'murid' && SPC === sp) kerjaPush(sp);
    const cv = document.getElementById('spc');
    if (cv && SPC === sp) { if (pgChanged || shareChanged) render(); else if (cv._full) cv._full(); }
  }
  function padPush(sp, extra) {
    if (LOCAL || !FB || !U || !sp.pid) return;
    const d = spEncAll(sp); if (d.length > 800000) { toast('Kerja terlalu panjang untuk diselaraskan.'); return; }
    const at = Date.now(); sp.lastAt = at; if (route().r !== 'pad') PAD.last = sp.pid;
    const doc = Object.assign({ q: String(sp.qt || '').slice(0, 1500), pid: sp.pid, d, h: PGH, at, dev: DEVID, show: !!sp.sharing, mode: sp.mode || 'latihan', code: sp.code || '', label: String(sp.label || '').slice(0, 80) }, extra || {});
    padRef().set(doc, { merge: true }).catch(() => toast('Peranti kedua tidak dapat diselaraskan. Tampal peraturan Firestore terkini.'));
  }
  function padIdle() { if (route().r === 'pad' || !padOn() || PAD.last === 'idle') return; PAD.last = 'idle'; padRef().set({ pid: 'idle', q: '', d: '', h: 0, at: Date.now(), dev: DEVID }, { merge: true }).catch(() => {}); }
  function padSyncNow() { if (route().r !== 'pad' && SPC && SPC.pid && document.getElementById('scrCard')) padPush(SPC); }
  function padBeat() { if (LOCAL || !FB || !U) return; padRef().set({ seen: Date.now() }, { merge: true }).catch(() => {}); }
  function padDevStart() {
    try { localStorage.setItem('am.padDev', '1'); sessionStorage.setItem('am.padTab', '1'); } catch (e) {}
    padWatch(); wakeOn(); if (!PAD.hb) { padBeat(); PAD.hb = setInterval(padBeat, 25000); }
  }
  function padDevStop() {
    try { localStorage.removeItem('am.padDev'); sessionStorage.removeItem('am.padTab'); } catch (e) {}
    clearInterval(PAD.hb); PAD.hb = null; PAD.obj = null; wakeOff();
    if (!LOCAL && FB && U) padRef().set({ seen: 0 }, { merge: true }).catch(() => {});
  }
  V.pad = () => {
    if (LOCAL || !FB) return `<div class="wrap" style="padding-top:40px"><div class="card"><b>Peranti kedua perlukan log masuk Google.</b><a class="btn o" href="#/">‹ Keluar</a></div></div>`;
    padDevStart();
    if (!PAD.obj && PAD.doc && PAD.doc.pid && PAD.doc.pid !== 'idle') PAD.obj = padObjFrom(PAD.doc);
    const close = '<button class="btn o" style="width:auto" data-act="padStop">Tutup peranti kedua</button>';
    if (!PAD.obj) return `<div class="wrap" style="padding-top:40px"><div class="offboard" style="aspect-ratio:auto;min-height:70vh"><span class="offdot" style="background:#12B76A;box-shadow:0 0 0 5px #D1FADF"></span><b style="font-size:18px">Peranti kedua aktif sebagai tempat tulis</b><span class="mut sm">Buka latihan, Trial SPM atau kelas maya di peranti pertama. Ruang kira-kira akan muncul di sini secara automatik.</span>${close}</div></div>`;
    const sp = PAD.obj.sp; sp.full = true;
    return scratchHTML(PAD.obj, { q: htText(sp.qt), solo: 'pad', sync: true, push: padPush, share: sp.mode === 'kelas' ? 'murid' : null, stop: () => padPush(sp), tag: sp.label });
  };
  function padPanel() {
    const el = document.getElementById('padPanel'); if (el) { el.remove(); return; }
    PAD.onAt = Date.now(); padWatch(); padSyncNow();
    const link = padLink(), alive = padAlive();
    const d = document.createElement('div'); d.id = 'padPanel'; d.className = 'padpanel';
    d.innerHTML = `<div class="card" style="gap:10px;max-width:420px;width:100%"><div class="row sp"><h2>Peranti kedua sebagai tempat tulis</h2><button class="lnk" style="padding:0" data-act="padClose">Tutup</button></div>
      ${alive ? '<div class="row" style="gap:8px"><span class="vdot"></span><b style="font-size:14px">Peranti kedua sedang aktif</b></div>' : ''}
      <span class="mut sm">1. Log masuk akaun yang sama di tablet atau telefon kedua.<br>2. Imbas kod QR ini atau buka pautan.<br>3. Peranti kedua kekal sebagai tempat tulis dan mengikut latihan, Trial dan kelas maya anda secara automatik, sehingga anda tekan "Tutup peranti kedua" di peranti itu.</span>
      <img alt="Kod QR pautan peranti kedua" width="200" height="200" style="align-self:center;border-radius:8px;background:#fff" src="https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=8&data=${encodeURIComponent(link)}">
      <div class="mut sm" style="word-break:break-all;text-align:center">${esc(link)}</div>
      <button class="btn o" data-act="padCopy" data-v="${esc(link)}">Salin pautan</button></div>`;
    document.body.appendChild(d);
  }
  V.latihan = () => {
    if (!SES) { location.hash = '#/'; return ''; }
    if (SES.done) return V.summary();
    const it = SES.items[SES.i], q = it.data, g = genById[it.gid], N = SES.items.length;
    const ok = it.checked && q.opts[it.pick] && q.opts[it.pick].ok;
    let h = `<div class="top"><a class="back" href="${SES.back}" data-act="quit" aria-label="Tutup latihan">${IC.x}</a><div style="flex:1;display:flex;flex-direction:column;gap:6px"><div class="row sp mut sm" style="font-weight:700"><span>Soalan ${SES.i + 1} / ${N}</span><span>${g.topic} · ${LV[lvl(g.id)]}</span></div><span class="prog"><i style="width:${((SES.i + (it.checked ? 1 : 0)) / N) * 100}%"></i></span></div></div>
    <div class="wrap">
      <div class="card" style="gap:8px"><span class="tag t1" style="align-self:flex-start">${esc(chByKey[g.ch].name)} · Kertas ${g.paper}</span><div class="q">${q.q}</div></div>
      ${scratchHTML(it, { q: q.q, item: it, kind: 'Latihan', pad: true })}
      ${it.order.map((oi, k) => { const o = q.opts[oi]; let cl = ''; if (it.pick === oi) cl = 'sel'; if (it.checked) { if (o.ok) cl = 'right'; else if (it.pick === oi) cl = 'wrong'; } return `<button class="opt ${cl}" data-act="pick" data-v="${oi}" ${it.checked ? 'disabled' : ''} aria-pressed="${it.pick === oi}"><span class="key">${'ABCD'[k]}</span><span>${o.t}</span></button>`; }).join('')}`;
    if (it.hint && !it.checked) h += `<div class="card" style="border-style:dashed;border-color:#8FA0EC"><span class="sm"><b style="color:var(--pri)">Petunjuk:</b> ${q.steps[0].why}</span><span class="math">${q.steps[0].lines[0]}</span></div>`;
    if (it.checked) {
      h += `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Betul! Bagus.' : 'Belum tepat. Lihat jalan penyelesaian di bawah.'}</div>`;
      if (!ok && q.opts[it.pick] && q.opts[it.pick].why) h += `<div class="why"><b>Kenapa jawapan ${'ABCD'[it.order.indexOf(it.pick)]} salah:</b> ${q.opts[it.pick].why}</div>`;
      const more = it.step < q.steps.length;
      h += `<div class="card"><h2>Jalan penyelesaian</h2><span class="mut sm">Tulis setiap baris ini dalam buku latihan. K = markah kaedah, N = markah jawapan.</span>${stepsHTML(it)}
        ${more ? `<div class="grid2"><button class="btn" style="font-size:13px;padding:11px" data-act="nextStep">Langkah ${it.step + 1}</button><button class="btn o" style="font-size:13px;padding:11px" data-act="allSteps">Tunjuk semua</button></div>` : ''}</div>`;
      if (!more) h += extrasHTML(g);
    }
    h += `<div class="stick"><div class="grid2">${it.checked ? `<button class="btn o" data-act="retry">Cuba soalan serupa</button><button class="btn" data-act="next">${SES.i + 1 < N ? 'Soalan seterusnya' : 'Lihat keputusan'}</button>` : `<button class="btn o" data-act="hint">Petunjuk</button><button class="btn" data-act="check">Semak jawapan</button>`}</div></div></div>`;
    return h;
  };

  V.summary = () => {
    const N = SES.items.length, right = SES.items.filter((it) => it.checked && it.data.opts[it.pick] && it.data.opts[it.pick].ok).length;
    const gids = [...new Set(SES.items.map((it) => it.gid))];
    return `${top(SES.title, 'Keputusan latihan', '')}
      <div class="wrap"><div class="card center"><span class="big">${right}/${N}</span><span class="mut">${right === N ? 'Cemerlang! Semua betul.' : right >= N * 0.7 ? 'Bagus. Teruskan latihan.' : 'Baca nota dan cuba lagi; setiap percubaan menguatkan penguasaan.'}</span></div>
      <div class="card"><h2>Tahap kemahiran sekarang</h2>${gids.map((id) => `<div class="row sp"><span style="font-size:13px;font-weight:600">${esc(genById[id].name)}</span>${lvTag(lvl(id))}</div>`).join('')}</div>
      <div class="grid2"><a class="btn o" href="${SES.back}">Kembali</a><button class="btn" data-act="again">Latihan lagi</button></div></div>` + nav('');
  };

  /* ---------------- Trial SPM ---------------- */
  let TR = null, TS = null, trTick = 0;
  const PAP = { 1: { t: 'Kertas 1', s: '2 jam', q: 15, min: 120 }, 2: { t: 'Kertas 2', s: '2 jam 30 min', q: 10, min: 150 }, 3: { t: 'Kedua-dua', s: '4 jam 30 min', q: 25, min: 270 } };
  function trialDefaults() {
    const sel = {};
    if (P.form === 5) { ALL4.forEach((n) => { sel['4-' + n] = true; }); (P.taught['5'] || []).forEach((n) => { sel['5-' + n] = true; }); }
    else (P.taught['4'] || []).forEach((n) => { sel['4-' + n] = true; });
    return { paper: 1, focus: 'lemah', sel };
  }
  V.trial = () => {
    TS = TS || trialDefaults();
    const groups = (P.form === 5 ? [5, 4] : [4]).map((f) => {
      const list = chapters(f), keys = list.map(CHK), nOn = keys.filter((k) => TS.sel[k]).length, all = nOn === keys.length;
      return `<div class="card" style="gap:2px"><div class="row sp"><h2>Tingkatan ${f} <span class="mut" style="font-weight:600">· ${nOn}/${keys.length} bab</span></h2><button class="lnk" data-act="trAll" data-f="${f}" data-v="${all ? 0 : 1}">${all ? 'Kosongkan' : 'Pilih semua'}</button></div>
        ${list.map((c) => { const k = CHK(c), on = !!TS.sel[k], later = !isTaught(k), s = chStat(k); return `<button class="row" data-act="trSel" data-k="${k}" aria-pressed="${on}" style="border:0;background:none;padding:7px 0;text-align:left;width:100%"><span class="box ${on ? 'on' : ''}" style="width:22px;height:22px">${on ? IC.chk : ''}</span><span style="flex:1;font-size:14px;font-weight:600">${c.n}. ${esc(c.name)}</span><span class="sm" style="font-weight:800;color:${later ? 'var(--bad)' : 'var(--mut)'}">${later ? 'Belum diajar' : s.tried ? 'TP' + s.tp : 'Belum cuba'}</span></button>`; }).join('')}</div>`;
    }).join('');
    const total = Object.keys(TS.sel).filter((k) => TS.sel[k]).length, early = Object.keys(TS.sel).filter((k) => TS.sel[k] && !isTaught(k)).length, pp = PAP[TS.paper];
    return `${top(P.form === 5 ? 'Tingkatan 5' : 'Tingkatan 4', 'Bina kertas Trial SPM', '#/')}
    <div class="wrap"><span class="mut sm" style="margin-top:-6px">Hanya bab yang sudah diajar dipilih secara automatik.</span>
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:13px;font-weight:800">Format kertas</span><div class="grid3">${[1, 2, 3].map((v) => `<button class="pick ${TS.paper === v ? 'on' : ''}" data-act="trPaper" data-v="${v}" aria-pressed="${TS.paper === v}" style="flex-direction:column;align-items:center;gap:2px;padding:10px 6px"><b style="font-size:14px">${PAP[v].t}</b><span class="mut sm">${PAP[v].s}</span></button>`).join('')}</div></div>
      ${groups}
      ${early ? `<div class="why">${early} bab yang dipilih belum diajar di sekolah. Soalan bab itu mungkin terlalu sukar buat masa ini.</div>` : ''}
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:13px;font-weight:800">Fokus soalan</span><div class="grid2">${[['lemah', 'Utamakan bab lemah saya'], ['rata', 'Sama rata semua bab dipilih']].map(([v, t]) => `<button class="pick ${TS.focus === v ? 'on' : ''}" data-act="trFocus" data-v="${v}" aria-pressed="${TS.focus === v}" style="font-size:13px;font-weight:700;padding:10px">${t}</button>`).join('')}</div></div>
      ${total ? (DL = { src: 'trial' }, dlCard('kertas Trial SPM')) : ''}
      <div class="stick"><div class="card" style="gap:8px"><span class="center sm" style="font-weight:600">${total ? `${total} bab · ${pp.t} · ${pp.q} soalan · ${pp.s}` : 'Pilih sekurang-kurangnya satu bab'}</span><button class="btn" data-act="trMake" ${total ? '' : 'disabled'}>Jana kertas Trial</button></div></div>
    </div>` + nav('trial');
  };
  function trialMake() { const pp = PAP[TS.paper]; TR = { items: trialGens().map(makeItem), i: 0, end: Date.now() + pp.min * 60000, paper: pp.t, done: false }; location.hash = '#/trial/run'; }
  function trialGens() {
    const keys = Object.keys(TS.sel).filter((k) => TS.sel[k] && chByKey[k]), pp = PAP[TS.paper];
    let pool = [].concat(...keys.map((k) => chByKey[k].gens));
    const pref = TS.paper === 3 ? null : TS.paper;
    let gens;
    if (TS.focus === 'rata') {
      gens = []; const per = keys.map((k) => AM.R.shuffle(chByKey[k].gens.filter((g) => !pref || g.paper === pref).concat(chByKey[k].gens.filter((g) => pref && g.paper !== pref))));
      for (let i = 0; gens.length < pp.q; i++) { const lst = per[i % per.length]; gens.push(lst[Math.floor(i / per.length) % lst.length]); }
    } else gens = weighted(pool, pp.q, (g) => Math.pow(5 - lvl(g.id), 2) * (pref && g.paper !== pref ? 0.4 : 1));
    return AM.R.shuffle(gens);
  }
  V.trialRun = () => {
    if (!TR) { location.hash = '#/trial'; return ''; }
    if (TR.done) return V.trialResult();
    const it = TR.items[TR.i], q = it.data, N = TR.items.length, g = genById[it.gid], answered = TR.items.filter((x) => x.pick != null).length;
    return `<div class="top"><div style="flex:1;display:flex;flex-direction:column;gap:6px"><div class="row sp"><span class="k">${TR.paper} · Soalan ${TR.i + 1}/${N}</span><span class="timer" id="trT"></span></div><span class="prog"><i style="width:${(answered / N) * 100}%"></i></span></div></div>
    <div class="wrap"><div class="card" style="gap:8px"><span class="tag t1" style="align-self:flex-start">T${chByKey[g.ch].form} · ${esc(chByKey[g.ch].name)}</span><div class="q">${q.q}</div></div>
      ${scratchHTML(it, { q: q.q, item: it, kind: 'Trial SPM', pad: true })}
      ${it.order.map((oi, k) => `<button class="opt ${it.pick === oi ? 'sel' : ''}" data-act="trPick" data-v="${oi}" aria-pressed="${it.pick === oi}"><span class="key">${'ABCD'[k]}</span><span>${q.opts[oi].t}</span></button>`).join('')}
      <div class="row" style="flex-wrap:wrap;gap:6px;padding-top:6px">${TR.items.map((x, i) => `<button data-act="trGo" data-v="${i}" aria-label="Soalan ${i + 1}" style="width:36px;height:36px;border-radius:8px;font-weight:800;font-size:13px;border:${i === TR.i ? '2px solid var(--pri)' : '1px solid var(--line)'};background:${x.pick != null ? 'var(--pri2)' : '#fff'}">${i + 1}</button>`).join('')}</div>
      <div class="stick"><div class="grid2"><button class="btn o" data-act="trPrev" ${TR.i ? '' : 'disabled'}>Sebelum</button>${TR.i + 1 < N ? '<button class="btn" data-act="trNext">Seterusnya</button>' : '<button class="btn g" data-act="trSubmit">Hantar kertas</button>'}</div>
      ${TR.i + 1 < N ? '<button class="lnk" data-act="trSubmit" style="width:100%">Hantar kertas sekarang</button>' : ''}</div></div>`;
  };
  function trialSubmit() {
    TR.items.forEach((it) => { if (it.pick != null) { it.checked = true; record(it.gid, !!it.data.opts[it.pick].ok); } });
    TR.done = true; TR.view = -1; bumpStreak(); save(true); clearInterval(trTick);
    render();
  }
  V.trialResult = () => {
    const N = TR.items.length, right = TR.items.filter((it) => it.pick != null && it.data.opts[it.pick].ok).length, pct = Math.round((right / N) * 100);
    const by = {}; TR.items.forEach((it) => { const k = genById[it.gid].ch; by[k] = by[k] || [0, 0]; by[k][1]++; if (it.pick != null && it.data.opts[it.pick].ok) by[k][0]++; });
    return `${top(TR.paper, 'Keputusan Trial', '#/trial')}
    <div class="wrap"><div class="card center"><span class="big">${pct}%</span><span class="mut">${right} betul daripada ${N} soalan</span></div>
      <div class="card"><h2>Mengikut bab</h2>${Object.keys(by).map((k) => { const [a, b] = by[k], r = a / b; return `<div class="heat"><span style="flex:1;font-weight:600">T${k[0]} ${esc(chByKey[k].name)}</span><span class="c" style="background:${r >= 0.7 ? 'var(--ok)' : r >= 0.45 ? '#DCE2FA' : 'var(--bad2)'};color:${r >= 0.7 ? '#fff' : r >= 0.45 ? 'var(--pri3)' : 'var(--bad)'}">${a}/${b}</span></div>`; }).join('')}</div>
      <div class="h2">Semakan soalan</div>
      ${TR.items.map((it, i) => { const ok = it.pick != null && it.data.opts[it.pick].ok, open = TR.view === i; return `<div class="card" style="gap:8px"><button class="row" data-act="trView" data-v="${i}" aria-expanded="${open}" style="border:0;background:none;padding:0;text-align:left;width:100%"><span class="tag ${ok ? 't4' : it.pick == null ? 't0' : 'tpA'}">${i + 1}</span><span style="flex:1;font-size:13px;font-weight:600">${esc(genById[it.gid].name)}</span><span class="sm" style="font-weight:800;color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? 'Betul' : it.pick == null ? 'Tidak dijawab' : 'Salah'}</span></button>${open ? `<div class="q" style="font-size:15px">${it.data.q}</div>${it.pick != null ? `<span class="sm">Jawapan anda: <b>${it.data.opts[it.pick].t}</b></span>` : ''}${!ok && it.pick != null && it.data.opts[it.pick].why ? `<div class="why">${it.data.opts[it.pick].why}</div>` : ''}${stepsHTML(it, true)}` : ''}</div>`; }).join('')}
      <div class="grid2"><a class="btn o" href="#/">Utama</a><button class="btn" data-act="trNew">Kertas baharu</button></div></div>` + nav('trial');
  };

  /* ---------------- Graf ---------------- */
  let GR = { a: 1, b: -2, c: -3 };
  V.graf = () => {
    const { a, b, c } = GR, S = 18, ox = 163, oy = 125;
    let d = ''; for (let i = 0; i <= 120; i++) { const x = -9 + i * 0.15, y = a * x * x + b * x + c, Y = Math.max(-40, Math.min(290, oy - y * S)); d += (i ? 'L' : 'M') + (ox + x * S).toFixed(1) + ' ' + Y.toFixed(1) + ' '; }
    let gl = ''; for (let k = -9; k <= 9; k++) gl += 'M' + (ox + k * S) + ' 0V250 '; for (let k = -6; k <= 6; k++) gl += 'M0 ' + (oy - k * S) + 'H326 ';
    const hx = -b / (2 * a), hy = a * hx * hx + b * hx + c, D = b * b - 4 * a * c, r2 = (v) => Math.round(v * 100) / 100;
    return `${top('Teroka · Bab 2.3', 'Graf fungsi kuadratik', '#/')}
    <div class="wrap"><div class="card" style="align-items:center"><b style="font-size:17px">f(x) = ${AM.poly([[a, 2], [b, 1], [c, 0]])}</b>
      <svg viewBox="0 0 326 250" style="width:100%;max-width:420px" role="img" aria-label="Graf f(x)"><rect width="326" height="250" fill="#FAFBFE"/><path d="${gl}" stroke="#E9ECF3"/><line x1="0" y1="${oy}" x2="326" y2="${oy}" stroke="#98A2B3" stroke-width="1.5"/><line x1="${ox}" y1="0" x2="${ox}" y2="250" stroke="#98A2B3" stroke-width="1.5"/><line x1="${(ox + hx * S).toFixed(1)}" y1="0" x2="${(ox + hx * S).toFixed(1)}" y2="250" stroke="#F5B547" stroke-width="1.5" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="#2F48C4" stroke-width="3"/><circle cx="${(ox + hx * S).toFixed(1)}" cy="${Math.max(4, Math.min(246, oy - hy * S)).toFixed(1)}" r="5" fill="#FFB020" stroke="#1B1300" stroke-width="1.5"/></svg></div>
      <div class="grid3">${[['Verteks', `(${AM.n(r2(hx))}, ${AM.n(r2(hy))})`], ['b² − 4ac', AM.n(D)], ['Punca', D > 0 ? '2 nyata' : D === 0 ? '1 (sama)' : 'Tiada']].map(([k, v]) => `<div class="card" style="padding:10px;gap:2px"><span class="mut sm" style="font-weight:700">${k}</span><b style="font-size:14px">${v}</b></div>`).join('')}</div>
      <div class="card" style="gap:4px">${[['a', -3, 3], ['b', -6, 6], ['c', -6, 6]].map(([k, mn, mx]) => `<label class="row" style="font-weight:700;font-size:14px"><span style="width:56px">${k} = ${AM.n(GR[k])}</span><input type="range" min="${mn}" max="${mx}" step="1" value="${GR[k]}" data-gr="${k}" aria-label="Nilai ${k}"></label>`).join('')}</div>
      <div class="card" style="background:var(--pri2);border:0;color:var(--pri3);font-size:13px;line-height:1.45">${a > 0 ? 'a > 0: graf ∪ dan verteks ialah titik minimum.' : 'a < 0: graf ∩ dan verteks ialah titik maksimum.'} ${D < 0 ? 'b² − 4ac < 0, graf tidak menyentuh paksi-x.' : D === 0 ? 'b² − 4ac = 0, graf menyentuh paksi-x di satu titik.' : 'b² − 4ac > 0, graf memotong paksi-x di dua titik.'}</div>
    </div>` + nav('graf');
  };

  /* ---------------- Akaun dan guru ---------------- */
  V.akaun = () => `${top('Akaun', esc(P.name || 'Pelajar'), '')}
    <div class="wrap">
      <div class="card"><div class="row sp"><span><b>${P.teacher ? 'Guru' : 'Murid'} · ${P.form === 4 ? 'Tingkatan 4' : 'Tingkatan 5'}</b><br><span class="mut sm">${LOCAL ? 'Tanpa akaun · disimpan dalam peranti ini' : esc(U.email || '')}</span></span><a class="btn o" style="width:auto;padding:8px 12px;font-size:13px" href="#/daftar/ubah">Ubah</a></div></div>
      ${P.teacher ? '' : `<div class="card"><h2>Kelas</h2>${LOCAL ? '<span class="mut">Log masuk dengan Google untuk dimasukkan ke dalam kelas.</span>' : P.classCode ? `<span class="mut">Anda dalam kelas <b>${esc(MYCLS ? MYCLS.name + ' (' + P.classCode + ')' : P.classCode)}</b>. Guru anda boleh melihat ringkasan kemajuan anda.</span><a class="btn" href="#/papan/${esc(P.classCode)}">Buka papan kelas maya</a>` : '<span class="mut">Anda belum dimasukkan ke dalam mana-mana kelas. Admin akan menetapkan kelas anda; hantar ID pengguna (di bawah) kepada admin jika perlu.</span>'}</div>`}
      ${ADMIN ? '<div class="card" style="border:2px solid var(--pri)"><h2>Admin</h2><span class="mut">Statistik pengguna, senarai murid dan semua kelas.</span><a class="btn" href="#/admin">Panel admin</a></div>' : ''}
      ${LOCAL ? '' : P.teacher ? `<div class="card"><h2>Guru</h2><span class="mut">Cipta kelas dan lihat kemajuan murid anda.</span><a class="btn" href="#/guru">Papan pemuka guru</a></div>` : `<div class="card"><h2>Anda seorang guru?</h2><span class="mut">Akaun guru diberi oleh admin. Hantar ID pengguna anda (di bawah) kepada admin untuk dijadikan akaun guru.</span></div>`}
      ${LOCAL ? '<button class="btn" data-act="google">Log masuk dengan Google</button>' : '<button class="btn o" data-act="logout">Log keluar</button>'}
      ${LOCAL ? '' : `<div class="card" style="gap:6px"><h2>ID pengguna</h2><span class="mut sm">Hantar kepada admin untuk dijadikan akaun guru atau admin.</span><div class="row"><code style="flex:1;min-width:0;overflow-wrap:anywhere;font-size:13px;background:var(--bg);padding:8px 10px;border-radius:8px">${esc(U.uid)}</code><button class="btn o" style="width:auto;padding:8px 12px;font-size:13px" data-act="copyUid">Salin</button></div></div>`}
      <p class="mut sm">Kandungan mengikut DSKP KSSM Matematik Tambahan. Format jalan kerja dan pembahagian markah K/N ialah panduan, bukan skema rasmi SPM.</p>
    </div>` + nav('akaun');

  let GU = { classes: null, open: null, members: null };

  /* ---------------- Hantar kerja latihan kepada guru ---------------- */
  const HT = { list: null, unsub: null };
  function hantarWatch() {
    if (HT.unsub) { HT.unsub(); HT.unsub = null; } HT.list = null;
    if (LOCAL || !FB || !U || !P) return;
    const col = FB.db.collection('am_hantar'), q = P.teacher ? col.where('teacher', '==', U.uid) : col.where('uid', '==', U.uid);
    HT.unsub = q.onSnapshot((qs) => {
      const nb = (L) => L ? L.filter((x) => x.status === 'baru').length : null, before = nb(HT.list);
      HT.list = qs.docs.map((d) => Object.assign({ id: d.id }, d.data())).sort((a, b) => b.at - a.at);
      if (P.teacher && before !== null && nb(HT.list) > before) toast('Pesanan baru: murid menghantar kerja latihan.');
      const r = route().r; if (r === '' || r === 'hantar' || r === 'guru') render();
    }, () => { HT.list = []; });
  }
  const canSend = () => !LOCAL && FB && P && !P.teacher && P.classCode;
  function hantarSend(it, kind) {
    if (!canSend()) { toast('Anda belum dimasukkan ke mana-mana kelas. Minta admin masukkan anda ke kelas.'); return; }
    if (!MYCLS || !MYCLS.teacher) { toast('Kelas anda belum ada guru.'); return; }
    const g = genById[it.gid], c = chByKey[g.ch], d = it.data, sp = spNorm(it.sp || { pages: [[]], pg: 0 });
    if (spEmpty(sp) && !confirm('Ruang kira-kira masih kosong. Hantar juga?')) return;
    const enc = spEncAll(sp);
    if (enc.length > 800000) { toast('Kerja terlalu panjang untuk dihantar.'); return; }
    const right = d.opts.find((o) => o.ok);
    const doc = { uid: U.uid, name: String(P.name || 'Murid').slice(0, 60), code: P.classCode, teacher: MYCLS.teacher, kind, ch: ('T' + c.form + ' Bab ' + c.n + ' · ' + c.name).slice(0, 120),
      q: htmlText(d.q).slice(0, 1500), pick: it.pick != null ? htmlText(d.opts[it.pick].t).slice(0, 300) : '', ok: it.checked && it.pick != null ? (d.opts[it.pick].ok ? 'betul' : 'salah') : '',
      jaw: right ? htmlText(right.t).slice(0, 300) : '', d: enc, h: PGH, at: Date.now(), status: 'baru' };
    it.sending = true; render();
    FB.db.collection('am_hantar').doc().set(doc).then(() => { it.sending = false; it.sent = true; render(); toast('Kerja dihantar. Guru akan dapat pesanan.'); })
      .catch(() => { it.sending = false; render(); toast('Kerja tidak dapat dihantar. Pastikan anda ahli kelas dan peraturan Firestore terkini.'); });
  }
  const htStat = (x) => x.status === 'dibuka' ? '<span class="tag t4">Guru sudah melihat</span>' : x.status === 'ditolak' ? '<span class="tag" style="background:#FEE4E2;color:#B42318">Ditolak guru</span>' : '<span class="tag t3">Menunggu guru</span>';
  const htText = (t) => esc(t || '').replace(/\n/g, '<br>');
  V.hantar = (id) => {
    const T = !!P.teacher, back = T ? '#/guru' : '#/';
    if (LOCAL || !FB) return `${top('Kerja', 'Kerja dihantar', back)}<div class="wrap"><span class="mut">Log masuk dengan Google untuk menggunakan ciri ini.</span></div>` + nav(T ? 'akaun' : '');
    if (!HT.list) { if (!HT.unsub) hantarWatch(); return `${top('Kerja', T ? 'Pesanan kerja murid' : 'Kerja dihantar', back)}<div class="spin"></div>` + nav(T ? 'akaun' : ''); }
    if (id) {
      const x = HT.list.find((y) => y.id === id); if (!x) return V.notfound();
      if (T && x.status !== 'dibuka') return `${top('Pesanan', esc(x.name), '#/hantar')}<div class="wrap"><div class="card"><span>${esc(x.name)} menghantar kerja ${esc(x.ch)}. Tekan Buka untuk melihat.</span><div class="grid2"><button class="btn o" data-act="htNo" data-v="${esc(x.id)}">Tolak</button><button class="btn" data-act="htOpen" data-v="${esc(x.id)}">Buka</button></div></div></div>` + nav('akaun');
      return `${top(esc(x.kind || 'Latihan') + ' · ' + agoTxt(x.at), T ? esc(x.name) : 'Kerja anda', '#/hantar')}
      <div class="wrap">
        <div class="card" style="gap:6px"><span class="tag t1" style="align-self:flex-start">${esc(x.ch)}</span><div class="q" style="font-size:15px">${htText(x.q)}</div></div>
        <div class="card" style="gap:4px">${x.pick ? `<div class="row sp"><span class="sm"><b>Jawapan murid:</b> ${esc(x.pick)}</span>${x.ok === 'betul' ? '<span class="tag t4">Betul</span>' : x.ok === 'salah' ? '<span class="tag" style="background:#FEE4E2;color:#B42318">Salah</span>' : '<span class="tag t0">Belum disemak</span>'}</div>` : '<span class="mut sm">Murid belum memilih jawapan semasa menghantar.</span>'}
          ${T && x.jaw ? `<span class="sm"><b>Jawapan betul:</b> ${esc(x.jaw)}</span>` : ''}${T ? '' : `<div>${htStat(x)}</div>`}</div>
        <div class="card" style="gap:6px"><h2>Cara kerja</h2>${x.d ? `<div class="kj-prev" style="max-height:none;cursor:default"><canvas id="htCv" style="display:block;width:100%"></canvas></div>` : '<span class="mut sm">Ruang kira-kira kosong.</span>'}</div>
        ${T ? `<button class="lnk" style="color:#B42318" data-act="htDel" data-v="${esc(x.id)}">Padam kerja ini</button>` : ''}
      </div>` + nav(T ? 'akaun' : '');
    }
    if (T) {
      const nw = HT.list.filter((x) => x.status === 'baru'), op = HT.list.filter((x) => x.status === 'dibuka'), no = HT.list.filter((x) => x.status === 'ditolak');
      const row = (x, btns) => `<div class="kj"><div class="row sp" style="align-items:flex-start;gap:8px"><div style="min-width:0"><b style="font-size:14px">${esc(x.name)}</b><div class="mut sm">${esc(x.ch)} · ${esc(x.kind || 'Latihan')} · kelas ${esc(x.code)}</div><div class="mut sm">${agoTxt(x.at)}${x.ok ? ' · ' + (x.ok === 'betul' ? 'jawapan betul' : 'jawapan salah') : ''}</div></div></div>${btns}</div>`;
      return `${top('Guru', 'Pesanan kerja murid', '#/guru')}
      <div class="wrap">
        <div class="card" style="gap:4px"><div class="row sp"><h2>Pesanan baru</h2><span class="tag ${nw.length ? 't3' : 't0'}">${nw.length}</span></div>
          ${nw.length ? nw.map((x) => row(x, `<div class="grid2"><button class="btn o" style="font-size:13px;padding:9px" data-act="htNo" data-v="${esc(x.id)}">Tolak</button><button class="btn" style="font-size:13px;padding:9px" data-act="htOpen" data-v="${esc(x.id)}">Buka</button></div>`)).join('') : '<span class="mut sm">Tiada pesanan baru. Murid boleh tekan "Hantar kepada guru" di ruang kira-kira semasa latihan.</span>'}</div>
        ${op.length ? `<div class="card" style="gap:4px"><h2>Sudah dibuka</h2>${op.map((x) => row(x, `<a class="lnk" style="padding:0;text-align:left" href="#/hantar/${esc(x.id)}">Lihat semula</a>`)).join('')}</div>` : ''}
        ${no.length ? `<details class="card"><summary class="mut sm" style="cursor:pointer">Ditolak (${no.length})</summary>${no.map((x) => row(x, `<button class="lnk" style="padding:0;text-align:left;color:#B42318" data-act="htDel" data-v="${esc(x.id)}">Padam</button>`)).join('')}</details>` : ''}
      </div>` + nav('akaun');
    }
    return `${top('Kerja', 'Kerja dihantar kepada guru', '#/')}
    <div class="wrap">${HT.list.length ? HT.list.map((x) => `<div class="card" style="gap:6px"><div class="row sp" style="align-items:flex-start;gap:8px"><div style="min-width:0"><b style="font-size:14px">${esc(x.ch)}</b><div class="mut sm">${esc(x.kind || 'Latihan')} · ${agoTxt(x.at)}</div></div>${htStat(x)}</div>
      <div class="row" style="gap:14px"><a class="lnk" style="padding:0" href="#/hantar/${esc(x.id)}">Lihat</a>${x.status === 'baru' ? `<button class="lnk" style="padding:0;color:#B42318" data-act="htDel" data-v="${esc(x.id)}">Batal hantar</button>` : ''}</div></div>`).join('') : '<span class="mut">Belum ada kerja dihantar. Semasa latihan, tekan "Hantar kepada guru" di ruang kira-kira.</span>'}</div>` + nav('');
  };
  const htHomeCard = () => {
    if (!HT.list || LOCAL || !FB) return '';
    if (P.teacher) { const n = HT.list.filter((x) => x.status === 'baru').length; return n ? `<a class="card" href="#/hantar" style="gap:4px;border-color:#FEC84B;background:#FFFAEB;text-decoration:none;color:inherit"><span class="k" style="font-size:12px;font-weight:700;letter-spacing:.06em;color:#B54708">PESANAN DARIPADA MURID</span><b style="font-size:15px">${n} kerja latihan baru dihantar</b><span class="mut sm">Tekan untuk buka atau tolak.</span></a>` : ''; }
    const L = HT.list.slice(0, 3); if (!L.length) return '';
    return `<div class="card" style="gap:6px"><div class="row sp"><h2>Kerja dihantar kepada guru</h2><a class="lnk" style="padding:0" href="#/hantar">Semua</a></div>${L.map((x) => `<a class="row sp" href="#/hantar/${esc(x.id)}" style="gap:8px;text-decoration:none;color:inherit;padding:4px 0"><span class="sm" style="min-width:0"><b>${esc(x.ch)}</b><br><span class="mut">${agoTxt(x.at)}</span></span>${htStat(x)}</a>`).join('')}</div>`;
  };
  V.guru = (cid) => {
    if (LOCAL || !FB) return `${top('Guru', 'Papan pemuka guru', '#/akaun')}<div class="wrap"><span class="mut">Log masuk dengan Google untuk menggunakan papan pemuka guru.</span></div>` + nav('akaun');
    if (!P.teacher && !ADMIN) return `${top('Guru', 'Papan pemuka guru', '#/akaun')}<div class="wrap"><span class="mut">Papan pemuka ini untuk akaun guru. Akaun guru diberi oleh admin.</span></div>` + nav('akaun');
    if (!GU.classes) { loadClasses(); return `${top('Guru', 'Papan pemuka guru', '#/akaun')}<div class="spin"></div>` + nav('akaun'); }
    if (cid && (!GU.open || GU.open.id !== cid)) { const c0 = GU.classes.find((c) => c.id === cid); if (!c0) return V.notfound(); openClass(cid); }
    if (!cid) GU.open = null;
    if (GU.open) {
      const m = GU.members;
      if (!m) return `${top('Kelas ' + esc(GU.open.id), esc(GU.open.name), '#/guru')}<div class="spin"></div>` + nav('akaun');
      const keys = [...new Set([].concat(...m.map((x) => Object.keys(x.ch || {}))))].sort();
      const avg = (k) => { const v = m.filter((x) => x.ch && x.ch[k] != null).map((x) => x.ch[k]); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
      const tot = (x) => { const v = Object.values(x.ch || {}); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
      const col = (p) => p >= 70 ? 'background:var(--ok);color:#fff' : p >= 45 ? 'background:#DCE2FA;color:var(--pri3)' : 'background:var(--bad2);color:var(--bad)';
      const need = m.slice().sort((a, b) => tot(a) - tot(b)).slice(0, 5);
      return `${top('Kelas · kod ' + esc(GU.open.id), esc(GU.open.name), '#/guru')}
      <div class="wrap"><div class="card"><span class="mut">Tingkatan ${GU.open.form || '?'} · kod <b style="font-size:16px;color:var(--ink);letter-spacing:.1em">${esc(GU.open.id)}</b>. Murid dimasukkan ke kelas ini oleh admin.</span></div>
        <a class="btn ${GU.open.live ? 'g' : ''}" href="#/papan/${esc(GU.open.id)}">${GU.open.live ? 'Masuk kelas maya (sedang berlangsung)' : 'Buka kelas maya'}</a>${GU.open.next && GU.open.next > Date.now() ? `<span class="mut sm">Kelas seterusnya: <b>${esc(fmtWhen(GU.open.next))}</b>${GU.open.note ? ' · ' + esc(GU.open.note) : ''}</span>` : ''}
        <div class="grid2"><div class="card" style="gap:2px"><b style="font-size:20px">${m.length}</b><span class="mut sm">murid</span></div><div class="card" style="gap:2px"><b style="font-size:20px">${m.length ? Math.round(m.reduce((a, x) => a + tot(x), 0) / m.length) : 0}%</b><span class="mut sm">purata penguasaan</span></div></div>
        ${keys.length ? `<div class="card"><div class="row sp"><h2>Peta haba bab</h2><span class="mut sm">purata penguasaan</span></div>${keys.map((k) => `<div class="heat"><span style="width:40px;font-weight:700;color:var(--mut)">T${k.replace('-', '·')}</span><span style="flex:1;min-width:0;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(chByKey[k] ? chByKey[k].name : k)}</span><span class="c" style="${col(avg(k))}">${Math.round(avg(k))}%</span></div>`).join('')}</div>` : ''}
        <div class="card"><h2>Perlu perhatian</h2>${need.length ? need.map((x) => `<div class="row"><span class="num" style="width:34px;height:34px;border-radius:99px;background:var(--pri2);color:var(--pri);font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">${esc((x.name || '?').slice(0, 2).toUpperCase())}</span><span style="flex:1"><b style="font-size:13px">${esc(x.name)}</b> <span class="mut sm">T${x.form} · ${Math.round(tot(x))}%</span><br><span class="mut sm">${(x.weak || []).length ? 'Lemah: ' + esc(x.weak.slice(0, 2).join(', ')) : 'Belum cukup data'}</span></span></div>`).join('') : '<span class="mut">Belum ada murid menyertai kelas ini.</span>'}</div>
        <button class="btn o" data-act="guruRefresh">Muat semula</button></div>` + nav('akaun');
    }
    return `${top('Guru', 'Papan pemuka guru', '#/akaun')}
    <div class="wrap"><span class="mut">Kelas dicipta dan ditetapkan oleh admin. Hubungi admin jika anda perlukan kelas baharu.</span>
      ${P.teacher ? `<a class="ch" href="#/hantar"><span class="num" style="background:#FFFAEB;color:#B54708">✉</span><span class="nm"><b>Pesanan kerja murid</b><span class="mut sm">${HT.list ? HT.list.filter((x) => x.status === 'baru').length + ' baru · ' + HT.list.length + ' semua' : 'Kerja latihan yang dihantar murid'}</span></span>${IC.go}</a>` : ''}
      <div class="h2">${ADMIN ? 'Semua kelas' : 'Kelas saya'}</div>${GU.classes.length ? GU.classes.map((c) => `<a class="ch" href="#/guru/${esc(c.id)}"><span class="num">${esc(c.id.slice(0, 2))}</span><span class="nm"><b>${esc(c.name)}</b><span class="mut sm">Tingkatan ${c.form || '?'} · Kod ${esc(c.id)}${c.live ? ' · <b style="color:var(--ok)">kelas maya berlangsung</b>' : ''}</span></span>${IC.go}</a>`).join('') : '<span class="mut">Belum ada kelas ditetapkan kepada anda.</span>'}</div>` + nav('akaun');
  };
  function loadClasses() {
    (ADMIN ? FB.db.collection('am_classes') : FB.db.collection('am_classes').where('teacher', '==', U.uid)).get().then((s) => { GU.classes = s.docs.map((d) => Object.assign({ id: d.id }, d.data())); render(); }).catch(() => { GU.classes = []; toast('Kelas tidak dapat dimuat. Semak sambungan.'); render(); });
  }
  function openClass(id) {
    GU.open = GU.classes.find((c) => c.id === id); GU.members = null;
    FB.db.collection('am_classes').doc(id).collection('members').get().then((s) => { if (!GU.open || GU.open.id !== id) return; GU.members = s.docs.map((d) => d.data()); render(); }).catch(() => { GU.members = []; toast('Senarai murid tidak dapat dimuat.'); render(); });
  }

  let AD = { users: null, classes: null, q: '' };
  const tsMs = (t) => (t && t.toMillis ? t.toMillis() : t && t.seconds ? t.seconds * 1000 : 0);
  const fmtD = (ms) => { if (!ms) return '-'; const d = new Date(ms); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); };
  function uStat(u) {
    const sk = u.skills || {}, ans = Object.values(sk).reduce((a, r) => a + (r.a || 0), 0);
    const per = {}; let tot = 0, cnt = 0;
    CH.forEach((c) => { const ls0 = c.gens.map((g) => lvlOf(sk, g.id)); if (ls0.some((v) => v > 0)) { const p = (ls0.reduce((a, b) => a + b, 0) / (ls0.length * 4)) * 100; per[CHK(c)] = p; tot += p; cnt++; } });
    return { ans, per, pct: cnt ? tot / cnt : 0 };
  }
  function loadAdmin() {
    Promise.all([FB.db.collection('am_users').get(), FB.db.collection('am_classes').get()]).then(([us, cs]) => {
      AD.users = us.docs.map((d) => Object.assign({ id: d.id }, d.data())).sort((a, b) => tsMs(b.updatedAt) - tsMs(a.updatedAt));
      AD.classes = cs.docs.map((d) => Object.assign({ id: d.id }, d.data()));
      render();
    }).catch(() => { AD.users = []; AD.classes = []; toast('Data admin tidak dapat dimuat. Semak peraturan Firestore.'); render(); });
  }
  V.admin = (uid, sub) => {
    if (!ADMIN) return `${top('Admin', 'Panel admin', '#/akaun')}<div class="wrap"><span class="mut">Akaun ini bukan admin.</span></div>` + nav('akaun');
    if (!AD.users) { loadAdmin(); return `${top('Admin', 'Panel admin', '#/akaun')}<div class="spin"></div>` + nav('akaun'); }
    if (uid === 'kelas') return V.adminClass(sub);
    if (uid) {
      const u = AD.users.find((x) => x.id === uid); if (!u) return V.notfound();
      const st = uStat(u);
      return `${top('Admin · murid', esc(u.name || '(tiada nama)'), '#/admin')}
      <div class="wrap"><div class="grid3">${[[u.teacher ? 'Peranan' : 'Tingkatan', u.teacher ? 'Guru' : (u.form || '-')], ['Penguasaan', Math.round(st.pct) + '%'], ['Soalan', st.ans]].map(([k, v]) => `<div class="card" style="padding:10px;gap:2px"><span class="mut sm" style="font-weight:700">${k}</span><b style="font-size:16px">${v}</b></div>`).join('')}</div>
        <div class="card" style="gap:6px"><span class="mut sm">Aktif terakhir: <b>${fmtD(tsMs(u.updatedAt))}</b> · Daftar: <b>${fmtD(tsMs(u.createdAt))}</b></span><span class="mut sm">Kelas: <b>${esc(u.classCode || '-')}</b> · Bab diajar T4: ${esc(arr(u.taught && u.taught['4']).join(', ') || '-')} · T5: ${esc(arr(u.taught && u.taught['5']).join(', ') || '-')}</span></div>
        ${u.teacher ? `<div class="card" style="gap:6px"><h2>Kelas yang diajar</h2>${AD.classes.filter((c) => c.teacher === u.id).map((c) => `<a class="rel" href="#/admin/kelas/${esc(c.id)}"><span class="tag t2">T${c.form || '?'}</span><span style="flex:1"><b style="font-size:13px">${esc(c.name)}</b><br><span class="mut sm">Kod ${esc(c.id)}</span></span>${IC.go}</a>`).join('') || '<span class="mut">Belum ada. Tetapkan guru ini di halaman kelas (Cipta kelas atau edit kelas).</span>'}</div>` : `<div class="card" style="gap:10px"><h2>Tingkatan dan kelas</h2>
          <label class="f">Tingkatan<select class="inp" id="uForm">${[4, 5].map((v) => `<option value="${v}" ${u.form === v ? 'selected' : ''}>Tingkatan ${v}</option>`).join('')}</select></label>
          <label class="f">Kelas<select class="inp" id="uClass"><option value="">Tiada kelas</option>${AD.classes.map((c) => `<option value="${esc(c.id)}" ${u.classCode === c.id ? 'selected' : ''}>${esc(c.name)} (T${c.form || '?'} · ${esc(c.id)})</option>`).join('')}</select></label>
          <button class="btn" data-act="adSaveUser" data-v="${esc(u.id)}">Simpan tingkatan dan kelas</button></div>`}
        <div class="card" style="gap:8px"><span><b>${u.teacher ? 'Akaun guru' : 'Akaun murid'}</b><br><span class="mut sm">${u.teacher ? 'Boleh mengajar kelas yang ditetapkan oleh admin.' : 'Jadikan guru supaya boleh ditetapkan sebagai guru kelas.'}</span></span><button class="btn ${u.teacher ? 'o' : ''}" data-act="adTeacher" data-v="${esc(u.id)}">${u.teacher ? 'Buang status guru' : 'Jadikan guru'}</button></div>
        <div class="card"><h2>Penguasaan setiap bab</h2>${CH.map((c) => { const k = CHK(c), p = st.per[k]; return p == null ? '' : `<div class="heat"><span style="width:40px;font-weight:700;color:var(--mut)">T${c.form}·${c.n}</span><span style="flex:1;min-width:0;font-weight:600">${esc(c.name)}</span><span class="c" style="${p >= 70 ? 'background:var(--ok);color:#fff' : p >= 45 ? 'background:#DCE2FA;color:var(--pri3)' : 'background:var(--bad2);color:var(--bad)'}">${Math.round(p)}%</span></div>`; }).join('') || '<span class="mut">Belum menjawab soalan.</span>'}</div></div>` + nav('akaun');
    }
    const U0 = AD.users, wk = Date.now() - 7 * 864e5, q = AD.q.toLowerCase();
    const list = U0.filter((u) => !q || String(u.name || '').toLowerCase().includes(q));
    const totalAns = U0.reduce((a, u) => a + uStat(u).ans, 0);
    const uname = (id) => { const u = U0.find((x) => x.id === id); return u ? u.name : 'Guru'; };
    return `${top('Admin', 'Panel admin', '#/akaun')}
    <div class="wrap">
      <div class="grid2">${[['Jumlah pengguna', U0.length], ['Aktif 7 hari', U0.filter((u) => tsMs(u.updatedAt) > wk).length], ['Guru / murid', U0.filter((u) => u.teacher).length + ' / ' + U0.filter((u) => !u.teacher).length], ['Soalan dijawab', totalAns]].map(([k, v]) => `<div class="card" style="gap:2px"><b style="font-size:20px">${v}</b><span class="mut sm">${k}</span></div>`).join('')}</div>
      ${AD.classes.filter((c) => c.live).length ? `<div class="card" style="gap:4px;border:1.5px solid var(--ok)"><h2 style="color:var(--ok)">● Kelas maya sedang berlangsung</h2>${AD.classes.filter((c) => c.live).map((c) => `<a class="rel" href="#/papan/${esc(c.id)}"><span class="tag t4">Pantau</span><span style="flex:1"><b style="font-size:13px">${esc(c.name)}</b><br><span class="mut sm">Guru: ${esc(uname(c.teacher))}</span></span>${IC.go}</a>`).join('')}</div>` : ''}
      <div class="card" style="gap:4px"><div class="row sp"><h2>Kelas (${AD.classes.length})</h2><a class="btn" style="width:auto;padding:8px 12px;font-size:13px" href="#/admin/kelas/baru">+ Cipta kelas</a></div>${AD.classes.length ? AD.classes.map((c) => `<a class="rel" href="#/admin/kelas/${esc(c.id)}"><span class="tag t2">T${c.form || '?'}</span><span style="flex:1"><b style="font-size:13px">${esc(c.name)}</b><br><span class="mut sm">${esc(c.id)} · Guru: ${esc(c.teacher ? uname(c.teacher) : 'belum ditetapkan')} · ${AD.users.filter((u) => u.classCode === c.id).length} murid${c.live ? ' · kelas maya berlangsung' : ''}</span></span>${IC.go}</a>`).join('') : '<span class="mut">Belum ada kelas.</span>'}</div>
      <div class="row sp"><span class="h2">Pengguna (${list.length})</span><button class="lnk" data-act="adReload">Muat semula</button></div>
      <input class="inp" id="adQ" placeholder="Cari nama" value="${esc(AD.q)}" aria-label="Cari nama pengguna">
      ${list.slice(0, 200).map((u) => { const st = uStat(u); return `<a class="ch" href="#/admin/${esc(u.id)}" style="padding:10px 12px"><span class="num">${esc(String(u.name || '?').slice(0, 2).toUpperCase())}</span><span class="nm"><b>${esc(u.name || '(tiada nama)')}</b><span class="mut sm">${u.teacher ? '<b style="color:var(--pri)">Guru</b> · ' : ''}T${u.form || '-'} · ${st.ans} soalan · aktif ${fmtD(tsMs(u.updatedAt))}</span></span><span class="tag ${st.pct >= 70 ? 'tpC' : st.pct >= 40 ? 'tpB' : 'tpA'}">${Math.round(st.pct)}%</span></a>`; }).join('')}
    </div>` + nav('akaun');
  };

  function assignUser(u, code, form) {
    const old = u.classCode || '', db = FB.db;
    const p1 = db.collection('am_users').doc(u.id).update({ classCode: code, form });
    return p1.then(() => {
      const jobs = [];
      if (old && old !== code) jobs.push(db.collection('am_classes').doc(old).collection('members').doc(u.id).delete().catch(() => {}));
      if (code && old !== code) jobs.push(db.collection('am_classes').doc(code).collection('members').doc(u.id).set({ name: String(u.name || 'Murid').slice(0, 60), form, ch: {}, weak: [], updatedAt: firebase.firestore.FieldValue.serverTimestamp() }));
      return Promise.all(jobs);
    }).then(() => { u.classCode = code; u.form = form; if (U && u.id === U.uid) { P.classCode = code; P.form = form; watchMyClass(); } GU.classes = null; });
  }
  V.adminClass = (id) => {
    const isNew = id === 'baru', c = isNew ? { name: '', teacher: '' } : AD.classes.find((x) => x.id === id);
    if (!c) return V.notfound();
    const teachers = AD.users.filter((u) => u.teacher);
    return `${top('Admin · kelas', isNew ? 'Cipta kelas' : esc(c.name), '#/admin')}
    <div class="wrap">
      ${isNew ? '' : `<div class="card"><span class="mut">Kod kelas <b style="font-size:18px;color:var(--ink);letter-spacing:.1em">${esc(c.id)}</b>. Masukkan murid melalui senarai di bawah.</span></div>`}
      <label class="f">Nama kelas<input class="inp" id="kName" maxlength="40" placeholder="Contoh: 5 Sains 1" value="${esc(c.name)}"></label>
      <label class="f">Tingkatan<select class="inp" id="kForm">${[4, 5].map((v) => `<option value="${v}" ${(c.form || 4) === v ? 'selected' : ''}>Tingkatan ${v}</option>`).join('')}</select></label>
      <label class="f">Guru kelas<select class="inp" id="kTeacher"><option value="">Pilih guru</option>${teachers.map((u) => `<option value="${esc(u.id)}" ${u.id === c.teacher ? 'selected' : ''}>${esc(u.name || u.id)}</option>`).join('')}</select></label>
      ${teachers.length ? '' : '<div class="tip" style="padding:10px 12px"><span style="font-size:13px">Belum ada akaun guru. Buka senarai pengguna, tekan nama guru, kemudian Jadikan guru.</span></div>'}
      <button class="btn" data-act="adSaveClass" data-v="${isNew ? '' : esc(c.id)}">${isNew ? 'Cipta kelas' : 'Simpan perubahan'}</button>
      ${isNew ? '' : (() => { const mem = AD.users.filter((u) => !u.teacher && u.classCode === c.id), others = AD.users.filter((u) => !u.teacher && u.classCode !== c.id);
        return `<div class="card" style="gap:6px"><h2>Murid dalam kelas (${mem.length})</h2>${mem.map((u) => `<div class="row" style="border-top:1px solid #EEF0F5;padding-top:6px"><span style="flex:1;font-size:13px"><b>${esc(u.name || u.id)}</b> <span class="mut sm">T${u.form || '?'}</span></span><button class="lnk" style="color:var(--bad)" data-act="adRmMember" data-v="${esc(u.id)}">Keluarkan</button></div>`).join('') || '<span class="mut">Belum ada murid.</span>'}
          <div class="row" style="padding-top:6px"><select class="inp" id="kAdd" style="flex:1;min-width:0"><option value="">Pilih murid untuk dimasukkan</option>${others.map((u) => `<option value="${esc(u.id)}">${esc(u.name || u.id)}${u.classCode ? ' (kini ' + esc(u.classCode) + ')' : ''}</option>`).join('')}</select><button class="btn" style="width:auto" data-act="adAddMember" data-v="${esc(c.id)}">Tambah</button></div>
          <span class="mut sm">Tingkatan murid akan diselaraskan dengan tingkatan kelas.</span></div>`; })()}
      ${isNew ? '' : schedCardFull(c.id)}
      ${!isNew && c.meet ? `<div class="card" style="gap:4px"><h2>Google Meet kelas</h2><a class="lnk" style="text-align:left" href="${esc(c.meet)}" target="_blank" rel="noopener">${esc(c.meet)}</a></div>` : ''}
      ${isNew ? '' : `<a class="btn o" href="#/guru/${esc(c.id)}">Lihat kemajuan murid</a><a class="btn o" href="#/papan/${esc(c.id)}">Pantau kelas maya</a><button class="btn" style="background:#B42318" data-act="adDelClass" data-v="${esc(c.id)}">Padam kelas</button>`}
    </div>` + nav('akaun');
  };


  /* ---------------- Kelas maya: papan putih masa nyata ---------------- */
  const BW = 1000; let BH = 750;
  const boardAR = () => { const a = BD && BD.cls && +BD.cls.ar; return a >= 0.6 && a <= 2.4 ? a : 4 / 3; };
  const APPURL = 'https://aplikasia.github.io/addmath/';
  const fmtWhen = (ms) => new Date(ms).toLocaleString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  const untilTxt = (ms) => { const m = Math.round((ms - Date.now()) / 60000); if (m <= 0) return 'sekarang'; if (m < 60) return 'dalam ' + m + ' minit'; const h = Math.floor(m / 60); if (h < 24) return 'dalam ' + h + ' jam ' + (m % 60 ? (m % 60) + ' minit' : ''); return 'dalam ' + Math.round(h / 24) + ' hari'; };
  const gcalUTC = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  function calLink(c, code) {
    const st = c.next, en = c.next + (c.dur || 60) * 60000;
    const det = 'Kelas maya AddMath' + (c.note ? '\nTopik: ' + c.note : '') + (c.meet ? '\nVideo: ' + c.meet : '') + '\nPapan kelas: ' + APPURL + '#/papan/' + code;
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Kelas ' + (c.name || 'AddMath')) + '&dates=' + gcalUTC(st) + '/' + gcalUTC(en) + '&details=' + encodeURIComponent(det) + (c.meet ? '&location=' + encodeURIComponent(c.meet) : '');
  }
  function inviteText(c, code) {
    return 'Jemputan kelas maya AddMath\nKelas: ' + (c.name || '') + (c.note ? '\nTopik: ' + c.note : '') + (c.next ? '\nMasa: ' + fmtWhen(c.next) + ' (' + (c.dur || 60) + ' minit)' : '') + (c.meet ? '\nVideo (Google Meet): ' + c.meet : '') + '\nPapan kelas: ' + APPURL + '#/papan/' + code + '\n\nBuka app AddMath dan log masuk sebelum kelas bermula.';
  }

  /* ---------------- Jadual kelas: senarai sesi (tambah, edit, batal, padam) ---------------- */
  let SCH = null;
  const schCls = () => (BD && SCH && BD.code === SCH.code && BD.cls) || (AD.classes && SCH && AD.classes.find((x) => x.id === SCH.code)) || null;
  const schCanEdit = (code) => ADMIN || (BD && BD.code === code && isTeach());
  const schEnd = (x) => x.at + (x.dur || 60) * 60000;
  function schedWatch(code) {
    if (SCH && SCH.code === code) return;
    if (SCH && SCH.unsub) SCH.unsub();
    SCH = { code, list: null, edit: null };
    SCH.unsub = FB.db.collection('am_classes').doc(code).collection('sched').onSnapshot((qs) => {
      if (!SCH || SCH.code !== code) return;
      SCH.list = qs.docs.map((d) => Object.assign({ id: d.id }, d.data())).filter((x) => x.at).sort((a, b) => a.at - b.at);
      schedMirror(); schedShow();
    }, () => { if (SCH && SCH.code === code) { SCH.list = []; SCH.err = true; schedShow(); } });
  }
  function schedStop() { if (SCH && SCH.unsub) SCH.unsub(); SCH = null; }
  function schedMirror() {
    const c = schCls(); if (!c || !schCanEdit(SCH.code) || !SCH.list) return;
    const now = Date.now();
    if (!SCH.list.length && c.next && c.next + (c.dur || 60) * 60000 > now && !SCH.migrated) {
      SCH.migrated = true;
      FB.db.collection('am_classes').doc(SCH.code).collection('sched').doc().set({ at: Math.round(c.next), dur: c.dur || 60, note: c.note || '', status: 'aktif', by: U.uid, upd: Date.now() }).catch(() => {});
      return;
    }
    const up = SCH.list.filter((x) => schEnd(x) > now);
    const nx = up.find((x) => x.status !== 'batal'), bt = up.find((x) => x.status === 'batal');
    const want = { next: nx ? nx.at : 0, dur: nx ? nx.dur || 60 : c.dur || 60, note: nx ? nx.note || '' : '', batal: bt ? bt.at : 0 };
    if (want.next !== (c.next || 0) || want.dur !== (c.dur || 60) || want.note !== (c.note || '') || want.batal !== (c.batal || 0)) {
      Object.assign(c, want);
      FB.db.collection('am_classes').doc(SCH.code).update(want).then(() => { GU.classes = null; }).catch(() => {});
    }
  }
  const dtLocal = (t) => t ? new Date(t - new Date(t).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
  function schedBody() {
    if (!SCH) return '';
    const code = SCH.code, ed = schCanEdit(code), c = schCls() || {};
    if (SCH.list === null) return '<h2>Jadual kelas</h2><span class="mut sm">Memuat jadual…</span>';
    const now = Date.now(), up = SCH.list.filter((x) => schEnd(x) > now), past = SCH.list.filter((x) => schEnd(x) <= now).slice(-3).reverse();
    const row = (x, old) => {
      const bt = x.status === 'batal', live = !bt && x.at <= now && schEnd(x) > now;
      return `<div class="sch ${bt ? 'batal' : ''} ${old ? 'old' : ''}"><div class="row sp" style="gap:6px;align-items:flex-start"><div style="flex:1;min-width:0"><b style="font-size:14px">${esc(fmtWhen(x.at))}</b><div class="mut sm">${x.dur || 60} minit${x.note ? ' · ' + esc(x.note) : ''}</div></div>${bt ? '<span class="tag" style="background:#FEE4E2;color:#B42318">Dibatalkan</span>' : live ? '<span class="tag t4">Sekarang</span>' : old ? '<span class="tag t0">Selesai</span>' : `<span class="tag t3">${esc(untilTxt(x.at))}</span>`}</div>
        ${ed && !old ? `<div class="row" style="gap:12px;flex-wrap:wrap"><button class="lnk" style="padding:0" data-act="schEdit" data-v="${esc(x.id)}">Edit</button><button class="lnk" style="padding:0;color:${bt ? 'var(--ok)' : '#B54708'}" data-act="schCancel" data-v="${esc(x.id)}">${bt ? 'Aktifkan semula' : 'Batalkan'}</button><button class="lnk" style="padding:0;color:#B42318" data-act="schDel" data-v="${esc(x.id)}">Padam</button></div>` : ''}
        ${!ed && !bt && !old && x.at > now ? `<a class="lnk" style="padding:0;text-align:left" href="${esc(calLink({ name: c.name, meet: c.meet, next: x.at, dur: x.dur, note: x.note }, code))}" target="_blank" rel="noopener">Tambah ke kalendar (peringatan)</a>` : ''}</div>`;
    };
    const e = SCH.edit && SCH.edit !== 'new' ? SCH.list.find((x) => x.id === SCH.edit) : null;
    const form = SCH.edit ? `<div class="schform"><b style="font-size:14px">${e ? 'Edit sesi kelas' : 'Tambah sesi kelas'}</b>
      <label class="f">Tarikh dan masa<input class="inp" type="datetime-local" id="schAt" value="${e ? dtLocal(e.at) : ''}"></label>
      <div class="grid2"><label class="f">Tempoh<select class="inp" id="schDur">${[30, 45, 60, 90, 120].map((m) => `<option value="${m}" ${((e && e.dur) || 60) === m ? 'selected' : ''}>${m} minit</option>`).join('')}</select></label>
      ${e ? '<span></span>' : `<label class="f">Ulang setiap minggu<select class="inp" id="schRep">${[1, 2, 4, 6, 8, 10, 12].map((n) => `<option value="${n}">${n === 1 ? 'Sekali sahaja' : n + ' minggu'}</option>`).join('')}</select></label>`}</div>
      <label class="f">Topik<input class="inp" id="schNote" maxlength="120" placeholder="Contoh: Bab 2 Fungsi Kuadratik" value="${esc((e && e.note) || '')}"></label>
      <div class="grid2"><button class="btn o" data-act="schClose">Batal</button><button class="btn" data-act="schSave">Simpan</button></div></div>` : '';
    return `<div class="row sp"><h2>Jadual kelas</h2>${ed && !SCH.edit ? '<button class="lnk" style="padding:0" data-act="schNew">+ Tambah sesi</button>' : ''}</div>
      ${form}
      ${up.length ? up.map((x) => row(x, false)).join('') : `<span class="mut sm">${ed ? 'Belum ada sesi akan datang. Tekan + Tambah sesi.' : 'Belum ada kelas dijadualkan.'}</span>`}
      ${ed && past.length ? `<details><summary class="mut sm" style="cursor:pointer">Sesi lepas (${past.length})</summary>${past.map((x) => row(x, true)).join('')}</details>` : ''}
      ${SCH.err ? '<span class="sm" style="color:#B42318">Jadual tidak dapat dimuat. Tampal peraturan Firestore terkini.</span>' : ''}`;
  }
  const schedCardFull = (code) => { schedWatch(code); return `<div class="card schcard" id="schCard" style="gap:8px">${schedBody()}</div>`; };
  function schedShow() { const el = document.getElementById('schCard'); if (el) el.innerHTML = schedBody(); }
  function schRef() { return FB.db.collection('am_classes').doc(SCH.code).collection('sched'); }
  function schedCard(c, code, T) {
    if (!c.next) return T ? '' : '';
    const past = c.next + (c.dur || 60) * 60000 < Date.now();
    if (past) return '';
    return `<div class="card" style="gap:6px;border-color:#8FA0EC"><span class="k mut" style="font-size:12px;font-weight:700;letter-spacing:.06em">KELAS SETERUSNYA</span><b style="font-size:15px">${esc(fmtWhen(c.next))}</b><span class="mut sm">${esc(untilTxt(c.next))} · ${c.dur || 60} minit${c.note ? ' · ' + esc(c.note) : ''}</span>${T ? '' : `<a class="btn o" href="${esc(calLink(c, code))}" target="_blank" rel="noopener">Tambah ke kalendar (peringatan)</a>`}</div>`;
  }
  const PENS = [['#101828', 'Hitam'], ['#2F48C4', 'Biru'], ['#D92D20', 'Merah'], ['#0B6B43', 'Hijau']];
  let BD = null, MYCLS = null, myClsUnsub = null;
  const htmlText = (h) => String(h).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<sub>(.*?)<\/sub>/g, '_$1').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  function boardClose() {
    wakeOff(); if (!BD) return; try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} BD.unsubC && BD.unsubC(); BD.unsubS && BD.unsubS(); BD.unsubP && BD.unsubP(); BD.unsubM && BD.unsubM(); BD.unsubCh && BD.unsubCh(); BD.unsubVo && BD.unsubVo(); BD.unsubK && BD.unsubK(); BD.unsubMine && BD.unsubMine(); if (BD.spObj && BD.spObj.sp && BD.spObj.sp.sharing && !isMurid()) kerjaStop(); clearInterval(BD.hb); vcLeave(true);
    if (BD.presOn) FB.db.collection('am_classes').doc(BD.code).collection('presence').doc(U.uid).delete().catch(() => {});
    BD = null;
  }
  let wakeLk = null;
  function wakeOn() { try { if (!wakeLk && navigator.wakeLock) navigator.wakeLock.request('screen').then((l) => { wakeLk = l; l.addEventListener('release', () => { wakeLk = null; }); }).catch(() => {}); } catch (e) {} }
  function wakeOff() { try { if (wakeLk) wakeLk.release(); } catch (e) {} wakeLk = null; }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && BD && BD.solo) wakeOn(); });
  function presenceStop() {
    if (!BD || !BD.presOn) return; BD.presOn = false; clearInterval(BD.hb); BD.unsubP && BD.unsubP(); BD.unsubM && BD.unsubM(); BD.unsubP = BD.unsubM = null;
  }
  function presenceStart() {
    if (!BD || BD.presOn || !BD.cls) return; BD.presOn = true;
    const ref = FB.db.collection('am_classes').doc(BD.code).collection('presence').doc(U.uid);
    const role = BD.cls.teacher === U.uid ? 'guru' : ADMIN && P.classCode !== BD.code ? 'admin' : 'murid';
    const beat = () => ref.set({ name: String(P.name || 'Pengguna').slice(0, 60), role, at: firebase.firestore.FieldValue.serverTimestamp() }).catch(() => {});
    beat(); BD.hb = setInterval(beat, 30000);
    if (canWatch()) BD.unsubM = FB.db.collection('am_classes').doc(BD.code).collection('members').onSnapshot((qs) => { if (!BD) return; BD.mem = qs.docs.map((x) => Object.assign({ id: x.id }, x.data())); showPresence(); }, () => {});
    if (canWatch()) BD.unsubP = FB.db.collection('am_classes').doc(BD.code).collection('presence').onSnapshot((qs) => { if (!BD) return; BD.pres = qs.docs.map((x) => Object.assign({ id: x.id }, x.data())); showPresence(); }, () => {});
  }
  function showPresence() {
    const el = document.getElementById('bdPres'); if (!el || !BD) return;
    const now = Date.now(), on = {};
    (BD.pres || []).forEach((x) => { const t = x.at && x.at.toMillis ? x.at.toMillis() : now; if (now - t < 90000) on[x.id] = x; });
    const staff = Object.values(on).filter((x) => x.role !== 'murid');
    const mem = (BD.mem || []).map((m) => ({ id: m.id, name: m.name || 'Murid', here: !!on[m.id] }));
    Object.values(on).forEach((x) => { if (x.role === 'murid' && !mem.find((m) => m.id === x.id)) mem.push({ id: x.id, name: x.name, here: true }); });
    mem.sort((a, b) => (b.here - a.here) || a.name.localeCompare(b.name));
    const nHere = mem.filter((m) => m.here).length;
    const dot = (ok) => `<span aria-hidden="true" style="flex:none;width:12px;height:12px;border-radius:99px;background:${ok ? '#12B76A' : '#D92D20'};box-shadow:0 0 0 3px ${ok ? '#D1FADF' : '#FEE4E2'}"></span>`;
    el.innerHTML = `<div class="row sp"><b style="font-size:14px">Kehadiran</b><span class="tag ${nHere ? 't4' : 't0'}">${nHere} / ${mem.length} hadir</span></div>
      ${staff.length ? `<div class="row" style="flex-wrap:wrap;gap:6px">${staff.map((x) => `<span class="tag ${x.role === 'guru' ? 't3' : 't1'}">${esc(x.name)} · ${x.role}</span>`).join('')}</div>` : ''}
      <div style="display:flex;flex-direction:column;gap:2px">${mem.map((m) => `<div class="row" style="padding:7px 0;border-top:1px solid #EEF0F5">${dot(m.here)}<span style="flex:1;font-size:14px;font-weight:600">${esc(m.name)}</span><span class="sm" style="font-weight:700;color:${m.here ? '#027A48' : '#B42318'}">${m.here ? 'Hadir' : 'Belum hadir'}</span></div>`).join('') || '<span class="mut sm">Belum ada murid dalam kelas ini.</span>'}</div>
      <div class="row mut sm" style="gap:14px;padding-top:4px">${dot(true)}<span>Online dan hadir</span>${dot(false)}<span>Belum hadir / tidak hadir</span></div>`;
  }


  /* ---------------- Suara kelas: WebRTC terus antara peranti, isyarat melalui Firestore ---------------- */
  const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }].concat((window.AM_CONFIG && window.AM_CONFIG.turn) || []);
  const VMAX = 8;
  let VC = null, actx = null;
  const vFresh = (v) => { const t = v.at && v.at.toMillis ? v.at.toMillis() : Date.now(); return Date.now() - t < 65000; };
  const vList = () => ((BD && BD.voice) || []).filter((v) => v.sess && vFresh(v));
  function vcBox() { let b = document.getElementById('rtcAudio'); if (!b) { b = document.createElement('div'); b.id = 'rtcAudio'; b.style.display = 'none'; document.body.appendChild(b); } return b; }
  function vcAnalyser(stream) {
    try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume().catch(() => {}); const an = actx.createAnalyser(); an.fftSize = 256; actx.createMediaStreamSource(stream).connect(an); const buf = new Uint8Array(an.fftSize); return () => { an.getByteTimeDomainData(buf); let m = 0; for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i] - 128)); return m; }; } catch (e) { return null; }
  }
  const vRef = () => FB.db.collection('am_classes').doc(VC.code);
  function vcSend(to, ts, k, d) { if (!VC) return; vRef().collection('sig').doc().set({ from: U.uid, to, fs: VC.sess, ts, k, d: JSON.stringify(d), at: Date.now(), n: VC.n++ }).catch(() => {}); }
  function vcClosePeer(id) { const p = VC && VC.peers[id]; if (!p) return; try { p.pc.close(); } catch (e) {} if (p.audio) p.audio.remove(); delete VC.peers[id]; }
  function vcFlush(p) { const q = p.q.splice(0); q.forEach((c) => p.pc.addIceCandidate(c).catch(() => {})); }
  function vcPeer(id, rs, offer) {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    const p = VC.peers[id] = { pc, rs, q: (VC.early[id + rs] || []), state: 'menyambung' }; delete VC.early[id + rs];
    VC.stream.getTracks().forEach((t) => pc.addTrack(t, VC.stream));
    pc.onicecandidate = (e) => { if (e.candidate) vcSend(id, rs, 'ice', e.candidate.toJSON()); };
    pc.ontrack = (e) => {
      let a = p.audio; if (!a) { a = p.audio = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); vcBox().appendChild(a); }
      a.srcObject = e.streams[0] || new MediaStream([e.track]); a.play().catch(() => { if (VC) { VC.needTap = true; voiceShow(); } });
      p.lvl = vcAnalyser(a.srcObject);
    };
    pc.onconnectionstatechange = () => {
      const st = pc.connectionState; p.state = st === 'connected' ? 'ok' : st === 'failed' ? 'gagal' : st === 'disconnected' ? 'terputus' : 'menyambung';
      if (st === 'failed' && offer && !p.retried) { p.retried = true; pc.createOffer({ iceRestart: true }).then((o) => pc.setLocalDescription(o)).then(() => vcSend(id, rs, 'offer', { type: pc.localDescription.type, sdp: pc.localDescription.sdp })).catch(() => {}); }
      voiceShow();
    };
    if (offer) pc.createOffer().then((o) => pc.setLocalDescription(o)).then(() => vcSend(id, rs, 'offer', { type: pc.localDescription.type, sdp: pc.localDescription.sdp })).catch(() => {});
    return p;
  }
  async function vcSignal(x) {
    if (!VC || x.ts !== VC.sess) return;
    const id = x.from; let p = VC.peers[id]; let d; try { d = JSON.parse(x.d); } catch (e) { return; }
    try {
      if (x.k === 'offer') {
        if (p && p.rs !== x.fs) { vcClosePeer(id); p = null; }
        if (!p) p = vcPeer(id, x.fs, false);
        await p.pc.setRemoteDescription(d); const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a);
        vcSend(id, x.fs, 'answer', { type: a.type, sdp: a.sdp }); vcFlush(p);
      } else if (x.k === 'answer') { if (!p || p.rs !== x.fs) return; await p.pc.setRemoteDescription(d); vcFlush(p); }
      else if (x.k === 'ice') {
        if (!p || p.rs !== x.fs) { (VC.early[id + x.fs] = VC.early[id + x.fs] || []).push(d); return; }
        if (p.pc.remoteDescription) await p.pc.addIceCandidate(d); else p.q.push(d);
      }
    } catch (e) {}
    voiceShow();
  }
  function vcSync() {
    if (!VC) return;
    const others = vList().filter((v) => v.id !== U.uid);
    Object.keys(VC.peers).forEach((id) => { const o = others.find((v) => v.id === id); if (!o || o.sess !== VC.peers[id].rs) vcClosePeer(id); });
    others.slice(0, VMAX - 1).forEach((v) => { if (!VC.peers[v.id] && U.uid < v.id) vcPeer(v.id, v.sess, true); });
  }
  function vcMe() { return { name: String(P.name || 'Pengguna').slice(0, 60), role: VC.role, sess: VC.sess, mute: VC.mute, at: firebase.firestore.FieldValue.serverTimestamp() }; }
  async function vcJoin() {
    if (VC || !BD || !BD.cls) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.RTCPeerConnection) { toast('Pelayar ini tidak menyokong suara. Guna Chrome, Safari atau Edge terkini.'); return; }
    if (vList().filter((v) => v.id !== U.uid).length >= VMAX) { toast('Suara kelas penuh (maksimum ' + VMAX + ' orang).'); return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }); } catch (e) { toast('Mikrofon tidak dibenarkan. Benarkan akses mikrofon untuk laman ini dalam tetapan pelayar.'); return; }
    if (!BD || VC) { stream.getTracks().forEach((t) => t.stop()); return; }
    const code = BD.code, T = isTeach();
    VC = { code, sess: Math.random().toString(36).slice(2, 12), stream, mute: !T, peers: {}, early: {}, seen: {}, n: 0, chain: Promise.resolve(), role: T ? 'guru' : ADMIN && P.classCode !== code ? 'admin' : 'murid', muteAt: (BD.cls && BD.cls.muteAt) || 0 };
    stream.getAudioTracks().forEach((t) => { t.enabled = !VC.mute; });
    VC.myLvl = vcAnalyser(stream);
    try { await vRef().collection('voice').doc(U.uid).set(vcMe()); } catch (e) { toast('Tidak dapat menyertai suara. Tampal peraturan Firestore terkini.'); vcLeave(); return; }
    if (!VC) return;
    VC.hb = setInterval(() => { if (VC) vRef().collection('voice').doc(U.uid).set(vcMe()).catch(() => {}); }, 20000);
    VC.unsubS = vRef().collection('sig').where('to', '==', U.uid).onSnapshot((qs) => {
      if (!VC) return;
      const fresh = qs.docs.filter((d) => !VC.seen[d.id]).map((d) => { VC.seen[d.id] = 1; d.ref.delete().catch(() => {}); return d.data(); }).sort((a, b) => (a.at - b.at) || (a.n - b.n));
      fresh.forEach((x) => { VC.chain = VC.chain.then(() => vcSignal(x)); });
    }, () => {});
    VC.meter = setInterval(vcMeter, 250);
    vcSync(); render();
    toast(VC.mute ? 'Anda dalam suara kelas. Mikrofon dibisukan; tekan Buka mikrofon untuk bercakap.' : 'Anda dalam suara kelas.');
  }
  function vcLeave(quiet) {
    if (!VC) return; const v = VC; VC = null;
    clearInterval(v.hb); clearInterval(v.meter); v.unsubS && v.unsubS();
    Object.keys(v.peers).forEach((id) => { try { v.peers[id].pc.close(); } catch (e) {} if (v.peers[id].audio) v.peers[id].audio.remove(); });
    v.stream.getTracks().forEach((t) => t.stop());
    const ref = FB.db.collection('am_classes').doc(v.code);
    ref.collection('voice').doc(U.uid).delete().catch(() => {});
    ref.collection('sig').where('from', '==', U.uid).get().then((qs) => qs.docs.forEach((d) => d.ref.delete().catch(() => {}))).catch(() => {});
    if (!quiet) render();
  }
  function vcSetMute(m) {
    if (!VC) return; VC.mute = m; VC.stream.getAudioTracks().forEach((t) => { t.enabled = !m; });
    vRef().collection('voice').doc(U.uid).set(vcMe()).catch(() => {}); voiceShow();
  }
  function vcMeter() {
    if (!VC) return;
    document.querySelectorAll('[data-vid]').forEach((el) => {
      const id = el.dataset.vid; let lv = 0;
      if (id === U.uid) lv = !VC.mute && VC.myLvl ? VC.myLvl() : 0; else { const p = VC.peers[id]; lv = p && p.lvl ? p.lvl() : 0; }
      el.classList.toggle('talk', lv > 10);
    });
  }
  function voiceCard() {
    const c = BD.cls, T = isTeach(), list = vList(), on = !!(VC && VC.code === BD.code);
    const canJoin = c.live || T;
    const st = (v) => { if (v.id === U.uid) return on ? (VC.mute ? 'bisu' : 'mikrofon dibuka') : ''; const p = VC && VC.peers[v.id]; const m = v.mute ? 'bisu' : 'mikrofon dibuka'; if (!on) return m; if (!p) return 'menyambung…'; return p.state === 'ok' ? m : p.state === 'gagal' ? '<span style="color:#B42318">gagal bersambung</span>' : p.state === 'terputus' ? 'terputus…' : 'menyambung…'; };
    const fail = on && Object.values(VC.peers).some((p) => p.state === 'gagal');
    return `<div class="row sp"><b style="font-size:14px">Suara kelas</b><span class="tag ${list.length ? 't4' : 't0'}">${list.length} dalam suara</span></div>
      ${on ? `<div class="grid2"><button class="btn ${VC.mute ? 'g' : 'o'}" style="font-size:13px;padding:10px" data-act="vcMute">${VC.mute ? 'Buka mikrofon' : 'Bisukan saya'}</button><button class="btn o" style="font-size:13px;padding:10px;border-color:#B42318;color:#B42318" data-act="vcLeave">Keluar suara</button></div>
        ${VC.needTap ? '<button class="btn" data-act="vcTap">Ketik untuk dengar suara</button>' : ''}
        ${T ? '<button class="lnk" style="padding:0;align-self:flex-start" data-act="vcMuteAll">Bisukan semua murid</button>' : ''}`
      : canJoin ? '<button class="btn g" data-act="vcJoin">Sertai suara (mikrofon)</button>' : '<span class="mut sm">Suara dibuka apabila guru memulakan kelas maya.</span>'}
      ${list.length ? `<div style="display:flex;flex-direction:column">${list.map((v) => `<div class="row vrow" style="padding:6px 0;border-top:1px solid #EEF0F5"><span class="vdot ${v.mute ? 'off' : ''}" data-vid="${esc(v.id)}"></span><span style="flex:1;font-size:14px;font-weight:600">${esc(v.id === U.uid ? 'Anda' : v.name)}${v.role !== 'murid' ? ` <span class="tag ${v.role === 'guru' ? 't3' : 't1'}" style="padding:1px 6px;font-size:10px">${v.role}</span>` : ''}</span><span class="mut sm">${st(v)}</span></div>`).join('')}</div>` : '<span class="mut sm">Belum ada sesiapa dalam suara.</span>'}
      ${fail ? '<span class="sm" style="color:#B42318">Rangkaian sesetengah peranti menyekat sambungan suara terus. Cuba tukar ke WiFi atau data telefon lain.</span>' : ''}
      ${!on && canJoin ? '<span class="mut sm">Guna fon kepala untuk elak bunyi bergema. Murid masuk dalam keadaan bisu.</span>' : ''}`;
  }
  function voiceShow() {
    const el = document.getElementById('bdVoice'); if (el && BD && BD.cls) el.innerHTML = voiceCard();
    const mb = document.getElementById('bdMicBtn'); if (mb && VC) { mb.textContent = VC.mute ? 'Buka mik' : 'Bisu'; mb.className = 'btn ' + (VC.mute ? 'g' : 'o'); }
  }
  window.addEventListener('pagehide', () => { if (VC) vcLeave(true); });
  function boardOpen(code) {
    if (BD && BD.code === code) return;
    boardClose();
    BD = { code, cls: null, strokes: {}, page: 1, color: PENS[0][0], w: 4, erase: false, picker: false, err: '' };
    const ref = FB.db.collection('am_classes').doc(code);
    BD.unsubC = ref.onSnapshot((snap) => {
      if (!BD || BD.code !== code) return;
      if (!snap.exists) { BD.err = 'Kelas tidak dijumpai.'; render(); return; }
      const prev = BD.cls; BD.cls = snap.data(); BD.page = BD.cls.page || 1; strokeSub(); BD.kerjaSub && BD.kerjaSub();
      if (VC && VC.code === code && VC.role === 'murid') {
        if (!BD.cls.live) { vcLeave(true); toast('Kelas maya tamat. Suara ditutup.'); }
        else if ((BD.cls.muteAt || 0) > VC.muteAt) { VC.muteAt = BD.cls.muteAt; if (!VC.mute) { vcSetMute(true); toast('Guru membisukan semua murid.'); } }
      }
      const teach = BD.cls.teacher === U.uid;
      if (!prev || prev.page !== BD.cls.page || prev.q !== BD.cls.q || prev.live !== BD.cls.live || prev.name !== BD.cls.name || prev.meet !== BD.cls.meet || prev.next !== BD.cls.next || prev.note !== BD.cls.note || prev.dur !== BD.cls.dur) render(); else drawBoard();
    }, () => { if (BD) { BD.err = 'Anda tidak mempunyai akses ke papan kelas ini.'; render(); } });
    BD.kerja = []; BD.mine = null; const kq = (BD.isT = null, ref.collection('kerja'));
    BD.unsubMine = ref.collection('kerja').doc(U.uid).onSnapshot((d) => { if (!BD || BD.code !== code) return; BD.mine = d.exists ? d.data() : null; if (BD.mine && BD.cls && isMurid()) { spObjFor(BD.cls); kerjaApply(BD.mine); } }, () => {});
    BD.unsubK = null; BD.kerjaSub = () => { if (BD.unsubK) return; const staff = (BD.cls && BD.cls.teacher === U.uid) || ADMIN; BD.unsubK = (staff ? kq : kq.where('role', '==', 'guru')).onSnapshot((qs) => { if (!BD || BD.code !== code) return; BD.kerja = qs.docs.map((d) => Object.assign({ id: d.id }, d.data())); kerjaShow(); }, () => {}); }; if (BD.cls) BD.kerjaSub();
    BD.voice = []; BD.unsubVo = ref.collection('voice').onSnapshot((qs) => { if (!BD || BD.code !== code) return; BD.voice = qs.docs.map((d) => Object.assign({ id: d.id }, d.data())); vcSync(); voiceShow(); }, () => {});
    BD.chat = []; BD.unsubCh = ref.collection('chat').orderBy('t', 'desc').limit(150).onSnapshot((qs) => {
      if (!BD || BD.code !== code) return;
      BD.chat = qs.docs.map((d) => { const x = d.data(); return { id: d.id, uid: x.uid, name: x.name, role: x.role, text: x.text, t: x.t && x.t.toMillis ? x.t.toMillis() : Date.now() }; }).reverse();
      chatShow();
    }, () => {});
  }
  const boardOn = () => BD && BD.cls && (BD.cls.live || BD.cls.teacher === U.uid || ADMIN);
  function strokeSub() {
    if (!BD || !BD.cls) return; const code = BD.code;
    if (boardOn() && !BD.unsubS) {
      BD.unsubS = FB.db.collection('am_classes').doc(code).collection('strokes').onSnapshot((qs) => {
        if (!BD || BD.code !== code) return;
        const m = {}; qs.docs.forEach((d) => { m[d.id] = d.data(); });
        Object.keys(BD.strokes).forEach((k) => { if (BD.strokes[k]._pend && !m[k]) m[k] = BD.strokes[k]; });
        BD.strokes = m; drawBoard();
      }, () => { if (!BD) return; BD.unsubS = null; if (!boardOn()) return; BD.err = 'Papan tidak dapat dimuat. Pastikan anda ahli kelas ini.'; render(); });
    } else if (!boardOn() && BD.unsubS) { BD.unsubS(); BD.unsubS = null; BD.strokes = {}; }
  }
  const isTeach = () => BD && BD.cls && BD.cls.teacher === U.uid;
  const canWatch = () => BD && BD.cls && (BD.cls.teacher === U.uid || ADMIN);
  const chatSeenK = (code) => 'am.chatSeen.' + code;
  const chatUnread = () => { if (!BD || !BD.chat) return 0; let seen = 0; try { seen = +localStorage.getItem(chatSeenK(BD.code)) || 0; } catch (e) {} return BD.chat.filter((m) => m.t > seen && m.uid !== U.uid).length; };
  const chatMarkSeen = () => { if (!BD || !BD.chat || !BD.chat.length) return; try { localStorage.setItem(chatSeenK(BD.code), String(BD.chat[BD.chat.length - 1].t)); } catch (e) {} };
  const hhmm = (t) => { const d = new Date(t), td = new Date(); const tm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); return d.toDateString() === td.toDateString() ? tm : d.getDate() + '/' + (d.getMonth() + 1) + ' ' + tm; };
  function chatShow() {
    if (!BD) return;
    const btn = document.getElementById('bdChatBtn');
    if (BD.chatOpen) chatMarkSeen();
    if (btn) { const n = chatUnread(); btn.innerHTML = BD.chatOpen ? 'Tutup chat' : 'Chat kelas' + (n ? ` <span class="chat-badge">${n > 99 ? '99+' : n}</span>` : ''); }
    const el = document.getElementById('bdChatList'); if (!el) return;
    const mod = isTeach() || ADMIN;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    el.innerHTML = BD.chat.length ? BD.chat.map((m) => { const me = m.uid === U.uid; return `<div class="msg ${me ? 'me' : ''}"><div class="msg-h"><b>${esc(me ? 'Anda' : m.name || 'Pengguna')}</b>${m.role === 'guru' ? '<span class="tag t3" style="padding:1px 6px;font-size:10px">guru</span>' : m.role === 'admin' ? '<span class="tag t1" style="padding:1px 6px;font-size:10px">admin</span>' : ''}<span class="mut">${hhmm(m.t)}</span>${mod || me ? `<button class="msg-x" data-act="bdDelMsg" data-v="${esc(m.id)}" aria-label="Padam mesej">×</button>` : ''}</div><div class="msg-t">${esc(m.text)}</div></div>`; }).join('') : '<span class="mut sm center" style="padding:20px 0">Belum ada mesej. Tulis soalan atau komen anda di bawah.</span>';
    if (near || !BD.chatScrolled) { el.scrollTop = el.scrollHeight; BD.chatScrolled = true; }
  }
  const chatBox = () => BD.chatOpen ? `<div class="card chatbox" id="bdChatBox"><div class="row sp"><h2>Chat kelas</h2><button class="lnk" style="padding:0" data-act="bdChat">Tutup</button></div><div id="bdChatList" class="chat-list"></div><div class="row" style="gap:6px"><input class="inp" id="bdMsg" maxlength="500" placeholder="Tulis mesej…" autocomplete="off" enterkeyhint="send" style="flex:1"><button class="btn" style="width:auto;padding:10px 14px" data-act="bdSend">Hantar</button></div></div>` : '';
  let soloFitT = null;
  function soloFit() {
    if (!BD || !BD.solo || !BD.cls) return; const wrap = document.getElementById('bdWrap'); if (!wrap) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY, W = (wrap.parentElement.clientWidth || window.innerWidth) - 2, H = window.innerHeight - top - 10;
    if (W < 200 || H < 150) return;
    const ar = Math.round(Math.min(2.4, Math.max(0.6, W / H)) * 100) / 100;
    if (Math.abs(ar - boardAR()) < 0.02) return;
    BD.cls.ar = ar; const cv = document.getElementById('bd'); if (cv) cv.width = 0; drawBoard();
    FB.db.collection('am_classes').doc(BD.code).update({ ar }).catch(() => {});
  }
  let lastWide = qWide();
  window.addEventListener('resize', () => { const w = qWide(); if (w !== lastWide) { lastWide = w; if (BD && !BD.solo && route().r === 'papan') render(); } });
  window.addEventListener('resize', () => { if (BD && BD.solo) { clearTimeout(soloFitT); soloFitT = setTimeout(soloFit, 400); } });
  const soloLink = (code) => APPURL + '#/papan/' + code + '/tulis';
  V.papanSolo = (code) => {
    const c = BD.cls, pages = Math.max(c.page || 1, ...Object.values(BD.strokes).map((x) => x.p || 1));
    const sb = 'width:auto;padding:7px 11px;font-size:13px';
    return `<div class="solo">
      <div class="solo-bar">
        <a class="btn o" style="${sb}" href="#/papan/${esc(code)}" aria-label="Keluar mod papan">‹ Keluar</a>
        <span class="solo-nm" title="${c.live ? 'Kelas maya berlangsung' : 'Papan luar talian: murid tidak nampak papan'}"><span aria-hidden="true" style="display:inline-block;width:9px;height:9px;border-radius:99px;background:${c.live ? '#12B76A' : '#F79009'};margin-right:6px"></span>${esc(c.name || code)}${c.live ? '' : ' <span class="tag" style="background:#FFFAEB;color:#B54708;margin-left:6px;padding:1px 6px;font-size:10px">luar talian</span>'}</span>
        ${c.q && BD.qHide ? '<button class="btn o" style="width:auto;padding:7px 11px;font-size:13px" data-act="bdQHide">Soalan</button>' : ''}
        <span class="row" style="gap:6px">${PENS.map(([col, nm]) => `<button data-act="bdPen" data-v="${col}" aria-label="Pen ${nm}" aria-pressed="${!BD.erase && BD.color === col}" style="width:34px;height:34px;border-radius:99px;background:${col};border:${!BD.erase && BD.color === col ? '3px solid #FFB020' : '2px solid #fff'};box-shadow:0 0 0 1px var(--line)"></button>`).join('')}</span>
        <button class="btn o" style="${sb};${BD.w === 8 ? 'background:var(--pri2)' : ''}" data-act="bdWidth">${BD.w === 8 ? 'Tebal' : 'Nipis'}</button>
        <button class="btn o" style="${sb};${BD.erase ? 'background:var(--pri);color:#fff' : ''}" data-act="bdErase" aria-pressed="${BD.erase}">Pemadam</button>
        <button class="btn o" style="${sb}" data-act="bdUndo">Buat asal</button>
        <button class="btn o" style="${sb};border-color:#B42318;color:#B42318" data-act="bdClear">Kosongkan</button>
        <span class="row" style="gap:6px;margin-left:auto"><button class="btn o" style="${sb}" data-act="bdPage" data-v="-1" ${BD.page > 1 ? '' : 'disabled'} aria-label="Halaman sebelum">‹</button><b style="font-size:13px;white-space:nowrap">Hal ${BD.page} / ${pages}</b><button class="btn o" style="${sb}" data-act="bdPage" data-v="1" aria-label="Halaman seterusnya">›</button></span>
        <button class="btn o" style="${sb}" data-act="bdFs">Skrin penuh</button>
      </div>
      <div id="bdWrap" style="position:relative;background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;touch-action:none;margin:0 auto;width:100%"><canvas id="bd" style="display:block;width:100%;cursor:crosshair" aria-label="Papan putih kelas"></canvas>
        ${c.q && !BD.qHide ? `<div class="solo-q"><b style="color:var(--pri)">Soalan</b><button class="msg-x" data-act="bdQHide" aria-label="Sembunyikan soalan">×</button><div>${esc(c.q)}</div></div>` : ''}</div>
    </div>`;
  };
  const offTxt = (c) => (c.liveAt && !(c.next && c.next > ((c.liveAt.toMillis && c.liveAt.toMillis()) || 0))) ? 'Kelas maya telah ditamatkan' : 'Kelas maya belum bermula';
  function qWide() { return window.innerWidth >= 1000; }
  const isMurid = () => BD && !isTeach() && !(ADMIN && P.classCode !== BD.code);
  function spObjFor(c) {
    const q = c.q || '';
    if (!BD.spObj || BD.spObj.q !== q) { if (BD.spObj && BD.spObj.sp && BD.spObj.sp.sharing) kerjaStop(); BD.spObj = { q, sp: { s: [], h: 240, c: '#101828', er: false } }; if (BD.mine) kerjaApply(BD.mine); }
    return BD.spObj;
  }
  function classScratch(c, T, solo) {
    const M = isMurid();
    if (!(M ? c.live : (c.q && (c.live || T || ADMIN)))) return '';
    const o = spObjFor(c), share = T ? 'guru' : M ? 'murid' : null;
    return `<div style="margin:0 -4px">${scratchHTML(o, { q: c.q ? esc(c.q).replace(/\n/g, '<br>') : '', share, sync: M, solo, pad: M && !solo ? 'kelas' : null, push: share ? kerjaPush : null, stop: kerjaStop })}</div>`;
  }
  /* Penyegerakan ruang kira-kira murid antara peranti (peranti kedua sebagai papan tulis) */
  function kerjaApply(x) {
    if (!BD || !BD.cls || !BD.spObj || !x || x.dev === DEVID) return;
    if ((x.q || '') !== String(BD.cls.q || '').slice(0, 300)) return;
    const sp = BD.spObj.sp; if (sp.lastAt && x.at <= sp.lastAt) return;
    sp.lastAt = x.at; const pgChanged = spSetAll(sp, x.d); const sh0 = !!sp.sharing; sp.sharing = x.show !== false && !!x.show;
    const cv = document.getElementById('spc');
    if (cv && SPC === sp) { if (pgChanged || sh0 !== !!sp.sharing) render(); else if (cv._full) cv._full(); }
    else if (route().r === 'papan') render();
  }
  /* ---- Perkongsian ruang kira-kira dalam kelas maya ---- */
  function kerjaPush(sp) {
    if (!BD || !BD.cls) return; const d = spEncAll(sp);
    if (d.length > 800000) { toast('Kerja terlalu panjang untuk dikongsi. Kosongkan sebahagian.'); return; }
    const at = Date.now(); sp.lastAt = at;
    FB.db.collection('am_classes').doc(BD.code).collection('kerja').doc(U.uid).set({ name: String(P.name || 'Pengguna').slice(0, 60), role: isTeach() ? 'guru' : 'murid', q: String(BD.cls.q || '').slice(0, 300), d, h: PGH, at, show: !!sp.sharing, dev: DEVID }).catch(() => { if (sp.sharing) toast('Kerja tidak dapat dikongsi. Tampal peraturan Firestore terkini.'); });
  }
  function kerjaStop() {
    if (!BD) return; const ref = FB.db.collection('am_classes').doc(BD.code).collection('kerja').doc(U.uid);
    if (isMurid() && BD.spObj) { BD.spObj.sp.sharing = false; kerjaPush(BD.spObj.sp); if (padOn()) padPush(BD.spObj.sp); } else ref.delete().catch(() => {});
  }
  const agoTxt = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'baru sahaja' : m < 60 ? m + ' minit lalu' : Math.round(m / 60) + ' jam lalu'; };
  function kerjaBody() {
    if (!BD || !BD.cls) return ''; const T = isTeach() || ADMIN, L = (BD.kerja || []);
    if (T) {
      const ms = L.filter((x) => x.role === 'murid' && x.show !== false).sort((a, b) => b.at - a.at);
      return `<div class="row sp"><h2>Kerja murid</h2><span class="tag ${ms.length ? 't4' : 't0'}">${ms.length} dikongsi</span></div>
        ${ms.length ? ms.map((x) => `<div class="kj"><div class="row sp"><b style="font-size:14px">${esc(x.name)}</b><span class="mut sm">${agoTxt(x.at)}</span></div><div class="kj-prev" data-act="kvOpen" data-v="${esc(x.id)}" role="button" aria-label="Lihat kerja ${esc(x.name)}"><canvas data-kj="${esc(x.id)}" style="display:block;width:100%"></canvas></div><button class="lnk" style="padding:0;align-self:flex-start" data-act="kvOpen" data-v="${esc(x.id)}">Lihat besar</button></div>`).join('') + (isTeach() ? '<button class="lnk" style="padding:0;color:#B42318;align-self:flex-start" data-act="kjClear">Kosongkan senarai kerja murid</button>' : '') : '<span class="mut sm">Belum ada murid berkongsi kerja. Murid tekan "Tunjuk kepada guru" di ruang kira-kira mereka.</span>'}`;
    }
    const gx = L.find((x) => x.role === 'guru');
    if (!gx) return '';
    return `<div class="row sp"><h2>Cara kerja guru</h2><span class="tag t4">langsung</span></div><div class="kj-prev" style="max-height:none" data-act="kvOpen" data-v="${esc(gx.id)}" role="button" aria-label="Lihat cara kerja guru"><canvas data-kj="${esc(gx.id)}" style="display:block;width:100%"></canvas></div><button class="lnk" style="padding:0;align-self:flex-start" data-act="kvOpen" data-v="${esc(gx.id)}">Skrin penuh</button>`;
  }
  const soloCardM = (c, code) => isMurid() && c.live ? `<div class="card" style="gap:8px"><h2>Tulis di peranti kedua</h2><span class="mut sm">Log masuk akaun anda yang sama di tablet, kemudian buka pautan ini atau imbas kod QR. Tablet menjadi ruang kira-kira penuh skrin. Tulisan muncul di peranti ini, dan kepada guru jika anda tekan Tunjuk kepada guru.</span>
    ${BD.qr ? `<img alt="Kod QR pautan papan tulis murid" width="180" height="180" style="align-self:center;border-radius:8px" src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=8&data=${encodeURIComponent(soloLink(code))}">` : ''}
    <div class="grid2"><button class="btn o" style="font-size:13px;padding:10px" data-act="bdSoloCopy">Salin pautan</button><button class="btn o" style="font-size:13px;padding:10px" data-act="bdQr">${BD.qr ? 'Tutup kod QR' : 'Kod QR'}</button></div>
    <a class="lnk" style="padding:0" href="#/papan/${esc(code)}/tulis">Atau jadikan peranti ini papan tulis sahaja</a></div>` : '';
  function kerjaCard() { const b = kerjaBody(); return `<div class="card kjcard" id="kjCard" style="gap:8px;${b ? '' : 'display:none'}">${b}</div>`; }
  function kerjaShow() {
    const el = document.getElementById('kjCard'); if (el) { const b = kerjaBody(); el.innerHTML = b; el.style.display = b ? '' : 'none'; }
    document.querySelectorAll('canvas[data-kj]').forEach((cv) => { const x = (BD.kerja || []).find((y) => y.id === cv.dataset.kj); if (x) spView(cv, x.d, x.h); });
    const v = document.getElementById('kvCanvas'); if (v && BD.kv) { const x = (BD.kerja || []).find((y) => y.id === BD.kv); if (x) spView(v, x.d, Math.max(x.h, 600)); }
  }
  function kerjaViewer() {
    if (!BD || !BD.kv) return ''; const x = (BD.kerja || []).find((y) => y.id === BD.kv);
    if (!x) return '';
    return `<div class="kview" role="dialog" aria-label="Kerja ${esc(x.name)}"><div class="row sp" style="gap:8px"><div style="min-width:0"><b>${x.role === 'guru' ? 'Cara kerja guru' : esc(x.name)}</b><div class="mut sm">${agoTxt(x.at)} · dikemas kini secara langsung</div></div><button class="btn o" style="width:auto;padding:8px 14px" data-act="kvClose">Tutup</button></div>
      ${x.q ? `<div class="scr-q">${esc(x.q).replace(/\n/g, '<br>')}</div>` : ''}<div class="scr-wrap" style="flex:1;overflow-y:auto"><canvas id="kvCanvas" style="display:block;width:100%"></canvas></div></div>`;
  }
  function boardTools(pages) {
    const sb = 'width:auto;padding:8px 12px;font-size:13px';
    return `<div class="bd-tools" role="toolbar" aria-label="Alat papan putih">
      <span class="row" style="gap:6px">${PENS.map(([col, nm]) => `<button data-act="bdPen" data-v="${col}" aria-label="Pen ${nm}" aria-pressed="${!BD.erase && BD.color === col}" style="width:36px;height:36px;border-radius:99px;background:${col};border:${!BD.erase && BD.color === col ? '3px solid #FFB020' : '2px solid #fff'};box-shadow:0 0 0 1px var(--line)"></button>`).join('')}</span>
      <button class="btn o" style="${sb};${BD.w === 8 ? 'background:var(--pri2)' : ''}" data-act="bdWidth">${BD.w === 8 ? 'Tebal' : 'Nipis'}</button>
      <button class="btn o" style="${sb};${BD.erase ? 'background:var(--pri);color:#fff' : ''}" data-act="bdErase" aria-pressed="${BD.erase}">Pemadam</button>
      <button class="btn o" style="${sb}" data-act="bdUndo">Buat asal</button>
      <button class="btn o" style="${sb}" data-act="bdPick">Soalan</button>
      <button class="btn o" style="${sb};border-color:#B42318;color:#B42318" data-act="bdClear">Kosongkan halaman ${BD.page}</button>
      ${pages > 1 ? '<button class="lnk" style="color:#B42318;padding:0 4px" data-act="bdClearAll">Kosongkan semua halaman</button>' : ''}</div>`;
  }
  function qCard(c, T) {
    if (!c.q && !(T && BD.picker)) return '';
    return `<div class="card qcard" style="gap:8px">
      ${c.q ? `<div class="row sp"><b style="font-size:13px;color:var(--pri)">SOALAN</b>${T ? `<span class="row" style="gap:12px"><button class="lnk" data-act="bdPick" style="padding:0">${BD.picker ? 'Tutup' : 'Tukar soalan'}</button><button class="lnk" data-act="bdQClear" style="padding:0;color:#B42318">Buang</button></span>` : ''}</div><div class="q" style="white-space:pre-line;font-size:15px">${esc(c.q)}</div>` : ''}
      ${qWide() ? classScratch(c, T) : ''}
      ${T && BD.picker ? `<div style="display:flex;flex-direction:column;gap:8px;${c.q ? 'border-top:1px solid #EEF0F5;padding-top:8px' : ''}"><b style="font-size:14px">Papar soalan pada papan</b><select class="inp" id="bdCh">${CH.map((x) => `<option value="${CHK(x)}">T${x.form} Bab ${x.n} · ${esc(x.name)}</option>`).join('')}</select><div class="grid2"><button class="btn o" data-act="bdPick">Batal</button><button class="btn" data-act="bdQ">Papar soalan rawak</button></div></div>` : ''}</div>`;
  }
  V.papanSoloMurid = (code) => {
    const c = BD.cls;
    if (!c.live) return `<div class="wrap" style="padding-top:40px"><div class="offboard"><span class="offdot"></span><b style="font-size:17px">${offTxt(c)}</b><span class="mut sm">Papan tulis peranti kedua akan dibuka secara automatik apabila guru memulakan kelas maya.</span><a class="btn o" style="width:auto" href="#/papan/${esc(code)}">‹ Keluar</a></div></div>`;
    const o = spObjFor(c); o.sp.full = true;
    return classScratch(c, false, code);
  };
  V.papan = (code, mode) => {
    if (LOCAL || !FB) return `${top('Kelas maya', 'Papan kelas', '#/')}<div class="wrap"><span class="mut">Log masuk dengan Google untuk menyertai kelas maya.</span></div>` + nav('');
    boardOpen(code);
    const back = isTeach() ? '#/guru/' + code : ADMIN ? '#/admin' : '#/';
    if (BD.err) return `${top('Kelas maya', 'Papan kelas', back)}<div class="wrap"><span class="mut">${esc(BD.err)}</span></div>` + nav('');
    if (!BD.cls) return `${top('Kelas maya', 'Papan kelas', back)}<div class="spin"></div>` + nav('');
    BD.soloM = mode === 'tulis' && isMurid();
    if (BD.soloM) { presenceStop(); wakeOn(); return V.papanSoloMurid(code); }
    BD.solo = mode === 'tulis' && isTeach();
    if (BD.solo) { presenceStop(); wakeOn(); setTimeout(soloFit, 60); return V.papanSolo(code); }
    if (BD.spObj && BD.spObj.sp.full && !BD.spObj.sp.fullL) BD.spObj.sp.full = false;
    wakeOff(); presenceStart();
    const c = BD.cls, T = isTeach(), pages = Math.max(c.page || 1, ...Object.values(BD.strokes).map((x) => x.p || 1));
    const live = c.live ? '<span class="tag t4">● Berlangsung</span>' : '<span class="tag t0">Tidak berlangsung</span>';
    let h = `${BD.full ? '' : top('Kelas maya · ' + esc(code), esc(c.name || 'Kelas'), back)}
    <div class="wrap room ${BD.full ? 'full' : ''}" style="gap:10px"><div class="room-main">
      <div class="row sp">${live}<span class="row" style="gap:6px">${T ? `<button class="btn o" style="width:auto;padding:6px 10px;font-size:13px" data-act="bdPage" data-v="-1" ${BD.page > 1 ? '' : 'disabled'} aria-label="Halaman sebelum">‹</button>` : ''}<b style="font-size:13px">Halaman ${BD.page}${T ? ' / ' + pages : ''}</b>${T ? `<button class="btn o" style="width:auto;padding:6px 10px;font-size:13px" data-act="bdPage" data-v="1" aria-label="Halaman seterusnya">›</button>` : ''}</span></div>
      ${T || (ADMIN && c.live) ? (c.live ? `<button class="btn" style="background:#B42318" data-act="bdEnd">Tamat kelas maya</button>` : T ? `<button class="btn g" data-act="bdStart">Mula kelas maya</button>` : '') : ''}
      ${c.live ? '' : T || ADMIN ? `<div class="tip" style="padding:10px 12px;background:#FFFAEB;border-color:#FEC84B"><span style="font-size:13px"><b>Papan luar talian.</b> ${T ? 'Murid tidak nampak papan ini sehingga anda tekan Mula kelas maya. Anda boleh sediakan tulisan dahulu.' : 'Murid tidak nampak papan ini kerana kelas maya tidak berlangsung.'}</span></div>` : ''}
      <div class="row sp" style="gap:8px">${T ? `<span class="mut sm">${BD.penOnly ? 'Mod pen: sentuhan jari diabaikan' : 'Tulis dengan jari atau pen stylus'}</span>` : '<span></span>'}<span class="row" style="gap:6px">${VC && VC.code === code ? `<button class="btn ${VC.mute ? 'g' : 'o'}" id="bdMicBtn" style="width:auto;padding:6px 12px;font-size:13px" data-act="vcMute">${VC.mute ? 'Buka mik' : 'Bisu'}</button>` : ''}<button class="btn ${BD.chatOpen ? 'o' : ''}" id="bdChatBtn" style="width:auto;padding:6px 12px;font-size:13px" data-act="bdChat">Chat kelas</button>${boardOn() ? `<button class="btn o" style="width:auto;padding:6px 12px;font-size:13px" data-act="bdFull">${BD.full ? 'Keluar skrin penuh' : 'Skrin penuh'}</button>` : ''}</span></div>
      ${qWide() ? '' : qCard(c, T)}
      ${boardOn() ? `<div id="bdWrap" style="position:relative;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;touch-action:${T ? 'none' : 'auto'}"><canvas id="bd" style="display:block;width:100%;cursor:${T ? 'crosshair' : 'default'}" aria-label="Papan putih kelas"></canvas></div>` : `<div class="offboard"><span class="offdot"></span><b style="font-size:17px">${offTxt(c)}</b><span class="mut sm">Papan putih luar talian. Ia akan dibuka secara automatik apabila guru memulakan kelas maya; tidak perlu muat semula halaman.</span></div>`}${T && boardOn() ? boardTools(pages) : ''}</div>${qWide() ? '' : classScratch(c, T) + (T || ADMIN ? '' : kerjaCard())}<div class="room-side">${qWide() ? qCard(c, T) + (T || ADMIN ? '' : kerjaCard()) : ''}${T || ADMIN ? kerjaCard() : ''}${chatBox()}<div class="side-extra">
      ${soloCardM(c, code)}
      ${schedCardFull(code)}
      ${T ? `<div class="card" style="gap:8px"><button class="row sp" data-act="bdSet" aria-expanded="${!!BD.setOpen}" style="border:0;background:none;padding:0;width:100%;text-align:left"><h2>Tetapan kelas</h2><span class="lnk" style="padding:0">${BD.setOpen ? 'Tutup' : 'Buka'}</span></button>
        ${BD.setOpen ? `<label class="f">Pautan Google Meet<input class="inp" id="bdMeet" inputmode="url" placeholder="https://meet.google.com/abc-defg-hij" value="${esc(c.meet || '')}"></label>
          <a class="lnk" style="text-align:left;padding:0" href="https://meet.google.com/new" target="_blank" rel="noopener">Cipta mesyuarat Google Meet baharu, kemudian salin pautannya ke atas</a>
          <button class="btn" data-act="bdSaveSet">Simpan tetapan</button>` : '<span class="mut sm">Pautan Google Meet kelas.</span>'}
        <button class="btn o" data-act="bdInvite">Jemput murid (WhatsApp / kongsi)</button></div>
      <div class="card" style="gap:8px"><h2>Papan tulis di peranti kedua</h2><span class="mut sm">Log masuk akaun guru yang sama di tablet, kemudian buka pautan ini (atau imbas kod QR). Tablet akan jadi papan tulis sahaja. Peranti ini kekal untuk Google Meet, soalan dan kehadiran.</span>
        ${BD.qr ? `<img alt="Kod QR pautan papan tulis" width="180" height="180" style="align-self:center;border-radius:8px" src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=8&data=${encodeURIComponent(soloLink(code))}">` : ''}
        <div class="grid2"><button class="btn o" style="font-size:13px;padding:10px" data-act="bdSoloCopy">Salin pautan</button><button class="btn o" style="font-size:13px;padding:10px" data-act="bdQr">${BD.qr ? 'Tutup kod QR' : 'Kod QR'}</button></div>
        <a class="lnk" style="padding:0" href="#/papan/${esc(code)}/tulis">Atau jadikan peranti ini papan tulis sahaja</a></div>` : ''}
      ${c.meet ? `<a class="btn g" href="${esc(c.meet)}" target="_blank" rel="noopener">${T ? 'Buka Google Meet' : c.live ? 'Sertai video (Google Meet)' : 'Buka Google Meet kelas'}</a>` : ''}</div>`;
    if (!T && (ADMIN || c.live)) h += `<span class="mut sm center">${ADMIN ? 'Mod pantau admin: anda melihat papan tanpa mengganggu kelas.' : 'Anda sedang melihat papan guru secara langsung.'}</span>`;

    h += `<div class="card voicecard" id="bdVoice" style="gap:8px">${voiceCard()}</div>`;
    if (canWatch()) h += '<div class="card" id="bdPres" style="gap:8px"><span class="mut sm">Memuat senarai kehadiran…</span></div>';
    return h + '</div></div>' + (BD.full ? '' : nav(ADMIN && !T ? 'akaun' : ''));
  };
  function drawBoard() {
    const cv = document.getElementById('bd'); if (!cv || !BD) return;
    BH = Math.round(BW / boardAR());
    const wrap = document.getElementById('bdWrap'); let cw = (wrap.parentElement ? wrap.parentElement.clientWidth : wrap.clientWidth + 2) - 2; if (BD.full) cw = Math.min(cw, Math.floor((window.innerHeight - 150) * BW / BH)); if (BD.solo) { const used = wrap.getBoundingClientRect().top + window.scrollY + 8; cw = Math.min(cw, Math.max(240, Math.floor((window.innerHeight - used - 2) * BW / BH))); } wrap.style.maxWidth = BD.full || BD.solo ? (cw + 2) + 'px' : ''; const dpr = window.devicePixelRatio || 1, ch = Math.round(cw * BH / BW);
    if (cv.width !== Math.round(cw * dpr) || cv.style.height !== Math.round(cw * BH / BW) + 'px') { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); cv.style.height = ch + 'px'; }
    const g = cv.getContext('2d'), k = (cw * dpr) / BW;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = '#EEF1F6'; g.lineWidth = 1;
    for (let x = 50; x < BW; x += 50) { g.beginPath(); g.moveTo(x * k, 0); g.lineTo(x * k, cv.height); g.stroke(); }
    for (let y = 50; y < BH; y += 50) { g.beginPath(); g.moveTo(0, y * k); g.lineTo(cv.width, y * k); g.stroke(); }
    const list = Object.values(BD.strokes).filter((x) => (x.p || 1) === BD.page).sort((a, b) => (a.t || 0) - (b.t || 0));
    if (BD.cur) list.push(BD.cur);
    g.lineCap = 'round'; g.lineJoin = 'round';
    list.forEach((st) => {
      const pts = typeof st.pts === 'string' ? st.pts.split(' ').map((q) => q.split(',').map(Number)) : st.pts;
      if (!pts.length) return;
      g.strokeStyle = st.c; g.lineWidth = st.w * k * 1.5; g.beginPath(); g.moveTo(pts[0][0] * k, pts[0][1] * k);
      if (pts.length === 1) g.lineTo(pts[0][0] * k + 0.1, pts[0][1] * k + 0.1);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0] * k, pts[i][1] * k);
      g.stroke();
    });
  }
  function boardMount() {
    drawBoard();
    const cv = document.getElementById('bd'); if (!cv || !isTeach()) return;
    const pos = (e) => { const r = cv.getBoundingClientRect(); BH = Math.round(BW / boardAR()); return [Math.round(((e.clientX - r.left) / r.width) * BW), Math.round(((e.clientY - r.top) / r.height) * BH)]; };
    cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'pen' && !BD.penOnly) { BD.penOnly = true; const n0 = document.querySelector('.room-main .mut.sm'); if (n0) n0.textContent = 'Mod pen: sentuhan jari diabaikan'; } if (BD.penOnly && e.pointerType === 'touch') return; e.preventDefault(); cv.setPointerCapture(e.pointerId); BD.cur = { pts: [pos(e)], c: BD.erase ? '#FFFFFF' : BD.color, w: BD.erase ? 24 : BD.w, p: BD.page, t: Date.now() }; drawBoard(); });
    cv.addEventListener('pointermove', (e) => { if (!BD || !BD.cur || (BD.penOnly && e.pointerType === 'touch')) return; const q = pos(e), l = BD.cur.pts[BD.cur.pts.length - 1]; if (Math.abs(q[0] - l[0]) + Math.abs(q[1] - l[1]) >= 3) { BD.cur.pts.push(q); drawBoard(); } });
    const end = () => {
      if (!BD || !BD.cur) return; const st = BD.cur; BD.cur = null;
      const col = FB.db.collection('am_classes').doc(BD.code).collection('strokes');
      for (let i = 0; i < st.pts.length; i += 1500) {
        const part = st.pts.slice(Math.max(0, i - 1), i + 1500), ref = col.doc();
        const d = { pts: part.map((q) => q[0] + ',' + q[1]).join(' '), c: st.c, w: st.w, p: st.p, t: st.t + i };
        BD.strokes[ref.id] = Object.assign({ _pend: 1 }, d);
        ref.set(d).catch(() => toast('Tulisan tidak dapat dihantar. Semak sambungan.'));
      }
      drawBoard();
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.target && e.target.id === 'bdMsg') { e.preventDefault(); ACT.bdSend(); } });
  window.addEventListener('resize', () => { if (BD) { const cv = document.getElementById('bd'); if (cv) cv.width = 0; drawBoard(); } });
  function watchMyClass() {
    if (myClsUnsub) { myClsUnsub(); myClsUnsub = null; } MYCLS = null;
    if (LOCAL || !FB || !P || !P.classCode) return;
    const code = P.classCode;
    myClsUnsub = FB.db.collection('am_classes').doc(code).onSnapshot((s) => { const sig = (m) => (m ? [m.live ? 1 : 0, m.meet || '', m.name, m.next || 0, m.note || '', m.dur || 0, m.batal || 0].join('|') : ''); const was = sig(MYCLS); MYCLS = s.exists ? Object.assign({ id: code }, s.data()) : null; const now = sig(MYCLS); if (now !== was && (route().r === '' || route().r === 'akaun')) render(); }, () => {});
  }

  V.notfound = () => `${top('', 'Halaman tidak dijumpai', '#/')}<div class="wrap"><a class="btn" href="#/">Ke laman utama</a></div>`;

  /* ---------------- penghala ---------------- */
  function route() {
    const h = (location.hash || '#/').slice(2).split('/');
    return { r: h[0] || '', a: h[1], b: h[2] };
  }
  function render() {
    PARENT = null;
    clearInterval(trTick);
    if (!P) { app.className = 'nonav'; app.innerHTML = U === false ? V.login() : '<div class="spin"></div>'; return; }
    if (!P.name) { app.className = 'nonav'; app.innerHTML = V.daftar(false); return; }
    const { r, a, b } = route();
    let html;
    if (r === '') html = V.home();
    else if (r === 'bab') html = V.bab(a);
    else if (r === 'nota') html = V.nota(a, b);
    else if (r === 'latihan') html = V.latihan();
    else if (r === 'trial') html = a === 'run' ? V.trialRun() : V.trial();
    else if (r === 'graf') html = V.graf();
    else if (r === 'akaun') html = V.akaun();
    else if (r === 'guru') html = V.guru(a);
    else if (r === 'hantar') html = V.hantar(a);
    else if (r === 'pad') html = V.pad();
    else if (r === 'papan') html = V.papan(a, b);
    else if (r === 'admin') html = V.admin(a, b);
    else if (r === 'daftar') html = V.daftar(true);
    else html = V.notfound();
    /* Halaman tanpa anak panah atas: tetapkan menu asal untuk butang back */
    if (!PARENT) {
      if (r === 'latihan' && SES) PARENT = SES.back || '#/';
      else if (r === 'trial' && a === 'run') PARENT = '#/trial';
      else if (r === 'papan' && b === 'tulis' && a) PARENT = '#/papan/' + a;
      else if (r === 'pad' && padTab()) PARENT = '#/pad';
      else if (r === 'papan' && BD && BD.full && a) PARENT = isTeach() ? '#/guru/' + a : ADMIN ? '#/admin/kelas/' + a : '#/';
    }
    app.className = (r === 'latihan' || (r === 'trial' && a === 'run' && TR && !TR.done) || r === 'daftar') ? 'nonav' : (r === 'papan' && BD && (BD.solo || BD.soloM)) || r === 'pad' ? 'nonav solo-app' : '';
    const keepMsg = document.getElementById('bdMsg'), kv = keepMsg ? keepMsg.value : '', kf = keepMsg && document.activeElement === keepMsg;
    if (r === 'papan' && BD && BD.kv) html += kerjaViewer();
    app.innerHTML = html;
    spMount(); if (r === 'papan' && BD) kerjaShow();
    if (r !== 'pad' && !document.getElementById('scrCard')) padIdle();
    if (r === 'hantar' && a && HT.list) { const x = HT.list.find((y) => y.id === a); if (x) spView(document.getElementById('htCv'), x.d, Math.max(x.h || 300, 300)); }
    if (kv || kf) { const m2 = document.getElementById('bdMsg'); if (m2) { m2.value = kv; if (kf) m2.focus(); } }
    if (r === 'papan') { boardMount(); showPresence(); chatShow(); }
    if (r === 'trial' && a === 'run' && TR && !TR.done) {
      const tick = () => { const left = Math.max(0, TR.end - Date.now()), el = document.getElementById('trT'); if (el) el.textContent = Math.floor(left / 3600000) + ':' + String(Math.floor(left / 60000) % 60).padStart(2, '0') + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (!left) { toast('Masa tamat. Kertas dihantar.'); trialSubmit(); } };
      tick(); trTick = setInterval(tick, 1000);
    }
    if (r === 'papan' && BD && canWatch() && !BD.solo) trTick = setInterval(showPresence, 15000);
  }
  let lastRoute = '';
  /* Butang back: tutup lapisan (chat, skrin penuh, tetapan...) satu demi satu sebelum kembali ke halaman sebelumnya */
  if (padDevFlag() && !/^#\/pad/.test(location.hash)) { try { sessionStorage.setItem('am.padTab', '1'); } catch (e) {} history.replaceState(null, '', '#/pad'); }
  const LAYERS = [];
  const isHome = (h) => !h || h === '#' || h === '#/';
  let navI = 1, jumping = false;
  /* Entri sejarah pertama sentiasa laman utama, supaya back dari halaman lain naik ke halaman induk dan akhirnya laman utama */
  if (isHome(location.hash)) history.replaceState({ i: 1 }, '', location.href);
  else { const h0 = location.hash; history.replaceState({ i: 1 }, '', '#/'); history.pushState({ i: 2 }, '', h0); navI = 2; }
  lastRoute = location.hash;
  function layerOpen(name, close) { if (LAYERS.some((l) => l.name === name)) return; LAYERS.push({ name, close }); history.pushState({ i: navI, layer: name }, '', location.href); }
  function layerClose(name) {
    const k = LAYERS.findIndex((l) => l.name === name); if (k < 0) return false;
    if (k === LAYERS.length - 1) { history.back(); return true; }
    LAYERS.splice(k, 1)[0].close(); return true;
  }
  function layerToggle(name, open, apply) { if (open) { apply(true); layerOpen(name, () => apply(false)); } else if (!layerClose(name)) apply(false); }
  /* Lompat ke entri pertama (laman utama). Pelayar menyimpan maksimum ~50 entri, jadi had langkah kepada sejarah yang ada; jika tiada popstate, pulihkan sendiri. */
  function jumpHome(steps) {
    const n = Math.min(steps, history.length - 1);
    const fallback = () => { jumping = false; navI = 1; history.replaceState({ i: 1 }, '', '#/'); window.dispatchEvent(new HashChangeEvent('hashchange')); };
    if (n < 1) { fallback(); return; }
    jumping = true; history.go(-n);
    setTimeout(() => { if (jumping) fallback(); }, 700);
  }
  window.addEventListener('popstate', (e) => {
    if (!e.state) return; /* navigasi ke hadapan (pautan) juga mencetuskan popstate tanpa state */
    const j = e.state.i || 1;
    if (jumping) { jumping = false; navI = 1; if (!isHome(location.hash)) history.replaceState({ i: 1 }, '', '#/'); setTimeout(() => window.dispatchEvent(new HashChangeEvent('hashchange')), 0); return; }
    if (LAYERS.length) {
      navI = j; const want = e.state.layer;
      while (LAYERS.length && LAYERS[LAYERS.length - 1].name !== want) LAYERS.pop().close();
      return;
    }
    if (isHome(lastRoute)) { navI = j; if (j > 1) { jumpHome(j - 1); } else if (!isHome(location.hash)) { history.replaceState({ i: 1 }, '', '#/'); window.dispatchEvent(new HashChangeEvent('hashchange')); } return; }
    /* back antara halaman: pergi ke halaman induk, bukan halaman yang dibuka sebelum ini */
    LAYERS.length = 0;
    const target = PARENT;
    if (!target || isHome(target)) { if (j > 1) { jumpHome(j - 1); } else { navI = 1; if (!isHome(location.hash)) history.replaceState({ i: 1 }, '', '#/'); window.dispatchEvent(new HashChangeEvent('hashchange')); } return; }
    if (j <= 1) { history.replaceState({ i: 1 }, '', '#/'); history.pushState({ i: 2 }, '', target); navI = 2; }
    else { history.replaceState({ i: j }, '', target); navI = j; }
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  window.addEventListener('hashchange', () => {
    if (jumping) return;
    if (!history.state || !history.state.i) {
      if (isHome(location.hash) && navI >= 1) { jumpHome(navI); return; }
      navI += 1; history.replaceState({ i: navI }, '', location.href);
    }
    LAYERS.length = 0;
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && BD && BD.full) layerClose('full'); });
  window.addEventListener('hashchange', () => { const pp = document.getElementById('padPanel'); if (pp) pp.remove(); if (padTab() && !/^#\/pad/.test(location.hash)) history.replaceState(history.state, '', '#/pad'); });
  window.addEventListener('hashchange', () => { if (jumping) return; const k = location.hash; if (k !== lastRoute) { lastRoute = k; if (!/^#\/papan/.test(k)) boardClose(); if (!/^#\/(papan|admin\/kelas)/.test(k)) schedStop(); if (!/^#\/daftar/.test(k)) V._df = null; homeEdit = false; render(); window.scrollTo(0, 0); } });

  /* ---------------- tindakan ---------------- */
  const ACT = {
    google: () => signIn(),
    local: () => { LOCAL = true; U = { uid: 'local' }; ls.set('am.mode', 'local'); P = ls.get(pkey(), null) || blank(''); render(); },
    dfForm: (d) => { V._df.name = document.getElementById('dfName').value; V._df.form = +d.v; render(); },
    dfCh: (d) => { V._df.name = document.getElementById('dfName').value; const T = V._df.t[String(V._df.form)], n = +d.v, i = T.indexOf(n); if (i >= 0) T.splice(i, 1); else T.push(n); render(); },
    dfSave: () => {
      const nm = document.getElementById('dfName').value.trim().slice(0, 40);
      if (!nm) { toast('Sila isi nama panggilan.'); document.getElementById('dfName').focus(); return; }
      const f = V._df; P.name = nm; if (!P._created || ADMIN) P.form = f.form;
      if (f.teacher) { f.t['4'] = ALL4.slice(); f.t['5'] = [1, 2, 3, 4, 5, 6, 7, 8]; } P.taught = { '4': f.t['4'].sort((a, b) => a - b), '5': f.t['5'].sort((a, b) => a - b) };
      if (ADMIN && P._created && FB && !LOCAL) FB.db.collection('am_users').doc(U.uid).update({ form: P.form }).catch(() => {});
      V._df = null; homeForm = P.form; save(true); location.hash = '#/'; render(); toast('Profil disimpan');
    },
    homeForm: (d) => { homeForm = +d.v; homeEdit = false; render(); },
    homeEdit: () => { layerToggle('homeEdit', !homeEdit, (v) => { homeEdit = v; if (!v) save(); render(); }); },
    toggleTaught: (d) => { const T = P.taught[d.f] || (P.taught[d.f] = []), n = +d.v, i = T.indexOf(n); if (i >= 0) T.splice(i, 1); else T.push(n); T.sort((a, b) => a - b); render(); },
    start: (d) => srcStart(d.src),
    quit: () => { SES = null; },
    pick: (d) => { const it = SES.items[SES.i]; if (it.checked) return; it.pick = +d.v; render(); },
    hint: () => { SES.items[SES.i].hint = true; render(); },
    check: () => {
      const it = SES.items[SES.i]; if (it.pick == null) { toast('Pilih satu jawapan dahulu.'); return; }
      it.checked = true; record(it.gid, !!it.data.opts[it.pick].ok); save(); render();
    },
    nextStep: () => { SES.items[SES.i].step++; render(); },
    allSteps: () => { const it = SES.items[SES.i]; it.step = it.data.steps.length; render(); },
    retry: () => { SES.items[SES.i] = makeItem(genById[SES.items[SES.i].gid]); render(); window.scrollTo(0, 0); },
    next: () => { if (SES.i + 1 < SES.items.length) SES.i++; else { SES.done = true; bumpStreak(); save(true); } render(); window.scrollTo(0, 0); },
    again: () => { const gs = SES.items.map((it) => genById[it.gid]); startSession(SES.kind, SES.title, gs, SES.back); },
    trPaper: (d) => { TS.paper = +d.v; render(); },
    trFocus: (d) => { TS.focus = d.v; render(); },
    trSel: (d) => { TS.sel[d.k] = !TS.sel[d.k]; render(); },
    trAll: (d) => { chapters(+d.f).forEach((c) => { TS.sel[CHK(c)] = d.v === '1'; }); render(); },
    trMake: () => trialMake(),
    trPick: (d) => { TR.items[TR.i].pick = +d.v; render(); },
    trGo: (d) => { TR.i = +d.v; render(); window.scrollTo(0, 0); },
    trPrev: () => { if (TR.i) TR.i--; render(); window.scrollTo(0, 0); },
    trNext: () => { TR.i++; render(); window.scrollTo(0, 0); },
    trSubmit: () => { const un = TR.items.filter((x) => x.pick == null).length; if (un && !confirm(un + ' soalan belum dijawab. Hantar juga?')) return; trialSubmit(); window.scrollTo(0, 0); },
    trView: (d) => { TR.view = TR.view === +d.v ? -1 : +d.v; render(); },
    trNew: () => { TR = null; location.hash = '#/trial'; },
    guruRefresh: () => { openClass(GU.open.id); render(); },
    copyUid: () => { try { navigator.clipboard.writeText(U.uid).then(() => toast('ID pengguna disalin')); } catch (e) { toast(U.uid); } },
    adTeacher: (d) => {
      const u = AD.users.find((x) => x.id === d.v); if (!u) return; const nv = !u.teacher;
      if (!confirm(nv ? 'Jadikan ' + (u.name || 'pengguna ini') + ' sebagai guru?' : 'Buang status guru ' + (u.name || 'pengguna ini') + '?')) return;
      FB.db.collection('am_users').doc(u.id).update({ teacher: nv }).then(() => { u.teacher = nv; if (U && u.id === U.uid) P.teacher = nv; toast(nv ? 'Akaun guru diaktifkan' : 'Status guru dibuang'); render(); }).catch(() => toast('Gagal dikemas kini. Semak peraturan Firestore.'));
    },
    adSaveClass: (d) => {
      const name = (document.getElementById('kName').value || '').trim().slice(0, 40), teacher = document.getElementById('kTeacher').value, form = +document.getElementById('kForm').value;
      if (!name) { toast('Isi nama kelas.'); return; }
      if (!teacher) { toast('Pilih guru kelas.'); return; }
      if (!d.v) {
        const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let code = ''; for (let i = 0; i < 6; i++) code += A[Math.floor(Math.random() * A.length)];
        const doc0 = { name, teacher, form, live: false, page: 1, q: '' };
        FB.db.collection('am_classes').doc(code).set(Object.assign({ createdAt: firebase.firestore.FieldValue.serverTimestamp() }, doc0)).then(() => { AD.classes.push(Object.assign({ id: code }, doc0)); GU.classes = null; toast('Kelas dicipta. Kod: ' + code); location.hash = '#/admin/kelas/' + code; }).catch(() => toast('Kelas tidak dapat dicipta. Semak peraturan Firestore.'));
      } else {
        FB.db.collection('am_classes').doc(d.v).update({ name, teacher, form }).then(() => { const c = AD.classes.find((x) => x.id === d.v); if (c) { c.name = name; c.teacher = teacher; c.form = form; } GU.classes = null; toast('Kelas dikemas kini'); render(); }).catch(() => toast('Gagal dikemas kini.'));
      }
    },
    adDelClass: (d) => {
      const c = AD.classes.find((x) => x.id === d.v); if (!c) return;
      if (!confirm('Padam kelas ' + c.name + ' (' + c.id + ')? Murid akan dikeluarkan daripada kelas dan papan kelas ini dipadam. Kemajuan latihan murid tidak terjejas.')) return;
      const ref = FB.db.collection('am_classes').doc(c.id);
      Promise.all(AD.users.filter((u) => u.classCode === c.id).map((u) => FB.db.collection('am_users').doc(u.id).update({ classCode: '' }).then(() => { u.classCode = ''; }))).then(() => Promise.all(['members', 'strokes', 'presence'].map((sc) => ref.collection(sc).get().then((qs) => Promise.all(qs.docs.map((x) => x.ref.delete()))))))
        .then(() => ref.delete()).then(() => { AD.classes = AD.classes.filter((x) => x.id !== c.id); GU.classes = null; toast('Kelas dipadam'); location.hash = '#/admin'; })
        .catch(() => toast('Kelas tidak dapat dipadam. Cuba lagi.'));
    },
    bdPen: (d) => { BD.color = d.v; BD.erase = false; render(); },
    bdWidth: () => { BD.w = BD.w === 8 ? 4 : 8; render(); },
    bdErase: () => { BD.erase = !BD.erase; render(); },
    bdUndo: () => { const mine = Object.keys(BD.strokes).filter((k) => (BD.strokes[k].p || 1) === BD.page).sort((a, b) => (BD.strokes[b].t || 0) - (BD.strokes[a].t || 0)); if (!mine.length) return; const id = mine[0]; delete BD.strokes[id]; drawBoard(); FB.db.collection('am_classes').doc(BD.code).collection('strokes').doc(id).delete().catch(() => {}); },
    bdClearAll: () => { if (!confirm('Kosongkan SEMUA halaman papan?')) return; const col = FB.db.collection('am_classes').doc(BD.code).collection('strokes'); Object.keys(BD.strokes).forEach((k) => { delete BD.strokes[k]; col.doc(k).delete().catch(() => {}); }); drawBoard(); },
    bdClear: () => { if (!confirm('Kosongkan papan halaman ' + BD.page + '?')) return; const col = FB.db.collection('am_classes').doc(BD.code).collection('strokes'); Object.keys(BD.strokes).filter((k) => (BD.strokes[k].p || 1) === BD.page).forEach((k) => { delete BD.strokes[k]; col.doc(k).delete().catch(() => {}); }); drawBoard(); },
    bdPage: (d) => { const np = Math.max(1, BD.page + +d.v); FB.db.collection('am_classes').doc(BD.code).update({ page: np }).catch(() => toast('Tidak dapat menukar halaman.')); BD.page = np; render(); },
    bdFull: () => {
      layerToggle('full', !BD.full, (v) => {
        if (!BD) return; BD.full = v;
        try { if (v && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); else if (!v && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {}
        render(); window.scrollTo(0, 0);
      });
    },
    goBack: (d) => { LAYERS.length = 0; if (isHome(d.v)) { if (navI > 1) { jumpHome(navI - 1); } else location.hash = '#/'; return; } location.hash = d.v; },
    vcJoin: () => { vcJoin(); },
    vcLeave: () => { vcLeave(); toast('Anda keluar daripada suara kelas.'); },
    vcMute: () => { if (VC) vcSetMute(!VC.mute); },
    vcTap: () => { if (!VC) return; VC.needTap = false; Object.values(VC.peers).forEach((p) => p.audio && p.audio.play().catch(() => {})); if (actx) actx.resume().catch(() => {}); voiceShow(); },
    vcMuteAll: () => { FB.db.collection('am_classes').doc(BD.code).update({ muteAt: Date.now() }).then(() => toast('Semua murid dibisukan.')).catch(() => toast('Tidak dapat membisukan. Tampal peraturan Firestore terkini.')); },
    bdChat: () => { layerToggle('chat', !BD.chatOpen, (v) => { if (!BD) return; BD.chatOpen = v; BD.chatScrolled = false; render(); }); if (BD.chatOpen) { const i = document.getElementById('bdMsg'); if (i && window.innerWidth >= 1000) i.focus(); } },
    bdSend: () => {
      const i = document.getElementById('bdMsg'); const text = (i.value || '').trim().slice(0, 500); if (!text) return;
      if (BD.lastSend && Date.now() - BD.lastSend < 1500) { toast('Tunggu sebentar sebelum menghantar lagi.'); return; }
      BD.lastSend = Date.now();
      const role = isTeach() ? 'guru' : ADMIN && P.classCode !== BD.code ? 'admin' : 'murid';
      i.value = '';
      FB.db.collection('am_classes').doc(BD.code).collection('chat').doc().set({ uid: U.uid, name: String(P.name || 'Pengguna').slice(0, 60), role, text, t: firebase.firestore.FieldValue.serverTimestamp() }).catch(() => { i.value = text; toast('Mesej tidak dapat dihantar. Semak peraturan Firestore.'); });
      i.focus();
    },
    bdDelMsg: (d) => { if (!confirm('Padam mesej ini?')) return; FB.db.collection('am_classes').doc(BD.code).collection('chat').doc(d.v).delete().catch(() => toast('Mesej tidak dapat dipadam.')); },
    dlSkema: (d, el) => { SKEMA.on = !SKEMA.on; setTimeout(() => { el.checked = SKEMA.on; }, 0); },
    dlGo: (d) => {
      if (!DL) return; let items, o;
      if (DL.src === 'bab') {
        const c = chByKey[DL.key], n = +((document.getElementById('dlN') || {}).value || 10);
        const gens = weighted(c.gens, n, (g) => Math.pow(5 - lvl(g.id), 2) + 1);
        items = gens.map((g) => ({ gid: g.id, data: g.gen() }));
        o = { title: 'Set Latihan · T' + c.form + ' Bab ' + c.n + ' ' + c.name, sub: 'Tingkatan ' + c.form + ' · Bab ' + c.n + ': ' + c.name, time: Math.round(n * 6) + ' minit' };
      } else {
        const pp = PAP[TS.paper]; items = trialGens().map((g) => ({ gid: g.id, data: g.gen() }));
        o = { title: 'Kertas Percubaan SPM · ' + pp.t, sub: Object.keys(TS.sel).filter((k) => TS.sel[k] && chByKey[k]).length + ' bab dipilih', time: pp.s };
      }
      o.skema = SKEMA.on; paperFile(items, o, d.v);
    },
    padOpen: () => { padPanel(); },
    padStop: () => { if (!confirm('Tutup peranti kedua? Peranti ini tidak lagi menjadi tempat tulis.')) return; padDevStop(); location.hash = '#/'; },
    padClose: () => { const el = document.getElementById('padPanel'); if (el) el.remove(); },
    padCopy: (d) => { try { navigator.clipboard.writeText(d.v).then(() => toast('Pautan disalin'), () => toast(d.v)); } catch (e) { toast(d.v); } },
    spSend: () => { if (SPO && SPO.item) hantarSend(SPO.item, SPO.kind || 'Latihan'); },
    htOpen: (d) => { FB.db.collection('am_hantar').doc(d.v).update({ status: 'dibuka' }).then(() => { location.hash = '#/hantar/' + d.v; }).catch(() => toast('Tidak dapat dibuka. Tampal peraturan Firestore terkini.')); },
    htNo: (d) => { if (!confirm('Tolak kerja ini? Murid akan nampak kerja ditolak.')) return; FB.db.collection('am_hantar').doc(d.v).update({ status: 'ditolak' }).then(() => { if (route().a) location.hash = '#/hantar'; }).catch(() => toast('Tidak dapat dikemas kini.')); },
    htDel: (d) => { if (!confirm('Padam kerja ini?')) return; FB.db.collection('am_hantar').doc(d.v).delete().then(() => { if (route().a) location.hash = '#/hantar'; }).catch(() => toast('Tidak dapat dipadam.')); },
    kvOpen: (d) => { BD.kv = d.v; document.body.classList.add('noscroll'); render(); layerOpen('kview', () => { if (BD) { BD.kv = null; document.body.classList.remove('noscroll'); render(); } }); },
    kvClose: () => { if (!layerClose('kview')) { BD.kv = null; document.body.classList.remove('noscroll'); render(); } },
    kjClear: () => { if (!confirm('Padam semua kerja murid yang dikongsi?')) return; (BD.kerja || []).filter((x) => x.role === 'murid').forEach((x) => FB.db.collection('am_classes').doc(BD.code).collection('kerja').doc(x.id).delete().catch(() => {})); },
    spPen: (d) => { SPC.c = d.v; SPC.er = false; render(); },
    spErase: () => { SPC.er = !SPC.er; render(); },
    spPg: (d) => { spNorm(SPC); SPC.pg = Math.max(0, Math.min(SPC.pages.length - 1, SPC.pg + (+d.v))); SPC.s = SPC.pages[SPC.pg]; render(); spChanged(); },
    spNewPg: () => { spNorm(SPC); if (SPC.pages.length >= 20) { toast('Maksimum 20 kertas.'); return; } SPC.pages.push([]); SPC.pg = SPC.pages.length - 1; SPC.s = SPC.pages[SPC.pg]; render(); spChanged(); },
    spUndo: () => { SPC.s.pop(); const cv = document.getElementById('spc'); if (cv && cv._full) cv._full(); spChanged(); },
    spClear: () => { if (SPC.s.length > 3 && !confirm('Kosongkan ruang kira-kira?')) return; SPC.s = SPC.pages[SPC.pg] = []; const cv = document.getElementById('spc'); if (cv && cv._full) cv._full(); spChanged(); },
    spToggle: () => { try { localStorage.setItem('am.spOff', spOn() ? '1' : '0'); } catch (e) {} render(); },
    spFull: () => { const sp = SPC; layerToggle('scrfull', !sp.full, (v) => { sp.full = v; sp.fullL = v; document.body.classList.toggle('noscroll', v); render(); if (!v) { const c = document.getElementById('scrCard'); if (c) c.scrollIntoView({ block: 'start' }); } }); },
    spShare: () => { if (!SPO || !SPO.push) return; const sp = SPC; if (sp.sharing) { sp.sharing = false; SPO.stop && SPO.stop(); toast('Berhenti berkongsi.'); } else { sp.sharing = true; SPO.push(sp); toast(SPO.share === 'guru' ? 'Murid kini boleh melihat ruang kira-kira anda.' : 'Guru kini boleh melihat kerja anda.'); } render(); },
    schNew: () => { SCH.edit = 'new'; schedShow(); layerOpen('sch', () => { if (SCH) { SCH.edit = null; schedShow(); } }); },
    schEdit: (d) => { SCH.edit = d.v; schedShow(); layerOpen('sch', () => { if (SCH) { SCH.edit = null; schedShow(); } }); const el = document.getElementById('schAt'); if (el) el.scrollIntoView({ block: 'center' }); },
    schClose: () => { if (!layerClose('sch')) { SCH.edit = null; schedShow(); } },
    schSave: () => {
      const v = document.getElementById('schAt').value; if (!v) { toast('Pilih tarikh dan masa kelas.'); return; }
      const at = Math.round(new Date(v).getTime()), dur = +document.getElementById('schDur').value, note = (document.getElementById('schNote').value || '').trim().slice(0, 120);
      const rp = document.getElementById('schRep'), n = rp ? +rp.value : 1;
      let p;
      if (SCH.edit && SCH.edit !== 'new') p = schRef().doc(SCH.edit).update({ at, dur, note, by: U.uid, upd: Date.now() });
      else { if (at < Date.now() - 60000) { toast('Masa kelas sudah berlalu. Pilih masa akan datang.'); return; } const ps = []; for (let i = 0; i < n; i++) ps.push(schRef().doc().set({ at: at + i * 7 * 86400000, dur, note, status: 'aktif', by: U.uid, upd: Date.now() })); p = Promise.all(ps); }
      p.then(() => { if (!layerClose('sch')) { SCH.edit = null; schedShow(); } toast(n > 1 ? n + ' sesi kelas ditambah' : 'Jadual kelas disimpan'); }).catch(() => toast('Jadual tidak dapat disimpan. Tampal peraturan Firestore terkini.'));
    },
    schCancel: (d) => {
      const x = SCH.list.find((y) => y.id === d.v); if (!x) return; const bt = x.status === 'batal';
      if (!bt && !confirm('Batalkan kelas pada ' + fmtWhen(x.at) + '? Murid akan nampak kelas ini dibatalkan.')) return;
      schRef().doc(x.id).update({ status: bt ? 'aktif' : 'batal', by: U.uid, upd: Date.now() }).then(() => toast(bt ? 'Kelas diaktifkan semula' : 'Kelas dibatalkan')).catch(() => toast('Tidak dapat dikemas kini.'));
    },
    schDel: (d) => {
      const x = SCH.list.find((y) => y.id === d.v); if (!x) return;
      if (!confirm('Padam sesi kelas ' + fmtWhen(x.at) + ' daripada jadual?')) return;
      schRef().doc(x.id).delete().then(() => toast('Sesi kelas dipadam')).catch(() => toast('Tidak dapat dipadam.'));
    },
    bdQHide: () => { BD.qHide = !BD.qHide; render(); },
    bdSoloCopy: () => { const l = soloLink(BD.code); try { navigator.clipboard.writeText(l).then(() => toast('Pautan papan tulis disalin'), () => toast(l)); } catch (e) { toast(l); } },
    bdQr: () => { layerToggle('qr', !BD.qr, (v) => { if (BD) { BD.qr = v; render(); } }); },
    bdFs: () => { try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => toast('Skrin penuh tidak disokong. Tambah app ke skrin utama.')); else toast('Skrin penuh tidak disokong. Tambah app ke skrin utama.'); } catch (e) {} setTimeout(() => { const cv = document.getElementById('bd'); if (cv) cv.width = 0; drawBoard(); }, 300); },
    bdSet: () => { layerToggle('set', !BD.setOpen, (v) => { if (BD) { BD.setOpen = v; render(); } }); },
    bdSaveSet: () => {
      let v = (document.getElementById('bdMeet').value || '').trim().toLowerCase().replace(/\?.*$/, '').replace(/\/$/, '').replace(/^(https?:\/\/)?(meet\.google\.com\/)/, 'https://$2');
      if (v && !/^https:\/\/meet\.google\.com\/[a-z0-9-]{3,40}$/.test(v)) { if (/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(v)) v = 'https://meet.google.com/' + v; else { toast('Pautan Meet mesti bermula https://meet.google.com/'); return; } }
      const upd = { meet: v };
      FB.db.collection('am_classes').doc(BD.code).update(upd).then(() => { if (!layerClose('set')) { BD.setOpen = false; render(); } GU.classes = null; toast('Tetapan kelas disimpan'); }).catch((e) => { if (v !== (BD.cls.meet || '')) FB.db.collection('am_classes').doc(BD.code).update({ meet: v }).then(() => toast('Pautan Meet disimpan.'), () => toast('Tidak dapat disimpan (' + ((e && e.code) || 'ralat') + '). Tampal peraturan Firestore terkini.')); else toast('Tidak dapat disimpan (' + ((e && e.code) || 'ralat') + '). Tampal peraturan Firestore terkini.'); });
    },
    bdInvite: () => {
      const t = inviteText(BD.cls, BD.code);
      if (navigator.share) navigator.share({ title: 'Jemputan kelas maya', text: t }).catch(() => {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
    },
    bdMeetEdit: () => { BD.meetEdit = true; render(); },
    bdMeetSave: () => {
      let v = (document.getElementById('bdMeet').value || '').trim().toLowerCase().replace(/\?.*$/, '').replace(/\/$/, '').replace(/^(https?:\/\/)?(meet\.google\.com\/)/, 'https://$2');
      if (v && !/^https:\/\/meet\.google\.com\/[a-z0-9-]{3,40}$/.test(v)) { if (/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(v)) v = 'https://meet.google.com/' + v; else { toast('Pautan mesti bermula https://meet.google.com/'); return; } }
      FB.db.collection('am_classes').doc(BD.code).update({ meet: v }).then(() => { BD.meetEdit = false; toast(v ? 'Pautan Meet disimpan' : 'Pautan Meet dibuang'); render(); }).catch(() => toast('Pautan tidak dapat disimpan. Semak peraturan Firestore.'));
    },
    bdPick: () => { layerToggle('picker', !BD.picker, (v) => { if (BD) { BD.picker = v; render(); } }); },
    bdQ: () => { const c = chByKey[document.getElementById('bdCh').value]; const g = AM.R.pick(c.gens); const q = htmlText(g.gen().q).slice(0, 2900); if (!layerClose('picker')) BD.picker = false; FB.db.collection('am_classes').doc(BD.code).update({ q }).catch(() => toast('Soalan tidak dapat dipapar.')); },
    bdQClear: () => { FB.db.collection('am_classes').doc(BD.code).update({ q: '' }).catch(() => {}); },
    bdEnd: () => { if (!confirm('Tamatkan kelas maya? Anda kekal di halaman kelas dan tulisan di papan akan kekal.')) return; const code = BD.code; FB.db.collection('am_classes').doc(code).update({ live: false }).then(() => { GU.classes = null; const ac = AD.classes && AD.classes.find((x) => x.id === code); if (ac) ac.live = false; toast('Kelas maya ditamatkan'); }).catch(() => toast('Gagal menamatkan kelas.')); },
    bdStart: () => { FB.db.collection('am_classes').doc(BD.code).update({ live: true, liveAt: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { GU.classes = null; toast('Kelas maya bermula. Murid boleh sertai sekarang.'); }).catch(() => toast('Kelas tidak dapat dimulakan.')); },
    adSaveUser: (d) => {
      const u = AD.users.find((x) => x.id === d.v); if (!u) return;
      assignUser(u, document.getElementById('uClass').value, +document.getElementById('uForm').value).then(() => { toast('Tingkatan dan kelas disimpan'); render(); }).catch(() => toast('Gagal disimpan. Semak peraturan Firestore.'));
    },
    adAddMember: (d) => {
      const uid = document.getElementById('kAdd').value; if (!uid) { toast('Pilih murid dahulu.'); return; }
      const u = AD.users.find((x) => x.id === uid), c = AD.classes.find((x) => x.id === d.v);
      assignUser(u, c.id, c.form || u.form || 4).then(() => { toast((u.name || 'Murid') + ' dimasukkan ke ' + c.name); render(); }).catch(() => toast('Gagal. Semak peraturan Firestore.'));
    },
    adRmMember: (d) => {
      const u = AD.users.find((x) => x.id === d.v); if (!u || !confirm('Keluarkan ' + (u.name || 'murid') + ' daripada kelas ini?')) return;
      assignUser(u, '', u.form || 4).then(() => { toast('Murid dikeluarkan'); render(); }).catch(() => toast('Gagal. Semak peraturan Firestore.'));
    },
    adReload: () => { AD.users = null; render(); },
    logout: () => { if (!confirm('Log keluar?')) return; FB.auth.signOut(); }
  };
  document.addEventListener('click', (e) => {
    const pp = document.getElementById('padPanel'); if (!pp || !pp.contains(e.target)) return;
    const b = e.target.closest('[data-act]');
    if (!b) { if (e.target === pp) pp.remove(); return; }
    e.preventDefault(); if (ACT[b.dataset.act]) ACT[b.dataset.act](b.dataset, b);
  });
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b || !app.contains(b)) return;
    const f = ACT[b.dataset.act]; if (!f) return;
    if (b.tagName === 'BUTTON' || b.dataset.act !== 'quit') e.preventDefault();
    f(b.dataset, b);
  });
  app.addEventListener('input', (e) => { if (e.target.id === 'adQ') { AD.q = e.target.value; render(); const el = document.getElementById('adQ'); if (el) { el.focus(); el.setSelectionRange(AD.q.length, AD.q.length); } return; } const k = e.target.dataset && e.target.dataset.gr; if (!k) return; let v = +e.target.value; if (k === 'a' && v === 0) v = 1; GR[k] = v; const y = window.scrollY; render(); window.scrollTo(0, y); const el = app.querySelector(`[data-gr="${k}"]`); if (el) el.focus(); });
  window.addEventListener('popstate', () => { if (route().r === 'latihan' && !SES) location.hash = '#/'; });

  /* ---------------- Firebase ---------------- */
  function loadJS(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  async function signIn() {
    if (!FB) { toast('Sambungan log masuk tidak tersedia. Semak internet.'); return; }
    const pv = new firebase.auth.GoogleAuthProvider();
    try { await FB.auth.signInWithPopup(pv); }
    catch (e) {
      if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment' || e.code === 'auth/cancelled-popup-request') FB.auth.signInWithRedirect(pv);
      else if (e.code !== 'auth/popup-closed-by-user') { const el = document.getElementById('lerr'); if (el) el.textContent = 'Log masuk gagal (' + (e.code || 'ralat') + '). Cuba lagi.'; }
    }
  }
  async function boot() {
    U = null;
    if (ls.get('am.mode', '') === 'local') ACT.local(); else render();
    if (!CFG.firebase) { if (!LOCAL) { U = false; render(); } return; }
    try { for (const m of ['app', 'auth', 'firestore']) await loadJS(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`); }
    catch (e) { if (!LOCAL) { U = false; render(); toast('Tiada sambungan. Anda boleh teruskan tanpa akaun.'); } return; }
    firebase.initializeApp(CFG.firebase);
    FB = { auth: firebase.auth(), db: firebase.firestore() };
    try { FB.db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}
    FB.auth.onAuthStateChanged(async (user) => {
      if (LOCAL && !user) return;
      if (!user) { boardClose(); if (myClsUnsub) { myClsUnsub(); myClsUnsub = null; } MYCLS = null; U = false; P = null; ADMIN = false; AD = { users: null, classes: null, q: '' }; render(); return; }
      LOCAL = false; U = user; ls.set('am.mode', '');
      P = ls.get(pkey(), null);
      render();
      try {
        const s = await FB.db.collection('am_users').doc(user.uid).get();
        if (s.exists) {
          const d = s.data(); P = Object.assign(blank(''), d, { _created: true }); delete P.createdAt; delete P.updatedAt;
          P.taught = { '4': arr(P.taught && P.taught['4']).map(Number), '5': arr(P.taught && P.taught['5']).map(Number) };
          // gabung kemajuan tempatan yang lebih baharu
          const loc = ls.get(pkey(), null);
          if (loc && loc.skills) Object.keys(loc.skills).forEach((id) => { const a = loc.skills[id], b = P.skills[id]; if (!b || (a.a || 0) > (b.a || 0)) P.skills[id] = a; });
        } else {
          const local = ls.get('am.p.local', null);
          P = local && local.name ? Object.assign(blank(''), local) : (P || blank(''));
          if (!P.name && user.displayName) P.name = '';
        }
        ls.set(pkey(), P);
        if (P.name) save(true);
      } catch (e) { if (!P) P = blank(''); }
      homeForm = P.form; render(); watchMyClass(); hantarWatch(); padWatch();
      FB.db.collection('am_admins').doc(user.uid).get().then((a) => { ADMIN = a.exists; if (ADMIN) render(); }).catch(() => {});
    });
  }
  boot();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const had = !!navigator.serviceWorker.controller; let reloaded = false;
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').then((reg) => { document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); }); }).catch(() => {}); });
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || reloaded) return; if (SES || (TR && !TR.done)) return; reloaded = true; location.reload(); });
  }
})();
