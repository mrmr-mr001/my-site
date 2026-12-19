/* =========================================================
   メッセンジャーモード（2000年代のチャットソフト風：友だちリスト・会話ウィンドウ・オンライン通知）
   - 検索欄に「メッセンジャー」「チャット」「ちゃっと」「messenger」、またはPCでそのまま msn と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「サインアウト（元の見た目）」からでも
   - キャラの発言は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.KY_INSTALL = function () {
  const R = document.documentElement;
  const calmK = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const ST = [['on', 'オンライン'], ['on', 'オンライン'], ['away', '退席中'], ['busy', '取り込み中'], ['off', 'オフライン']];
  const stOf = c => ST[(hsh(c.id) + new Date().getDate()) % ST.length];
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const linesOf = c => (c.lines && c.lines.length ? c.lines : [pm(c)]).filter(Boolean);
  const now = () => { const d = new Date(); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; };
  const DOT = s => `<i class="kydot ${s}" aria-hidden="true"></i>`;

  /* ---------- 窓（タイトルバーつき） ---------- */
  const win = (title, body, cls) => `<div class="kywin${cls ? ' ' + cls : ''}"><div class="kytb"><b>${title}</b><span aria-hidden="true"><i>_</i><i>□</i><i>×</i></span></div><div class="kybd">${body}</div></div>`;

  /* ---------- 区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .kyp')) return;
      secN++;
      const p = document.createElement('div'); p.className = 'kyp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('kysec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- 友だちリスト ---------- */
  const buddy = c => { const s = stOf(c); return `<a class="kyb ${s[0]}" href="#c-${E(c.id)}"><span class="av">${fig(c, true)}</span>${DOT(s[0])}<span class="tx"><b>${E(c.name)}</b><small>${s[0] === 'on' ? '' : `(${s[1]}) `}${E(pm(c))}</small></span></a>`; };
  const buddyList = () => WORLDS.map(w => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); if (!cs.length) return ''; const on = cs.filter(c => stOf(c)[0] !== 'off').length;
    return `<details class="kygrp"${cs.length <= 12 ? ' open' : ''}><summary>${E(w.name)} <small>(${on}/${cs.length})</small></summary>${cs.map(buddy).join('')}</details>`; }).join('');

  /* ---------- トップ ---------- */
  function kyHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const mid = picks.find(c => stOf(c)[0] === 'on') || picks.find(c => stOf(c)[0] !== 'off') || picks[0];
    const L = mid ? linesOf(mid) : [];
    const a = L[Math.floor(Math.random() * L.length)] || '', b = L.length > 1 ? L.filter(x => x !== a)[Math.floor(Math.random() * (L.length - 1))] : '';
    const me = `<div class="kyme"><span class="av">${mid ? fig(mid, true) : ''}</span><span class="tx"><b>あなた</b>${DOT('on')}<small>オンライン ▼</small><em>${E(SITE.sub || SITE.title)}</em></span></div>`;
    const list = win(`${T} メッセンジャー`, `${me}<div class="kysearch"><input disabled placeholder="友だちを検索..."></div><div class="kylist">${buddyList()}</div>`, 'kylw');
    const chat = mid ? win(`${E(mid.name)} - 会話`, `<div class="kyto"><span>宛先：<b>${E(mid.name)}</b> &lt;${E(EN(mid)).toLowerCase().replace(/[^a-z0-9]+/g, '.')}@oc-archive&gt;</span>${DOT(stOf(mid)[0])}</div>
        <div class="kylog"><p class="sys">${now()}　${E(mid.name)} さんがオンラインになりました。</p><p class="you"><b>あなた の発言：</b>こんばんは</p>${a ? `<p class="them"><b>${E(mid.name)} の発言：</b>${E(a)}</p>` : ''}${b ? `<p class="them"><b>${E(mid.name)} の発言：</b>${E(b)}</p>` : ''}<p class="sys">……こんな時間に、誰に会いに来たの？</p></div>
        <div class="kydp"><a href="#c-${E(mid.id)}" aria-label="${E(mid.name)}">${fig(mid)}</a></div>
        <div class="kyin"><span class="tool" aria-hidden="true">☺ 　A 　✉ 　♪</span><textarea disabled placeholder="（このウィンドウは読むだけです）"></textarea><a class="kybtn" href="#c-${E(mid.id)}">プロフィールを見る</a></div>`, 'kycw') : '';
    const hero = `<section class="kyk"><div class="kydesk">${list}${chat}</div><div class="kyttl"><h1>${T}</h1>${todLine()}</div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', 'グループ')}<div class="kyws">${WORLDS.map(w => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}"><span class="av">${cs.slice(0, 4).map(c => `<i>${fig(c, true)}</i>`).join('')}</span><span class="tx"><b>${E(w.name)}</b><small>メンバー ${cs.length}人</small></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', '友だち')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="kyhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="kyrow">${wrapSecs(news + daily)}</div>${wrapSecs(voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = kyHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：表示画像の窓＋プロフィールの窓 */
  { const f = charPage; charPage = c => { const s = stOf(c);
    return f(c).replace('<div class="vis"', '<div class="vis kyvis"').replace(/(<span class="bign">)/, `<span class="kyvt" aria-hidden="true"><b>${E(c.name)} の表示画像</b><span><i>_</i><i>□</i><i>×</i></span></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<div class="kytb in"><b>${E(c.name)} - プロフィール</b><span aria-hidden="true"><i>_</i><i>□</i><i>×</i></span></div><p class="kyst">${DOT(s[0])}<b>${s[1]}</b>${pm(c) ? `<span>${E(pm(c))}</span>` : ''}</p>`); }; }
  /* カード：友だちの連絡先 */
  { const f = cc; cc = c => { const s = stOf(c); return f(c).replace('style="--cc:', `data-st="${s[0]}" style="--cc:`).replace('<span class="dots"></span>', `<span class="kycb" aria-hidden="true">${DOT(s[0])}<i class="st">${s[1]}</i></span>`); }; }

  /* ---------- 右下の「オンラインになりました」通知 ---------- */
  const tw = document.createElement('div'); tw.id = 'kytoast'; document.body.appendChild(tw);
  const pop = () => { if (document.hidden || isX(cur()) || tw.firstChild) return; const cs = CHARS.filter(c => noSecret(c) && stOf(c)[0] !== 'off'); const c = cs[Math.floor(Math.random() * cs.length)]; if (!c) return;
    const a = document.createElement('a'); a.href = `#c-${c.id}`; a.className = 'kyn'; a.innerHTML = `<span class="kytb"><b>メッセンジャー</b></span><span class="nb"><span class="av">${fig(c, true)}</span><span><b>${E(c.name)}</b> さんが<br>オンラインになりました。</span></span>`;
    tw.appendChild(a); try { sfx([[84, .06], [91, .12]], 'sine'); } catch (x) {} setTimeout(() => { a.classList.add('out'); setTimeout(() => a.remove(), 500); }, 5500); };
  if (!calmK) { setTimeout(pop, 6000); setInterval(pop, 45000); }

  /* ページ切り替え：「接続しています...」 */
  const ld = document.createElement('div'); ld.id = 'kyld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<div class="d"><span class="ic"><i></i><i></i></span><b>接続しています...</b></div>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmK) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'scale(.98)'}, {opacity: 0, transform: 'scale(.98)', offset: .45}, {opacity: 1, transform: 'none'}], {duration: LITE ? 300 : 900, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('メッセンジャーモード中は使えません（フッターの「サインアウト」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'サインアウト（元の見た目）'; b.addEventListener('click', () => kyGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.kyoff')) { const n = document.getElementById('fnav'); const b = mk('kyoff kyoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.kyoff')) mx.appendChild(mk('kyoff'));

  const bg = document.createElement('div'); bg.id = 'kybgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('kyx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('kyok'), 30);
  setTimeout(() => { try { ach('messenger'); } catch (e) {} }, 1500);
};
