/* =========================================================
   放課後の教室モード（夕日の差しこむ誰もいない教室：黒板の目次・後ろの掲示板・生徒証のカード）
   - 検索欄に「放課後」「教室」「がっこう」、またはPCでそのまま chime と打つと入る／もう一度で戻る
   - 戻るときはフッター・メニューの「下校する（元の見た目）」から
   - 時間帯で窓の外が変わる（昼／夕方／夜）。日直は日替わり
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.HK_INSTALL = function () {
  const R = document.documentElement;
  const calmH = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const PUB = () => CHARS.filter(noSecret);
  const no = c => { const i = PUB().findIndex(x => x.id === c.id); return i >= 0 ? i + 1 : 0; };
  const WD = '日月火水木金土';
  /* 時間帯：昼・夕方・夜 */
  const lightOf = () => { const t = tod(); return t === 'night' ? 'night' : t === 'evening' ? 'eve' : 'day'; };
  R.dataset.hkl = lightOf();

  /* ---------- 区画：掲示板に貼られた紙 ---------- */
  let pn = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .hkpp')) return;
      const p = document.createElement('div'); p.className = 'hkpp'; p.style.setProperty('--r', ((pn++ % 2 ? .35 : -.35)).toFixed(2) + 'deg');
      p.insertAdjacentHTML('afterbegin', '<i class="hkpin" aria-hidden="true"></i>');
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('hksec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- 教室の絵（机と椅子） ---------- */
  const desk = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -8 L70 -8 L78 6 L-78 6 Z" fill="#b98a5a"/><rect x="-78" y="6" width="156" height="10" fill="#8a6038"/><rect x="-64" y="16" width="128" height="34" fill="#6f4c2c" opacity=".9"/><path d="M-70 50 V150 M70 50 V150 M-62 50 V146 M62 50 V146" stroke="#5d6672" stroke-width="5"/>
    <g transform="translate(0 70)"><rect x="-44" y="-62" width="88" height="44" rx="4" fill="#a87a4c"/><rect x="-44" y="-18" width="88" height="10" fill="#7a5532"/><path d="M-40 -8 V80 M40 -8 V80 M-40 -62 V-90 M40 -62 V-90" stroke="#5d6672" stroke-width="5"/><rect x="-48" y="-22" width="96" height="12" rx="3" fill="#b98a5a"/></g></g>`;
  const DESKS = `<svg class="hkdesk" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    ${[[560, 120, .78], [800, 120, .78], [1040, 120, .78], [1280, 120, .78], [440, 210, .95], [720, 210, .95], [1000, 210, .95], [1280, 210, .95], [300, 320, 1.15], [640, 320, 1.15], [980, 320, 1.15], [1320, 320, 1.15]].map(d => desk(...d)).join('')}</svg>`;

  /* ---------- トップ：教室 ---------- */
  function hkHome() {
    const T = E(SITE.en || SITE.title), pub = PUB(), d = new Date();
    const pick = kvPicks().filter(noSecret)[0];
    const duty = pub[(hsh(dayKey()) % Math.max(1, pub.length))];
    const sched = [['chars', 'うちの子'], ['worlds', '世界観'], ['relations', '関係図'], ['talks', '掛け合い'], ['gallery', 'ギャラリー'], ['news', 'お知らせ']];
    const n0 = NEWSL()[0];
    const board = `<div class="hkbd"><div class="hkin">
      <p class="hkdt">${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）${duty ? `<span>日直　<a href="#c-${E(duty.id)}">${E(duty.short || duty.name)}</a></span>` : ''}</p>
      <h1>${T}</h1><p class="hkj">${E(SITE.sub || SITE.title)}</p>
      <ol class="hksch">${sched.map(([h, j], k) => `<li><a href="#${h}"><b>${k + 1}</b>${j}</a></li>`).join('')}</ol>
      ${n0 ? `<p class="hkrn">連絡：<a href="#news">${E(n0.title)}</a></p>` : ''}${todLine()}
      <span class="hkdd" aria-hidden="true">☆</span></div><div class="hkled" aria-hidden="true"><i class="hkch"></i><i class="hkch hkchp"></i><i class="hker"></i></div></div>`;
    const clock = `<div class="hkclk" aria-hidden="true"><i class="hkh"></i><i class="hkm"></i></div>`;
    const win = `<div class="hkwin" aria-hidden="true"><div class="hksky"><i class="hksun"></i><i class="hkcl hkc1"></i><i class="hkcl hkc2"></i></div><span class="hkfr"></span><span class="hkcu"></span></div>`;
    const beams = `<div class="hkbeam" aria-hidden="true"><i></i><i></i><i></i></div><div class="hkdust" aria-hidden="true">${'<i></i>'.repeat(14)}</div>`;
    const fg = pick ? `<a class="hkst" href="#c-${E(pick.id)}" aria-label="${E(pick.name)}">${fig(pick)}</a>` : '';
    const hero = `<section class="hkk"><div class="hkroom">${win}${clock}${board}${beams}${fg}<div class="hkfl" aria-hidden="true"></div>${DESKS}<div class="hkvig" aria-hidden="true"></div></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '学級だより')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const chars = `<section class="sec">${sh('CHARACTER', 'クラスのみんな')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    pn = 0;
    return hero + `<div class="hkhome"><p class="hkbt" aria-hidden="true">教室うしろの掲示板</p>${wrapSecs(bdayBanner() + seasonBanner())}<div class="hkrow">${wrapSecs(news + daily)}</div>${wrapSecs(voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }
  /* 時計の針 */
  const clockSet = () => { const d = new Date(); document.querySelectorAll('.hkclk').forEach(c => { c.style.setProperty('--h', ((d.getHours() % 12) * 30 + d.getMinutes() / 2) + 'deg'); c.style.setProperty('--m', (d.getMinutes() * 6) + 'deg'); }); };
  setInterval(clockSet, 30000);

  /* ---------- 差し替え ---------- */
  pages.home = hkHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { pn = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { pn = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：窓辺に立つ＋生徒手帳 */
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis hkvis"')
      .replace(/(<span class="bign">)/, `<span class="hkvw" aria-hidden="true"><i></i></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="hktag" aria-hidden="true"><span>生徒手帳</span><b>出席番号 ${no(c)}</b></p>`); }
  /* カード：生徒証 */
  { const f = cc; cc = c => f(c).replace('style="--cc:', `style="--hu:${hsh(c.id) % 360};--cc:`).replace('<span class="dots"></span>', `<span class="hkid" aria-hidden="true"><b>OC学園　生徒証</b><i>No.${no(c)}</i></span>`); }

  /* ---------- ページ切り替え：教室の引き戸 ---------- */
  const dr = document.createElement('div'); dr.id = 'hkdr'; dr.setAttribute('aria-hidden', 'true'); dr.innerHTML = '<div class="hkdp"><i class="hkgw"></i><i class="hkhn"></i></div>';
  document.body.appendChild(dr);
  pageFx = (t, app) => {
    if (calmH) return;
    if (!LITE) { dr.classList.remove('go'); void dr.offsetWidth; dr.classList.add('go'); try { sfx([[45, .05], [0, .02], [43, .07]], 'triangle'); } catch (e) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .45}, {opacity: 1}], {duration: LITE ? 300 : 900, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('放課後の教室モード中は使えません（フッターの「下校する」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '下校する（元の見た目）'; b.addEventListener('click', () => hkGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.hkoff')) { const n = document.getElementById('fnav'); const b = mk('hkoff hkoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.hkoff')) mx.appendChild(mk('hkoff'));

  const bg = document.createElement('div'); bg.id = 'hkbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('hkx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); R.dataset.hkl = lightOf(); clockSet(); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('hkok'), 30);
  setTimeout(() => { try { ach('school'); } catch (e) {} }, 1500);
};
