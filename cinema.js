/* =========================================================
   昔の映画館モード（赤いビロードの幕・スクリーンに映るうちの子・ロビーの上映ポスター）
   - 検索欄に「映画館」「えいが」「シネマ」、またはPCでそのまま cinema と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニューの「映画館を出る（元の見た目）」、ロビーの「出口」から
   - ページを替えるたびに幕が閉じて、また開く
   - 作品のあらすじや宣伝文句は作らない。スクリーンの字幕は、データにある口ぐせ・セリフだけを使う
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.EG_INSTALL = function () {
  const R = document.documentElement;
  const calmG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const linesOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L; };
  const WD = '日月火水木金土';

  /* ---------- 区画：パンフレットの紙 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .egp')) return;
      const p = document.createElement('div'); p.className = 'egp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('egsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：場内（スクリーン）とロビー ---------- */
  let subK = 0;
  function egHome() {
    const T = E(SITE.en || SITE.title), pub = PUB(), d = new Date();
    const pks = kvPicks().filter(noSecret); const pick = pks.find(c => c.image) || pks[0];
    const w = pick ? Wd(pick.world) : null;
    const seats = `<div class="egseat" aria-hidden="true">${[0, 1, 2].map(r => `<div class="egrw egr${r}">${'<i></i>'.repeat(14 + r * 2)}</div>`).join('')}</div>`;
    const screen = `<section class="egk"><div class="egth"><div class="egbeam" aria-hidden="true"><i></i></div>
      <div class="egscr"><div class="egin">${pick ? `<a class="egfw" href="#c-${E(pick.id)}" aria-label="${E(pick.name)}">${fig(pick)}</a><p class="egtl"><small>本日の上映</small><b>${E(pick.name)}</b>${w ? `<em>『${E(w.name)}』より</em>` : ''}</p><p class="egsb" data-id="${E(pick.id)}">${E(linesOf(pick)[0] || '')}</p>` : `<p class="egtl"><b>${T}</b></p>`}<i class="eggr" aria-hidden="true"></i><i class="egsc" aria-hidden="true"></i></div></div>
      <div class="egcur egl" aria-hidden="true"></div><div class="egcur egr" aria-hidden="true"></div><div class="egval" aria-hidden="true"></div>${seats}</div></section>`;
    const marquee = `<div class="egmq"><div class="egbl" aria-hidden="true"></div><p class="eghh">NOW SHOWING ― 上映中</p><ul>${WORLDS.map(x => { const n = pub.filter(c => c.world === x.id).length; return n ? `<li><a href="#w-${E(x.id)}"><b>${E(x.name)}</b><small>出演 ${n}名</small></a></li>` : ''; }).join('')}</ul><div class="egbl egbb" aria-hidden="true"></div></div>`;
    const ticket = `<div class="egtk"><a class="egtc" href="#gacha"><span class="eglb">入場券</span><b>${GA.last === dayKey() ? '本日のガチャ　使用済' : '本日のガチャ'}</b><small>${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）限り有効</small><span class="egno">No.${String(hsh(dayKey()) % 100000).padStart(5, '0')}</span></a><a class="egtc egtg" href="#omikuji"><span class="eglb">半券</span><b>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじ'}</b><small>一日一回</small></a><a class="egtc egtp" href="#mail"><span class="eglb">ご案内</span><b>${Object.values(MAIL).filter(m => !m.read).length ? '未読のお手紙があります' : 'お手紙'}</b><small>ロビー受付</small></a></div>`;
    const lobby = `<section class="eglob"><p class="eglh">ロビー</p>${marquee}${ticket}<div class="egtod">${todLine()}</div><button type="button" class="egexit">出口</button></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '近日上映・お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const chars = `<section class="sec">${sh('CAST', '出演者のポスター')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">すべての出演者</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'スチール写真')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    subK = 0;
    return screen + lobby + `<div class="eghome">${wrapSecs(bdayBanner() + seasonBanner() + news + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }
  /* 字幕：その子のセリフを順番に */
  setInterval(() => { const s = document.querySelector('.egscr .egsb'); if (!s || document.hidden) return; const c = CHARS.find(x => x.id === s.dataset.id); if (!c) return; const L = linesOf(c); if (L.length < 2) return;
    subK = (subK + 1) % L.length; s.classList.add('off'); setTimeout(() => { s.textContent = L[subK]; s.classList.remove('off'); }, 400); }, 7000);
  document.addEventListener('click', e => { if (e.target.closest('.egexit')) egGo(false); });

  /* ---------- 差し替え ---------- */
  pages.home = egHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：スクリーン＋パンフレット */
  { const f = charPage; charPage = c => { const w = Wd(c.world);
    return f(c).replace('<div class="vis"', '<div class="vis egvis"').replace(/(<span class="bign">)/, `<span class="egvc egl" aria-hidden="true"></span><span class="egvc egr" aria-hidden="true"></span><i class="egvg" aria-hidden="true"></i>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="egpm" aria-hidden="true"><span>パンフレット</span><b>${w ? '『' + E(w.name) + '』' : ''}</b></p>`); }; }
  /* カード：上映ポスター */
  { const f = cc; cc = c => { const w = Wd(c.world); return f(c).replace('style="--cc:', `style="--hu:${hsh(c.id) % 360};--cc:`).replace('<span class="dots"></span>', `<span class="egps" aria-hidden="true"><i class="egtt">${w ? E(w.name) : ''}</i><i class="egcc">出演　${E(c.name)}</i></span>`); }; }

  /* ---------- ページ切り替え：幕が閉じて、開く ---------- */
  const ct = document.createElement('div'); ct.id = 'egct'; ct.setAttribute('aria-hidden', 'true'); ct.innerHTML = '<i class="egl"></i><i class="egr"></i>'; document.body.appendChild(ct);
  pageFx = (t, app) => {
    if (calmG) return;
    if (!LITE) { ct.classList.remove('go'); void ct.offsetWidth; ct.classList.add('go'); try { sfx([[40, .04], [0, .05], [40, .04], [0, .05], [40, .04]], 'triangle'); } catch (e) {} }
    app.animate([{opacity: 0}, {opacity: 0, offset: .5}, {opacity: 1}], {duration: LITE ? 300 : 1000, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('映画館モード中は使えません（ロビーの「出口」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '映画館を出る（元の見た目）'; b.addEventListener('click', () => egGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.egoff')) { const n = document.getElementById('fnav'); const b = mk('egoff egoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.egoff')) mx.appendChild(mk('egoff'));

  const bg = document.createElement('div'); bg.id = 'egbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('egx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('egok'), 30);
  setTimeout(() => { try { ach('cinema'); } catch (e) {} }, 1500);
};
