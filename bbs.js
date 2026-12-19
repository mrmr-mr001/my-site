/* =========================================================
   掲示板モード（平成の匿名掲示板風：スレッド・レス番号・名前欄・ID）
   - 検索欄に「けいじばん」「掲示板」「スレ」「2ch」、またはPCでそのまま sage と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「板を閉じる（元の見た目）」からでも
   - キャラのセリフは、データにある言葉だけを使う（新しく作らない）
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.BB_INSTALL = function () {
  const R = document.documentElement;
  const calmB = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const WD = ['日', '月', '火', '水', '木', '金', '土'];
  const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  /* ID は1日ごとに変わる（むかしの掲示板と同じ） */
  const day = () => { const d = new Date(); return `${d.getFullYear()}${d.getMonth()}${d.getDate()}`; };
  const idOf = k => { let h = hsh(k + '@' + day()), s = ''; for (let i = 0; i < 8; i++) { s += AL[h % 64]; h = Math.floor(h / 64) || hsh(s + k); } return s; };
  const tripOf = k => { let h = hsh('trip:' + k), s = ''; for (let i = 0; i < 10; i++) { s += AL[h % 64]; h = Math.floor(h / 64) || hsh(s); } return s.replace(/[+/]/g, '.'); };
  const stamp = (k, n) => { const d = new Date(); d.setMinutes(d.getMinutes() - (n || 0) * 3 - hsh(k) % 3); return `${d.getFullYear()}/${p2(d.getMonth() + 1)}/${p2(d.getDate())}(${WD[d.getDay()]}) ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}.${p2(hsh(k) % 100)}`; };
  const head = (no, name, key, opt) => `<dt class="bbh"><b class="no">${no}</b> ：<span class="nm${opt && opt.trip ? ' tr' : ''}">${E(name)}${opt && opt.trip ? ` <i>◆${tripOf(key)}</i>` : ''}</span>${opt && opt.sage ? '<span class="sg">[sage]</span>' : ''}：${stamp(key, no)} <span class="id">ID:${idOf(key)}</span></dt>`;
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- 区画：スレッド ---------- */
  let secN = 0;
  const TTL = {NEWS: '更新情報', DAILY: '今日のおたのしみ', WORLD: '世界観まとめ', CHARACTER: 'うちの子紹介', GALLERY: 'イラスト', INTRODUCTION: 'はじめに', VOICE: 'ひとこと', TODAY: '今日の一人', RECENT: '最近見た子'};
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .bbp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'bbp';
      const sh = s.querySelector('.sh'), en = sh && sh.querySelector('.e') ? sh.querySelector('.e').textContent.trim() : '', ja = sh && sh.querySelector('.j') ? sh.querySelector('.j').textContent.trim() : '';
      while (s.firstChild) p.appendChild(s.firstChild);
      if (sh) sh.insertAdjacentHTML('afterend', `<dl class="bbpost">${head(1, '名無しの管理人', 'adm', {trip: true})}</dl>`);
      if (sh && ja) sh.setAttribute('data-ttl', `【${ja}】${TTL[en.toUpperCase()] ? TTL[en.toUpperCase()] + 'スレ' : 'スレ'} Part${1 + (hsh(en) % 9)}`);
      s.appendChild(p); s.classList.add('bbsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：板のトップ ---------- */
  function bbHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const mid = picks[0];
    const cs = CHARS.filter(noSecret);
    const threads = [`<a href="#news">1: 【総合】${T} 雑談スレ Part1 (${100 + hsh(day()) % 800})</a>`]
      .concat(WORLDS.map((w, i) => `<a href="#w-${E(w.id)}">${i + 2}: 【世界観】${E(w.name)} 総合スレ (${CHARS.filter(c => c.world === w.id && noSecret(c)).length * 37 % 980 + 12})</a>`))
      .concat(cs.slice(0, 12).map((c, i) => `<a href="#c-${E(c.id)}">${WORLDS.length + i + 2}: 【うちの子】${E(c.name)}について語るスレ (${hsh(c.id) % 950 + 30})</a>`)).join('');
    const posts = [];
    posts.push(`<dl class="bbpost">${head(1, '名無しの管理人', 'adm', {trip: true})}<dd>ここは「${T}」の総合スレです。<br>${E(SITE.sub || SITE.title)}<br><br>${E(SITE.intro || '')}<br><br>※荒らしはスルーで<br>※無断転載禁止<br>※次スレは >>980 が立ててください</dd></dl>`);
    posts.push(`<dl class="bbpost">${head(2, '名無しさん', 'p2', {sage: true})}<dd>&gt;&gt;1 乙<br>うちの子を貼っていくスレ</dd></dl>`);
    if (picks.length) posts.push(`<dl class="bbpost">${head(3, '名無しさん', 'p3')}<dd>貼る<div class="bbimg">${picks.map(c => `<a href="#c-${E(c.id)}" aria-label="${E(c.name)}">${fig(c)}</a>`).join('')}</div><span class="bbfile">ファイル: oc_archive_${new Date().getFullYear()}.png ― (${picks.length}枚)</span></dd></dl>`);
    if (mid) { const say = lineOf(mid); if (say) posts.push(`<dl class="bbpost">${head(4, mid.name, 'c:' + mid.id, {trip: true})}<dd>${E(say)}</dd></dl>`); }
    posts.push(`<dl class="bbpost">${head(5, '名無しさん', 'p5', {sage: true})}<dd>&gt;&gt;3 <a href="#chars">一覧はこっち</a><br>……こんな時間に、誰に会いに来たの？</dd></dl>`);
    const hero = `<section class="bbk"><div class="bbboard"><h1 class="bbtitle">${T}板</h1><p class="bbsub">${E(SITE.sub || SITE.title)}</p>
        <div class="bblr"><b>■ ローカルルール</b><ul><li>ここは創作キャラクター（うちの子）を紹介する板です</li><li>画像の無断転載・お持ち帰りは禁止です</li><li>sage進行でお願いします</li></ul>${todLine()}</div>
        <div class="bbtl"><b>■ スレッド一覧</b><div class="bblist">${threads}</div></div></div>
      <div class="bbthread"><h2 class="bbth">【総合】${T} 雑談スレ Part1</h2>${posts.join('')}<form class="bbform" onsubmit="return false" aria-label="書き込み（見た目だけ）"><span>名前：<input value="" placeholder="名無しさん" disabled></span><span>E-mail：<input value="sage" disabled></span><textarea disabled placeholder="（この板は読むだけです）"></textarea><a class="bbbtn" href="#chars">うちの子一覧を見る</a></form></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>＞</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>＞</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>＞</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<ul class="bbws">${WORLDS.map((w, i) => { const n = CHARS.filter(c => c.world === w.id && noSecret(c)).length; return `<li><a href="#w-${E(w.id)}">【${E(w.name)}】総合スレ</a> <small>(${n}人)</small></li>`; }).join('')}</ul></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${cs.map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="bbhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="bbrow">${wrapSecs(news + daily)}</div>${wrapSecs(voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = bbHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：「○○について語るスレ」 */
  { const f = charPage; charPage = c => { const n = 2 + hsh(c.id) % 40;
    return f(c).replace('<div class="vis"', '<div class="vis bbvis"').replace(/(<span class="bign">)/, `<span class="bbvh" aria-hidden="true">${head(n, '名無しさん', 'img:' + c.id)}<em>ファイル: ${E(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png</em></span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<h2 class="bbth">【うちの子】${E(c.name)}について語るスレ Part${1 + hsh(c.id) % 5}</h2><dl class="bbpost">${head(1, '名無しの管理人', 'adm', {trip: true})}</dl>`); }; }
  /* カード：画像つきのレス */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="bbcb" aria-hidden="true"><i class="h"><b>${10 + hsh(c.id) % 900}</b> 名無しさん <span>ID:${idOf('c:' + c.id).slice(0, 6)}</span></i></span>`); }

  /* ページ切り替え：「書き込み中…」→「書きこみました。」 */
  const ld = document.createElement('div'); ld.id = 'bbld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<div class="d"><b>書き込み中...</b><small>しばらくお待ちください</small></div>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmB) return;
    if (!LITE) { const d = ld.querySelector('.d'); d.innerHTML = '<b>書き込み中...</b><small>しばらくお待ちください</small>'; ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go');
      setTimeout(() => { d.innerHTML = '<b class="ok">書きこみました。</b><small>画面を切り替えるまでしばらくお待ち下さい。</small>'; }, 420); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .55}, {opacity: 1}], {duration: LITE ? 300 : 1000, easing: 'steps(5, end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('掲示板モード中は使えません（フッターの「板を閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '板を閉じる（元の見た目）'; b.addEventListener('click', () => bbGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.bboff')) { const n = document.getElementById('fnav'); const b = mk('bboff bboff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.bboff')) mx.appendChild(mk('bboff'));

  const bg = document.createElement('div'); bg.id = 'bbbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('bbx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('bbok'), 30);
  setTimeout(() => { try { ach('bbs'); } catch (e) {} }, 1500);
};
