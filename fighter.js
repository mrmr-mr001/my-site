/* =========================================================
   格ゲーのキャラ選択モード（対戦ゲームのキャラ選択画面：顔アイコンの並び・大きな立ち絵・VS演出）
   - 検索欄に「格ゲー」「キャラ選択」「たいせん」、またはPCでそのまま versus と打つと入る／もう一度で戻る
   - 戻るときはモード選択の「EXIT」、フッター・メニューの「ゲームをやめる（元の見た目）」から
   - トップでは矢印キーでカーソルを動かして、Enter で決定できる（決定すると VS 演出のあとでその子のページへ）
   - 強さの数値などは作らない（データにないので）。キャラの言葉は、データにある口ぐせ・セリフだけを使う
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.VS_INSTALL = function () {
  const R = document.documentElement;
  const calmV = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const prof = (c, k) => { const r = (c.profile || []).find(([a]) => a === k); return r ? r[1] : ''; };
  const beep = (n, l, t) => { try { sfx([[n, l || .04]], t || 'square'); } catch (e) {} };

  /* ---------- 区画：ななめのパネル ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .vzp')) return;
      const p = document.createElement('div'); p.className = 'vzp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('vzsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：キャラ選択画面 ---------- */
  let sel = 0, cpu = 0;
  const big = (c, side) => { const w = Wd(c.world); const age = prof(c, '年齢'), hgt = prof(c, '身長');
    return `<a class="vzbig ${side}" href="#c-${E(c.id)}" style="--cc:${E(c.color || '#888')}" data-vzgo="${E(c.id)}" aria-label="${E(c.name)}"><span class="pl" aria-hidden="true">${side === 'p1' ? '1P' : 'CPU'}</span><span class="f">${fig(c)}</span>
      <span class="np"><b>${E(c.name)}</b><small>${E(EN(c))}</small>${w ? `<em>${E(w.name)}</em>` : ''}</span>${age || hgt ? `<span class="pf">${age ? `<i>年齢 ${E(age)}</i>` : ''}${hgt ? `<i>身長 ${E(hgt)}</i>` : ''}</span>` : ''}${pm(c) ? `<span class="q">「${E(pm(c))}」</span>` : ''}</a>`; };
  function vsHome() {
    const pub = PUB(); if (!pub.length) return '';
    sel = Math.min(sel, pub.length - 1); cpu = Math.floor(Math.random() * pub.length);
    const grid = pub.map((c, i) => `<button type="button" class="vzic${i === sel ? ' on' : ''}" data-vzi="${i}" style="--cc:${E(c.color || '#888')}" aria-label="${E(c.name)}"><span>${fig(c)}</span><i aria-hidden="true">1P</i></button>`).join('');
    const modes = [['worlds', 'STORY', 'ストーリー（世界観）'], ['relations', 'RELATION', '関係図'], ['talks', 'TALK', '掛け合い'], ['gallery', 'GALLERY', 'ギャラリー'], ['news', 'NEWS', 'お知らせ'], ['gacha', 'BONUS', GA.last === dayKey() ? 'ガチャ（今日は引いた）' : '今日のガチャ']];
    const hero = `<section class="vzk"><div class="vzhd"><p class="t">SELECT YOUR CHARACTER</p><p class="tm" aria-hidden="true"><b>99</b></p><p class="s">${E(SITE.en || SITE.title)}</p></div>
      <div class="vzsel"><div class="vzp1">${big(pub[sel], 'p1')}</div><div class="vzgrid" role="group" aria-label="キャラクター">${grid}</div><div class="vzp2">${big(pub[cpu], 'p2')}</div></div>
      <p class="vzhint">${matchMedia('(hover:hover)').matches ? '← → ↑ ↓ でえらんで Enter で決定' : 'アイコンをえらぶと上に出るよ。大きい絵をタップで決定'}</p>
      <nav class="vzmode" aria-label="モード"><p>MODE SELECT</p>${modes.map(([h, e, j]) => `<a href="#${h}"><b>${e}</b><small>${j}</small></a>`).join('')}<button type="button" class="vzexit"><b>EXIT</b><small>ゲームをやめる</small></button></nav>${todLine()}</section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="vzhome">${wrapSecs(bdayBanner() + seasonBanner() + news + daily + voiceSec() + todaySec() + recentSec() + gal)}</div>`;
  }
  const setSel = (i, snd) => { const pub = PUB(); if (!pub.length) return; sel = (i + pub.length) % pub.length;
    document.querySelectorAll('.vzic').forEach((b, k) => b.classList.toggle('on', k === sel));
    const p1 = document.querySelector('.vzp1'); if (p1) p1.innerHTML = big(pub[sel], 'p1');
    const b = document.querySelector(`.vzic[data-vzi="${sel}"]`); if (b && snd) b.scrollIntoView({block: 'nearest', inline: 'nearest'});
    if (snd) beep(88, .03); };
  /* タイマー（飾り：0 になったら 99 に戻る） */
  let tmv = 99; setInterval(() => { const t = document.querySelector('.vzhd .tm b'); if (!t || document.hidden) return; tmv = tmv <= 0 ? 99 : tmv - 1; t.textContent = String(tmv).padStart(2, '0'); }, 1000);
  /* CPU はときどき入れかわる */
  setInterval(() => { const p2 = document.querySelector('.vzp2'); if (!p2 || document.hidden) return; const pub = PUB(); cpu = Math.floor(Math.random() * pub.length); p2.innerHTML = big(pub[cpu], 'p2'); }, 9000);

  /* ---------- VS 演出 ---------- */
  const vs = document.createElement('div'); vs.id = 'vzvs'; vs.setAttribute('aria-hidden', 'true'); vs.hidden = true; document.body.appendChild(vs);
  let busy = false;
  const decide = c => { if (!c || busy) return; const pub = PUB(); let o = pub[cpu]; if (!o || o.id === c.id) o = pub.find(x => x.id !== c.id) || c;
    if (calmV || LITE) { location.hash = 'c-' + c.id; return; }
    busy = true; beep(72, .06); setTimeout(() => beep(60, .18, 'sawtooth'), 380);
    vs.innerHTML = `<div class="a" style="--cc:${E(c.color || '#c33')}"><span class="f">${fig(c)}</span><b>${E(c.name)}</b></div><div class="b" style="--cc:${E(o.color || '#36c')}"><span class="f">${fig(o)}</span><b>${E(o.name)}</b></div><p class="v">VS</p>`;
    vs.hidden = false; vs.classList.remove('go'); void vs.offsetWidth; vs.classList.add('go');
    setTimeout(() => { location.hash = 'c-' + c.id; }, 1500);
    setTimeout(() => { vs.hidden = true; vs.classList.remove('go'); busy = false; }, 2100); };

  document.addEventListener('click', e => {
    const ic = e.target.closest('.vzic'); if (ic) { const i = +ic.dataset.vzi; const hov = matchMedia('(hover:hover)').matches;
      if (hov && i === sel && ic.classList.contains('on')) decide(PUB()[i]); else { setSel(i, true); if (!hov) { const p1 = document.querySelector('.vzp1'); if (p1) p1.scrollIntoView({behavior: calmV ? 'auto' : 'smooth', block: 'start'}); } } return; }
    const g = e.target.closest('[data-vzgo]'); if (g && g.closest('.vzp1')) { e.preventDefault(); decide(PUB().find(c => c.id === g.dataset.vzgo)); return; }
    if (e.target.closest('.vzexit')) vsGo(false);
  });
  document.addEventListener('mouseover', e => { const ic = e.target.closest('.vzic'); if (ic && matchMedia('(hover:hover)').matches) { const i = +ic.dataset.vzi; if (i !== sel) setSel(i, false); } });
  addEventListener('keydown', e => {
    if (cur() !== 'home' || !document.querySelector('.vzgrid') || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return;
    const g = document.querySelector('.vzgrid'); const cols = Math.max(1, Math.round(g.clientWidth / (g.querySelector('.vzic') || {offsetWidth: 60}).offsetWidth));
    const k = e.key; let d = 0; if (k === 'ArrowRight') d = 1; else if (k === 'ArrowLeft') d = -1; else if (k === 'ArrowDown') d = cols; else if (k === 'ArrowUp') d = -cols;
    if (d) { e.preventDefault(); setSel(sel + d, true); return; }
    if (k === 'Enter' && !(document.activeElement && document.activeElement.closest('a,button:not(.vzic)'))) { e.preventDefault(); decide(PUB()[sel]); }
  });

  /* ---------- 差し替え ---------- */
  pages.home = vsHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：キャラ紹介 */
  { const f = charPage; charPage = c => { const w = Wd(c.world);
    return f(c).replace('<div class="vis"', '<div class="vis vzvis"').replace(/(<span class="bign">)/, `<span class="vztag" aria-hidden="true">PLAYER SELECT</span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="vzst" aria-hidden="true"><span>STAGE</span><b>${w ? E(w.name) : '―'}</b></p>`); }; }
  /* カード：選択アイコン */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="vzcp" aria-hidden="true">1P</span>`); }

  /* ---------- ページ切り替え：ななめの黒い帯が左右から ---------- */
  const wp = document.createElement('div'); wp.id = 'vzwp'; wp.setAttribute('aria-hidden', 'true'); wp.innerHTML = '<i></i><i></i>'; document.body.appendChild(wp);
  pageFx = (t, app) => {
    if (calmV) return;
    if (!LITE) { wp.classList.remove('go'); void wp.offsetWidth; wp.classList.add('go'); }
    app.animate([{opacity: 0, transform: 'translateX(-24px) skewX(-4deg)'}, {opacity: 0, transform: 'translateX(-24px) skewX(-4deg)', offset: .4}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 700, easing: 'cubic-bezier(.2,.8,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('格ゲーモード中は使えません（モード選択の「EXIT」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'ゲームをやめる（元の見た目）'; b.addEventListener('click', () => vsGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.vzoff')) { const n = document.getElementById('fnav'); const b = mk('vzoff vzoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.vzoff')) mx.appendChild(mk('vzoff'));

  const bg = document.createElement('div'); bg.id = 'vzbgp'; bg.setAttribute('aria-hidden', 'true'); bg.innerHTML = '<i class="s1"></i><i class="s2"></i>'; document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('vsx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('vsok'), 30);
  setTimeout(() => { try { ach('versus'); } catch (e) {} }, 1500);
};
