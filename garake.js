/* =========================================================
   ガラケー／前略プロフモード（待受画面・デコメ・プロフ帳・平成のケータイサイト）
   - 検索欄に「ガラケー」「がらけー」「プロフ」「けいたい」、またはPCでそのまま keitai と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「電源を切る（元の見た目）」からでも
   - キャラページの「待受に設定」で、トップのケータイの待受画面をその子にできる
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.GK_INSTALL = function () {
  const R = document.documentElement;
  const calmK = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const p2 = n => String(n).padStart(2, '0');
  const WD = ['日', '月', '火', '水', '木', '金', '土'];
  const okHex = c => /^#[0-9a-f]{6}$/i.test(c || '');
  const WALL = 'oc-gkwall';
  const wallChar = () => { const id = LS.get(WALL, ''); const c = CHARS.find(x => x.id === id); return noSecret(c) ? c : null; };

  /* ---------- ケータイの部品 ---------- */
  const ANT = '<span class="gkant" aria-hidden="true"><i></i><i></i><i></i></span>';
  const BAT = '<span class="gkbat" aria-hidden="true"><i></i><i></i><i></i></span>';
  const now = () => { const d = new Date(); return {t: `${p2(d.getHours())}:${p2(d.getMinutes())}`, d: `${d.getMonth() + 1}/${d.getDate()}(${WD[d.getDay()]})`}; };
  const statusBar = () => `<span class="gksb" aria-hidden="true">${ANT}<b>Yahoo!ケータイ風</b><span class="gktm">${now().t}</span>${BAT}</span>`;
  const KEYS = [['1', 'NEWS', '#news'], ['2', 'キャラ', '#chars'], ['3', 'せかい', '#worlds'], ['4', 'かんけい', '#relations'], ['5', 'かけあい', '#talks'], ['6', 'ギャラリー', '#gallery'], ['7', 'プロンプト', '#prompts'], ['8', 'ガチャ', '#gacha'], ['9', 'おみくじ', '#omikuji'], ['*', 'てがみ', '#mail'], ['0', 'TOP', '#home'], ['#', 'about', '#about']];
  const keypad = () => `<div class="gkkeys"><div class="gknav"><a class="gkc" href="#mail" aria-label="メール">✉</a><span class="gkd" aria-hidden="true"><i class="u"></i><i class="r"></i><i class="dn"></i><i class="l"></i><b>決定</b></span><a class="gkc" href="#chars" aria-label="キャラクター">☆</a></div><div class="gknum">${KEYS.map(([k, l, h]) => `<a href="${h}"><b>${k}</b><small>${l}</small></a>`).join('')}</div></div>`;
  const wallpaper = (c, big) => { const col = okHex(c && c.color) ? c.color : '#ff8fc0';
    return `<div class="gkscr${big ? ' big' : ''}" style="--wc:${col}">${statusBar()}<span class="gkwp" aria-hidden="true"><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i></span>${c ? `<span class="gkwf">${fig(c)}</span>` : ''}<span class="gkclk" aria-hidden="true"><b class="gktm">${now().t}</b><small class="gkdt">${now().d}</small></span><span class="gknew">✉ 新着メール1件</span></div>`; };

  /* ---------- 区画：ケータイサイトの枠 ---------- */
  let secN = 0;
  const BAR = ['#ff6fae,#ff9d6f', '#4f8dff,#5fd6ff', '#9b6fff,#ff7fd0', '#3fcf8e,#b6f05a', '#ffb02e,#ff6f6f'];
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .gkp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'gkp'; p.style.setProperty('--bar', `linear-gradient(90deg,${BAR[n % BAR.length]})`);
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('gksec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：ひらいたケータイ ---------- */
  function gkHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const wc = wallChar() || picks[0];
    const from = picks.find(c => c !== wc) || wc;
    const say = from ? lineOf(from) : '';
    const phone = `<div class="gkph" aria-label="ケータイ"><div class="gkup"><span class="gkspk" aria-hidden="true"></span>${wallpaper(wc, true)}</div><div class="gkhg" aria-hidden="true"></div><div class="gklo">${keypad()}</div><i class="gkstrap" aria-hidden="true"></i></div>`;
    const prof = `<div class="gkpf"><p class="gkbn">★☆ ${T} ☆★</p><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<p class="gkctr">あなたの訪問 <b>${String(LS.get('oc-visits', 0) || 1).padStart(6, '0')}</b> 回目♪</p><a class="gkbtn" href="#chars">▶ うちの子プロフ一覧へ</a><p class="gkkiri">キリ番ふんだら報告してね(*´∀｀)</p></div>`;
    const inbox = say ? `<div class="gkmb"><p class="gkmh">✉ 受信BOX <small>(1)</small></p><div class="gkml"><p class="fr">From: ${E(from.short || from.name)}</p><p class="sb">Sub: (無題)</p><p class="bd">${E(say)}</p></div></div>` : '';
    const hero = `<section class="gkk"><div class="gkhero">${phone}<div class="gkside">${prof}${inbox}</div></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', 'きょうのおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>8</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>9</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>*</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="gkws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--i:${i}"><b class="k">${i < 9 ? i + 1 : '▶'}</b><span class="gkwt">${cs.slice(0, 1).map(c => fig(c, true)).join('')}</span><span class="gkwl"><b>${E(w.name)}</b><em>${cs.length}人</em></span><i class="ar">▶</i></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="gkintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="gkhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="gkrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = gkHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：待受画面＋前略プロフ */
  { const f = charPage; charPage = c => { const col = okHex(c.color) ? c.color : '#ff8fc0'; const fp = (LS.get('oc-cv', {})[c.id] || 0) + 1; const isW = LS.get(WALL, '') === c.id;
    return f(c).replace('<div class="vis"', `<div class="vis gkvis" style="--wc:${col}"`).replace(/(<span class="bign">)/, `${statusBar()}<span class="gkwp" aria-hidden="true"><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i></span><span class="gksoft" aria-hidden="true"><b>メニュー</b><b>決定</b><b>戻る</b></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="gkbn">★☆ ${E(c.name)}のプロフ ☆★</p><p class="gkfp"><span>足あと <b>${fp}</b> 人</span><button type="button" class="gkset" data-id="${E(c.id)}" aria-pressed="${isW}">${isW ? '📱 待受に設定中' : '📱 待受に設定'}</button></p>`); }; }
  /* カード：待受画像のダウンロード一覧 */
  { const f = cc; cc = c => { const col = okHex(c.color) ? c.color : '#ff8fc0';
    return f(c).replace('style="--cc:', `style="--wc:${col};--cc:`).replace('<span class="dots"></span>', `<span class="gkcb" aria-hidden="true"><span class="gkwp"><i class="h1"></i><i class="h2"></i><i class="h3"></i></span><i class="sb">${ANT}${BAT}</i></span>`); }; }

  /* 待受に設定 */
  document.addEventListener('click', e => { const b = e.target.closest('.gkset'); if (!b) return; e.preventDefault();
    const id = b.dataset.id, on = LS.get(WALL, '') !== id; LS.set(WALL, on ? id : '');
    document.querySelectorAll('.gkset').forEach(x => { const me = on && x.dataset.id === id; x.setAttribute('aria-pressed', me); x.textContent = me ? '📱 待受に設定中' : '📱 待受に設定'; });
    toast(on ? '待受画面に設定しました♪（トップのケータイに出ます）' : '待受画面の設定を解除しました'); try { sfx(on ? [[84, .06], [88, .06], [91, .12]] : [[88, .06], [84, .1]], 'square'); } catch (x) {} });

  /* ページ切り替え：「通信中…」（小さなダイアログ。画面を光らせない） */
  const ld = document.createElement('div'); ld.id = 'gkld'; ld.setAttribute('aria-hidden', 'true');
  ld.innerHTML = `<div class="dl">${ANT}<b>通信中</b><span class="hg">⌛</span><span class="pb"><i></i></span><small>しばらくお待ちください…</small></div>`;
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmK) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[88, .03], [0, .05], [88, .03]], 'square'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .6}, {opacity: 1}], {duration: LITE ? 300 : 900, easing: 'steps(6, end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('ガラケーモード中は使えません（フッターの「電源を切る」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '📴 電源を切る（元の見た目）'; b.addEventListener('click', () => gkGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.gkoff')) { const n = document.getElementById('fnav'); const b = mk('gkoff gkoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.gkoff')) mx.appendChild(mk('gkoff'));

  /* ヘッダー：電波と電池と時計 */
  const hd = document.querySelector('.hd');
  if (hd && !hd.querySelector('.gkhs')) hd.insertAdjacentHTML('afterbegin', `<span class="gkhs" aria-hidden="true">${ANT}<span class="gktm">${now().t}</span>${BAT}</span>`);

  /* ---------- 背景：デコメのきらきら ---------- */
  const DECO = ['♡', '☆', '♪', '✿', '★', '♥'];
  const bg = document.createElement('div'); bg.id = 'gkbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = Array.from({length: LITE ? 12 : 26}, (_, i) => `<i style="--x:${(i * 37 + 11) % 100}%;--y:${(i * 59 + 7) % 100}%;--c:${['#ff6fae', '#4f8dff', '#ffb02e', '#9b6fff', '#3fcf8e'][i % 5]};--d:-${(i * .37 % 2).toFixed(2)}s;--s:${14 + (i * 7) % 16}px">${DECO[i % DECO.length]}</i>`).join('');
  document.body.prepend(bg);

  /* 時計 */
  const tick = () => { const n = now(); document.querySelectorAll('.gktm').forEach(e => { e.textContent = n.t; }); document.querySelectorAll('.gkdt').forEach(e => { e.textContent = n.d; }); };
  setInterval(() => { if (!document.hidden) tick(); }, 15000);

  /* テンキー：PCの数字キーでも動く（入力欄の外で） */
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || isX(cur())) return;
    const k = KEYS.find(x => x[0] === e.key); if (k && /^[0-9]$/.test(e.key)) { location.hash = k[2]; try { sfx([[84 + Number(e.key), .05]], 'square'); } catch (x) {} } });
  document.addEventListener('click', e => { const a = e.target.closest('.gknum a,.gknav a'); if (a) try { sfx([[86, .04]], 'square'); } catch (x) {} });

  const watch = () => { document.querySelectorAll('#app .gksec:not(.gkwa)').forEach(s => s.classList.add('gkwa')); tick(); };
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('gkx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('gkok'), 30);
  setTimeout(() => { try { ach('garake'); } catch (e) {} }, 1500);
};
