/* =========================================================
   縦スワイプのショート動画モード（スマホの縦動画アプリ風：1画面に1人・上にスワイプで次の子）
   - 検索欄に「ショート」「縦動画」「スワイプ」、またはPCでそのまま swipe と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニューの「アプリを閉じる（元の見た目）」、プロフィールタブの下から
   - トップは縦に流れるフィード。PCはホイール／↑↓キー、スマホは上下スワイプで次の子へ
   - 右の♡は本当のお気に入り。「フォロー中」タブはお気に入りの子だけ
   - 再生数やコメントの数は作らない（データにないので）。字幕はデータにある口ぐせ・セリフだけを使う
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.VF_INSTALL = function () {
  const R = document.documentElement;
  const calmF = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const handle = c => '@' + (String(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || c.id);
  const linesOf = c => (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean);
  const tagsOf = c => { const w = Wd(c.world); return [w && w.name, ...(c.tags || [])].filter(Boolean).map(t => '#' + String(t).replace(/[\s　]+/g, '')); };
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2l-1.45-1.32C5.4 15.24 2 12.16 2 8.4 2 5.32 4.42 2.9 7.5 2.9c1.74 0 3.41.81 4.5 2.09C13.09 3.71 14.76 2.9 16.5 2.9 19.58 2.9 22 5.32 22 8.4c0 3.76-3.4 6.84-8.55 11.48z" fill="currentColor"/></svg>`;
  const BUB = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M3.5 21c.6-4.6 4.1-7.2 8.5-7.2s7.9 2.6 8.5 7.2z" fill="currentColor"/></svg>`;
  /* まるいアイコン：顔の絵があればそれ、なければ立ち絵の上のほう（顔のあたり）を大きく */
  const ic = c => c.icon ? fig(c, 1) : fig(c).replace('class="fg"', 'class="fg vfnoi"');
  const SHR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l8 7-8 7v-4c-6 0-9 2-12 6 1-6 4-11 12-12z" fill="currentColor"/></svg>`;
  let tab = 'rec'; try { tab = sessionStorage.getItem('oc-vft') || 'rec'; } catch (e) {}

  /* ---------- 区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .vfp')) return;
      const p = document.createElement('div'); p.className = 'vfp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('vfsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：縦のフィード ---------- */
  const slide = (c, i) => { const L = linesOf(c); const on = isFav(c.id);
    return `<article class="vfs" data-i="${i}" data-id="${E(c.id)}" style="--cc:${E(c.color || '#888')}">
      <div class="vfbg" aria-hidden="true">${fig(c)}</div><a class="vffg" href="#c-${E(c.id)}" aria-label="${E(c.name)}">${fig(c)}</a>
      <div class="vfsd"><a class="vfav" href="#c-${E(c.id)}" aria-label="${E(c.name)}のプロフィール">${ic(c)}<i aria-hidden="true">＋</i></a>
        <button type="button" class="vfac${on ? ' on' : ''}" data-vffav="${E(c.id)}" aria-pressed="${on}">${HEART}<span>${on ? 'いいね済' : 'いいね'}</span></button>
        <a class="vfac" href="#c-${E(c.id)}">${BUB}<span>プロフ</span></a>
        <button type="button" class="vfac" data-share="${E(c.id)}">${SHR}<span>シェア</span></button>
        <span class="vfdk" aria-hidden="true">${ic(c)}</span></div>
      <div class="vfcp"><a class="vfhn" href="#c-${E(c.id)}">${E(handle(c))}</a><b class="vfnm">${E(c.name)}</b>${L[0] ? `<p class="vfln" data-k="0">${E(L[0])}</p>` : ''}<p class="vftg">${tagsOf(c).slice(0, 5).map(E).join(' ')}</p><p class="vfmu"><i aria-hidden="true">♪</i><span><b>オリジナル音源 ― ${E(SITE.en || SITE.title)}</b></span></p></div>
      <span class="vfbr" aria-hidden="true"><i></i></span></article>`; };
  function vfHome() {
    let list = PUB(); if (tab === 'fol') list = FAV.map(C).filter(noSecret);
    const tabs = `<nav class="vftab" aria-label="フィード"><button type="button" data-vftab="fol" class="${tab === 'fol' ? 'on' : ''}">フォロー中</button><button type="button" data-vftab="rec" class="${tab === 'rec' ? 'on' : ''}">おすすめ</button></nav>`;
    if (tab === 'rec') { const p = kvPicks().filter(noSecret).map(c => c.id); list = [...list].sort((a, b) => (p.includes(b.id) ? 1 : 0) - (p.includes(a.id) ? 1 : 0)); }
    const empty = !list.length ? `<article class="vfs vfe"><div class="vfcp vfcc"><b class="vfnm">まだ誰もフォローしていません</b><p class="vfln">おすすめで ♡ を押すと、ここに集まるよ</p><button type="button" class="vfgo" data-vftab="rec">おすすめを見る</button></div></article>` : '';
    const end = `<article class="vfs vfe"><div class="vfcp vfcc"><b class="vfnm">ぜんぶ見たよ</b><p class="vfln">${E(SITE.en || SITE.title)}</p>${todLine()}
      <div class="vflinks"><a href="#chars">うちの子一覧</a><a href="#worlds">世界観</a><a href="#relations">関係図</a><a href="#talks">掛け合い</a><a href="#gallery">ギャラリー</a><a href="#news">お知らせ</a><a href="#gacha">${GA.last === dayKey() ? 'ガチャ（済）' : 'ガチャ'}</a><a href="#omikuji">おみくじ</a><a href="#mail">手紙</a></div>
      <button type="button" class="vfgo" data-vftop>いちばん上へ</button><button type="button" class="vfgo vfoffl">アプリを閉じる（元の見た目）</button></div></article>`;
    return `<section class="vfk"><div class="vffeed" id="vffeed">${tabs}${list.map(slide).join('')}${empty}${end}</div></section>`;
  }
  /* フィードの動き */
  let cur0 = 0, io = null, capT = 0;
  const feed = () => document.getElementById('vffeed');
  const setActive = i => { const f = feed(); if (!f) return; cur0 = i; f.querySelectorAll('.vfs').forEach(s => s.classList.toggle('on', +s.dataset.i === i)); };
  const wire = () => { const f = feed(); if (!f) return; if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .6) setActive(+e.target.dataset.i); }), {root: f, threshold: [.6]});
    f.querySelectorAll('.vfs[data-i]').forEach(s => io.observe(s)); setActive(0); };
  /* 字幕をセリフで切り替え */
  capT = setInterval(() => { if (document.hidden || R.classList.contains('vfpause')) return; const s = document.querySelector('.vfs.on[data-id]'); if (!s) return; const c = CHARS.find(x => x.id === s.dataset.id); const p = s.querySelector('.vfln'); if (!c || !p) return;
    const L = linesOf(c); if (L.length < 2) return; const k = (+p.dataset.k + 1) % L.length; p.classList.add('off'); setTimeout(() => { p.textContent = L[k]; p.dataset.k = k; p.classList.remove('off'); }, 300); }, 5000);
  const go = d => { const f = feed(); if (!f) return; const ss = [...f.querySelectorAll('.vfs')]; const now = ss.findIndex(s => s.classList.contains('on')); const t = ss[Math.max(0, Math.min(ss.length - 1, (now < 0 ? 0 : now) + d))]; if (t) t.scrollIntoView({behavior: calmF ? 'auto' : 'smooth', block: 'start'}); };
  addEventListener('keydown', e => { if (cur() !== 'home' || !feed() || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); go(1); } else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); go(-1); } else if (e.key === ' ') { e.preventDefault(); R.classList.toggle('vfpause'); } });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-vftab]'); if (t) { tab = t.dataset.vftab; try { sessionStorage.setItem('oc-vft', tab); } catch (er) {} const k = document.querySelector('.vfk'); if (k) { k.outerHTML = vfHome(); setTimeout(wire, 30); } return; }
    if (e.target.closest('[data-vftop]')) { const f = feed(); if (f) f.scrollTo({top: 0, behavior: calmF ? 'auto' : 'smooth'}); return; }
    const fv = e.target.closest('[data-vffav]'); if (fv) { const on = toggleFav(fv.dataset.vffav); fv.classList.toggle('on', on); fv.setAttribute('aria-pressed', on); fv.querySelector('span').textContent = on ? 'いいね済' : 'いいね';
      if (on && !calmF) { const s = fv.closest('.vfs'); if (s) { const h = document.createElement('i'); h.className = 'vfpop'; h.innerHTML = HEART; s.appendChild(h); setTimeout(() => h.remove(), 900); } } try { sfx(on ? [[84, .05], [88, .08]] : [[76, .06]], 'sine'); } catch (er) {} return; }
    const s = e.target.closest('.vfs[data-id]'); if (s && !e.target.closest('a,button')) R.classList.toggle('vfpause');
  });
  /* ダブルタップで いいね */
  let lastTap = 0; document.addEventListener('pointerup', e => { const s = e.target.closest('.vfs[data-id]'); if (!s || e.target.closest('a,button')) return; const n = Date.now(); if (n - lastTap < 300) { const b = s.querySelector('[data-vffav]'); if (b && !b.classList.contains('on')) b.click(); R.classList.remove('vfpause'); } lastTap = n; });

  /* ---------- 差し替え ---------- */
  pages.home = vfHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：プロフィール画面 */
  { const f = charPage; charPage = c => { const rel = RELATIONS.filter(r => r.from === c.id || r.to === c.id).length; const tk = TL().filter(t => t.lines.some(l => l[0] === c.id)).length; const ln = linesOf(c).length;
    return f(c).replace('<div class="vis"', '<div class="vis vfvis"').replace(/(<span class="bign">)/, `<span class="vfvb" aria-hidden="true"><i></i></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<div class="vfpf"><span class="vfav">${ic(c)}</span><span class="vfhn">${E(handle(c))}</span><p class="vfst"><span><b>${ln}</b>セリフ</span><span><b>${rel}</b>関係</span><span><b>${tk}</b>掛け合い</span></p><p class="vftg">${tagsOf(c).slice(0, 6).map(E).join(' ')}</p></div>`); }; }
  /* カード：縦長サムネ */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="vfpl" aria-hidden="true">▶</span>`); }

  /* ---------- 下のタブバー ---------- */
  const tb = document.createElement('nav'); tb.id = 'vftb'; tb.setAttribute('aria-label', 'アプリ');
  tb.innerHTML = `<a href="#home" data-t="home"><i>⌂</i><span>ホーム</span></a><a href="#chars" data-t="chars"><i>⌕</i><span>見つける</span></a><a href="#gacha" class="vfplus" data-t="gacha"><i>＋</i></a><a href="#news" data-t="news"><i>✉</i><span>お知らせ</span></a><a href="#favs" data-t="favs"><i>☺</i><span>プロフィール</span></a>`;
  document.body.appendChild(tb);

  /* ---------- ページ切り替え：下からスッと上がる ---------- */
  pageFx = (t, app) => {
    setTimeout(() => { if (cur() === 'home') wire(); }, 40);
    if (calmF) return;
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'translateY(40px) scale(.98)'}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 450, easing: 'cubic-bezier(.2,.8,.2,1)'});
    if (!LITE) try { sfx([[96, .02]], 'sine'); } catch (e) {}
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('ショート動画モード中は使えません（フッターの「アプリを閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'アプリを閉じる（元の見た目）'; b.addEventListener('click', () => vfGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.vfoff')) { const n = document.getElementById('fnav'); const b = mk('vfoff vfoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.vfoff')) mx.appendChild(mk('vfoff'));
  document.addEventListener('click', e => { if (e.target.closest('.vfoffl')) vfGo(false); });

  const bg = document.createElement('div'); bg.id = 'vfbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('vfx', isX(h)); R.classList.toggle('vfhm', h === 'home'); R.classList.remove('vfpause'); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    tb.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.t === h)); if (h === 'home') setTimeout(wire, 60); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('vfok'), 30);
  setTimeout(() => { try { ach('shorts'); } catch (e) {} }, 1500);
};
