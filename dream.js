/* =========================================================
   夢の中モード（ドリームコア：色あせた空・ざらついた写真・ふしぎな言葉と矢印）
   - 検索欄に「ドリームコア」「どりーむこあ」「まどろみ」「dreamcore」、またはPCでそのまま sleep と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「目をさます（元の見た目）」からでも
   - こわがらせる演出（いきなり出てくるもの・大きな音）はなし。静かな違和感だけ
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.DM_INSTALL = function () {
  const R = document.documentElement;
  const calmD = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  /* 画面にうかぶ言葉（サイトの言葉。キャラのセリフではない） */
  const WORDS = ['ここ、来たことある？', 'ずっと待ってたよ', 'おかえりなさい', 'ここは安全です', 'もう少しだけ、ここにいて', '目が覚めても、覚えていてね', 'だれもいないよ', 'この先は行きどまり', 'まだ夢のなか', 'あの夏の日みたい', 'こっちだよ', '大丈夫、こわくない'];
  const pick = (a, k) => { const c = a.slice(), o = []; while (o.length < k && c.length) o.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]); return o; };
  const stamp = h => `'${String(90 + h % 10)}  ${1 + (h >>> 3) % 12}  ${1 + (h >>> 7) % 28}`;

  /* ---------- 空と床 ---------- */
  const sky = (k, wd) => `<div class="dmsky" aria-hidden="true"><span class="dmgr"></span><span class="dmcl">${Array.from({length: k}, (_, i) => `<i style="--x:${(i / k * 110 - 5 + rnd(-5, 5)).toFixed(0)}%;--y:${rnd(8, 52).toFixed(0)}%;--s:${rnd(160, 360).toFixed(0)}px;--d:-${rnd(0, 80).toFixed(0)}s"></i>`).join('')}</span><span class="dmsun"></span><span class="dmfl"></span>${pick(WORDS, wd).map((w, i) => `<b class="dmw" style="--x:${rnd(6, 70).toFixed(0)}%;--y:${rnd(8, 60).toFixed(0)}%;--r:${rnd(-6, 6).toFixed(1)}deg;--d:${(1.2 + i * 1.4).toFixed(1)}s">${w}</b>`).join('')}</div>`;
  const ARROW = '<svg class="dmar" viewBox="0 0 120 60" aria-hidden="true"><path d="M6 44C30 20 60 14 98 24" fill="none" stroke="#e0201a" stroke-width="5" stroke-linecap="round"/><path d="M84 10l18 14-20 10" fill="none" stroke="#e0201a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- 区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .dmp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'dmp';
      while (s.firstChild) p.appendChild(s.firstChild);
      if (n % 3 === 1) p.insertAdjacentHTML('afterbegin', `<span class="dmno" aria-hidden="true">${WORDS[(n * 5) % WORDS.length]}</span>`);
      s.appendChild(p); s.classList.add('dmsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ ---------- */
  function dmHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="dmg${c === mid ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}"><span class="dmfg">${fig(c)}</span>${c === mid ? `<span class="dmyou">${ARROW}<b>この子</b></span>` : ''}</a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const hero = `<section class="dmk"><div class="dmhero">${sky(LITE ? 5 : 8, LITE ? 2 : 4)}<div class="dmfigs">${figs}</div><span class="dmgrain" aria-hidden="true"></span><span class="dmdate" aria-hidden="true">${stamp(hsh(mid ? mid.id : 'x'))}</span></div>
      <div class="dmttl"><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}${say ? `<p class="dmsay">「${E(say)}」<small>── ${E(mid.short || mid.name)}</small></p>` : ''}<a class="dmbtn" href="#chars">→ もっと奥へ（登場人物）</a></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', 'きょうのこと')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>○</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>△</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>□</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="dmws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--i:${i};--r:${((i % 3) - 1) * 1.6}deg"><span class="dmwf">${cs.slice(0, 1).map(c => fig(c)).join('')}<i class="dt">${stamp(hsh(w.id))}</i></span><span class="dmwl"><b>${E(w.name)}</b><em>${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="dmintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="dmhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="dmrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = dmHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis dmvis"').replace(/(<span class="bign">)/, `${sky(LITE ? 4 : 6, LITE ? 1 : 2)}<span class="dmgrain" aria-hidden="true"></span><span class="dmdate" aria-hidden="true">${stamp(hsh(c.id))}</span>$1`); }
  /* カード：色あせた写真と日付 */
  { const f = cc; cc = c => { const h = hsh(c.id); return f(c).replace('style="--cc:', `style="--r:${((h % 5) - 2) * .8}deg;--cc:`).replace('<span class="dots"></span>', `<span class="dmcb" aria-hidden="true"><i class="sk"></i><i class="gn"></i><i class="dt">${stamp(h)}</i>${h % 7 === 0 ? `<i class="cap">${WORDS[h % WORDS.length]}</i>` : ''}</span>`); }; }

  /* ページ切り替え：まばたき（まぶたが閉じて、ひらく。白く光らせない） */
  const ld = document.createElement('div'); ld.id = 'dmld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<i class="t"></i><i class="b"></i><p></p>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmD) return;
    if (!LITE) { ld.querySelector('p').textContent = Math.random() < .5 ? WORDS[Math.floor(Math.random() * WORDS.length)] : ''; ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[67, .25]], 'sine'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, filter: 'blur(10px)'}, {opacity: 0, filter: 'blur(10px)', offset: .5}, {opacity: 1, filter: 'blur(0)'}], {duration: LITE ? 350 : 1300, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('夢の中モード中は使えません（フッターの「目をさます」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '目をさます（元の見た目）'; b.addEventListener('click', () => dmGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.dmoff')) { const n = document.getElementById('fnav'); const b = mk('dmoff dmoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.dmoff')) mx.appendChild(mk('dmoff'));

  /* ---------- 背景：色あせた空、ざらつき、ときどき浮かぶ言葉 ---------- */
  const bg = document.createElement('div'); bg.id = 'dmbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `<span class="g"></span><span class="c">${Array.from({length: LITE ? 4 : 7}, (_, i) => `<i style="--x:${(i * 17 + 5) % 100}%;--y:${8 + (i * 23) % 60}%;--s:${200 + (i * 53) % 220}px;--d:-${(i * 13) % 90}s"></i>`).join('')}</span><span class="n"></span><span class="v"></span>`;
  document.body.prepend(bg);
  const fl = document.createElement('div'); fl.id = 'dmfloat'; fl.setAttribute('aria-hidden', 'true'); document.body.appendChild(fl);
  if (!calmD && !LITE) setInterval(() => { if (document.hidden || isX(cur()) || fl.childElementCount > 1 || innerWidth < 1100) return; const b = document.createElement('b'); b.textContent = WORDS[Math.floor(Math.random() * WORDS.length)]; b.style.cssText = `left:${(Math.random() < .5 ? rnd(1, 6) : rnd(84, 90)).toFixed(0)}%;top:${rnd(20, 80).toFixed(0)}%;writing-mode:vertical-rl`; fl.appendChild(b); setTimeout(() => b.remove(), 7000); }, 9000);

  const io = 'IntersectionObserver' in window && !calmD ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('dmin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .dmsec:not(.dmwa)').forEach(s => { s.classList.add('dmwa'); if (io) io.observe(s); else s.classList.add('dmin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('dmx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('dmok'), 30);
  setTimeout(() => { try { ach('dreamcore'); } catch (e) {} }, 1500);
};
