/* =========================================================
   ステンドグラス／ゴシック教会モード（尖ったアーチの窓・色ガラスの光・ろうそく）
   - 検索欄に「ステンドグラス」「きょうかい」「教会」「church」、またはPCでそのまま amen と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「聖堂を出る（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.GC_INSTALL = function () {
  const R = document.documentElement;
  const calmG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  /* 宝石の色（ルビー・サファイア・エメラルド・琥珀・アメジスト） */
  const JEWEL = ['#9b1b30', '#1d3f8f', '#1f6b4a', '#c98a1e', '#5b2a86', '#2a6f9a', '#b8452a', '#3b2f8f'];
  const mix = (a, b, t) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const okHex = c => /^#[0-9a-f]{6}$/i.test(c || '');

  /* ---------- 色ガラスのモザイク（鉛の線でつないだ、ふぞろいな四角と三角） ---------- */
  function mosaic(seed, base, cols, rows, id) {
    const rn = seeded(seed), W = 100, H = 100 * rows / cols, cw = W / cols, ch = H / rows;
    const pal = okHex(base) ? [base, mix(base, '#ffffff', .25), mix(base, '#000000', .3), ...JEWEL.slice(0, 5)] : JEWEL;
    const P = []; for (let y = 0; y <= rows; y++) { P[y] = []; for (let x = 0; x <= cols; x++) { const edge = x === 0 || y === 0 || x === cols || y === rows; P[y][x] = [x * cw + (edge ? 0 : (rn() - .5) * cw * .6), y * ch + (edge ? 0 : (rn() - .5) * ch * .6)]; } }
    const f = p => p.map(v => v.toFixed(2)).join(',');
    let g = '';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const a = P[y][x], b = P[y][x + 1], c = P[y + 1][x + 1], d = P[y + 1][x];
      const col = () => { const k = rn(); return k < .45 && okHex(base) ? pal[Math.floor(rn() * 3)] : pal[3 + Math.floor(rn() * (pal.length - 3))]; };
      const fill = (pts, cl) => `<polygon points="${pts.map(f).join(' ')}" fill="${cl}" fill-opacity="${(.72 + rn() * .26).toFixed(2)}"/>`;
      if (rn() < .45) { if (rn() < .5) g += fill([a, b, c], col()) + fill([a, c, d], col()); else g += fill([a, b, d], col()) + fill([b, c, d], col()); }
      else g += fill([a, b, c, d], col());
    }
    return {svg: `<svg class="gcmo" viewBox="0 0 ${W} ${H.toFixed(2)}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${id}l" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#fff6dc" stop-opacity=".45"/><stop offset=".6" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs><g stroke="#0c0a10" stroke-width=".55" stroke-linejoin="round">${g}</g><rect width="${W}" height="${H.toFixed(2)}" fill="url(#${id}l)"/></svg>`};
  }
  /* バラ窓 */
  function rose(seed, id) {
    const rn = seeded(seed), c = 50, pet = 12;
    const col = () => JEWEL[Math.floor(rn() * JEWEL.length)];
    let g = `<circle cx="${c}" cy="${c}" r="49" fill="#0c0a10"/>`;
    for (let i = 0; i < pet; i++) { const a = i * 360 / pet; g += `<g transform="rotate(${a} ${c} ${c})"><path d="M${c} ${c - 13}C${c - 9} ${c - 22} ${c - 8} ${c - 36} ${c} ${c - 46}C${c + 8} ${c - 36} ${c + 9} ${c - 22} ${c} ${c - 13}Z" fill="${col()}"/><circle cx="${c}" cy="${c - 40}" r="3.6" fill="${col()}"/><path d="M${c} ${c - 13}V${c - 46}" stroke="#0c0a10" stroke-width=".8"/></g>`;
      g += `<g transform="rotate(${a + 15} ${c} ${c})"><circle cx="${c}" cy="${c - 31}" r="4.2" fill="${col()}"/></g>`; }
    g += `<circle cx="${c}" cy="${c}" r="13" fill="${col()}"/>${Array.from({length: 6}, (_, i) => `<path d="M${c} ${c}L${(c + Math.cos(i * Math.PI / 3) * 13).toFixed(2)} ${(c + Math.sin(i * Math.PI / 3) * 13).toFixed(2)}" stroke="#0c0a10" stroke-width=".9"/>`).join('')}<circle cx="${c}" cy="${c}" r="5" fill="#e9c46a"/>`;
    return `<svg class="gcrose" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}g"><stop offset="0" stop-color="#fff5d6" stop-opacity=".55"/><stop offset=".7" stop-color="#fff5d6" stop-opacity="0"/></radialGradient></defs><g stroke="#0c0a10" stroke-width=".9" fill-opacity=".85">${g}</g><circle cx="50" cy="50" r="48" fill="url(#${id}g)"/><circle cx="50" cy="50" r="48.5" fill="none" stroke="#3a2f22" stroke-width="2"/><circle cx="50" cy="50" r="46.5" fill="none" stroke="#8a7346" stroke-width=".6"/></svg>`;
  }
  const rays = n => `<span class="gcrays" aria-hidden="true">${Array.from({length: n}, (_, i) => `<i style="--x:${(8 + i * (84 / Math.max(n - 1, 1))).toFixed(0)}%;--c:${JEWEL[(i * 3) % JEWEL.length]};--d:-${(i * 2.3).toFixed(1)}s"></i>`).join('')}</span>`;
  const candles = n => `<span class="gccan" aria-hidden="true">${Array.from({length: n}, (_, i) => `<i style="--h:${(30 + (i * 37) % 40)}px;--d:-${(i * .37).toFixed(2)}s"><b></b></i>`).join('')}</span>`;
  let gid = 0;

  /* ---------- 区画：石の壁と金の縁 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .gcp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'gcp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="gcno" aria-hidden="true">${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ', 'Ⅺ', 'Ⅻ'][n % 12]}</span>`);
      s.appendChild(p); s.classList.add('gcsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：聖堂の大窓 ---------- */
  function gcHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="gcg${c === mid ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}"><span class="gcfg">${fig(c)}</span></a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const lan = [0, 1, 2].map(i => `<span class="gclan l${i}">${mosaic(77 + i * 13, order[i] && order[i].color, 6, 16, 'gch' + (gid++)).svg}</span>`).join('');
    const hero = `<section class="gck"><div class="gchero">
        <div class="gcglass" aria-hidden="true">${lan}<span class="gcrw">${rose(4242, 'gcr' + (gid++))}</span></div>
        <span class="gctrc" aria-hidden="true"></span>
        ${rays(LITE ? 3 : 6)}
        <div class="gcfigs">${figs}</div>
        ${candles(LITE ? 5 : 9)}
        ${say ? `<p class="gcbal"><span>「${E(say)}」</span><small>── ${E(mid.short || mid.name)}</small></p>` : ''}
      </div>
      <div class="gcttl"><small>Cathedral of Characters</small><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="gcbtn" href="#chars">✠ 聖堂の奥へ ── 登場人物</a></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '本日のおつとめ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>✠</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="gcws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); const ac = (w.theme || {}).accent; return `<a href="#w-${E(w.id)}" style="--i:${i}"><span class="gcwf">${mosaic(500 + i * 31, okHex(ac) ? ac : JEWEL[i % JEWEL.length], 5, 6, 'gcw' + (gid++)).svg}${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="gcwl"><small>Chapel ${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ', 'Ⅺ', 'Ⅻ'][i % 12]}</small><b>${E(w.name)}</b><em>${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="gcintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="gchome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="gcrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = gcHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：その子の色のステンドグラスの窓 */
  { const f = charPage; charPage = c => { const h = hsh(c.id);
    const win = `<div class="gcglass" aria-hidden="true"><span class="gclan solo">${mosaic(h, c.color, 7, 12, 'gcc' + (gid++)).svg}</span></div><span class="gctrc" aria-hidden="true"></span>${rays(LITE ? 2 : 4)}${candles(LITE ? 3 : 5)}`;
    return f(c).replace('<div class="vis"', '<div class="vis gcvis"').replace(/(<span class="bign">)/, `${win}$1`).replace(/(<div class="info"[^>]*>)/, `$1<span class="gcno" aria-hidden="true">✠</span>`); }; }
  /* カード：尖ったアーチのステンドグラス */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="gccb" aria-hidden="true">${mosaic(hsh(c.id), c.color, 4, 6, 'gck' + (gid++)).svg}<i class="tr"></i></span>`); }

  /* ページ切り替え：色ガラスの光が、ゆっくり差しこんで消える（明るく光らせない） */
  const ld = document.createElement('div'); ld.id = 'gcld'; ld.setAttribute('aria-hidden', 'true');
  ld.innerHTML = `<i class="dk"></i><span class="gs">${mosaic(9090, '', 10, 7, 'gcl').svg}</span>`;
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmG) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[79, .2], [86, .4]], 'sine'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .45}, {opacity: 1}], {duration: LITE ? 350 : 1200, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('聖堂モード中は使えません（フッターの「聖堂を出る」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '✠ 聖堂を出る（元の見た目）'; b.addEventListener('click', () => gcGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.gcoff')) { const n = document.getElementById('fnav'); const b = mk('gcoff gcoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.gcoff')) mx.appendChild(mk('gcoff'));

  /* ---------- 背景：暗い聖堂と、色ガラスの光 ---------- */
  const bg = document.createElement('div'); bg.id = 'gcbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `<span class="st"></span><span class="ar"></span>${rays(LITE ? 3 : 5)}<span class="dust">${Array.from({length: LITE ? 14 : 30}, (_, i) => `<i style="--x:${(i * 37 % 100)}%;--y:${(i * 53 % 100)}%;--d:-${(i * 1.7 % 20).toFixed(1)}s;--s:${1 + i % 3}px"></i>`).join('')}</span>`;
  document.body.prepend(bg);

  const io = 'IntersectionObserver' in window && !calmG ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('gcin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .gcsec:not(.gcwa)').forEach(s => { s.classList.add('gcwa'); if (io) io.observe(s); else s.classList.add('gcin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('gcx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('gcok'), 30);
  setTimeout(() => { try { ach('church'); } catch (e) {} }, 1500);
};
