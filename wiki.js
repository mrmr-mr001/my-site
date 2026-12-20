/* =========================================================
   うちの子Wikiモード（百科事典サイト風：左のサイドバー・記事・基本情報の枠・目次・カテゴリ）
   - 検索欄に「Wiki」「百科事典」「ひゃっかじてん」、またはPCでそのまま wiki と打つと入る／もう一度で戻る
   - 戻るときはサイドバー・フッター・メニューの「元の見た目に戻す」から
   - 記事の文章は、データ（名前・よみ・世界・役割・口ぐせ・プロフィール）をつなげて組み立てるだけ。新しい設定やセリフは作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.WI_INSTALL = function () {
  const R = document.documentElement;
  const calmW = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const NAME = 'うちの子大百科';
  const Wd = id => WORLDS.find(w => w.id === id);
  const d8 = () => { const d = new Date(); return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; };

  /* ---------- 区画：記事の節 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .wibx')) return;
      const p = document.createElement('div'); p.className = 'wibx';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('wisec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  /* 記事の冒頭の一文（データをつなげるだけ） */
  const isYomi = c => c.kana && c.kana !== c.name && /^[ぁ-ゖァ-ヺー・\s　]+$/.test(c.kana);
  const lead = c => { const w = Wd(c.world); const yomi = isYomi(c) ? c.kana : ''; const en = EN(c);
    return `<b>${E(c.name)}</b>（${[yomi, en].filter(Boolean).map(E).join('、')}）は、${w ? `『<a href="#w-${E(w.id)}">${E(w.name)}</a>』に登場する` : ''}キャラクター。${c.role ? E(c.role) + '。' : ''}`; };
  const thumb = (c, cap) => `<figure class="withm"><a href="#c-${E(c.id)}" aria-label="${E(c.name)}">${fig(c)}</a><figcaption>${cap}</figcaption></figure>`;

  /* ---------- トップ：メインページ ---------- */
  function wiHome() {
    const pub = PUB(), pick = kvPicks().filter(noSecret)[0];
    const welcome = `<div class="wiwel"><h1>ようこそ <b>${NAME}</b> へ</h1><p>${E(SITE.en || SITE.title)} の、うちの子の百科事典です。現在の記事数は <a href="#chars">${pub.length}</a> 件、ポータルは <a href="#worlds">${WORLDS.length}</a> 件。</p>${todLine()}</div>`;
    const feat = pick ? `<div class="wimb g"><h2>今日の一人</h2><div class="b">${thumb(pick, E(pick.name))}<p>${lead(pick)}</p>${pick.catch ? `<p class="q">${E(pick.catch)}</p>` : ''}<p class="mr"><a href="#c-${E(pick.id)}">続きを読む…</a></p></div></div>` : '';
    const nw = NEWSL().slice(0, 6).map(n => `<li><span>${E(n.date)}</span> ― <a href="#news">${E(n.title)}</a></li>`).join('');
    const news = nw ? `<div class="wimb b"><h2>新しい記事・更新</h2><div class="b"><ul class="wili">${nw}</ul><p class="mr"><a href="#news">更新履歴をすべて見る</a></p></div></div>` : '';
    const portal = `<div class="wimb p"><h2>ポータル：世界観</h2><div class="b"><ul class="wipo">${WORLDS.map(w => { const n = pub.filter(c => c.world === w.id).length; return `<li><a href="#w-${E(w.id)}">${E(w.name)}</a><small>${n}件</small></li>`; }).join('')}</ul></div></div>`;
    const day = `<div class="wimb y"><h2>今日は何の日</h2><div class="b"><p><b>${d8()}</b></p>${bdayBanner() ? '<p>今日が誕生日の子がいます。</p>' : '<p>今日が誕生日の子は、いないみたい。</p>'}<p class="mr"><a href="#" data-wirand>おまかせ表示で記事を開く</a></p></div></div>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', '記事一覧')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">すべての記事</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return `<section class="wik">${welcome}<div class="wimain"><div>${feat}${news}</div><div>${day}${portal}</div></div></section><div class="wihome">${wrapSecs(bdayBanner() + seasonBanner() + daily + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = wiHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)).replace('<section class="wk"', `<p class="wiport" aria-hidden="true">ポータル</p><section class="wk"`); }
  /* キャラページ：記事＋基本情報の枠 */
  { const f = charPage; charPage = c => { const w = Wd(c.world);
    const rows = [[isYomi(c) ? 'よみ' : '別名', c.kana && c.kana !== c.name ? c.kana : ''], ['英字表記', EN(c)], ['登場', w ? `<a href="#w-${E(w.id)}">${E(w.name)}</a>` : '', 1], ['役割', c.role], ...(c.profile || [])].filter(r => r[1]);
    const ib = `<aside class="wiib" aria-label="基本情報"><p class="wiih" style="--ic:${E(c.color || '#a2a9b1')}">${E(c.name)}</p><table>${rows.map(r => `<tr><th>${E(r[0])}</th><td>${r[2] ? r[1] : E(r[1])}</td></tr>`).join('')}</table></aside>`;
    return f(c).replace('<div class="vis"', '<div class="vis wivis"').replace(/(<div class="info"[^>]*>)/, `${ib}$1<div class="witb" aria-hidden="true"><span class="on">記事</span><a href="#talks">ノート</a><span class="sp"></span><span class="on">閲覧</span><a href="#news">履歴表示</a></div>`)
      .replace(/(<h1>[\s\S]*?<\/h1>)/, `$1<p class="wifrom">出典：${NAME}</p><p class="wilead">${lead(c)}</p>`)
      .replace(/<\/div><\/div><\/section>$/, `<div class="wicat">カテゴリ：${w ? `<a href="#w-${E(w.id)}">${E(w.name)}の登場人物</a>` : ''}${c.role ? ` ｜ <span>${E(c.role)}</span>` : ''} ｜ <a href="#chars">キャラクター</a></div></div></div></section>`); }; }
  /* カード：サムネイル枠 */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', ''); }

  /* 節の見出しを日本語の記事の見出しにして、目次をつける */
  const HN = {PROFILE: 'プロフィール', COLOR: '配色', STORY: '経歴・物語', RELATION: '人間関係', TALK: '掛け合い', GALLERY: 'ギャラリー', PROMPT: 'プロンプト'};
  const toc = () => { const info = document.querySelector('.cs .info'); if (!info || info.querySelector('.witoc')) return;
    const hs = [...info.querySelectorAll(':scope > .h2')].filter(h => !(h.nextElementSibling && h.nextElementSibling.matches('.prof')));
    hs.forEach((h, i) => { const k = h.textContent.trim().toUpperCase(); h.dataset.n = i + 1; h.id = 'wis' + (i + 1); h.textContent = HN[k] || h.textContent; });
    if (hs.length < 2) return;
    const t = document.createElement('div'); t.className = 'witoc'; t.innerHTML = `<p>目次</p><ol>${hs.map((h, i) => `<li><a href="javascript:void 0" data-wito="wis${i + 1}"><b>${i + 1}</b> ${E(h.textContent)}</a></li>`).join('')}</ol>`;
    hs[0].before(t); };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-wito]'); if (a) { e.preventDefault(); const h = document.getElementById(a.dataset.wito); if (h) h.scrollIntoView({behavior: calmW ? 'auto' : 'smooth', block: 'start'}); return; }
    const r = e.target.closest('[data-wirand]'); if (r) { e.preventDefault(); const pub = PUB(); const c = pub[Math.floor(Math.random() * pub.length)]; if (c) location.hash = 'c-' + c.id; }
  });

  /* ---------- 左のサイドバー ---------- */
  const sb = document.createElement('nav'); sb.id = 'wisb'; sb.setAttribute('aria-label', 'サイドバー');
  sb.innerHTML = `<a class="lg" href="#home"><span class="mk" aria-hidden="true">百</span><b>${NAME}</b><small>${E(SITE.en || SITE.title)}</small></a>
    <p class="h">案内</p><ul><li><a href="#home">メインページ</a></li><li><a href="#chars">記事一覧</a></li><li><a href="#worlds">ポータル：世界観</a></li><li><a href="#news">最近の更新</a></li><li><a href="#" data-wirand>おまかせ表示</a></li></ul>
    <p class="h">読みもの</p><ul><li><a href="#relations">関係図</a></li><li><a href="#talks">掛け合い</a></li><li><a href="#gallery">ギャラリー</a></li></ul>
    <p class="h">ツール</p><ul><li><a href="#prompts">配布物</a></li><li><button type="button" class="wioff0">元の見た目に戻す</button></li></ul>`;
  document.body.appendChild(sb);
  sb.querySelector('.wioff0').addEventListener('click', () => wiGo(false));

  /* ---------- ページ切り替え：上の細い読み込みバー ---------- */
  const pb = document.createElement('div'); pb.id = 'wipb'; pb.setAttribute('aria-hidden', 'true'); document.body.appendChild(pb);
  pageFx = (t, app) => {
    setTimeout(toc, 0);
    if (calmW) return;
    if (!LITE) { pb.classList.remove('go'); void pb.offsetWidth; pb.classList.add('go'); }
    app.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 0, transform: 'translateY(6px)', offset: .3}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 600, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('Wikiモード中は使えません（サイドバーの「元の見た目に戻す」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '元の見た目に戻す'; b.addEventListener('click', () => wiGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.wioff')) { const n = document.getElementById('fnav'); const b = mk('wioff wioff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.wioff')) mx.appendChild(mk('wioff'));

  const bg = document.createElement('div'); bg.id = 'wibgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('wix', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    sb.querySelectorAll('a[href^="#"]').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
    if (h.startsWith('c-')) setTimeout(toc, 30); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('wiok'), 30);
  setTimeout(() => { try { ach('wiki'); } catch (e) {} }, 1500);
};
