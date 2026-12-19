/* =========================================================
   監視カメラ／証拠映像モード（モニター越しに見る記録映像と、証拠ファイル）
   - 検索欄に「かんし」「監視」「証拠」「cctv」、またはPCでそのまま rec と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「録画を止める（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.KC_INSTALL = function () {
  const R = document.documentElement;
  const calmC = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const stamp = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
  const PLACES = ['1F ENTRANCE', '2F HALL', 'B1 STORAGE', 'ROOFTOP', '3F CORRIDOR', 'STAIRWAY', 'BACK DOOR', 'LOBBY'];

  /* ---------- 映像の部品 ---------- */
  /* 廊下（遠近の線） */
  const ROOM = k => { const v = k % 3;
    const doors = v === 0 ? '<rect x="26" y="34" width="10" height="34" fill="#1b2420"/><rect x="124" y="34" width="10" height="34" fill="#1b2420"/>' : v === 1 ? '<rect x="70" y="30" width="20" height="30" fill="#151d1a" stroke="#3a4a42" stroke-width=".6"/>' : '<rect x="14" y="40" width="22" height="30" fill="#1b2420"/><rect x="40" y="46" width="10" height="20" fill="#26332d"/>';
    return `<svg class="kcroom" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="100" fill="#121815"/><polygon points="0,0 160,0 108,28 52,28" fill="#1a221e"/><polygon points="0,100 160,100 108,62 52,62" fill="#202a25"/><polygon points="0,0 52,28 52,62 0,100" fill="#161e1a"/><polygon points="160,0 108,28 108,62 160,100" fill="#161e1a"/><rect x="52" y="28" width="56" height="34" fill="#0e1411"/>${doors}<g stroke="#2e3c35" stroke-width=".5"><line x1="0" y1="100" x2="52" y2="62"/><line x1="160" y1="100" x2="108" y2="62"/><line x1="40" y1="100" x2="66" y2="62"/><line x1="120" y1="100" x2="94" y2="62"/><line x1="80" y1="100" x2="80" y2="62"/></g><rect x="62" y="8" width="36" height="3" fill="#cfe6d6" opacity=".55"/><rect x="72" y="24" width="16" height="1.6" fill="#cfe6d6" opacity=".4"/><ellipse cx="80" cy="30" rx="50" ry="22" fill="#cfe6d6" opacity=".05"/></svg>`; };
  const hudIn = (cam, place, live) => `<span class="kchd" aria-hidden="true"><b class="tl">${live ? '<i class="kcrec"></i>REC' : 'PLAY ▶'}</b><b class="tr kcts">${stamp(new Date())}</b><b class="bl">CAM-${p2(cam)}　${E(place)}</b><b class="br">${live ? 'LIVE' : 'SP'}</b><i class="cn c1"></i><i class="cn c2"></i><i class="cn c3"></i><i class="cn c4"></i></span><span class="kcsl" aria-hidden="true"></span>`;
  const feed = (c, i, big) => { const h = hsh(c.id), cam = (h % 12) + 1;
    return `<a href="#c-${E(c.id)}" class="kcfeed${big ? ' big' : ''}" style="--i:${i}" aria-label="${E(c.name)}の映像"><span class="kcfg">${fig(c)}</span>${hudIn(cam, PLACES[h % PLACES.length], true)}</a>`; };
  const nosig = i => `<div class="kcfeed nos" style="--i:${i}" aria-hidden="true"><span class="kcnz"></span><em>NO SIGNAL</em>${hudIn(9 + i, PLACES[(i + 5) % PLACES.length], true)}</div>`;

  /* ---------- 区画：記録ファイルの窓 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .kcp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'kcp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="kcbar" aria-hidden="true"><b>■ FILE_${p2(n + 1)}.LOG</b><i>${['ARCHIVED', 'VERIFIED', 'LOGGED', 'INDEXED'][n % 4]}</i></span>`);
      s.appendChild(p); s.classList.add('kcsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：モニターの壁 ---------- */
  function kcHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const mid = picks[0];
    const say = mid ? lineOf(mid) : '';
    const feeds = (mid ? feed(mid, 0, true) : nosig(0)) + `<div class="kcside">${picks.slice(1).map((c, i) => feed(c, i + 1)).join('')}${nosig(3)}</div>`;
    const hero = `<section class="kck"><div class="kcwall">${feeds}</div>
      <div class="kcttl"><small>CASE FILE ── SURVEILLANCE RECORD</small><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}
        ${say ? `<p class="kcvo"><span class="kclb">AUDIO LOG</span><span>「${E(say)}」</span><small>── ${E(mid.short || mid.name)}</small></p>` : ''}
        <a class="kcbtn" href="#chars">▶ 映像を確認する（登場人物）</a></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '本日の記録')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>◉</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>◈</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="kcws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#7dffb0')};--i:${i}"><span class="kctab">CASE ${p2(i + 1)}</span><span class="kcwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="kcwl"><b>${E(w.name)}</b><em>関係者 ${cs.length}名</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="kcintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>CASES</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>PERSONS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>EVIDENCE</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="kchome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="kcrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = kcHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：記録映像＋顔認識の枠＋証拠の報告書 */
  { const f = charPage; charPage = c => { const h = hsh(c.id), cam = (h % 12) + 1, m = (90 + (h % 97) / 10).toFixed(1);
    const track = `<span class="kctrk" aria-hidden="true"><i></i><b>ID: ${E(EN(c)).toUpperCase()}　MATCH ${m}%</b></span>`;
    const tog = `<button type="button" class="kccol" aria-pressed="false">色補正 OFF</button>`;
    return f(c).replace('<div class="vis"', '<div class="vis kcvis"').replace(/(<span class="bign">)/, `${hudIn(cam, PLACES[h % PLACES.length], false)}${track}${tog}$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<span class="kctag" aria-hidden="true">EVIDENCE No.${String(h % 1000).padStart(3, '0')}</span><span class="kcstp" aria-hidden="true">記録済</span>`); }; }
  /* カード：防犯カメラの静止画と証拠タグ */
  { const f = cc; cc = c => { const h = hsh(c.id), d = new Date(2026, (h >>> 3) % 12, 1 + (h >>> 7) % 28, (h >>> 2) % 24, (h >>> 5) % 60, h % 60);
    return f(c).replace('<span class="dots"></span>', `<span class="kccb" aria-hidden="true"><i class="sl"></i><b class="ts">CAM-${p2((h % 12) + 1)}　${stamp(d)}</b><em class="ev">EV-${String(h % 1000).padStart(3, '0')}</em></span>`); }; }

  /* 色補正（立ち絵の色を戻す）。このタブのあいだは覚えておく */
  const colKey = 'oc-kccol';
  const colOn = () => { try { return sessionStorage.getItem(colKey) === '1'; } catch (e) { return false; } };
  const colApply = () => { R.classList.toggle('kccolor', colOn()); document.querySelectorAll('.kccol').forEach(b => { b.setAttribute('aria-pressed', colOn()); b.textContent = colOn() ? '色補正 ON' : '色補正 OFF'; }); };
  document.addEventListener('click', e => { const b = e.target.closest('.kccol'); if (!b) return; e.preventDefault(); try { sessionStorage.setItem(colKey, colOn() ? '0' : '1'); } catch (x) {} colApply(); try { sfx([[76, .04]], 'square'); } catch (x) {} });

  /* ページ切り替え：カメラの切り替え（ざらつき。明るくしない） */
  const ld = document.createElement('div'); ld.id = 'kcld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<i class="nz"></i><b></b>';
  document.body.appendChild(ld);
  let camNo = 1;
  pageFx = (t, app) => {
    camNo = (camNo % 12) + 1;
    const hc = document.getElementById('kchcam'); if (hc) hc.textContent = `CAM-${p2(camNo)}`;
    if (calmC) return;
    if (!LITE) { ld.querySelector('b').textContent = `SWITCHING ▸ CAM-${p2(camNo)}`; ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[45, .05], [40, .05]], 'square'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .45}, {opacity: .6, transform: 'translateX(-6px)', offset: .6}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 800, easing: 'steps(8, end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('監視カメラモード中は使えません（フッターの「録画を止める」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '■ 録画を止める（元の見た目）'; b.addEventListener('click', () => kcGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.kcoff')) { const n = document.getElementById('fnav'); const b = mk('kcoff kcoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.kcoff')) mx.appendChild(mk('kcoff'));

  /* ---------- 画面ぜんたい：走査線・ざらつき・録画の表示 ---------- */
  const bg = document.createElement('div'); bg.id = 'kcbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const scan = document.createElement('div'); scan.id = 'kcscan'; scan.setAttribute('aria-hidden', 'true'); scan.innerHTML = '<i class="nz"></i><i class="roll"></i>'; document.body.appendChild(scan);
  const hud = document.createElement('div'); hud.id = 'kchud'; hud.setAttribute('aria-hidden', 'true');
  hud.innerHTML = '<b class="tl"><i class="kcrec"></i>REC</b><b class="tr kcts"></b><b class="bl" id="kchcam">CAM-01</b><b class="br" id="kctape">SP 00:00:00</b><i class="cn c1"></i><i class="cn c2"></i><i class="cn c3"></i><i class="cn c4"></i>';
  document.body.appendChild(hud);
  const t0 = Date.now();
  const tickT = () => { const s = stamp(new Date()); document.querySelectorAll('.kcts').forEach(e => { e.textContent = s; }); const k = Math.floor((Date.now() - t0) / 1000); const tp = document.getElementById('kctape'); if (tp) tp.textContent = `SP ${p2(Math.floor(k / 3600))}:${p2(Math.floor(k / 60) % 60)}:${p2(k % 60)}`; };
  tickT(); setInterval(() => { if (!document.hidden) tickT(); }, 1000);

  const io = 'IntersectionObserver' in window && !calmC ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('kcin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => { document.querySelectorAll('#app .kcsec:not(.kcwa)').forEach(s => { s.classList.add('kcwa'); if (io) io.observe(s); else s.classList.add('kcin'); }); colApply(); tickT(); };
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('kcx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after(); colApply();
  setTimeout(() => R.classList.add('kcok'), 30);
  setTimeout(() => { try { ach('cctv'); } catch (e) {} }, 1500);
};
