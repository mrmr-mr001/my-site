/* =========================================================
   写真家のポートフォリオモード（モノクロ寄り・余白たっぷり・作品が1枚ずつ大きく）
   - 検索欄に「ポートフォリオ」「写真」「作品集」、またはPCでそのまま folio と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニュー・左上の「ポートフォリオを閉じる（元の見た目）」から
   - 世界は「シリーズ」、うちの子は「作品（プレート）」。写真はふだんモノクロで、マウスをのせると色が戻る
   - 説明文はデータにある文章・セリフだけを使う。撮影データなどの数字は作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.FO_INSTALL = function () {
  const R = document.documentElement;
  const calmM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const SER = () => WORLDS.filter(w => PUB().some(c => c.world === w.id));
  const no = c => String(PUB().indexOf(c) + 1).padStart(3, '0');
  const ttl = E(SITE.en || SITE.title);
  const plate = (c, cls) => `<span class="foph${cls ? ' ' + cls : ''}" style="--cc:${E(c.color || '#888')}">${fig(c)}</span>`;
  const quote = c => { const L = (c.lines || []).filter(Boolean); return L.length ? L[0] : String(c.catch || '').replace(/^「|」$/g, ''); };

  /* ---------- 区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .fop')) return;
      const p = document.createElement('div'); p.className = 'fop';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('fosec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const work = c => { const w = Wd(c.world); return `<a class="fowk" href="#c-${E(c.id)}">${plate(c)}<span class="focp"><i>No. ${no(c)}</i><b>${E(c.name)}</b><small>${w ? E(w.name) : ''}</small></span></a>`; };

  /* ---------- トップ ---------- */
  function foHome() {
    const pub = PUB(); const picks = kvPicks().filter(noSecret).slice(0, 6); const lead = picks[0] || pub[0];
    const hero = lead ? `<section class="fohero"><div class="fohv">${picks.map((c, i) => `<a class="fohs${i ? '' : ' on'}" href="#c-${E(c.id)}" data-k="${i}" aria-label="${E(c.name)}">${plate(c, 'big')}</a>`).join('')}</div>
      <div class="fohc"><p class="foey">${ttl}<br><span>Portfolio</span></p><p class="focap1"><i>No. <span class="n">${no(lead)}</span></i> <b class="nm">${E(lead.name)}</b> <small class="wn">${E((Wd(lead.world) || {}).name || '')}</small></p>
      <p class="foq">${E(quote(lead))}</p><p class="foct">${picks.map((c, i) => `<button type="button" data-fok="${i}" class="${i ? '' : 'on'}" aria-label="${i + 1}枚目">${String(i + 1).padStart(2, '0')}</button>`).join('')}</p></div></section>` : '';
    const idx = `<section class="foidx"><p class="fosh"><span>Index</span><small>シリーズ</small></p><ol>${SER().map((w, i) => `<li><a href="#w-${E(w.id)}"><i>${String(i + 1).padStart(2, '0')}</i><b>${E(w.name)}</b><small>${pub.filter(c => c.world === w.id).length} works</small></a></li>`).join('')}</ol></section>`;
    const sel = `<section class="fosel"><p class="fosh"><span>Selected Works</span><small>作品</small></p><div class="fogrid">${pub.map(work).join('')}</div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'おしらせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    return hero + idx + sel + `<div class="fohome">${wrapSecs(bdayBanner() + seasonBanner() + news + voiceSec() + todaySec())}</div>`;
  }
  let hk = 0, ht = null;
  function heroGo(i) { const hs = [...document.querySelectorAll('.fohs')]; if (!hs.length) return; hk = (i + hs.length) % hs.length;
    hs.forEach((a, j) => a.classList.toggle('on', j === hk)); document.querySelectorAll('.foct button').forEach((b, j) => b.classList.toggle('on', j === hk));
    const c = CHARS.find(x => '#c-' + x.id === hs[hk].getAttribute('href')); if (!c) return; const w = Wd(c.world);
    const cap = document.querySelector('.focap1'); if (cap) { cap.querySelector('.n').textContent = no(c); cap.querySelector('.nm').textContent = c.name; cap.querySelector('.wn').textContent = w ? w.name : ''; }
    const q = document.querySelector('.foq'); if (q) q.textContent = quote(c); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-fok]'); if (!b) return; heroGo(+b.dataset.fok); clearInterval(ht); ht = setInterval(() => heroGo(hk + 1), 7000); });

  /* ---------- 差し替え ---------- */
  pages.home = foHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  /* 世界：シリーズのページ */
  { const f = worldPage; worldPage = w => { const cs = PUB().filter(c => c.world === w.id); const si = SER().indexOf(w) + 1;
    return `<section class="foser"><p class="foey">Series ${String(si).padStart(2, '0')}</p><h1>${E(w.name)}</h1>${w.desc ? `<p class="fosd">${E(w.desc)}</p>` : ''}<p class="fosm">${cs.length} works</p></section>
      <section class="fosel fosel2"><div class="fogrid">${cs.map(work).join('')}</div></section>` + wrapSecs(f(w)); }; }
  /* キャラ：作品（プレート）のページ */
  { const f = charPage; charPage = c => { const w = Wd(c.world); const i = PUB().indexOf(c); const L = PUB(); const pv = i >= 0 ? L[(i - 1 + L.length) % L.length] : null, nx = i >= 0 ? L[(i + 1) % L.length] : null;
    const nav = i >= 0 ? `<nav class="fopn" aria-label="前後の作品"><a href="#c-${E(pv.id)}">← Prev</a><a href="${w ? '#w-' + E(w.id) : '#chars'}">Index</a><a href="#c-${E(nx.id)}">Next →</a></nav>` : '';
    return f(c).replace('<div class="vis"', '<div class="vis fovis"').replace(/(<div class="info"[^>]*>)/, `$1<p class="foplt"><i>Plate No. ${i >= 0 ? no(c) : '—'}</i>${w ? `<a href="#w-${E(w.id)}">${E(w.name)}</a>` : ''}</p>`)
      .replace(/<\/div><\/div><\/section>$/, `</div></div>${nav}</section>`); }; }
  /* カード：写真の作品 */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="fono" aria-hidden="true">No. ${PUB().indexOf(c) >= 0 ? no(c) : '—'}</span>`); }

  /* ---------- ページ切り替え：ピントが合う ---------- */
  pageFx = (t, app) => {
    if (calmM) return;
    if (LITE) { app.animate([{opacity: 0}, {opacity: 1}], {duration: 300, easing: 'ease-out'}); return; }
    app.animate([{opacity: 0, filter: 'blur(8px)'}, {opacity: 1, filter: 'blur(0)'}], {duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('ポートフォリオモード中は使えません（「ポートフォリオを閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'ポートフォリオを閉じる（元の見た目）'; b.addEventListener('click', () => foGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.fooff')) { const n = document.getElementById('fnav'); const b = mk('fooff fooff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.fooff')) mx.appendChild(mk('fooff'));

  const bg = document.createElement('div'); bg.id = 'fobgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('fox', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    clearInterval(ht); hk = 0; if (h === 'home' && !calmM) ht = setInterval(() => heroGo(hk + 1), 7000); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('fook'), 30);
  setTimeout(() => { try { ach('folio'); } catch (e) {} }, 1500);
};
