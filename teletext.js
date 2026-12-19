/* =========================================================
   文字放送モード（深夜のテレビ：黒い画面の文字放送・ページ番号・字幕・チャンネルを替える砂嵐）
   - 検索欄に「文字放送」「テレテキスト」「深夜のテレビ」、またはPCでそのまま ttx と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニューの「放送を終える（元の見た目）」からでも
   - PCでは、数字を3つ打つとそのページ番号へ飛べる（100 トップ／200 うちの子／300 世界観…）
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.TE_INSTALL = function () {
  const R = document.documentElement;
  const calmT = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const linesOf = c => (c.lines && c.lines.length ? c.lines : [pm(c)]).filter(Boolean);
  const COL = ['r', 'g', 'y', 'b', 'm', 'c', 'w'];
  const colOf = c => ['c', 'y', 'g', 'm', 'r', 'w'][hsh(c.id) % 6];

  /* ---------- ページ番号 ---------- */
  const PUB = () => CHARS.filter(noSecret);
  const BASE = {home: 100, chars: 200, worlds: 300, news: 400, relations: 500, talks: 600, gallery: 700, prompts: 800};
  const EXTRA = NAV2.filter(n => !(n[0] in BASE)).map(n => n[0]);
  const pgOf = h => {
    if (h in BASE) return BASE[h];
    if (h.startsWith('c-')) { const i = PUB().findIndex(c => c.id === h.slice(2)); return i >= 0 && i < 99 ? 201 + i : 299; }
    if (h.startsWith('w-')) { const i = WORLDS.findIndex(w => w.id === h.slice(2)); return i >= 0 ? 301 + i : 399; }
    const k = EXTRA.indexOf(h); return k >= 0 ? 901 + k : 999;
  };
  const hashOf = n => {
    for (const k in BASE) if (BASE[k] === n) return k;
    if (n > 200 && n < 300) { const c = PUB()[n - 201]; return c ? 'c-' + c.id : null; }
    if (n > 300 && n < 400) { const w = WORLDS[n - 301]; return w ? 'w-' + w.id : null; }
    if (n > 900) { const k = EXTRA[n - 901]; return k || null; }
    return null;
  };

  /* ---------- モザイク（文字放送のブロック絵） ---------- */
  const rnd = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const mosaic = (cols, rows, seed, cs, fill) => { const r = rnd(seed); let o = ''; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const f = r() < (fill || .5); o += `<i${f ? ` data-c="${cs[Math.floor(r() * cs.length)]}"` : ''}></i>`; }
    return `<span class="temo" style="--mc:${cols};--mr:${rows}" aria-hidden="true">${o}</span>`; };

  /* ---------- 区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .tep')) return;
      const p = document.createElement('div'); p.className = 'tep';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('tesec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：文字放送の目次＋深夜のテレビ ---------- */
  let subT = 0;
  function teHome() {
    const T = E(SITE.en || SITE.title);
    const pick = kvPicks().filter(noSecret)[0];
    const idx = [['chars', 'うちの子', 'c'], ['worlds', '世界観', 'y'], ['news', '更新履歴', 'g'], ['relations', '関係図', 'm'], ['talks', '掛け合い', 'c'], ['gallery', 'ギャラリー', 'y'], ['prompts', '配布', 'g']];
    const list = `<ol class="teix">${idx.map(([h, j, c]) => `<li><a href="#${h}" data-c="${c}"><span class="tn">${j}</span><span class="tdt" aria-hidden="true"></span><b>${BASE[h]}</b></a></li>`).join('')}${EXTRA.slice(0, 4).map((h, k) => { const n = NAV2.find(x => x[0] === h); return `<li><a href="#${h}" data-c="w"><span class="tn">${E(n[2])}</span><span class="tdt" aria-hidden="true"></span><b>${901 + k}</b></a></li>`; }).join('')}</ol>`;
    const tv = pick ? `<div class="tetv"><div class="tescr"><span class="tech" aria-hidden="true">${pgOf('c-' + pick.id)}</span><a href="#c-${E(pick.id)}" aria-label="${E(pick.name)}">${fig(pick)}</a><p class="tesub" data-id="${E(pick.id)}">${E(linesOf(pick)[0] || '')}</p></div><p class="tecap"><span>いまの放送</span><b>${E(pick.name)}</b><a href="#c-${E(pick.id)}">→ ${pgOf('c-' + pick.id)}</a></p></div>` : '';
    const nws = NEWSL().slice(0, 4).map((n, k) => `<li><a href="#news">${k === 0 ? '<em>NEW</em>' : ''}<time>${E(n.date || '')}</time>${E(n.title || n.text || '')}</a></li>`).join('');
    const hero = `<section class="tek"><div class="tebn">${mosaic(14, 3, 7, ['c', 'b', 'm'], .55)}<div class="tetl"><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p></div>${mosaic(14, 3, 11, ['y', 'r', 'g'], .55)}</div>
      <div class="tegrid"><div class="teleft"><p class="tebar" data-c="b">もくじ<small>ページ番号</small></p>${list}<p class="tetip">PCなら数字を3つ打つと、そのページへ。</p></div>${tv}</div>
      ${nws ? `<div class="tenw"><p class="tebar" data-c="r">ニュース<small>400</small></p><ul>${nws}</ul></div>` : ''}<div class="tetod">${todLine()}</div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'うちの子　200')}<div class="cgrid">${PUB().map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー　700')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="tehome">${wrapSecs(bdayBanner() + seasonBanner() + daily + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }
  /* 字幕：その子のセリフを順番に */
  const subTick = () => { const s = document.querySelector('.tetv .tesub'); if (!s) return; const c = CHARS.find(x => x.id === s.dataset.id); if (!c) return; const L = linesOf(c); if (L.length < 2) return;
    subT = (subT + 1) % L.length; s.classList.add('off'); setTimeout(() => { s.textContent = L[subT]; s.classList.remove('off'); }, 300); };
  setInterval(() => { if (!document.hidden) subTick(); }, 6500);

  /* ---------- 差し替え ---------- */
  pages.home = teHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：テレビの画面＋文字放送のプロフィール */
  { const f = charPage; charPage = c => { const n = pgOf('c-' + c.id);
    return f(c).replace('<div class="vis"', '<div class="vis tevis"').replace(/(<span class="bign">)/, `<span class="tech" aria-hidden="true">${n}</span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="tebar" data-c="${colOf(c)}">うちの子<small>${n}</small></p>`); }; }
  /* カード：ページ番号つきの枠 */
  { const f = cc; cc = c => { const i = PUB().findIndex(x => x.id === c.id);
    return f(c).replace('style="--cc:', `data-tc="${colOf(c)}" style="--cc:`).replace('<span class="dots"></span>', `<span class="tecn" aria-hidden="true">P${i >= 0 && i < 99 ? 201 + i : 299}</span>`); }; }

  /* ---------- 上の帯：ページ番号と時計 ---------- */
  const hd = document.createElement('div'); hd.id = 'tehd'; hd.setAttribute('aria-hidden', 'true');
  hd.innerHTML = `<b class="pg">P100</b><span class="nm">${E(SITE.en || SITE.title)}</span><span class="dt"></span><span class="ck"></span>`;
  document.body.appendChild(hd);
  const pgB = hd.querySelector('.pg'), dtB = hd.querySelector('.dt'), ckB = hd.querySelector('.ck');
  const WD = '日月火水木金土';
  const tick = () => { const d = new Date(); dtB.textContent = `${d.getMonth() + 1}月${d.getDate()}日(${WD[d.getDay()]})`; ckB.textContent = `${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`; };
  tick(); setInterval(tick, 1000);
  let pgTimer = 0;
  const pgSet = (n, anim) => { clearInterval(pgTimer); if (!anim || calmT) { pgB.textContent = 'P' + n; return; }
    let k = 0; const from = parseInt(pgB.textContent.slice(1), 10) || 100; pgTimer = setInterval(() => { k++; if (k >= 6) { clearInterval(pgTimer); pgB.textContent = 'P' + n; return; } pgB.textContent = 'P' + (from + Math.round((n - from) * k / 6) + (k % 2 ? 7 : 0)); }, 60); };

  /* ---------- 下の帯：色ボタン ---------- */
  const fx = document.createElement('nav'); fx.id = 'tefx'; fx.setAttribute('aria-label', '色ボタン');
  fx.innerHTML = [['chars', 'r', 'うちの子'], ['worlds', 'g', '世界観'], ['news', 'y', '更新'], ['gallery', 'c', 'ギャラリー']].map(([h, c, j]) => `<a href="#${h}" data-c="${c}"><i></i>${j}</a>`).join('');
  document.body.appendChild(fx);

  /* ---------- ブラウン管の走査線 ---------- */
  const crt = document.createElement('div'); crt.id = 'tecrt'; crt.setAttribute('aria-hidden', 'true'); document.body.appendChild(crt);

  /* ---------- 数字3つでページへ（PC） ---------- */
  let dg = '', dgT = 0;
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || !/^[0-9]$/.test(e.key) || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || isX(cur())) return;
    dg += e.key; clearTimeout(dgT); pgB.textContent = 'P' + (dg + '___').slice(0, 3); hd.classList.add('typing');
    if (dg.length < 3) { dgT = setTimeout(() => { dg = ''; hd.classList.remove('typing'); pgB.textContent = 'P' + pgOf(cur()); }, 3000); return; }
    const n = +dg; dg = ''; hd.classList.remove('typing'); const h = hashOf(n);
    if (h) { if (h === cur()) pgB.textContent = 'P' + n; else location.hash = h; }
    else { pgB.textContent = 'P' + n; hd.classList.add('miss'); setTimeout(() => { hd.classList.remove('miss'); pgB.textContent = 'P' + pgOf(cur()); }, 1400); }
  });

  /* ---------- ページ切り替え：チャンネルを替える暗い砂嵐 ---------- */
  const ns = document.createElement('canvas'); ns.id = 'tens'; ns.width = 160; ns.height = 90; ns.setAttribute('aria-hidden', 'true'); document.body.appendChild(ns);
  const nx = ns.getContext('2d'); const id = nx.createImageData(160, 90); let nr = 0;
  const noise = () => { const d = id.data; for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 90; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } nx.putImageData(id, 0, 0); };
  const snow = ms => { if (calmT || LITE) return; ns.classList.add('on'); const t0 = performance.now(); cancelAnimationFrame(nr);
    const f = t => { noise(); if (t - t0 < ms) nr = requestAnimationFrame(f); else ns.classList.remove('on'); }; nr = requestAnimationFrame(f); };
  pageFx = (t, app) => {
    if (calmT) return;
    snow(320);
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'translateY(-3%)'}, {opacity: 0, transform: 'translateY(-3%)', offset: .45}, {opacity: 1, transform: 'translateY(.4%)', offset: .7}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 700, easing: 'steps(6,end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('文字放送モード中は使えません（フッターの「放送を終える」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '放送を終える（元の見た目）'; b.addEventListener('click', () => teGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.teoff')) { const n = document.getElementById('fnav'); const b = mk('teoff teoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.teoff')) mx.appendChild(mk('teoff'));

  const bg = document.createElement('div'); bg.id = 'tebgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  let first = true;
  const after = () => { const h = cur(); R.classList.toggle('tex', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); subT = 0; pgSet(pgOf(h), !first); first = false; };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('teok'), 30);
  setTimeout(() => { try { ach('teletext'); } catch (e) {} }, 1500);
};
