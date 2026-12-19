/* =========================================================
   ターミナルモード（黒い画面に緑の文字：コマンドを打って、うちの子のファイルを開く）
   - 検索欄に「ターミナル」「コマンド」「ハッカー」、またはPCでそのまま sudo と打つと入る／もう一度で戻る
   - 戻るときは下のコマンド欄に exit、またはフッター・メニューの「ログアウト（元の見た目）」から
   - 下のコマンド欄で help / ls / cd / cat / open / whoami / date / clear / exit が使える（Tabで名前の補完）
   - キャラの言葉は、データにある言葉（口ぐせ・セリフ）だけを使う。新しく作らない
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   ========================================================= */
window.KT_INSTALL = function () {
  const R = document.documentElement;
  const calmK = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const p2 = n => String(n).padStart(2, '0');
  const pm = c => String(c.catch || '').replace(/^「|」$/g, '');
  const PUB = () => CHARS.filter(noSecret);
  const fn = c => String(EN(c)).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || String(c.id);
  const wn = w => String(w.en || w.id).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || String(w.id);
  const HOST = 'oc@archive';
  const pathOf = h => h === 'home' ? '~' : h.startsWith('c-') ? '~/chars' : h.startsWith('w-') ? `~/worlds/${(WORLDS.find(w => w.id === h.slice(2)) || {id: ''}).id}` : `~/${h}`;
  const PS = (h, cmd) => `<span class="ktps"><b>${HOST}</b>:<i>${E(pathOf(h))}</i>$</span> ${cmd ? E(cmd) : ''}`;
  const date = () => { const d = new Date(); return `${'Sun Mon Tue Wed Thu Fri Sat'.split(' ')[d.getDay()]} ${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d.getMonth()]} ${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())} ${d.getFullYear()}`; };

  /* ---------- 区画：コマンドの出力 ---------- */
  const SEC = {NEWS: 'cat news.log', DAILY: 'ls daily/', VOICE: 'tail -n 1 voice.log', WORLD: 'ls worlds/', CHARACTER: 'ls chars/', GALLERY: 'ls gallery/', TODAY: 'cat today.txt', RECENT: 'history'};
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .ktp')) return;
      const p = document.createElement('div'); p.className = 'ktp';
      const e = s.querySelector('.sh .e'); const k = e ? e.textContent.trim().toUpperCase() : '';
      const sh = s.querySelector('.sh'); if (sh) sh.dataset.cmd = SEC[k] || `cat ${k.toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'file'}.txt`;
      while (s.firstChild) p.appendChild(s.firstChild);
      s.appendChild(p); s.classList.add('ktsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：ログインした直後の画面 ---------- */
  function ktHome() {
    const T = E(SITE.en || SITE.title), pub = PUB();
    const pick = kvPicks().filter(noSecret)[0];
    const vis = +VISITS || 0;
    const ws = WORLDS.map(w => { const n = pub.filter(c => c.world === w.id).length; return `<a href="#w-${E(w.id)}"><span class="pm">drwxr-xr-x</span><span class="sz">${String(n).padStart(3, ' ')}</span><span class="nm">${E(wn(w))}/</span><span class="cm"># ${E(w.name)}</span></a>`; }).join('');
    const nw = NEWSL().slice(0, 4).map(n => `<a href="#news"><span class="d">[${E(n.date)}]</span> ${E(n.title)}</a>`).join('');
    const hero = `<section class="ktk"><div class="kttm"><div class="ktbar" aria-hidden="true"><i></i><i></i><i></i><b>${HOST}: ~</b></div><div class="ktsc">
      <p class="ktl dim">${T} shell 1.0 (tty1)</p><p class="ktl dim">Last login: ${date()}${vis ? ` ／ ${vis} 回目のログイン` : ''}</p>
      <p class="ktl">${PS('home', 'cat motd.txt')}</p>
      <div class="ktmotd"><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p>${todLine()}</div>
      <div class="ktsplit"><div><p class="ktl">${PS('home', 'ls -l worlds/')}</p><p class="ktl dim">total ${WORLDS.length}</p><div class="ktls">${ws}</div>
        ${nw ? `<p class="ktl">${PS('home', 'tail -n 4 news.log')}</p><div class="ktnw">${nw}</div>` : ''}</div>
      ${pick ? `<div class="ktimg"><p class="ktl">${PS('home', `open ${fn(pick)}.png`)}</p><a class="ktfr" href="#c-${E(pick.id)}" aria-label="${E(pick.name)}"><span class="ktft" aria-hidden="true">[ ${E(fn(pick))}.png ]</span>${fig(pick)}</a><p class="ktl dim"># ${E(pick.name)}${pm(pick) ? `：「${E(pm(pick))}」` : ''}</p></div>` : ''}</div>
      <p class="ktl">${PS('home', '')}<span class="ktcur" aria-hidden="true"></span><span class="ktl dim kthint">← 下のコマンド欄で help と打つと、使えるコマンドが出るよ</span></p>
    </div></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☺</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>★</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'うちの子')}<div class="cgrid">${pub.map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="kthome">${wrapSecs(bdayBanner() + seasonBanner() + daily + voiceSec() + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = ktHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  /* キャラページ：画像を開いた窓＋ cat した中身 */
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis ktvis"')
      .replace(/(<span class="bign">)/, `<span class="ktvt" aria-hidden="true">[ ${E(fn(c))}.png ]</span>$1`)
      .replace(/(<div class="info"[^>]*>)/, `$1<p class="ktl ktcat">${PS('c-' + c.id, `cat ${fn(c)}.txt`)}</p>`); }
  /* カード：ファイル名つき */
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="ktcf" aria-hidden="true">-rw-r--r-- ${E(fn(c))}.png</span>`); }

  /* ---------- 下のコマンド欄 ---------- */
  const bar = document.createElement('div'); bar.id = 'ktcli';
  bar.innerHTML = `<div class="out" aria-live="polite"></div><label class="in"><span class="ps"></span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="コマンド" placeholder="help"></label>`;
  document.body.appendChild(bar);
  const out = bar.querySelector('.out'), inp = bar.querySelector('input'), psB = bar.querySelector('.ps');
  const psSet = () => { psB.innerHTML = PS(cur(), ''); };
  let hideT = 0;
  const say = (lines, keep) => { out.innerHTML = lines.map(l => `<p>${l}</p>`).join(''); out.classList.add('on'); clearTimeout(hideT); if (!keep) hideT = setTimeout(() => out.classList.remove('on'), 9000); };
  const norm = s => String(s || '').toLowerCase().normalize('NFKC').replace(/[\s　_\-・.]/g, '').replace(/\.(png|txt)$/, '');
  const findC = q => { const n = norm(q).replace(/(png|txt)$/, ''); if (!n) return null; const pub = PUB();
    return pub.find(c => norm(c.id) === n || norm(fn(c)) === n || norm(c.name) === n || norm(c.short) === n) || pub.find(c => norm(c.name).includes(n) || norm(fn(c)).includes(n) || norm(c.kana || '').includes(n)); };
  const findW = q => { const n = norm(q).replace(/\/$/, ''); if (!n) return null; return WORLDS.find(w => norm(w.id) === n || norm(wn(w)) === n || norm(w.name) === n) || WORLDS.find(w => norm(w.name).includes(n) || norm(wn(w)).includes(n)); };
  const PAGES = Object.fromEntries(NAV2.map(n => [n[0], n]));
  const go = h => { if (h !== cur()) location.hash = h; };
  const HIST = []; let hi = -1;
  const run = raw => {
    const line = raw.trim(); if (!line) return; HIST.unshift(line); hi = -1;
    const [cmd0, ...rest] = line.split(/\s+/); const cmd = cmd0.toLowerCase(); const arg = rest.join(' ');
    const echo = PS(cur(), line);
    const err = m => say([echo, `<span class="er">${E(m)}</span>`]);
    if (cmd === 'help' || cmd === '?') return say([echo, 'つかえるコマンド：', '　<b>ls</b>　　　　世界の一覧（<b>ls 世界の名前</b> でその世界の子）', '　<b>cd</b> 名前　　世界・ページへ移動（<b>cd ~</b> でトップ、<b>cd ..</b> で戻る）', '　<b>cat</b> 名前　　うちの子のファイルを開く', '　<b>open</b> ページ　chars / worlds / news / gallery など', '　<b>whoami</b>　<b>date</b>　<b>clear</b>　<b>exit</b>（元の見た目に戻る）', '<span class="dim">Tab で名前を補完、↑↓ で前のコマンド</span>'], true);
    if (cmd === 'ls' || cmd === 'dir' || cmd === 'll') {
      const a = arg.replace(/^-\w+\s*/, '');
      if (!a || /^(worlds?\/?|~|\.)$/.test(a)) return say([echo, WORLDS.map(w => `<a href="#w-${E(w.id)}">${E(wn(w))}/</a>`).join('　')], true);
      if (/^chars?\/?$/.test(a)) return say([echo, PUB().map(c => `<a href="#c-${E(c.id)}">${E(fn(c))}.png</a>`).join('　')], true);
      const w = findW(a); if (w) return say([echo, `<span class="dim"># ${E(w.name)}</span>`, PUB().filter(c => c.world === w.id).map(c => `<a href="#c-${E(c.id)}">${E(fn(c))}.png</a>`).join('　')], true);
      return err(`ls: '${arg}' にアクセスできません：そのようなファイルやディレクトリはありません`);
    }
    if (cmd === 'cd') {
      if (!arg || arg === '~' || arg === '/') return go('home');
      if (arg === '..' || arg === '-') { history.back(); return; }
      const a = arg.replace(/^~\//, '').replace(/^worlds\//, '').replace(/\/$/, '');
      if (PAGES[a]) return go(a);
      if (/^chars?$/.test(a)) return go('chars'); if (/^worlds?$/.test(a)) return go('worlds');
      const w = findW(a); if (w) return go('w-' + w.id);
      const c = findC(a); if (c) return go('c-' + c.id);
      return err(`cd: ${arg}: そのようなファイルやディレクトリはありません`);
    }
    if (cmd === 'cat' || cmd === 'less' || cmd === 'more' || cmd === 'vi' || cmd === 'vim' || cmd === 'nano') {
      if (!arg) return err(`${cmd}: ファイル名を指定してください（例：${cmd} ${fn(PUB()[0] || {id: 'name'})}）`);
      if (/^motd/.test(arg)) return go('home'); if (/^news/.test(arg)) return go('news');
      const c = findC(arg); if (!c) return err(`${cmd}: ${arg}: そのようなファイルやディレクトリはありません`);
      const w = WORLDS.find(x => x.id === c.world);
      say([echo, `<b>${E(c.name)}</b>　<span class="dim">${E(EN(c))}</span>`, `world: ${E(w ? w.name : '')}　role: ${E(c.role || '')}`, pm(c) ? `「${E(pm(c))}」` : '', `<span class="dim">ファイルを開いています...</span>`].filter(Boolean));
      return setTimeout(() => go('c-' + c.id), 650);
    }
    if (cmd === 'open' || cmd === 'start' || cmd === 'xdg-open') {
      const a = arg.replace(/\.(png|txt|html)$/, '').replace(/\/$/, '');
      if (PAGES[a]) return go(a); if (/^chars?$/.test(a)) return go('chars');
      const c = findC(a); if (c) return go('c-' + c.id); const w = findW(a); if (w) return go('w-' + w.id);
      return err(`open: ${arg}: 開けるものが見つかりません`);
    }
    if (cmd === 'pwd') return say([echo, E(pathOf(cur()).replace('~', '/home/oc'))]);
    if (cmd === 'whoami') { const v = +VISITS || 0; return say([echo, `guest${v ? `　（${v} 回目のログイン）` : ''}`]); }
    if (cmd === 'date') return say([echo, date()]);
    if (cmd === 'clear' || cmd === 'cls') { out.classList.remove('on'); out.innerHTML = ''; return; }
    if (cmd === 'history') return say([echo, HIST.slice(1, 9).map((h, i) => `${String(i + 1).padStart(3, ' ')}  ${E(h)}`).join('<br>') || '<span class="dim">（まだありません）</span>']);
    if (cmd === 'exit' || cmd === 'logout' || cmd === 'quit') return ktGo(false);
    if (cmd === 'sudo') return err('sudo: このユーザーには権限がありません');
    if (cmd === 'rm') return err('rm: うちの子は消せません');
    if (cmd === 'echo') return say([echo, E(arg)]);
    return err(`${cmd0}: コマンドが見つかりません（help で一覧）`);
  };
  /* Tab で補完 */
  const complete = () => { const v = inp.value; const m = v.match(/^(\S+\s+)(.*)$/); if (!m) { const c = ['help', 'ls', 'cd', 'cat', 'open', 'whoami', 'date', 'clear', 'exit', 'history', 'pwd'].filter(x => x.startsWith(v.toLowerCase())); if (c.length === 1) inp.value = c[0] + ' '; else if (c.length) say([c.join('　')]); return; }
    const q = norm(m[2]); const cmd = m[1].trim().toLowerCase();
    const pool = (cmd === 'ls' || cmd === 'cd' ? WORLDS.map(w => wn(w) + '/') : []).concat(cmd === 'cat' || cmd === 'open' || cmd === 'cd' ? PUB().map(c => fn(c) + (cmd === 'cd' ? '' : '.txt')) : []).concat(cmd === 'open' || cmd === 'cd' ? NAV2.map(n => n[0]) : []);
    const hit = pool.filter(x => norm(x).startsWith(q)); if (hit.length === 1) inp.value = m[1] + hit[0]; else if (hit.length) say([hit.slice(0, 40).map(E).join('　')]); };
  inp.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { const v = inp.value; inp.value = ''; run(v); }
    else if (e.key === 'Tab') { e.preventDefault(); complete(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi < HIST.length - 1) { hi++; inp.value = HIST[hi]; } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi > 0) { hi--; inp.value = HIST[hi]; } else { hi = -1; inp.value = ''; } }
    else if (e.key === 'Escape') { out.classList.remove('on'); inp.blur(); }
  });
  out.addEventListener('click', e => { if (e.target.closest('a')) out.classList.remove('on'); });
  /* 「/」を押すとコマンド欄へ */
  addEventListener('keydown', e => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') && !isX(cur())) { e.preventDefault(); e.stopImmediatePropagation(); inp.focus(); } }, true);
  document.addEventListener('click', e => { if (e.target.closest('.kthint')) inp.focus(); });

  /* ---------- ページ切り替え：cd を打って、上から1行ずつ出てくる ---------- */
  const cdB = document.createElement('div'); cdB.id = 'ktcd'; cdB.setAttribute('aria-hidden', 'true'); document.body.appendChild(cdB);
  let typeT = 0;
  pageFx = (t, app) => {
    if (calmK) return;
    if (!LITE) { const h = cur(); const cmd = h === 'home' ? 'cd ~' : h.startsWith('c-') ? `cat ${(() => { const c = CHARS.find(x => x.id === h.slice(2)); return c ? fn(c) : h.slice(2); })()}.txt` : h.startsWith('w-') ? `cd ~/worlds/${h.slice(2)}` : `cd ~/${h}`;
      clearInterval(typeT); let k = 0; cdB.innerHTML = PS(h, '') + ' <span class="ty"></span><span class="cr"></span>'; cdB.classList.add('on'); out.classList.remove('on'); const b = cdB.querySelector('.ty');
      typeT = setInterval(() => { k++; b.textContent = cmd.slice(0, k); if (k >= cmd.length) { clearInterval(typeT); setTimeout(() => cdB.classList.remove('on'), 380); } }, Math.max(12, Math.min(30, 300 / cmd.length))); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{clipPath: 'inset(0 0 100% 0)', opacity: 1}, {clipPath: 'inset(0 0 100% 0)', offset: .35}, {clipPath: 'inset(0 0 0% 0)'}], {duration: LITE ? 300 : 900, easing: 'steps(14,end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('ターミナルモード中は使えません（exit と打つと戻れます）');

  /* 出口 */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'ログアウト（元の見た目）'; b.addEventListener('click', () => ktGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.ktoff')) { const n = document.getElementById('fnav'); const b = mk('ktoff ktoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.ktoff')) mx.appendChild(mk('ktoff'));

  const bg = document.createElement('div'); bg.id = 'ktbgp'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const after = () => { const h = cur(); R.classList.toggle('ktx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); psSet(); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('ktok'), 30);
  setTimeout(() => { try { ach('terminal'); } catch (e) {} }, 1500);
};
