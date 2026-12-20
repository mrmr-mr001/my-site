/* =========================================================
   CD-ROMモード（2000年ごろの付録CD-ROM：銀色の起動メニュー・ゼリーみたいなボタン・CDケースのカード）
   - 検索欄に「CD-ROM」「おまけ」「ふろく」、またはPCでそのまま cdrom と打つと入る／もう一度で戻る
   - 戻るときは起動メニューの「終了」、フッター・メニューの「ディスクを取り出す（元の見た目）」から
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.CD_INSTALL = function () {
  const R = document.documentElement;
  const calmC = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const PUB = () => CHARS.filter(noSecret);
  const no = c => { const i = PUB().findIndex(x => x.id === c.id); return String(i >= 0 ? i + 1 : 0).padStart(3, '0'); };
  const TITLE = 'うちの子図鑑';
  const disc = cls => `<span class="cddisc${cls ? ' ' + cls : ''}" aria-hidden="true"><i></i></span>`;

  /* ---------- 区画：銀色のパネル ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .cdpn')) return;
      const p = document.createElement('div'); p.className = 'cdpn';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('cdsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：起動メニュー ---------- */
  const MENU = [['chars', 'キャラクター図鑑', 'CHARACTER'], ['worlds', 'ワールド紹介', 'WORLD'], ['relations', 'かんけい図', 'RELATION'], ['talks', 'かけあい劇場', 'TALK'], ['gallery', 'ギャラリー', 'GALLERY'], ['news', 'お知らせ', 'NEWS'], ['gacha', 'おまけ', 'BONUS']];
  function cdHome() {
    const T = E(SITE.en || SITE.title), pub = PUB();
    const pick = kvPicks().filter(noSecret)[0];
    const btns = MENU.map(([h, j, e], k) => `<a class="cdgel" href="#${h}" style="--h:${[200, 280, 330, 20, 160, 50, 250][k]}"><span class="orb" aria-hidden="true"></span><span class="tx"><b>${j}</b><small>${e}</small></span></a>`).join('')
      + `<button type="button" class="cdgel cdquit" style="--h:0"><span class="orb" aria-hidden="true"></span><span class="tx"><b>終了</b><small>EXIT</small></span></button>`;
    const feat = pick ? `<div class="cdfeat"><p class="cdlab">PICK UP!</p><a class="cdped" href="#c-${E(pick.id)}" aria-label="${E(pick.name)}">${fig(pick)}<span class="cdgl" aria-hidden="true"></span></a><p class="cdfn"><small>No.${no(pick)}</small><b>${E(pick.name)}</b></p>${pm(pick) ? `<p class="cdfq">「${E(pm(pick))}」</p>` : ''}</div>` : '';
    const hero = `<section class="cdk"><div class="cdapp"><div class="cdcap" aria-hidden="true"><span class="cdrv"></span><b>${T} ― ${TITLE}</b><span class="cdrv"></span></div>
      <div class="cdscr"><div class="cdmain"><div class="cdlogo">${disc('big')}<div><h1>${TITLE}</h1><p class="v">${T} <em>Ver.1.0</em></p><p class="j">${E(SITE.sub || SITE.title)}</p></div></div>
        <nav class="cdmenu" aria-label="メニュー">${btns}</nav>${todLine()}</div>${feat}</div>
      <div class="cdst" aria-hidden="true"><span>収録キャラクター ${pub.length}人</span><span>ワールド ${WORLDS.length}</span><span class="r">推奨環境：Pentium 166MHz以上／メモリ32MB以上／256色以上</span></div></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター図鑑')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="cdhome">${wrapSecs(bdayBanner() + seasonBanner() + news + daily + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }
  document.addEventListener('click', e => { if (e.target.closest('.cdquit')) cdGo(false); });

  /* ---------- 差し替え ---------- */
  pages.home = cdHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：図鑑ビューア＋図鑑データ */
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis cdvis"')
      .replace(/(<span class="bign">)/, `<span class="cdvt" aria-hidden="true"><span class="cdrv"></span><b>No.${no(c)}　${E(c.name)}</b><span class="cdrv"></span></span><span class="cdgl cdvg" aria-hidden="true"></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="cdtag" aria-hidden="true"><span>図鑑データ</span><b>No.${no(c)}</b></p>`); }
  /* カード：CDケース */
  { const f = cc; cc = c => f(c).replace('style="--cc:', `style="--hu:${hsh(c.id) % 360};--cc:`).replace('<span class="dots"></span>', `<span class="cdcase" aria-hidden="true"><i class="hg"></i><i class="cdgs"></i><b>No.${no(c)}</b></span>`); }

  /* ---------- ページ切り替え：読み込み中の小窓 ---------- */
  const ld = document.createElement('div'); ld.id = 'cdld'; ld.setAttribute('aria-hidden', 'true');
  ld.innerHTML = `<div class="b">${disc('sm')}<div><p>読み込み中...</p><span class="cdbar">${'<i></i>'.repeat(12)}</span></div></div>`;
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmC) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[98, .015], [0, .03], [101, .015], [0, .04], [97, .015]], 'square'); } catch (e) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .55}, {opacity: 1}], {duration: LITE ? 300 : 900, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('CD-ROMモード中は使えません（起動メニューの「終了」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'ディスクを取り出す（元の見た目）'; b.addEventListener('click', () => cdGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.cdoff')) { const n = document.getElementById('fnav'); const b = mk('cdoff cdoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.cdoff')) mx.appendChild(mk('cdoff'));

  const bg = document.createElement('div'); bg.id = 'cdbgp'; bg.setAttribute('aria-hidden', 'true'); bg.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="s3"></i>'; document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('cdx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('cdok'), 30);
  setTimeout(() => { try { ach('cdrom'); } catch (e) {} }, 1500);
};
