/* =========================================================
   音楽配信アプリモード（世界がアルバム・うちの子が曲・下に再生バー・歌詞はその子のセリフ）
   - 検索欄に「音楽アプリ」「プレイリスト」「さいせい」、またはPCでそのまま music と打つと入る／もう一度で戻る
   - 戻るときはサイドバー・フッター・メニューの「アプリを閉じる（元の見た目）」から
   - 下の再生バーの ▶ は、サイトの本当のBGMをオン／オフする。⏮ ⏭ は同じアルバム（世界）の前後の子へ
   - 歌詞はデータにある口ぐせ・セリフだけを使う。再生回数などの数字は作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.MZ_INSTALL = function () {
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
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const linesOf = c => (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean);
  const dur = c => { const s = 150 + hsh(c.id) % 120; return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const cover = (c, cls) => `<span class="mzcv${cls ? ' ' + cls : ''}" style="--cc:${E(c.color || '#888')}">${fig(c, 1)}</span>`;
  const albumArt = w => { const cs = PUB().filter(c => c.world === w.id).slice(0, 4); if (!cs.length) return '<span class="mzal"></span>';
    return `<span class="mzal mzn${Math.min(cs.length, 4)}">${(cs.length >= 4 ? cs : [cs[0]]).map(c => `<i style="--cc:${E(c.color || '#888')}">${fig(c, 1)}</i>`).join('')}</span>`; };
  const PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;
  const PAUSE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`;
  const PREV = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor"/></svg>`;
  const NEXT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor"/></svg>`;
  let nowId = null; try { nowId = sessionStorage.getItem('oc-mzn'); } catch (e) {}

  /* ---------- 区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .mzp')) return;
      const p = document.createElement('div'); p.className = 'mzp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('mzsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const card = c => { const w = Wd(c.world); return `<a class="mzcd" href="#c-${E(c.id)}">${cover(c)}<b>${E(c.name)}</b><small>${w ? E(w.name) : ''}</small><span class="mzpb2" aria-hidden="true">${PLAY}</span></a>`; };

  /* ---------- トップ：ホーム ---------- */
  function mzHome() {
    const pub = PUB(), picks = kvPicks().filter(noSecret).slice(0, 8);
    const greet = {morning: 'おはよう', day: 'こんにちは', evening: 'こんばんは', night: 'こんばんは'}[tod()] || 'こんにちは';
    const quick = WORLDS.filter(w => pub.some(c => c.world === w.id)).slice(0, 8).map(w => `<a class="mzq" href="#w-${E(w.id)}">${albumArt(w)}<b>${E(w.name)}</b></a>`).join('');
    const rec = picks.length ? `<div class="mzrow"><p class="mzh">あなたへのおすすめ<a href="#chars">すべて表示</a></p><div class="mzsc">${picks.map(card).join('')}</div></div>` : '';
    const albums = `<div class="mzrow"><p class="mzh">アルバム<a href="#worlds">すべて表示</a></p><div class="mzsc">${WORLDS.filter(w => pub.some(c => c.world === w.id)).map(w => `<a class="mzcd" href="#w-${E(w.id)}">${albumArt(w)}<b>${E(w.name)}</b><small>アルバム・${pub.filter(c => c.world === w.id).length}曲</small><span class="mzpb2" aria-hidden="true">${PLAY}</span></a>`).join('')}</div></div>`;
    const recent = RECENT.map(C).filter(noSecret);
    const rct = recent.length ? `<div class="mzrow"><p class="mzh">最近再生した曲</p><div class="mzsc">${recent.map(card).join('')}</div></div>` : '';
    const favs = FAV.map(C).filter(noSecret);
    const lk = favs.length ? `<div class="mzrow"><p class="mzh">お気に入りの曲<a href="#favs">すべて表示</a></p><div class="mzsc">${favs.slice(0, 12).map(card).join('')}</div></div>` : '';
    const daily = `<div class="mzrow"><p class="mzh">毎日のおたのしみ</p><div class="mzdl"><a href="#gacha"><b>${GA.last === dayKey() ? '今日のガチャは引きました' : '今日のガチャ'}</b><small>1日1回</small></a><a href="#omikuji"><b>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじ'}</b><small>運だめし</small></a><a href="#mail"><b>${Object.values(MAIL).filter(m => !m.read).length ? '未読のお手紙があります' : 'お手紙'}</b><small>メッセージ</small></a></div></div>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '新着リリース')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const chars = `<section class="sec">${sh('ALL TRACKS', 'すべての曲')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">一覧で見る</a></section>`;
    return `<section class="mzk"><h1 class="mzgr">${greet}</h1>${todLine()}<div class="mzqg">${quick}</div>${rec}${albums}${lk}${rct}${daily}</section><div class="mzhome">${wrapSecs(bdayBanner() + seasonBanner() + news + voiceSec() + chars + todaySec())}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = mzHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  /* 世界：アルバムのページ */
  { const f = worldPage; worldPage = w => { const cs = PUB().filter(c => c.world === w.id);
    const tl = `<section class="sec mztl"><div class="mzp"><div class="mzact"><button type="button" class="mzbig" data-mzplay="${E((cs[0] || {}).id || '')}" aria-label="再生">${PLAY}</button></div><ol class="mztr">${cs.map((c, i) => `<li><a href="#c-${E(c.id)}"><span class="mzn">${i + 1}</span>${cover(c, 'mzs')}<span class="mzt"><b>${E(c.name)}</b><small>${E(w.name)}</small></span><span class="mzr">${E(c.role || '')}</span><span class="mzd">${dur(c)}</span></a></li>`).join('')}</ol></div></section>`;
    return `<section class="mzah" style="--cc:${E((cs[0] || {}).color || '#556')}">${albumArt(w)}<div class="mztx"><small>アルバム</small><h1>${E(w.name)}</h1>${w.desc ? `<p>${E(w.desc)}</p>` : ''}<p class="mzm">${E(SITE.en || SITE.title)} ・ ${cs.length}曲</p></div></section>` + tl + wrapSecs(f(w)); }; }
  /* キャラページ：曲のページ */
  { const f = charPage; charPage = c => { const w = Wd(c.world); const L = linesOf(c);
    const ly = L.length ? `<h2 class="h2 mzlyh">歌詞</h2><div class="mzly">${L.map((l, i) => `<p data-k="${i}">${E(l)}</p>`).join('')}</div>` : '';
    return f(c).replace('<div class="vis"', '<div class="vis mzvis"').replace(/(<div class="info"[^>]*>)/, `$1<p class="mzsg"><small>シングル</small>${w ? `<a href="#w-${E(w.id)}">${E(w.name)}</a>` : ''} ・ ${dur(c)}</p><div class="mzact"><button type="button" class="mzbig" data-mzplay="${E(c.id)}" aria-label="再生">${PLAY}</button></div>`)
      .replace(/(<h2 class="h2">PROFILE<\/h2>)/, `${ly}$1`); }; }
  /* カード：ジャケット */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="mzpl" aria-hidden="true">${PLAY}</span>`); }

  /* ---------- 左のサイドバー ---------- */
  const sb = document.createElement('nav'); sb.id = 'mzsb'; sb.setAttribute('aria-label', 'ライブラリ');
  sb.innerHTML = `<a class="mzlg" href="#home"><i aria-hidden="true">♫</i><b>${E(SITE.en || SITE.title)}</b></a><ul class="mztop"><li><a href="#home">⌂　ホーム</a></li><li><a href="#chars">⌕　さがす</a></li><li><a href="#favs">♡　お気に入りの曲</a></li></ul>
    <p class="mzlh">ライブラリ</p><ul class="mzlib">${WORLDS.filter(w => PUB().some(c => c.world === w.id)).map(w => `<li><a href="#w-${E(w.id)}">${albumArt(w)}<span><b>${E(w.name)}</b><small>アルバム</small></span></a></li>`).join('')}</ul>
    <button type="button" class="mzoff0">アプリを閉じる（元の見た目）</button>`;
  document.body.appendChild(sb);
  sb.querySelector('.mzoff0').addEventListener('click', () => mzGo(false));

  /* ---------- 下の再生バー ---------- */
  const pb = document.createElement('div'); pb.id = 'mzpb';
  pb.innerHTML = `<a class="mznp" href="#home"></a><div class="mzct"><div class="mzbt"><button type="button" data-mzp="-1" aria-label="前の曲">${PREV}</button><button type="button" class="mzpp" aria-label="再生／一時停止">${PLAY}</button><button type="button" data-mzp="1" aria-label="次の曲">${NEXT}</button></div><div class="mzsk"><span class="mzt0">0:00</span><span class="mzbr"><i></i></span><span class="mzt1">0:00</span></div></div><div class="mzrt"><button type="button" class="mzlyb" aria-label="歌詞">歌詞</button><span class="mzbgm"></span></div>`;
  document.body.appendChild(pb);
  const ly = document.createElement('aside'); ly.id = 'mzlyp'; ly.hidden = true; ly.setAttribute('aria-label', '歌詞'); document.body.appendChild(ly);
  const nowC = () => { const h = cur(); if (h.startsWith('c-')) { const c = CHARS.find(x => x.id === h.slice(2)); if (noSecret(c)) return c; } const c = CHARS.find(x => x.id === nowId); return noSecret(c) ? c : (kvPicks().filter(noSecret)[0] || PUB()[0]); };
  let lk = 0, el0 = 0;
  const drawNow = () => { const c = nowC(); if (!c) return; nowId = c.id; try { sessionStorage.setItem('oc-mzn', c.id); } catch (e) {} const w = Wd(c.world);
    pb.querySelector('.mznp').href = '#c-' + c.id; pb.querySelector('.mznp').innerHTML = `${cover(c, 'mzs')}<span><b>${E(c.name)}</b><small>${w ? E(w.name) : ''}</small></span>`;
    pb.querySelector('.mzt1').textContent = dur(c); pb.style.setProperty('--cc', c.color || '#888');
    const L = linesOf(c); ly.innerHTML = `<p class="mzlh">歌詞 ― ${E(c.name)}</p>${L.map((l, i) => `<p class="mzll" data-k="${i}">${E(l)}</p>`).join('') || '<p class="mzll">（歌詞はありません）</p>'}`; lk = 0; el0 = 0; };
  const playing = () => { try { return !!BGM.on; } catch (e) { return false; } };
  const drawPP = () => { const on = playing(); pb.querySelector('.mzpp').innerHTML = on ? PAUSE : PLAY; R.classList.toggle('mzon', on); document.querySelectorAll('.mzbig').forEach(b => b.innerHTML = on ? PAUSE : PLAY);
    let t = ''; try { t = TRACKS[BGM.track] ? TRACKS[BGM.track].name : ''; } catch (e) {} pb.querySelector('.mzbgm').textContent = on && t ? '♪ ' + t : ''; };
  /* 進み具合と歌詞の行（再生中だけ進む） */
  setInterval(() => { if (document.hidden) return; drawPP(); if (!playing()) return; const c = nowC(); if (!c) return; const tot = 150 + hsh(c.id) % 120; el0 = (el0 + 1) % tot;
    pb.querySelector('.mzt0').textContent = `${Math.floor(el0 / 60)}:${String(el0 % 60).padStart(2, '0')}`; pb.querySelector('.mzbr i').style.width = (el0 / tot * 100) + '%'; pb.style.setProperty('--pr', (el0 / tot * 100) + '%');
    const L = linesOf(c); if (L.length && el0 % 4 === 0) { lk = (lk + 1) % L.length; document.querySelectorAll('#mzlyp .mzll, .mzly p').forEach(p => p.classList.toggle('on', +p.dataset.k === lk)); } }, 1000);
  const step = d => { const c = nowC(); if (!c) return; const same = PUB().filter(x => x.world === c.world); const i = same.findIndex(x => x.id === c.id); const n = same[(i + d + same.length) % same.length]; if (n) location.hash = 'c-' + n.id; };
  pb.addEventListener('click', e => { const b = e.target.closest('[data-mzp]'); if (b) { step(+b.dataset.mzp); return; } if (e.target.closest('.mzpp')) { try { bgmToggle(); } catch (er) {} setTimeout(drawPP, 50); return; } if (e.target.closest('.mzlyb')) { ly.hidden = !ly.hidden; pb.querySelector('.mzlyb').classList.toggle('on', !ly.hidden); } });
  document.addEventListener('click', e => { const b = e.target.closest('[data-mzplay]'); if (!b) return; e.preventDefault(); const id = b.dataset.mzplay; if (id && cur() !== 'c-' + id) { nowId = id; drawNow(); } try { bgmToggle(); } catch (er) {} setTimeout(drawPP, 50); });

  /* ---------- ページ切り替え：ふわっと ---------- */
  pageFx = (t, app) => {
    if (calmM) return;
    app.animate([{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: LITE ? 250 : 420, easing: 'cubic-bezier(.2,.8,.2,1)'});
    if (!LITE) { pb.classList.remove('bump'); void pb.offsetWidth; pb.classList.add('bump'); }
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('音楽アプリモード中は使えません（サイドバーの「アプリを閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'アプリを閉じる（元の見た目）'; b.addEventListener('click', () => mzGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.mzoff')) { const n = document.getElementById('fnav'); const b = mk('mzoff mzoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.mzoff')) mx.appendChild(mk('mzoff'));

  const bg = document.createElement('div'); bg.id = 'mzbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('mzx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    sb.querySelectorAll('a[href^="#"]').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h)); drawNow(); drawPP();
    const c = nowC(); if (c) document.documentElement.style.setProperty('--mzc', c.color || '#556'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('mzok'), 30);
  setTimeout(() => { try { ach('musicapp'); } catch (e) {} }, 1500);
};
