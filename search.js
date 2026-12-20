/* =========================================================
   検索結果ページモード（2000年代の検索サイト風：白いトップに検索窓・青いリンクと緑のURLの結果・画像検索）
   - 検索欄に「検索」「けんさく」「サーチ」、またはPCでそのまま search と打つと入る／もう一度で戻る
   - 戻るときはトップの「元の見た目に戻す」、フッター・メニューから
   - トップの検索窓は本当に動く（名前・よみ・世界・役割・タグ・口ぐせから探す）。タブで ウェブ／画像／ニュース／世界観 を切り替え
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.SQ_INSTALL = function () {
  const R = document.documentElement;
  const calmS = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const PUB = () => CHARS.filter(noSecret);
  const Wd = id => WORLDS.find(w => w.id === id);
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const HOST = 'www.oc-archive.jp';
  const LOGO = `<span class="sqlogo" aria-label="うちの子サーチ"><b>うちの子</b><i>search</i><u aria-hidden="true"></u></span>`;
  const nz = t => String(t || '').toLowerCase().normalize('NFKC').replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 96)).replace(/[\s　]+/g, ' ');
  let S = {q: '', tab: 'web'}; try { Object.assign(S, JSON.parse(sessionStorage.getItem('oc-sqs') || '{}')); } catch (e) {}
  const saveS = () => { try { sessionStorage.setItem('oc-sqs', JSON.stringify(S)); } catch (e) {} };

  /* ---------- 探す ---------- */
  const fields = c => { const w = Wd(c.world); return [c.name, c.kana, EN(c), c.short, c.role, (c.tags || []).join(' '), c.catch, w && w.name, (c.profile || []).map(p => p.join(' ')).join(' ')].map(nz).join(' '); };
  const find = q => { const ws = nz(q).split(' ').filter(Boolean); const pub = PUB(); if (!ws.length) return pub; return pub.filter(c => { const f = fields(c); return ws.every(w => f.includes(w)); }); };
  const bold = (t, q) => { const ws = nz(q).split(' ').filter(Boolean); const src = String(t || ''); if (!ws.length) return E(src); const n = nz(src); let o = '', i = 0;
    while (i < src.length) { const w = ws.find(w => n.startsWith(w, i)); if (w) { o += '<b>' + E(src.slice(i, i + w.length)) + '</b>'; i += w.length; } else { o += E(src[i]); i++; } } return o; };
  const urlOf = c => `${HOST}/chars/${E(String(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || c.id)}.html`;
  const sec = n => (0.05 + (hsh(S.q + n) % 30) / 100).toFixed(2);

  /* ---------- 区画：結果の帯 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .sqp')) return;
      const p = document.createElement('div'); p.className = 'sqp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('sqsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：検索サイトの入口／結果 ---------- */
  const TABS = [['web', 'ウェブ'], ['img', '画像'], ['news', 'ニュース'], ['map', '世界観']];
  const form = big => `<form class="sqf${big ? ' big' : ''}" role="search" data-sqform><input type="text" name="q" value="${E(S.q)}" autocomplete="off" aria-label="うちの子を検索" placeholder="${big ? '名前・世界・役割・口ぐせで探す' : ''}"><button type="submit" class="sqbtn">うちの子検索</button>${big ? '<button type="button" class="sqbtn" data-sqlucky>おまかせ検索</button>' : ''}</form>`;
  const tabs = () => `<nav class="sqtabs" aria-label="検索の種類">${TABS.map(([k, j]) => `<button type="button" data-sqtab="${k}" class="${S.tab === k ? 'on' : ''}"${S.tab === k ? ' aria-current="true"' : ''}>${j}</button>`).join('')}</nav>`;
  function landing() {
    return `<div class="sqland">${LOGO}${tabs()}${form(true)}
      <p class="sqlinks"><a href="#chars">うちの子一覧</a> - <a href="#worlds">世界観</a> - <a href="#relations">関係図</a> - <a href="#talks">掛け合い</a> - <a href="#gallery">ギャラリー</a> - <a href="#news">お知らせ</a></p>
      <p class="sqlinks s"><a href="#gacha">${GA.last === dayKey() ? 'ガチャ（今日は引きました）' : '今日のガチャ'}</a> - <a href="#omikuji">${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじ'}</a> - <a href="#mail">手紙${Object.values(MAIL).filter(m => !m.read).length ? '（未読あり）' : ''}</a></p>
      ${todLine()}<p class="sqcp">©2006 ${E(SITE.en || SITE.title)} ― <button type="button" class="sqoffl">元の見た目に戻す</button></p></div>`;
  }
  function results() {
    const q = S.q, rs = find(q);
    const top = `<div class="sqtop">${LOGO.replace('sqlogo', 'sqlogo sm')}<div>${form(false)}${tabs()}</div></div>`;
    let body = '', n = 0, label = '';
    if (S.tab === 'web') { n = rs.length; label = 'ウェブ';
      const rel = WORLDS.filter(w => PUB().some(c => c.world === w.id)).slice(0, 8);
      body = `<div class="sqcols"><ol class="sqres">${rs.map(c => { const w = Wd(c.world); return `<li><a class="t" href="#c-${E(c.id)}">${bold(c.name, q)}${w ? ` - ${bold(w.name, q)}` : ''}</a><p class="s">${bold(c.role || '', q)}${c.role && c.catch ? ' … ' : ''}${bold(c.catch || '', q)}</p><p class="u">${urlOf(c)} - ${(3 + hsh(c.id) % 40)}k - <a href="#c-${E(c.id)}">キャッシュ</a> - <a href="#w-${E(c.world)}">関連ページ</a></p></li>`; }).join('') || `<li class="none"><b>${E(q)}</b> に一致する うちの子 は見つかりませんでした。<br>・キーワードに誤字・脱字がないか確かめてください。<br>・違うキーワードを使ってみてください。</li>`}</ol>
        <aside class="sqside"><p class="h">関連する検索</p><ul>${rel.map(w => `<li><a href="#" data-sqq="${E(w.name)}">${E(w.name)}</a></li>`).join('')}</ul></aside></div>`; }
    else if (S.tab === 'img') { n = rs.length; label = '画像';
      body = `<div class="sqimg">${rs.map(c => `<a href="#c-${E(c.id)}"><span class="i">${fig(c)}</span><span class="c">${bold(c.name, q)}</span><span class="z">${300 + hsh(c.id) % 300} × ${600 + hsh(c.id + 'h') % 400} - ${40 + hsh(c.id) % 200}k</span><span class="u">${HOST}</span></a>`).join('') || `<p class="none">画像が見つかりませんでした。</p>`}</div>`; }
    else if (S.tab === 'news') { const ns = NEWSL().filter(x => !q || nz(x.title).includes(nz(q))); n = ns.length; label = 'ニュース';
      body = `<ol class="sqres">${ns.map(x => `<li><a class="t" href="#news">${bold(x.title, q)}</a><p class="u">${HOST} - ${E(x.date)}</p></li>`).join('') || `<li class="none">ニュースが見つかりませんでした。</li>`}</ol>`; }
    else { const ws = WORLDS.filter(w => !q || nz(w.name + ' ' + (w.desc || '') + ' ' + (w.mood || '')).includes(nz(q))); n = ws.length; label = '世界観';
      body = `<ol class="sqres">${ws.map(w => `<li><a class="t" href="#w-${E(w.id)}">${bold(w.name, q)}</a><p class="s">${bold(w.desc || '', q)}</p><p class="u">${HOST}/worlds/${E(w.id)}/ - うちの子 ${PUB().filter(c => c.world === w.id).length} 人</p></li>`).join('') || `<li class="none">世界観が見つかりませんでした。</li>`}</ol>`; }
    const bar = `<div class="sqbar"><b>${label}</b><span>${q ? `<b>${E(q)}</b> の検索結果` : 'すべて'} 約 <b>${n}</b> 件中 1 - ${n} 件目 （<b>${sec(n)}</b> 秒）</span></div>`;
    return `<div class="sqrs">${top}${bar}${body}<p class="sqpg" aria-hidden="true"><span>うちの子</span><b>1</b></p><div class="sqbot">${form(false)}</div><p class="sqcp">©2006 ${E(SITE.en || SITE.title)} ― <a href="#" data-sqhome>トップへ</a> ― <button type="button" class="sqoffl">元の見た目に戻す</button></p></div>`;
  }
  const inner = () => (S.q || S.tab !== 'web' || S.shown ? results() : landing());
  function sqHome() { return `<section class="sqk" id="sqk">${inner()}</section>`; }
  const redraw = () => { const k = document.getElementById('sqk'); if (!k) return; k.innerHTML = inner(); pb(); scrollTo(0, 0); };

  document.addEventListener('submit', e => { const f = e.target.closest('[data-sqform]'); if (!f) return; e.preventDefault(); S.q = f.q.value.trim(); S.shown = true; saveS(); try { sfx([[84, .03]], 'square'); } catch (er) {} redraw(); });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-sqtab]'); if (t) { S.tab = t.dataset.sqtab; S.shown = true; const f = document.querySelector('[data-sqform] input'); if (f) S.q = f.value.trim(); saveS(); redraw(); return; }
    const q = e.target.closest('[data-sqq]'); if (q) { e.preventDefault(); S.q = q.dataset.sqq; S.tab = 'web'; S.shown = true; saveS(); redraw(); return; }
    const l = e.target.closest('[data-sqlucky]'); if (l) { const f = l.closest('form'); const rs = find(f.q.value.trim()); const pool = rs.length ? rs : PUB(); const c = pool[Math.floor(Math.random() * pool.length)]; if (c) location.hash = 'c-' + c.id; return; }
    const h = e.target.closest('[data-sqhome]'); if (h) { e.preventDefault(); S = {q: '', tab: 'web'}; saveS(); if (cur() === 'home') redraw(); else location.hash = 'home'; return; }
    if (e.target.closest('.sqoffl')) sqGo(false);
  });

  /* ---------- 差し替え ---------- */
  pages.home = sqHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：キャッシュのページ */
  { const f = charPage; charPage = c => f(c).replace('<section class="cs"', `<p class="sqcache">これは ${urlOf(c)} の キャッシュ です。検索キーワード：<b>${E(c.name)}</b>　<a href="#" data-sqq="${E(c.name)}">「${E(c.name)}」でもう一度検索</a></p><section class="cs"`)
      .replace('<div class="vis"', '<div class="vis sqvis"').replace(/(<span class="bign">)/, `<span class="sqvt" aria-hidden="true">${E(String(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_'))}.jpg</span>$1`); }
  /* カード：画像検索のひとつ */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="sqcu" aria-hidden="true">${HOST}</span>`); }
  /* [data-sqq] はキャラページからも使える：トップへ戻って検索 */
  document.addEventListener('click', e => { const q = e.target.closest('.sqcache [data-sqq]'); if (q && cur() !== 'home') { e.preventDefault(); e.stopImmediatePropagation(); S.q = q.dataset.sqq; S.tab = 'web'; S.shown = true; saveS(); location.hash = 'home'; } }, true);

  /* ---------- ページ切り替え：左下の「読み込んでいます」と、右下の進み具合 ---------- */
  const st = document.createElement('div'); st.id = 'sqst'; st.setAttribute('aria-hidden', 'true'); st.innerHTML = `<span class="m">ページを読み込んでいます...</span><span class="g">${'<i></i>'.repeat(10)}</span>`;
  document.body.appendChild(st);
  const pb = () => { if (calmS || LITE) return; st.classList.remove('go'); void st.offsetWidth; st.classList.add('go'); };
  pageFx = (t, app) => {
    if (calmS) return; pb();
    app.animate([{opacity: 0}, {opacity: 0, offset: .4}, {opacity: 1}], {duration: LITE ? 300 : 650, easing: 'steps(3,end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('検索モード中は使えません（トップの「元の見た目に戻す」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '元の見た目に戻す'; b.addEventListener('click', () => sqGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.sqoff')) { const n = document.getElementById('fnav'); const b = mk('sqoff sqoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.sqoff')) mx.appendChild(mk('sqoff'));

  const bg = document.createElement('div'); bg.id = 'sqbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('sqx', isX(h)); R.classList.toggle('sqhm', h === 'home'); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('sqok'), 30);
  setTimeout(() => { try { ach('searchsite'); } catch (e) {} }, 1500);
};
