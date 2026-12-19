/* =========================================================
   古のホームページモード（平成の個人サイト：テーブル組み・カウンター・キリ番・拍手・工事中）
   - 検索欄に「ホームページ」「ほーむぺーじ」「個人サイト」「キリ番」、またはPCでそのまま enter と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「サイトを閉じる（元の見た目）」からでも
   - 「拍手」ボタンは本当に数える（この端末の中だけ）
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.OS_INSTALL = function () {
  const R = document.documentElement;
  const calmO = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const CLAP = 'oc-osclap';
  const NEWDAYS = 14;
  const isNewD = d => { const t = Date.parse(String(d || '').replace(/\./g, '-')); return t && Date.now() - t < NEWDAYS * 864e5; };

  /* ---------- 区画：テーブルの枠 ---------- */
  let secN = 0;
  const MARK = ['◆', '★', '♪', '☆', '♡', '◇'];
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .osp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'osp'; p.dataset.m = MARK[n % MARK.length];
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('beforeend', '<p class="ospt" aria-hidden="true"><a href="#home">▲ページの一番上へ</a></p>');
      s.appendChild(p); s.classList.add('ossec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };
  const counter = n => `<span class="oscnt" aria-label="${n}">${String(n).padStart(6, '0').split('').map(d => `<i>${d}</i>`).join('')}</span>`;

  /* ---------- トップ：個人サイトのトップページ ---------- */
  function osHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const mid = picks[0];
    const say = mid ? lineOf(mid) : '';
    const v = LS.get('oc-visits', 0) || 1, claps = LS.get(CLAP, 0);
    const kiri = v % 100 === 0 || /^(\d)\1+$/.test(String(v)) && v > 9;
    const upd = NEWSL().slice(0, 4).map(n => `<tr><td class="osd">${E(n.date || '')}</td><td>${isNewD(n.date) ? '<b class="osnew">NEW!</b>' : ''}${E(n.title || n.text || '')}</td></tr>`).join('');
    const hero = `<section class="osk"><div class="ostop">
        <div class="osbn"><span class="osst s1" aria-hidden="true">☆</span><h1>${T}</h1><span class="osst s2" aria-hidden="true">★</span><p class="j">～${E(SITE.sub || SITE.title)}～</p></div>
        <div class="osmq" aria-hidden="true"><span>☆★☆ ようこそ ${T} へ！ ここは創作っ子たちの紹介サイトです ☆★☆ 無断転載・お持ち帰りは禁止です ☆★☆ リンクはフリーです♪ ☆★☆</span></div>
        <table class="ostb"><tr>
          <td class="osside">
            <p class="osh">★ MENU ★</p>
            <ul class="osmenu"><li><a href="#news">更新履歴</a></li><li><a href="#chars">うちの子紹介</a>${CHARS.some(c => isNew(c.added)) ? ' <b class="osnew">NEW!</b>' : ''}</li><li><a href="#worlds">世界観</a></li><li><a href="#relations">相関図</a></li><li><a href="#talks">掛け合い</a></li><li><a href="#gallery">イラスト</a></li><li><a href="#prompts">プロンプト配布</a></li><li><a href="#about">このサイトについて</a></li></ul>
            <p class="osh">★ COUNTER ★</p>
            <p class="oscp">あなたの訪問<br>${counter(v)}<br>回目です♪</p>
            ${kiri ? '<p class="oskiri">キリ番おめでとう！！</p>' : '<p class="osks">キリ番は自己申告でどうぞ(*´ω`*)</p>'}
            <p class="osh">★ 拍手 ★</p>
            <p class="oscp"><button type="button" class="osclap">👏 拍手する</button><br><small>拍手 <b class="osclapn">${claps}</b> 回</small></p>
          </td>
          <td class="osmain">
            <p class="osh">♡ 今日の看板娘 ♡</p>
            <div class="osfig">${mid ? `<a href="#c-${E(mid.id)}" aria-label="${E(mid.name)}">${fig(mid)}</a>` : ''}${say ? `<p class="osbal">「${E(say)}」<small>by ${E(mid.short || mid.name)}</small></p>` : ''}</div>
            <p class="osh">◆ 最新更新 ◆</p>
            <table class="osupd">${upd || '<tr><td>まだ更新はありません</td></tr>'}</table>
            <p class="osinfo">${E(SITE.intro || '')}</p>
            <p class="osuc" aria-hidden="true"><span class="osuc1">工事中</span> 一部のページは工事中です m(_ _)m</p>
            <p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}
          </td>
        </tr></table>
        <div class="osfoot"><p>当サイトは <b>1024×768</b> ／ <b>IE6.0</b> 以上での閲覧を推奨しています（うそです）</p><p class="osbanner"><span class="bnr" aria-hidden="true"><b>${T.slice(0, 12)}</b><small>OC ARCHIVE</small></span> ← バナーです。リンクの際にどうぞ♪（直リンク禁止）</p><p class="osring">◀ 前のサイト ｜ <b>うちの子Webリング</b> ｜ 次のサイト ▶</p></div>
      </div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>◆</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<ul class="osws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<li><span class="osb" aria-hidden="true">●</span><a href="#w-${E(w.id)}">${E(w.name)}</a> <small>（${cs.length}人）</small>${cs.some(c => isNew(c.added)) ? ' <b class="osnew">NEW!</b>' : ''}</li>`; }).join('')}</ul></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'うちの子紹介')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'イラスト')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="oshome">${wrapSecs(bdayBanner() + seasonBanner())}${wrapSecs(daily + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = osHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis osvis"').replace(/(<div class="info"[^>]*>)/, `$1<p class="osh">♡ ${E(c.name)} のプロフィール ♡</p>`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="oscb" aria-hidden="true"></span>`); }

  /* 拍手 */
  document.addEventListener('click', e => { const b = e.target.closest('.osclap'); if (!b) return; e.preventDefault();
    const n = LS.get(CLAP, 0) + 1; LS.set(CLAP, n); document.querySelectorAll('.osclapn').forEach(x => { x.textContent = n; });
    toast(['拍手ありがとうございます！ 励みになります(*´▽`*)', '拍手ありがとうございます！ 更新がんばります！', 'ぱちぱち……ありがとうございます♪'][n % 3]); try { sfx([[84, .05], [88, .05], [91, .1]], 'square'); } catch (x) {} });

  /* ページ切り替え：昔のブラウザみたいに、上から少しずつ読みこまれる */
  const ld = document.createElement('div'); ld.id = 'osld'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<span>ページを読み込み中です…</span><i><b></b></i>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmO) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{clipPath: 'inset(0 0 100% 0)'}, {clipPath: 'inset(0 0 0 0)'}], {duration: LITE ? 300 : 1100, easing: 'steps(9, end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('古のホームページモード中は使えません（フッターの「サイトを閉じる」から戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '[ サイトを閉じる（元の見た目） ]'; b.addEventListener('click', () => osGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.osoff')) { const n = document.getElementById('fnav'); const b = mk('osoff osoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.osoff')) mx.appendChild(mk('osoff'));

  /* ---------- 背景・マウスのきらきら ---------- */
  const bg = document.createElement('div'); bg.id = 'osbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  if (!calmO && !LITE && matchMedia('(pointer:fine)').matches) { let last = 0;
    document.addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 45) return; last = t;
      const s = document.createElement('i'); s.className = 'ostr'; s.textContent = ['✦', '✧', '☆', '★'][Math.floor(Math.random() * 4)]; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${['#ff6fb5', '#ffd400', '#7fc8ff', '#b98cff'][Math.floor(Math.random() * 4)]}`; document.body.appendChild(s); setTimeout(() => s.remove(), 800); }, {passive: true}); }

  const watch = () => document.querySelectorAll('#app .ossec:not(.oswa)').forEach(s => s.classList.add('oswa'));
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});
  const after = () => { const h = cur(); R.classList.toggle('osx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('osok'), 30);
  setTimeout(() => { try { ach('homepage'); } catch (e) {} }, 1500);
};
