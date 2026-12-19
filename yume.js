/* =========================================================
   夢かわモード（パステルの空・ふわふわの雲・ホログラムのきらきら）
   - 検索欄に「ゆめかわ」「夢かわ」「yumekawa」、またはPCでそのまま dream と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「ゆめからさめる（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.YK_INSTALL = function () {
  const R = document.documentElement;
  const calmY = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const PAL = [['#ffd1e8', '#e3d4ff'], ['#d4f3ff', '#ffe1f3'], ['#e8dcff', '#c9f5ec'], ['#fff0c9', '#ffd6ea'], ['#cdeeff', '#e6d6ff'], ['#ffd9f0', '#d2f7f0']];

  /* ---------- ふわふわの部品 ---------- */
  const cloud = (x, y, s, o, d, cls) => `<i class="ykcl${cls ? ' ' + cls : ''}" style="--x:${x}%;--y:${y}%;--s:${s}px;--o:${o};--d:-${d}s"></i>`;
  const clouds = (k, band) => Array.from({length: k}, (_, i) => cloud(((i + .5) / k * 110 - 5 + rnd(-4, 4)).toFixed(0), (band + rnd(-6, 6)).toFixed(0), rnd(150, 300).toFixed(0), rnd(.75, 1).toFixed(2), rnd(0, 30).toFixed(0))).join('');
  const sparks = k => Array.from({length: k}, () => `<i class="yksp" style="--x:${rnd(0, 100).toFixed(0)}%;--y:${rnd(0, 92).toFixed(0)}%;--s:${rnd(8, 22).toFixed(0)}px;--d:-${rnd(0, 4).toFixed(1)}s;--c:${['#fff', '#ffe08a', '#ffc2e2', '#c9b8ff', '#a8f0e6'][Math.floor(Math.random() * 5)]}"></i>`).join('');
  const hearts = k => Array.from({length: k}, () => `<i class="ykht" style="--x:${rnd(2, 96).toFixed(0)}%;--y:${rnd(10, 90).toFixed(0)}%;--s:${rnd(10, 22).toFixed(0)}px;--d:-${rnd(0, 9).toFixed(1)}s;--c:${['#ffb3d6', '#d9c2ff', '#a9e9ff', '#ffd1e6'][Math.floor(Math.random() * 4)]}"></i>`).join('');
  const sky = (nc, ns, nh) => `<div class="yksky" aria-hidden="true"><span class="ykgr"></span><span class="ykrb"></span><span class="ykmoon"></span>${sparks(ns)}${calmY ? '' : hearts(nh)}<span class="ykclb">${clouds(nc, 78)}</span></div>`;
  const front = nc => `<div class="ykfront" aria-hidden="true">${clouds(nc, 96)}</div>`;

  /* ---------- 区画：ふわふわのガラス ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .ykp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'ykp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="ykno" aria-hidden="true">${['♡', '☆', '☾', '✿'][n % 4]}</span>`);
      s.appendChild(p); s.classList.add('yksec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：パステルの空 ---------- */
  function ykHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="ykg${c === mid ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}"><span class="ykfg">${fig(c)}</span></a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const hero = `<section class="ykk"><div class="ykhero">
        ${sky(LITE ? 6 : 9, LITE ? 12 : 24, LITE ? 5 : 10)}
        <div class="ykfigs">${figs}</div>
        ${front(LITE ? 5 : 8)}
        ${say ? `<p class="ykbal"><span>${E(say)}</span><small>${E(mid.short || mid.name)}</small></p>` : ''}
        <div class="ykttl"><small>dreamy pastel archive</small><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="ykbtn" href="#chars">♡ ゆめのなかで会う ♡</a></div>
      </div></section>`;
    const daily = `<section class="sec">${sh('DAILY', 'きょうのおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>♡</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>☆</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="ykws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); const p = PAL[i % PAL.length]; return `<a href="#w-${E(w.id)}" style="--p1:${p[0]};--p2:${p[1]};--i:${i}"><span class="ykwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="ykwl"><small>dream ${i + 1}</small><b>${E(w.name)}</b><em>${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="ykintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="ykhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="ykrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = ykHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis ykvis"').replace(/(<span class="bign">)/, `${sky(LITE ? 4 : 6, LITE ? 10 : 18, LITE ? 4 : 8)}${front(LITE ? 4 : 6)}$1`).replace(/(<div class="info"[^>]*>)/, `$1<span class="ykno" aria-hidden="true">♡</span>`); }
  /* カード：ホログラムのシール */
  { const f = cc; cc = c => { const p = PAL[hsh(c.id) % PAL.length];
    return f(c).replace('style="--cc:', `style="--p1:${p[0]};--p2:${p[1]};--cc:`).replace('<span class="dots"></span>', '<span class="ykcb" aria-hidden="true"><i class="hl"></i><i class="s1">✦</i><i class="s2">♡</i><i class="s3">☆</i></span>'); }; }

  /* ページ切り替え：♡と☆がふわっと上がる（画面を明るく光らせない） */
  const ld = document.createElement('div'); ld.id = 'ykld'; ld.setAttribute('aria-hidden', 'true'); document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmY) return;
    if (!LITE) { ld.innerHTML = '<b class="vl"></b>' + Array.from({length: 7}, (_, i) => `<b class="cl" style="--x:${(i / 6 * 100 + rnd(-6, 6)).toFixed(0)}%;--s:${rnd(260, 420).toFixed(0)}px;--d:${rnd(0, .12).toFixed(2)}s"></b>`).join('') + Array.from({length: 30}, () => `<i style="--x:${rnd(2, 98).toFixed(0)}%;--s:${rnd(20, 50).toFixed(0)}px;--d:${rnd(0, .3).toFixed(2)}s;--r:${rnd(-30, 30).toFixed(0)}deg;--c:${['#ff9ccc', '#c3a6ff', '#86d6f2', '#ffd36b', '#ffb3d6'][Math.floor(Math.random() * 5)]}">${Math.random() < .55 ? '♡' : '☆'}</i>`).join('');
      ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[84, .05], [88, .05], [91, .1]], 'sine'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, filter: 'blur(8px)', transform: 'translateY(16px)'}, {opacity: 0, filter: 'blur(8px)', transform: 'translateY(16px)', offset: .42}, {opacity: 1, filter: 'blur(0)', transform: 'none'}], {duration: LITE ? 350 : 1200, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('夢かわモード中は使えません（フッターの「ゆめからさめる」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '☾ ゆめからさめる（元の見た目）'; b.addEventListener('click', () => ykGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.ykoff')) { const n = document.getElementById('fnav'); const b = mk('ykoff ykoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.ykoff')) mx.appendChild(mk('ykoff'));

  /* ---------- 背景：パステルの空と、ただよう雲・きらきら ---------- */
  const bg = document.createElement('div'); bg.id = 'ykbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `<span class="g"></span>${Array.from({length: LITE ? 4 : 7}, (_, i) => cloud(rnd(-10, 100).toFixed(0), (10 + i * 13 + rnd(-4, 4)).toFixed(0), rnd(180, 340).toFixed(0), rnd(.35, .6).toFixed(2), rnd(0, 60).toFixed(0), 'bg')).join('')}${sparks(LITE ? 14 : 30)}`;
  document.body.prepend(bg);

  /* タップ・なぞる：きらきらと♡がこぼれる */
  if (!calmY) { let last = 0;
    const pop = (x, y, n) => { for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.className = 'ykpop'; s.textContent = ['♡', '✦', '☆', '♡'][Math.floor(Math.random() * 4)]; s.style.cssText = `left:${x}px;top:${y}px;--dx:${rnd(-30, 30).toFixed(0)}px;--dy:${rnd(-50, -14).toFixed(0)}px;--c:${['#ff9ccc', '#b9a0ff', '#7fd8f0', '#ffd36b'][Math.floor(Math.random() * 4)]}`; document.body.appendChild(s); setTimeout(() => s.remove(), 900); } };
    document.addEventListener('pointerdown', e => { if (e.target.closest('input,textarea,select')) return; pop(e.clientX, e.clientY, 4); }, {passive: true});
    if (!LITE && matchMedia('(pointer:fine)').matches) document.addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 70) return; last = t; pop(e.clientX, e.clientY, 1); }, {passive: true}); }

  const io = 'IntersectionObserver' in window && !calmY ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ykin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .yksec:not(.ykwa)').forEach(s => { s.classList.add('ykwa'); if (io) io.observe(s); else s.classList.add('ykin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('ykx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('ykok'), 30);
  setTimeout(() => { try { ach('yume'); } catch (e) {} }, 1500);
};
