/* =========================================================
   通販サイトモード（ネットのお店風：上の大きな検索窓・カテゴリ・商品ページ・カート）
   - 検索欄に「通販」「ショップ」「おかいもの」、またはPCでそのまま shop と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニューの「お店を出る（元の見た目）」から
   - うちの子は売り物ではないので、値段はすべて「非売品」。カートは本当のお気に入りと同じ（入れるとお気に入りに入る）
   - お客さんのレビューや評価の星は作らない（いない人の声になるので）。キャラの言葉は、データにある言葉だけを使う
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.EC_INSTALL = function () {
  const R = document.documentElement;
  const calmE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const SHOP = 'うちの子ストア';
  const no = c => { const i = PUB().findIndex(x => x.id === c.id); return 'OC-' + String(i >= 0 ? i + 1 : 0).padStart(4, '0'); };
  const CART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 1.9-1.4L21 8H6.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.6" fill="currentColor"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/></svg>`;

  /* ---------- 区画：白い棚 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .ecbx')) return;
      const p = document.createElement('div'); p.className = 'ecbx';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('ecsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const item = c => { const w = Wd(c.world); return `<a class="ecit" href="#c-${E(c.id)}"><span class="i">${fig(c)}</span><span class="n">${E(c.name)}</span><span class="w">${w ? E(w.name) : ''}</span><span class="p">非売品</span></a>`; };

  /* ---------- トップ：お店の入口 ---------- */
  function ecHome() {
    const pub = PUB(), picks = kvPicks().filter(noSecret).slice(0, 6);
    const ns = NEWSL().slice(0, 3);
    const slides = ns.map((n, k) => { const c = picks[k] || pub[k]; return `<a class="ecsl${k ? '' : ' on'}" href="#news" data-k="${k}"><span class="tx"><small>${E(n.date)}</small><b>${E(n.title)}</b><em>くわしく見る ›</em></span>${c ? `<span class="f">${fig(c)}</span>` : ''}</a>`; }).join('');
    const ban = ns.length ? `<div class="ecban">${slides}<div class="dots" aria-hidden="true">${ns.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div></div>` : '';
    const cats = `<div class="eccat"><p class="ech">カテゴリから探す</p><div class="g">${WORLDS.map(w => { const cs = pub.filter(c => c.world === w.id); const c = cs[0]; return c ? `<a href="#w-${E(w.id)}"><span class="i">${fig(c)}</span><b>${E(w.name)}</b><small>${cs.length}点</small></a>` : ''; }).join('')}</div></div>`;
    const rec = picks.length ? `<div class="ecrow"><p class="ech">あなたへのおすすめ<a href="#chars">もっと見る ›</a></p><div class="ecsc">${picks.map(item).join('')}</div></div>` : '';
    const favs = FAV.map(C).filter(noSecret);
    const cart = favs.length ? `<div class="ecrow"><p class="ech">カートの中身（お気に入り）<a href="#favs">カートを見る ›</a></p><div class="ecsc">${favs.slice(0, 10).map(item).join('')}</div></div>` : '';
    const svc = `<div class="ecsvc"><a href="#gacha"><b>${GA.last === dayKey() ? '今日のガチャは引きました' : '毎日ひけるガチャ'}</b><small>1日1回</small></a><a href="#omikuji"><b>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじ'}</b><small>運だめし</small></a><a href="#mail"><b>${Object.values(MAIL).filter(m => !m.read).length ? '未読のお手紙があります' : 'お手紙'}</b><small>メッセージ</small></a></div>`;
    const chars = `<section class="sec">${sh('ALL ITEMS', 'すべての商品')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">一覧で見る</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return `<section class="eck">${ban}${svc}${cats}${rec}${cart}<div class="ectod">${todLine()}</div></section><div class="echome">${wrapSecs(bdayBanner() + seasonBanner() + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }
  /* 横にすべるバナー */
  let slT = 0;
  const slide = () => { const b = document.querySelector('.ecban'); if (!b || document.hidden) return; const ss = [...b.querySelectorAll('.ecsl')]; if (ss.length < 2) return;
    const k = (ss.findIndex(s => s.classList.contains('on')) + 1) % ss.length; ss.forEach((s, i) => s.classList.toggle('on', i === k)); b.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('on', i === k)); };
  if (!calmE) slT = setInterval(slide, 6000);

  /* ---------- 差し替え ---------- */
  pages.home = ecHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)).replace('<section class="wk"', `<p class="ecbc"><a href="#home">${SHOP}</a> › <a href="#worlds">カテゴリ</a> › ${E(w.name)}</p><section class="wk"`); }
  /* キャラページ：商品ページ */
  const cartBtn = c => `<button type="button" class="eccart${isFav(c.id) ? ' on' : ''}" data-eccart="${E(c.id)}">${CART}<span>${isFav(c.id) ? 'カートに入っています' : 'カートに入れる'}</span></button>`;
  { const f = charPage; charPage = c => { const w = Wd(c.world); const same = PUB().filter(x => x.world === c.world && x.id !== c.id).slice(0, 10);
    return f(c).replace('<section class="cs"', `<p class="ecbc"><a href="#home">${SHOP}</a> › ${w ? `<a href="#w-${E(w.id)}">${E(w.name)}</a> › ` : ''}${E(c.name)}</p><section class="cs"`)
      .replace(/(<h1>[\s\S]*?<\/h1>)/, `$1`)
      .replace(/(<div class="acts2">)/, `<div class="ecbuy"><p class="pr"><small>価格</small><b>非売品</b></p><p class="st">在庫：<b>この世にひとりだけ</b>　商品番号：${no(c)}</p>${cartBtn(c)}<a class="ecnow" href="#ecspec">くわしく見る</a></div>$1`)
      .replace(/<\/div><\/div><\/section>$/, `${same.length ? `<div class="ecrel"><p class="ech">この商品を見た人は、こんな子も見ています</p><div class="ecsc">${same.map(item).join('')}</div></div>` : ''}</div></div></section>`); }; }
  /* カード：商品のタイル */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="ecpr" aria-hidden="true">非売品</span>`); }
  /* 見出しを売り場の言葉に */
  const HN = {PROFILE: '商品の仕様', COLOR: 'カラー', STORY: '商品説明', RELATION: '関連商品', TALK: 'おまけの掛け合い', GALLERY: 'ギャラリー', PROMPT: 'プロンプト'};
  const relabel = () => { const info = document.querySelector('.cs .info'); if (!info) return; info.querySelectorAll(':scope > .h2').forEach(h => { const k = h.textContent.trim().toUpperCase(); if (HN[k]) { h.textContent = HN[k]; if (k === 'PROFILE') h.id = 'ecspec'; } }); };

  /* カートに入れる（＝お気に入り） */
  const badge = () => { const n = FAV.filter(id => noSecret(C(id))).length; document.querySelectorAll('.eccb b').forEach(b => { b.textContent = n; b.hidden = !n; }); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-eccart]'); if (b) { const on = toggleFav(b.dataset.eccart); b.classList.toggle('on', on); b.querySelector('span').textContent = on ? 'カートに入っています' : 'カートに入れる';
      const fb = document.querySelector(`.favb[data-fav="${CSS.escape(b.dataset.eccart)}"]`); if (fb) { fb.classList.toggle('on', on); fb.setAttribute('aria-pressed', on); const sp = fb.querySelector('span'); if (sp) sp.textContent = on ? 'お気に入り済み' : 'お気に入り'; }
      toast(on ? 'カートに入れました（お気に入りに追加）' : 'カートから出しました'); try { sfx(on ? [[84, .05], [91, .1]] : [[79, .08]], 'sine'); } catch (er) {} badge(); return; }
    const n = e.target.closest('.ecnow'); if (n) { e.preventDefault(); const t = document.getElementById('ecspec'); if (t) t.scrollIntoView({behavior: calmE ? 'auto' : 'smooth', block: 'start'}); return; }
    if (e.target.closest('[data-fav]')) setTimeout(badge, 0);
  });

  /* ---------- ヘッダーの検索窓とカート ---------- */
  const hd = document.querySelector('.hd');
  if (hd && !hd.querySelector('.ecsr')) {
    const fm = document.createElement('form'); fm.className = 'ecsr'; fm.setAttribute('role', 'search');
    fm.innerHTML = `<input type="text" name="q" placeholder="うちの子を検索" aria-label="うちの子を検索" autocomplete="off"><button type="submit" aria-label="検索"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
    fm.addEventListener('submit', e => { e.preventDefault(); const v = fm.q.value.trim(); location.hash = 'chars'; setTimeout(() => { const q = document.getElementById('q'); if (q) { q.value = v; q.dispatchEvent(new Event('input', {bubbles: true})); } }, 120); });
    const cb = document.createElement('a'); cb.className = 'eccb'; cb.href = '#favs'; cb.setAttribute('aria-label', 'カート（お気に入り）'); cb.innerHTML = `${CART}<b hidden>0</b><span>カート</span>`;
    const bg2 = hd.querySelector('.burger'); if (bg2) { bg2.before(fm); bg2.before(cb); } else { hd.appendChild(fm); hd.appendChild(cb); }
  }
  /* カテゴリの帯 */
  const cb2 = document.createElement('nav'); cb2.id = 'eccatb'; cb2.setAttribute('aria-label', 'カテゴリ');
  cb2.innerHTML = `<a href="#chars">すべて</a>${WORLDS.map(w => `<a href="#w-${E(w.id)}">${E(w.name)}</a>`).join('')}<a href="#relations">関係図</a><a href="#talks">掛け合い</a><a href="#gallery">ギャラリー</a><a href="#prompts">配布</a><a href="#news">お知らせ</a>`;
  document.body.appendChild(cb2);

  /* ---------- ページ切り替え：くるくると、白いカードが上がる ---------- */
  const sp = document.createElement('div'); sp.id = 'ecsp'; sp.setAttribute('aria-hidden', 'true'); sp.innerHTML = '<i></i>'; document.body.appendChild(sp);
  pageFx = (t, app) => {
    setTimeout(() => { relabel(); badge(); }, 0);
    if (calmE) return;
    if (!LITE) { sp.classList.remove('go'); void sp.offsetWidth; sp.classList.add('go'); }
    app.animate([{opacity: 0, transform: 'translateY(14px)'}, {opacity: 0, transform: 'translateY(14px)', offset: .35}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 700, easing: 'cubic-bezier(.2,.7,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('通販サイトモード中は使えません（フッターの「お店を出る」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'お店を出る（元の見た目）'; b.addEventListener('click', () => ecGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.ecoff')) { const n = document.getElementById('fnav'); const b = mk('ecoff ecoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.ecoff')) mx.appendChild(mk('ecoff'));

  const bg = document.createElement('div'); bg.id = 'ecbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('ecx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    cb2.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h)); setTimeout(() => { relabel(); badge(); }, 40); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('ecok'), 30);
  setTimeout(() => { try { ach('shop'); } catch (e) {} }, 1500);
};
