/* =========================================================
   動画サイトモード（平成の動画サイト風：画面を流れるコメント・再生数・タグ）
   - 検索欄に「どうが」「動画」「ニコニコ」「nico」、またはPCでそのまま play と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「動画を閉じる（元の見た目）」からでも
   - 流れるコメントはサイト側の短い言葉だけ（キャラのセリフは作らない）
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.NV_INSTALL = function () {
  const R = document.documentElement;
  const calmN = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const p2 = n => String(n).padStart(2, '0');
  const num = n => n.toLocaleString('ja-JP');
  const COM = ['うぽつ', 'かわいい', 'かわいい', '888888888', 'きたあああ', 'うおおおお', '神', 'ｷﾀ━━━━(ﾟ∀ﾟ)━━━━!!', 'すき', '好き', 'わかる', '最高かよ', '（＾ω＾）', '保存した', 'ここすき', '天使', '尊い', '弾幕薄いよ', '←', 'いい', 'ほう', 'お？', 'ｗｗｗ', '待ってた', '時報', '全俺が泣いた', 'ここ好き', '作者天才'];
  const COL = ['#fff', '#fff', '#fff', '#fff', '#ff8fbc', '#ffe066', '#7fe7ff', '#9dff8f'];
  const dur = id => { const h = hsh(id); return `${p2(1 + h % 9)}:${p2((h >>> 4) % 60)}`; };
  const stat = id => { const h = hsh(id); return {v: 1200 + h % 98000, c: 80 + (h >>> 3) % 9000, m: 20 + (h >>> 6) % 3000}; };

  /* ---------- プレイヤー ---------- */
  const player = (inner, key, title) => `<div class="nvpl" data-k="${E(key)}"><div class="nvscr">${inner}<div class="nvcm" aria-hidden="true"></div></div><div class="nvbar" aria-hidden="true"><button type="button" class="nvpp" aria-label="コメントの一時停止">❚❚</button><span class="nvsk"><i></i></span><span class="nvtm">00:00 / ${dur(key)}</span><span class="nvci"><input disabled placeholder="コメントを入力（見た目だけ）"><b>コメント</b></span></div></div>`;

  /* ---------- 区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .nvp')) return;
      secN++;
      const p = document.createElement('div'); p.className = 'nvp';
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('nvsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：動画ページ ---------- */
  function nvHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const st = stat('top:' + T);
    const stage = `<span class="nvstage" aria-hidden="true"></span><div class="nvfigs">${picks.map((c, i) => `<a href="#c-${E(c.id)}" class="nvg${i === 0 ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}">${fig(c)}</a>`).join('')}</div>`;
    const tags = ['うちの子', 'オリジナルキャラクター', ...WORLDS.slice(0, 6).map(w => w.name), '作業用BGM'].map((t, i) => i >= 2 && i < 2 + Math.min(6, WORLDS.length) ? `<a href="#w-${E(WORLDS[i - 2].id)}">${E(t)}</a>` : `<a href="#chars">${E(t)}</a>`).join('');
    const side = Array.from({length: 14}, (_, i) => { const h = hsh('s' + i + T); return `<li><span>${p2(Math.floor(i * 17 / 60))}:${p2((i * 17) % 60)}</span>${E(COM[h % COM.length])}</li>`; }).join('');
    const hero = `<section class="nvk"><div class="nvwrap">
        <div class="nvmain"><h1 class="nvt">【うちの子】${T} 紹介動画【総集編】</h1>
          <p class="nvst"><span>再生：<b>${num(st.v)}</b></span><span>コメント：<b>${num(st.c)}</b></span><span>マイリスト：<b>${num(st.m)}</b></span><span class="dt">${new Date().getFullYear()}年${new Date().getMonth() + 1}月${new Date().getDate()}日 投稿</span></p>
          ${player(stage, 'top:' + T)}
          <div class="nvtag"><b>タグ</b>${tags}</div>
          <div class="nvdesc"><p class="up">投稿者：<b>${E(SITE.author || '')}</b> さん</p><p>${E(SITE.sub || SITE.title)}</p><p>${E(SITE.intro || '')}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="nvbtn" href="#chars">▶ うちの子動画一覧</a></div>
        </div>
        <aside class="nvside"><p class="h">コメントリスト</p><ul>${side}</ul></aside>
      </div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>▶</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>▶</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', 'お知らせ')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', 'シリーズ')}<div class="nvws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}"><span class="nvwt">${cs.slice(0, 1).map(c => fig(c)).join('')}<i class="d">${cs.length}本</i></span><span class="nvwl"><b>【シリーズ】${E(w.name)}</b><em>動画 ${cs.length}本</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'うちの子動画')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', '静画')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="nvhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="nvrow">${wrapSecs(news + daily)}</div>${wrapSecs(voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = nvHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  /* キャラページ：その子の紹介動画 */
  { const f = charPage; charPage = c => { const st = stat(c.id); const w = WORLDS.find(x => x.id === c.world) || {name: '', id: ''};
    return f(c).replace('<div class="vis"', `<div class="vis nvvis" data-k="${E(c.id)}"`).replace(/(<span class="bign">)/, `<span class="nvstage" aria-hidden="true"></span><div class="nvcm" aria-hidden="true"></div>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="nvt2">【うちの子】${E(c.name)} 紹介【${E(w.name)}】</p><p class="nvst"><span>再生：<b>${num(st.v)}</b></span><span>コメント：<b>${num(st.c)}</b></span><span>マイリスト：<b>${num(st.m)}</b></span></p><div class="nvtag"><b>タグ</b><a href="#w-${E(w.id)}">${E(w.name)}</a><a href="#chars">うちの子</a><a href="#chars">${E(c.name)}</a></div>`); }; }
  /* カード：動画のサムネイル */
  { const f = cc; cc = c => { const st = stat(c.id); return f(c).replace('<span class="dots"></span>', `<span class="nvcb" aria-hidden="true"><i class="d">${dur(c.id)}</i><i class="s">再 ${num(st.v)}　コ ${num(st.c)}　マ ${num(st.m)}</i></span>`); }; }

  /* ---------- コメントを流す ---------- */
  let paused = false;
  const shoot = box => { if (!box || box.childElementCount > (LITE ? 6 : 14)) return; const s = document.createElement('i'); const top = Math.random() < .08;
    s.textContent = COM[Math.floor(Math.random() * COM.length)]; s.className = top ? 'ue' : '';
    s.style.cssText = `top:${top ? 4 : (6 + Math.random() * 78).toFixed(1)}%;color:${COL[Math.floor(Math.random() * COL.length)]};--t:${(5 + Math.random() * 3).toFixed(1)}s;font-size:${(Math.random() < .15 ? 1.5 : 1).toFixed(1)}em`;
    box.appendChild(s); s.addEventListener('animationend', () => s.remove()); };
  if (!calmN) setInterval(() => { if (document.hidden || paused || isX(cur())) return; document.querySelectorAll('.nvcm').forEach(b => { if (Math.random() < .55) shoot(b); }); }, LITE ? 900 : 450);
  /* シークバーと時間 */
  const t0 = Date.now();
  setInterval(() => { if (document.hidden || paused) return; document.querySelectorAll('.nvpl').forEach(p => { const k = p.dataset.k, [m, s] = dur(k).split(':').map(Number), tot = m * 60 + s, el = Math.floor((Date.now() - t0) / 1000) % tot; const tm = p.querySelector('.nvtm'), sk = p.querySelector('.nvsk i'); if (tm) tm.textContent = `${p2(Math.floor(el / 60))}:${p2(el % 60)} / ${dur(k)}`; if (sk) sk.style.width = (el / tot * 100).toFixed(1) + '%'; }); }, 1000);
  document.addEventListener('click', e => { const b = e.target.closest('.nvpp'); if (!b) return; paused = !paused; R.classList.toggle('nvpause', paused); document.querySelectorAll('.nvpp').forEach(x => { x.textContent = paused ? '▶' : '❚❚'; }); });

  /* ページ切り替え：読み込み中のぐるぐる（暗い幕は薄め） */
  const ld = document.createElement('div'); ld.id = 'nvld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<div class="d"><i></i><b>読み込み中...</b></div>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmN) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .5}, {opacity: 1}], {duration: LITE ? 300 : 900, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('動画サイトモード中は使えません（フッターの「動画を閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '■ 動画を閉じる（元の見た目）'; b.addEventListener('click', () => nvGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.nvoff')) { const n = document.getElementById('fnav'); const b = mk('nvoff nvoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.nvoff')) mx.appendChild(mk('nvoff'));

  const bg = document.createElement('div'); bg.id = 'nvbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('nvx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('nvok'), 30);
  setTimeout(() => { try { ach('nico'); } catch (e) {} }, 1500);
};
