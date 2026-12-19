/* =========================================================
   深夜の空港モード（誰もいない乗り継ぎロビー・パタパタ回る出発案内板・搭乗券）
   - 検索欄に「くうこう」「空港」「とうじょう」「airport」、またはPCでそのまま gate と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「空港を出る（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.AP_INSTALL = function () {
  const R = document.documentElement;
  const calmA = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const STAT = [['定刻', 'ON TIME', 'ok'], ['搭乗中', 'BOARDING', 'bd'], ['最終案内', 'FINAL CALL', 'fc'], ['出発済', 'DEPARTED', 'dp']];
  const flight = (id, i) => { const h = hsh(id); return {no: `OC ${100 + h % 900}`, time: `${p2((23 + (i * 17 + h) % 4) % 24)}:${p2((h >>> 4) % 12 * 5)}`, gate: `${String.fromCharCode(65 + (h >>> 8) % 6)}${1 + (h >>> 3) % 24}`, st: STAT[(i + h) % STAT.length], seat: `${1 + (h >>> 5) % 40}${'ABCDEF'[(h >>> 2) % 6]}`}; };

  /* ---------- パタパタ（反転フラップ）の文字 ---------- */
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const flap = (txt, cls) => `<span class="apfl${cls ? ' ' + cls : ''}" data-f="${E(txt)}">${[...String(txt)].map(c => `<i>${c === ' ' ? '&nbsp;' : E(c)}</i>`).join('')}</span>`;
  function spin(root) {
    if (calmA || LITE) return;
    (root || document).querySelectorAll('.apfl:not([data-done])').forEach(el => { el.setAttribute('data-done', '');
      el.querySelectorAll('i').forEach((c, k) => { const fin = c.textContent; if (fin.trim() === '' || fin === '\u00a0') return; let n = 4 + k + Math.floor(Math.random() * 6);
        const t = setInterval(() => { if (--n <= 0) { c.textContent = fin; c.classList.remove('f'); clearInterval(t); return; } c.textContent = /[ぁ-んァ-ヶ一-龠]/.test(fin) ? fin : CH[Math.floor(Math.random() * CH.length)]; c.classList.remove('f'); void c.offsetWidth; c.classList.add('f'); }, 55); }); });
  }

  /* ---------- 夜の滑走路（窓の外） ---------- */
  const apron = (k) => `<div class="apwin" aria-hidden="true"><span class="sky"></span><span class="city"></span><span class="rw"></span><span class="rw2"></span>${Array.from({length: k}, (_, i) => `<i class="bc" style="--x:${(8 + i * (84 / Math.max(k - 1, 1))).toFixed(0)}%;--y:${(54 + (i % 2) * 3)}%;--d:-${(i * .7).toFixed(1)}s"></i>`).join('')}<i class="pl"></i><span class="mul"></span><span class="refl"></span></div>`;

  /* ---------- 区画：案内サイン ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .app')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'app';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="apno" aria-hidden="true">${String.fromCharCode(65 + n % 6)}${p2(n + 1)}</span>`);
      s.appendChild(p); s.classList.add('apsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- 出発案内板（世界観＝行き先） ---------- */
  const board = (rows, big) => `<div class="apbd${big ? ' big' : ''}"><div class="apbh"><b>✈ 出発 <small>DEPARTURES</small></b><span class="aptm">${p2(new Date().getHours())}:${p2(new Date().getMinutes())}</span></div><div class="apbr apcol"><span>時刻</span><span>便名</span><span>行き先</span><span>搭乗口</span><span>状況</span></div>${rows.map((w, i) => { const f = flight(w.id, i); return `<a class="apbr" href="#w-${E(w.id)}">${flap(f.time)}${flap(f.no)}<span class="dst">${E(w.name)}</span>${flap(f.gate)}<span class="st ${f.st[2]}">${f.st[0]}<small>${f.st[1]}</small></span></a>`; }).join('')}</div>`;

  /* ---------- トップ：深夜の乗り継ぎロビー ---------- */
  function apHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="apg${c === mid ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}"><span class="apfg">${fig(c)}</span></a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const ws = WORLDS.filter(w => CHARS.some(c => c.world === w.id && noSecret(c)));
    const ticker = ws.map(w => `${w.name}行き、最終便は出発しました`).concat(['本日の運航はすべて終了しました', 'お忘れ物のないよう、ご注意ください']).join('　　◆　　');
    const hero = `<section class="apk"><div class="aphero">${apron(LITE ? 6 : 10)}<div class="apfigs">${figs}</div><span class="apgate" aria-hidden="true"><b>${flight(mid ? mid.id : 'x', 0).gate}</b><small>GATE</small></span>${say ? `<p class="apann"><span class="aplb">ご案内</span><span>「${E(say)}」</span><small>── ${E(mid.short || mid.name)}</small></p>` : ''}</div>
      <div class="apttl"><small>TRANSIT LOUNGE ── NIGHT</small><h1>${flap(T.toUpperCase().slice(0, 18), 'ttl')}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="apbtn" href="#chars">▶ 搭乗口へ（登場人物）</a></div>
      <div class="aptick" aria-hidden="true"><span>${E(ticker)}　　◆　　${E(ticker)}</span></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '本日のご案内')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✈</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>?</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}${board(WORLDS, true)}</section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="apintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>DESTINATIONS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>PASSENGERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>POSTCARDS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="aphome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="aprow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = apHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：窓ぎわの搭乗口＋搭乗券 */
  { const f = charPage; charPage = c => { const w = WORLDS.find(x => x.id === c.world) || {name: ''}; const fl = flight(c.id, 0);
    return f(c).replace('<div class="vis"', '<div class="vis apvis"').replace(/(<span class="bign">)/, `${apron(LITE ? 4 : 7)}<span class="apgate" aria-hidden="true"><b>${fl.gate}</b><small>GATE</small></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<div class="appass" aria-hidden="true"><span><small>PASSENGER</small><b>${E(EN(c)).toUpperCase()}</b></span><span><small>FLIGHT</small><b>${fl.no}</b></span><span><small>TO</small><b>${E(w.name)}</b></span><span><small>GATE</small><b>${fl.gate}</b></span><span><small>SEAT</small><b>${fl.seat}</b></span><i class="bar"></i></div>`); }; }
  /* カード：搭乗券 */
  { const f = cc; cc = c => { const fl = flight(c.id, 0);
    return f(c).replace('<span class="dots"></span>', `<span class="apcb" aria-hidden="true"><i class="tp"><b>BOARDING PASS</b><em>${fl.no}</em></i><i class="win"></i><i class="sb"><span>GATE<b>${fl.gate}</b></span><span>SEAT<b>${fl.seat}</b></span></i></span>`); }; }

  /* ページ切り替え：案内板の文字がパタパタ回る（暗い帯。光らせない） */
  const ld = document.createElement('div'); ld.id = 'apld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<div class="row"></div>';
  document.body.appendChild(ld);
  const NAME = {home: 'LOBBY', news: 'NEWS', chars: 'CHARACTER', worlds: 'WORLD', relations: 'RELATION', talks: 'TALK', gallery: 'GALLERY', prompts: 'PROMPT', about: 'ABOUT', gacha: 'GACHA', omikuji: 'FORTUNE', mail: 'LETTERS'};
  pageFx = (t, app) => {
    if (calmA) return;
    if (!LITE) { const h = cur(); const nm = NAME[h] || (h.startsWith('c-') ? 'GATE ' + flight(h.slice(2), 0).gate : h.startsWith('w-') ? 'DEPARTURE' : 'TRANSIT');
      ld.querySelector('.row').innerHTML = flap(('▶ ' + nm).padEnd(14, ' ').slice(0, 14)); ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); spin(ld);
      [0, 120, 240, 360, 480].forEach(d => setTimeout(() => { try { sfx([[100, .012]], 'square'); } catch (x) {} }, d)); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .5}, {opacity: 1}], {duration: LITE ? 300 : 1100, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('空港モード中は使えません（フッターの「空港を出る」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '出口 ⇢ 空港を出る（元の見た目）'; b.addEventListener('click', () => apGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.apoff')) { const n = document.getElementById('fnav'); const b = mk('apoff apoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.apoff')) mx.appendChild(mk('apoff'));

  /* ---------- 背景：夜のロビー ---------- */
  const bg = document.createElement('div'); bg.id = 'apbgp'; bg.setAttribute('aria-hidden', 'true'); bg.innerHTML = '<span class="g"></span><span class="fl"></span>';
  document.body.prepend(bg);
  /* ときどき流れる館内アナウンス（字幕） */
  const an = document.createElement('div'); an.id = 'apann'; an.setAttribute('aria-hidden', 'true'); document.body.appendChild(an);
  const ANN = () => { const ws = WORLDS.filter(w => CHARS.some(c => c.world === w.id && noSecret(c))); const w = ws[Math.floor(Math.random() * ws.length)] || {name: ''};
    return [`${w.name}行きをご利用のお客様は、搭乗口までお越しください。`, '本日の最終便は、すべて出発いたしました。', 'お呼び出しを申し上げます。お連れ様がお待ちです。', '動く歩道の終わりにご注意ください。'][Math.floor(Math.random() * 4)]; };
  if (!calmA && !LITE) setInterval(() => { if (document.hidden || isX(cur()) || an.firstChild) return; const p = document.createElement('p'); p.innerHTML = `<b>♪ ご案内</b>${E(ANN())}`; an.appendChild(p); try { sfx([[76, .15], [72, .15], [74, .15], [67, .35]], 'sine'); } catch (x) {} setTimeout(() => p.remove(), 8000); }, 50000);

  const tick = () => { const d = new Date(); document.querySelectorAll('.aptm').forEach(e => { e.textContent = `${p2(d.getHours())}:${p2(d.getMinutes())}`; }); };
  setInterval(() => { if (!document.hidden) tick(); }, 20000);
  const io = 'IntersectionObserver' in window && !calmA ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('apin'); spin(e.target); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => { document.querySelectorAll('#app .apsec:not(.apwa)').forEach(s => { s.classList.add('apwa'); if (io) io.observe(s); else s.classList.add('apin'); }); spin(document.querySelector('#app .apk')); tick(); };
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('apx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => { R.classList.add('apok'); watch(); }, 30);
  setTimeout(() => { try { ach('airport'); } catch (e) {} }, 1500);
};
