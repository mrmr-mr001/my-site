/* =========================================================
   古いOSモード（90年代後半のパソコン風：灰色の立体ウィンドウ・デスクトップのアイコン・スタートボタン）
   - 検索欄に「古いOS」「ふるいOS」「デスクトップ」「パソコン」、またはPCでそのまま boot と打つと入る／もう一度で戻る
   - 戻るときはスタートメニュー・フッター・メニューの「終了（元の見た目）」からでも
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - しばらく操作しないと、暗いスクリーンセーバーが出る（動かせばすぐ戻る）
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.PC_INSTALL = function () {
  const R = document.documentElement;
  const calmP = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const p2 = n => String(n).padStart(2, '0');
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const fname = c => String(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || String(c.id);

  /* ---------- アイコン（小さな絵） ---------- */
  const SV = (b, s) => `<svg class="pcic${s ? ' ' + s : ''}" viewBox="0 0 32 32" aria-hidden="true" shape-rendering="crispEdges">${b}</svg>`;
  const IC = {
    pc: SV('<rect x="4" y="3" width="24" height="18" fill="#c0c0c0" stroke="#000"/><rect x="7" y="6" width="18" height="12" fill="#008080"/><rect x="7" y="6" width="18" height="3" fill="#20a0a0"/><rect x="12" y="21" width="8" height="3" fill="#808080"/><rect x="6" y="24" width="20" height="5" fill="#c0c0c0" stroke="#000"/><rect x="20" y="26" width="4" height="1" fill="#008000"/>'),
    folder: SV('<path d="M2 8h10l3 3h15v17H2z" fill="#e8c050" stroke="#000"/><path d="M2 13h28v15H2z" fill="#ffe070" stroke="#000"/><rect x="3" y="14" width="26" height="1" fill="#fff4b0"/>'),
    note: SV('<path d="M6 2h15l5 5v23H6z" fill="#fff" stroke="#000"/><path d="M21 2v5h5" fill="#c0c0c0" stroke="#000"/><path d="M9 11h13M9 14h13M9 17h13M9 20h10M9 23h12" stroke="#000080"/>'),
    img: SV('<rect x="3" y="5" width="26" height="22" fill="#fff" stroke="#000"/><rect x="5" y="7" width="22" height="18" fill="#80c0ff"/><path d="M5 25l7-9 5 6 3-3 7 6z" fill="#008000"/><circle cx="22" cy="11" r="3" fill="#ffff00"/>'),
    people: SV('<circle cx="12" cy="10" r="5" fill="#ffd0a0" stroke="#000"/><path d="M3 28c0-8 4-11 9-11s9 3 9 11z" fill="#000080" stroke="#000"/><circle cx="22" cy="12" r="4" fill="#ffd0a0" stroke="#000"/><path d="M15 28c1-6 3-9 7-9s7 3 7 9z" fill="#800000" stroke="#000"/>'),
    globe: SV('<circle cx="16" cy="16" r="12" fill="#2060c0" stroke="#000"/><path d="M9 9c3 1 5 0 6 3s-3 4-2 7 3 3 2 6M19 6c1 3 4 3 6 5M20 18c2-1 5 0 6 2" stroke="#40c040" stroke-width="3" fill="none"/>'),
    net: SV('<rect x="12" y="3" width="8" height="7" fill="#c0c0c0" stroke="#000"/><rect x="3" y="22" width="8" height="7" fill="#c0c0c0" stroke="#000"/><rect x="21" y="22" width="8" height="7" fill="#c0c0c0" stroke="#000"/><path d="M16 10v6M7 16h18M7 16v6M25 16v6" stroke="#000" fill="none"/>'),
    chat: SV('<path d="M3 4h20v13H11l-5 5v-5H3z" fill="#fff" stroke="#000"/><path d="M14 12h15v12h-3v4l-4-4h-8z" fill="#ffffc0" stroke="#000"/>'),
    help: SV('<path d="M5 3h18l4 4v22H5z" fill="#fff" stroke="#000"/><circle cx="16" cy="16" r="8" fill="#000080"/><text x="16" y="21" font-size="13" font-weight="700" text-anchor="middle" fill="#fff" font-family="serif">?</text>'),
    off: SV('<rect x="4" y="4" width="24" height="24" fill="#c0c0c0" stroke="#000"/><circle cx="16" cy="17" r="7" fill="none" stroke="#800000" stroke-width="3"/><rect x="14" y="7" width="4" height="10" fill="#800000"/>'),
    flag: SV('<rect x="5" y="6" width="10" height="9" fill="#ff4040"/><rect x="17" y="6" width="10" height="9" fill="#40c040"/><rect x="5" y="17" width="10" height="9" fill="#4060ff"/><rect x="17" y="17" width="10" height="9" fill="#ffd000"/>')
  };
  const ICN = {home: 'pc', news: 'note', chars: 'people', worlds: 'globe', relations: 'net', talks: 'chat', gallery: 'img', prompts: 'note'};
  const LBL = {home: 'マイ コンピュータ', news: '更新履歴.txt', chars: 'うちの子', worlds: '世界観', relations: '関係図', talks: '掛け合い', gallery: 'ギャラリー', prompts: '配布物'};

  /* ---------- 窓 ---------- */
  const BTN = `<span class="pcbt" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span>`;
  const win = (title, body, cls, ic) => `<div class="pcwin${cls ? ' ' + cls : ''}"><div class="pctb">${ic ? IC[ic].replace('class="pcic"', 'class="pcic s"') : ''}<b>${title}</b>${BTN}</div>${body}</div>`;

  /* ---------- 区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .pcp')) return;
      const p = document.createElement('div'); p.className = 'pcp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('pcsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：デスクトップ ---------- */
  function pcHome() {
    const T = E(SITE.en || SITE.title);
    const pick = kvPicks().filter(noSecret)[0];
    const icons = `<nav class="pcdk" aria-label="デスクトップ">${NAV.filter(n => n[0] !== 'home').map(([h]) => `<a href="#${h}">${IC[ICN[h]] || IC.folder}<span>${LBL[h] || h}</span></a>`).join('')}</nav>`;
    const nCh = CHARS.filter(noSecret).length;
    const ex = win(`C:\\${E(String(SITE.en || 'OC').replace(/\s+/g, '_'))}`, `<div class="pcmn" aria-hidden="true"><u>ファイル(F)</u><u>編集(E)</u><u>表示(V)</u><u>ヘルプ(H)</u></div>
      <div class="pcad"><span>アドレス</span><span class="f">C:\\${E(String(SITE.en || 'OC').replace(/\s+/g, '_'))}\\worlds</span></div>
      <div class="pcfv">${WORLDS.map(w => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}">${IC.folder}<span>${E(w.name)}</span></a>`; }).join('')}</div>
      <div class="pcsb"><span>${WORLDS.length} 個のオブジェクト</span><span>うちの子 ${nCh} 人</span></div>`, 'pcex', 'folder');
    const iv = pick ? win(`${E(fname(pick))}.bmp - イメージ ビューア`, `<div class="pciv"><a href="#c-${E(pick.id)}" aria-label="${E(pick.name)}">${fig(pick)}</a></div>
      <div class="pcivb"><span class="nm">${E(pick.name)}</span><a class="pcbtn" href="#c-${E(pick.id)}">プロパティ</a></div>`, 'pcivw', 'img') : '';
    const np = win('readme.txt - メモ帳', `<div class="pcmn" aria-hidden="true"><u>ファイル(F)</u><u>編集(E)</u><u>書式(O)</u><u>ヘルプ(H)</u></div>
      <div class="pcnp"><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p>${todLine()}</div>`, 'pcnpw', 'note');
    const hero = `<section class="pck">${icons}<div class="pcdesk">${ex}${iv}${np}</div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const chars = `<section class="sec">${sh('CHARACTER', 'うちの子')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="pchome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="pcrow">${wrapSecs(news + daily)}</div>${wrapSecs(voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = pcHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：イメージビューア＋プロパティ */
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis pcvis"')
      .replace(/(<span class="bign">)/, `<span class="pcvt" aria-hidden="true">${IC.img.replace('class="pcic"', 'class="pcic s"')}<b>${E(fname(c))}.bmp - イメージ ビューア</b>${BTN}</span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<div class="pctb in">${IC.people.replace('class="pcic"', 'class="pcic s"')}<b>${E(c.name)} のプロパティ</b>${BTN}</div><div class="pctabs" aria-hidden="true"><span class="on">全般</span><span>詳細</span></div>`); }
  /* カード：ファイルのアイコン */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="pccf" aria-hidden="true">${E(fname(c))}.bmp</span>`); }

  /* ---------- タスクバーとスタートメニュー ---------- */
  const tb = document.createElement('div'); tb.id = 'pctask';
  tb.innerHTML = `<button type="button" class="pcst" aria-expanded="false" aria-controls="pcsm">${IC.flag}<b>スタート</b></button><span class="pcnow"></span><span class="pctray"><i>${IC.pc}</i><time></time></span>
    <div id="pcsm" hidden><div class="side"><b>${E(SITE.en || 'OC')}</b><span>98</span></div><ul>${NAV.map(([h, e, j]) => `<li><a href="#${h}">${IC[ICN[h]] || IC.folder}<span>${j}<small>${e}</small></span></a></li>`).join('')}<li class="sep"></li><li><button type="button" class="pcend">${IC.off}<span>終了（元の見た目）</span></button></li></ul></div>`;
  document.body.appendChild(tb);
  const sm = tb.querySelector('#pcsm'), st = tb.querySelector('.pcst');
  const smSet = on => { sm.hidden = !on; st.setAttribute('aria-expanded', on ? 'true' : 'false'); st.classList.toggle('on', on); };
  st.addEventListener('click', e => { e.stopPropagation(); smSet(sm.hidden); });
  sm.addEventListener('click', e => { if (e.target.closest('a')) smSet(false); });
  document.addEventListener('click', e => { if (!sm.hidden && !e.target.closest('#pcsm')) smSet(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') smSet(false); });
  tb.querySelector('.pcend').addEventListener('click', () => pcGo(false));
  const clk = tb.querySelector('time');
  const tick = () => { const d = new Date(); clk.textContent = `${d.getHours() < 12 ? '午前' : '午後'} ${(d.getHours() % 12) || 12}:${p2(d.getMinutes())}`; };
  tick(); setInterval(tick, 10000);
  const nowB = tb.querySelector('.pcnow');
  const nowSet = () => { const h = cur(); let t = '', ic = 'folder';
    const n = NAV2.find(x => x[0] === h); if (n) { t = n[2]; ic = ICN[h] || 'folder'; }
    else if (h.startsWith('c-')) { const c = CHARS.find(x => x.id === h.slice(2)); if (c) { t = `${fname(c)}.bmp`; ic = 'img'; } }
    else if (h.startsWith('w-')) { const w = WORLDS.find(x => x.id === h.slice(2)); if (w) t = w.name; }
    nowB.innerHTML = t ? `<span class="pcnb">${IC[ic]}<b>${E(t)}</b></span>` : ''; };

  /* ---------- ページ切り替え：窓が開くときの枠と砂時計 ---------- */
  const zm = document.createElement('div'); zm.id = 'pczm'; zm.setAttribute('aria-hidden', 'true'); zm.innerHTML = '<i></i><i></i><i></i>';
  document.body.appendChild(zm);
  pageFx = (t, app) => {
    if (calmP) return;
    if (!LITE) { zm.classList.remove('go'); void zm.offsetWidth; zm.classList.add('go'); R.classList.add('pcwait'); setTimeout(() => R.classList.remove('pcwait'), 700); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .5}, {opacity: 1}], {duration: LITE ? 300 : 650, easing: 'steps(4,end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('古いOSモード中は使えません（スタートメニューの「終了」から戻れます）');

  /* ---------- スクリーンセーバー：暗い画面を、うちの子がゆっくり漂う ---------- */
  const ss = document.createElement('div'); ss.id = 'pcss'; ss.setAttribute('aria-hidden', 'true'); ss.hidden = true;
  ss.innerHTML = '<div class="fly"></div><p class="t"></p>'; document.body.appendChild(ss);
  let idle = 0, raf = 0;
  const ssOff = () => { idle = 0; if (ss.hidden) return; ss.hidden = true; cancelAnimationFrame(raf); };
  const ssOn = () => {
    if (isX(cur()) || document.hidden) return;
    const cs = CHARS.filter(noSecret); const c = cs[Math.floor(Math.random() * cs.length)]; if (!c) return;
    const fl = ss.querySelector('.fly'); fl.innerHTML = fig(c); ss.querySelector('.t').textContent = pm(c) ? `「${pm(c)}」` : '';
    ss.hidden = false;
    let x = Math.random() * (innerWidth - 220), y = Math.random() * (innerHeight - 320), vx = .35, vy = .25;
    const step = () => { const W = innerWidth - fl.offsetWidth, H = innerHeight - fl.offsetHeight; x += vx; y += vy; if (x < 0 || x > W) vx = -vx; if (y < 0 || y > H) vy = -vy;
      fl.style.transform = `translate(${Math.max(0, Math.min(W, x))}px,${Math.max(0, Math.min(H, y))}px)`; raf = requestAnimationFrame(step); };
    step();
  };
  if (!calmP && !LITE) {
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, ssOff, {passive: true}));
    setInterval(() => { idle += 5; if (idle >= 120 && ss.hidden) ssOn(); }, 5000);
  }

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '終了（元の見た目）'; b.addEventListener('click', () => pcGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.pcoff')) { const n = document.getElementById('fnav'); const b = mk('pcoff pcoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.pcoff')) mx.appendChild(mk('pcoff'));

  const bg = document.createElement('div'); bg.id = 'pcbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('pcx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); nowSet(); smSet(false); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('pcok'), 30);
  setTimeout(() => { try { ach('retroos'); } catch (e) {} }, 1500);
};
