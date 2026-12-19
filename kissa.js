/* =========================================================
   雨の夜の純喫茶モード（雨つぶの窓ごしに、あたたかい店内をのぞく）
   - 検索欄に「あまやどり」「雨宿り」「kissa」、またはPCでそのまま rain と打つと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「店を出る（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.KF_INSTALL = function () {
  const R = document.documentElement;
  const calmK = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- 店内（窓の向こう） ---------- */
  /* 店内の絵（奥：壁・棚・ランプ／手前：カウンター・サイフォン・椅子）。同じ座標で2枚重ねて、そのあいだに立ち絵を置く */
  const SC = (() => {
    const f = n => n.toFixed(1);
    const cup = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="17" ry="4" fill="#cfc4b2"/><path d="M-11 -18h22l-3 15a5 5 0 0 1-5 3h-6a5 5 0 0 1-5-3z" fill="#f3ece0"/><path d="M11 -14a6 6 0 0 1 0 9" fill="none" stroke="#e8dfd0" stroke-width="3"/><path d="M-11 -18h22" stroke="#7a3a2a" stroke-width="2"/></g>`;
    const can = (x, y, h, c) => `<g transform="translate(${x} ${y})"><rect x="-13" y="${-h}" width="26" height="${h}" rx="3" fill="${c}"/><rect x="-13" y="${-h}" width="26" height="6" rx="2" fill="#c9a45c"/><rect x="-9" y="${-h * .62}" width="18" height="${h * .3}" fill="#efe3c8" opacity=".85"/><rect x="-13" y="${-h}" width="6" height="${h}" fill="#fff" opacity=".12"/></g>`;
    const bottle = (x, y, h, c) => `<g transform="translate(${x} ${y})"><path d="M-9 0v${-h * .62}q0-8 6-12v${-h * .28}h6v${h * .28}q6 4 6 12v${h * .62}z" fill="${c}" opacity=".9"/><rect x="-7" y="${-h * .45}" width="14" height="${h * .2}" fill="#efe3c8" opacity=".7"/><rect x="-7" y="${-h * .6}" width="3" height="${h * .55}" fill="#fff" opacity=".18"/></g>`;
    const shelfRow = (y, x0, x1, k) => { let g = `<rect x="${x0 - 10}" y="${y}" width="${x1 - x0 + 20}" height="12" fill="#3a2214"/><rect x="${x0 - 10}" y="${y}" width="${x1 - x0 + 20}" height="3" fill="#7a4e2c"/><rect x="${x0 - 10}" y="${y + 12}" width="${x1 - x0 + 20}" height="14" fill="#000" opacity=".25"/>`;
      for (let x = x0 + 20, i = 0; x < x1 - 10; i++) { const t = (i + k) % 7;
        if (t === 0 || t === 4) { g += can(x, y, 46 + (i % 3) * 8, ['#6b2a22', '#2f4a3c', '#3a2a5a', '#7a5a2a'][(i + k) % 4]); x += 40; }
        else if (t === 2) { g += bottle(x, y, 92, ['#3d5a2a', '#5a2418', '#2a3a5a'][(i + k) % 3]); x += 34; }
        else { g += cup(x, y - 2, 1.15); x += 44; } }
      return g; };
    const lamp = (x, y, s) => `<g transform="translate(${x} 0)"><line x1="0" y1="0" x2="0" y2="${y}" stroke="#120b07" stroke-width="${f(2.5 * s)}"/><g class="kfsw" style="transform-origin:${x}px 0px"><g transform="translate(0 ${y}) scale(${s})"><circle cx="0" cy="30" r="190" fill="url(#kfglow)" opacity=".9"/><path d="M-46 30q0-46 46-46t46 46z" fill="url(#kfshade)"/><path d="M-46 30q0-46 46-46t46 46" fill="none" stroke="#2a1606" stroke-width="2"/><path d="M-30 4q14-12 30-14M-40 18q20-16 40-20" stroke="#ffe3a8" stroke-width="2" fill="none" opacity=".45"/><rect x="-6" y="-22" width="12" height="8" fill="#8a6326"/><ellipse cx="0" cy="32" rx="22" ry="7" fill="#fff4d6"/><ellipse cx="0" cy="32" rx="44" ry="12" fill="#ffd38a" opacity=".35"/></g></g></g>`;
    const defs = `<defs>
      <linearGradient id="kfwallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#172a21"/><stop offset=".55" stop-color="#22392c"/><stop offset="1" stop-color="#1a2b22"/></linearGradient>
      <pattern id="kfdam" width="70" height="90" patternUnits="userSpaceOnUse"><path d="M35 10c8 10 18 14 18 26s-10 18-18 30c-8-12-18-18-18-30s10-16 18-26z M0 55c5 6 10 8 10 15s-5 10-10 15 M70 55c-5 6-10 8-10 15s5 10 10 15" fill="none" stroke="#e8c98a" stroke-width="1.6" opacity=".09"/><circle cx="35" cy="38" r="3" fill="#e8c98a" opacity=".1"/></pattern>
      <linearGradient id="kfwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e3a22"/><stop offset="1" stop-color="#2e1b0f"/></linearGradient>
      <linearGradient id="kfwood2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2213"/><stop offset=".5" stop-color="#5a371f"/><stop offset="1" stop-color="#36200f"/></linearGradient>
      <linearGradient id="kftop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7713f"/><stop offset=".4" stop-color="#7a4b26"/><stop offset="1" stop-color="#4a2c15"/></linearGradient>
      <linearGradient id="kfbr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d58e"/><stop offset=".5" stop-color="#b98b3f"/><stop offset="1" stop-color="#6e4c1c"/></linearGradient>
      <radialGradient id="kfglow"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".55"/><stop offset=".35" stop-color="#f3a54e" stop-opacity=".22"/><stop offset="1" stop-color="#f3a54e" stop-opacity="0"/></radialGradient>
      <radialGradient id="kfpool" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".32"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
      <linearGradient id="kfshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c873"/><stop offset=".6" stop-color="#c7782c"/><stop offset="1" stop-color="#7a3d14"/></linearGradient>
      <radialGradient id="kfseat" cx=".4" cy=".3"><stop offset="0" stop-color="#b8443a"/><stop offset=".7" stop-color="#7a221d"/><stop offset="1" stop-color="#4a120f"/></radialGradient>
      <radialGradient id="kfvig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    </defs>`;
    /* 奥 */
    let back = defs + `<rect width="1600" height="1000" fill="url(#kfwallg)"/><rect width="1600" height="600" fill="url(#kfdam)"/>`;
    [[420, 0], [1180, 0], [800, 0]].forEach(([x]) => back += `<ellipse cx="${x}" cy="120" rx="420" ry="520" fill="url(#kfpool)"/>`);
    back += `<rect y="0" width="1600" height="46" fill="url(#kfwood)"/><rect y="46" width="1600" height="4" fill="url(#kfbr)" opacity=".8"/><rect y="50" width="1600" height="10" fill="#000" opacity=".25"/>`;
    /* 額縁の絵と時計 */
    back += `<g transform="translate(1470 380) scale(.8)"><circle r="66" fill="url(#kfbr)"/><circle r="56" fill="#f1e6cf"/><circle r="56" fill="none" stroke="#3a2214" stroke-width="3"/>${Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${f(Math.sin(a) * 44)}" y1="${f(-Math.cos(a) * 44)}" x2="${f(Math.sin(a) * 51)}" y2="${f(-Math.cos(a) * 51)}" stroke="#2b1d15" stroke-width="${i % 3 ? 2 : 4}"/>`; }).join('')}<line x1="0" y1="0" x2="-20" y2="-26" stroke="#2b1d15" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="34" y2="-8" stroke="#2b1d15" stroke-width="3" stroke-linecap="round"/><circle r="5" fill="#8a6326"/><path d="M-18 70h36l-6 30h-24z" fill="url(#kfwood)"/></g>`;
    /* 棚 */
    back += `<rect x="360" y="190" width="880" height="380" fill="#000" opacity=".18"/>` + shelfRow(330, 380, 1220, 0) + shelfRow(460, 380, 1220, 3);
    /* 腰板 */
    back += `<rect y="560" width="1600" height="440" fill="url(#kfwood2)"/><rect y="556" width="1600" height="10" fill="url(#kftop)"/><rect y="566" width="1600" height="6" fill="#000" opacity=".3"/>`;
    for (let x = 30; x < 1600; x += 170) back += `<rect x="${x}" y="600" width="140" height="170" rx="3" fill="none" stroke="#1d1108" stroke-width="3"/><rect x="${x + 3}" y="603" width="134" height="164" rx="2" fill="none" stroke="#8a5a32" stroke-width="1.5" opacity=".5"/>`;
    /* 観葉植物 */
    back += `<g transform="translate(110 560)">${Array.from({length: 9}, (_, i) => `<ellipse cx="${f(Math.sin(i * 1.7) * 50)}" cy="${-60 - i * 34}" rx="34" ry="15" transform="rotate(${f(-40 + (i % 2) * 80)} ${f(Math.sin(i * 1.7) * 50)} ${-60 - i * 34})" fill="${i % 2 ? '#2e4a2a' : '#243c22'}"/>`).join('')}<path d="M0 0v-330" stroke="#3a2a14" stroke-width="5"/><path d="M-44 0h88l-12 70h-64z" fill="#7a3a22"/></g>`;
    back += [[250, 380, 1.05], [1310, 380, 1.05], [580, 300, .62], [1020, 300, .62]].map(([x, y, s]) => lamp(x, y, s)).join('');
    /* 手前 */
    const siphon = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="-10" r="60" fill="#ff9a3c" opacity=".12"/><path d="M-6 -150v-40h12v40" fill="rgba(220,235,255,.25)" stroke="rgba(255,255,255,.45)" stroke-width="2"/><path d="M-26 -190h52l-8 40h-36z" fill="rgba(220,235,255,.18)" stroke="rgba(255,255,255,.5)" stroke-width="2"/><circle cy="-80" r="52" fill="rgba(220,235,255,.12)" stroke="rgba(255,255,255,.55)" stroke-width="2.5"/><path d="M-49 -66a52 52 0 0 0 98 0z" fill="#4a1e0c" opacity=".9"/><path d="M-34 -112a40 40 0 0 1 22-14" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/><path d="M-60 -36h120M-50 -36v32M50 -36v32" stroke="url(#kfbr)" stroke-width="6"/><path d="M-12 -6q12-26 24 0z" fill="#5aa0ff" opacity=".8"/><path d="M-7 -6q7-16 14 0z" fill="#ffd27a"/><rect x="-70" y="-4" width="140" height="8" rx="3" fill="url(#kfbr)"/></g>`;
    const cupF = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="44" ry="10" fill="#e9e0cf"/><ellipse cy="-2" rx="34" ry="7" fill="#d2c6b0"/><path d="M-26 -44h52l-6 36a8 8 0 0 1-8 6h-24a8 8 0 0 1-8-6z" fill="#f6f0e4"/><ellipse cy="-44" rx="26" ry="6" fill="#3a1a0a"/><path d="M26 -38a12 12 0 0 1 0 22" fill="none" stroke="#efe7d8" stroke-width="6"/><path d="M-26 -36h52" stroke="#8e2f2b" stroke-width="3"/><g class="kfst"><path d="M-8 -56q-12-20 0-36t0-36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><path d="M10 -60q10-18 0-32t2-30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/></g></g>`;
    const dome = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="70" ry="12" fill="url(#kfbr)"/><path d="M-44 -6h88v-34h-88z" fill="#f3e3c4"/><path d="M-44 -40h88v-8h-88z" fill="#f6efe2"/><path d="M-44 -24h88" stroke="#c98a6a" stroke-width="5"/><circle cx="-20" cy="-54" r="9" fill="#c0262d"/><circle cx="18" cy="-54" r="9" fill="#c0262d"/><path d="M-62 -2v-60a62 62 0 0 1 124 0v60" fill="rgba(220,235,255,.1)" stroke="rgba(255,255,255,.5)" stroke-width="2.5"/><path d="M-44 -70a46 46 0 0 1 30-36" fill="none" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><circle cy="-128" r="8" fill="url(#kfbr)"/></g>`;
    const stool = x => `<g transform="translate(${x} 0)"><rect x="-8" y="960" width="16" height="60" fill="url(#kfbr)"/><ellipse cx="0" cy="958" rx="86" ry="26" fill="#2a0c0a"/><ellipse cx="0" cy="948" rx="84" ry="24" fill="url(#kfseat)"/><path d="M-60 940q30-14 70-10" stroke="#f0a09a" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/></g>`;
    let front = `<rect y="790" width="1600" height="26" fill="url(#kftop)"/><rect y="790" width="1600" height="3" fill="#e8b47a" opacity=".6"/><rect y="816" width="1600" height="184" fill="url(#kfwood2)"/><rect y="816" width="1600" height="10" fill="#000" opacity=".35"/>`;
    for (let x = 0; x < 1600; x += 200) front += `<rect x="${x + 14}" y="842" width="172" height="120" rx="4" fill="none" stroke="#1d1108" stroke-width="3"/><rect x="${x + 18}" y="846" width="164" height="112" rx="3" fill="none" stroke="#9a6a3c" stroke-width="1.5" opacity=".45"/>`;
    front += `<rect y="972" width="1600" height="10" rx="4" fill="url(#kfbr)"/>`;
    front += siphon(250, 792) + siphon(1360, 792) + cupF(560, 790) + dome(1100, 790) + `<g transform="translate(840 790)"><path d="M-22 0v-30a22 10 0 0 1 44 0v30z" fill="#efe7d8"/><ellipse cy="-30" rx="22" ry="8" fill="#f8f3e9"/><circle cy="-42" r="6" fill="url(#kfbr)"/></g>`;
    front += stool(160) + stool(560) + stool(1040) + stool(1440) + `<rect width="1600" height="1000" fill="url(#kfvig)"/>`;
    return {back, front};
  })();
  const scene = () => `<svg class="kfsc b" viewBox="0 190 1600 810" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC.back}</svg>`;
  const sceneF = () => `<svg class="kfsc f" viewBox="0 190 1600 810" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC.front}</svg>`;
  const boke = n => Array.from({length: n}, () => { const c = ['#f2b55e', '#e98d4a', '#f6d08a', '#c9563f', '#8fb7a8'][Math.floor(Math.random() * 5)];
    return `<i class="kfbk" style="--x:${rnd(0, 100).toFixed(0)}%;--y:${rnd(0, 80).toFixed(0)}%;--s:${rnd(20, 70).toFixed(0)}px;--c:${c};--o:${rnd(.15, .4).toFixed(2)}"></i>`; }).join('');
  const inside = (nl, nb) => `<div class="kfin" aria-hidden="true">${scene()}</div><div class="kfin2x" aria-hidden="true">${sceneF()}${boke(nb)}<span class="kflace"></span></div>`;
  const glass = sign => `<div class="kfgl" aria-hidden="true"><span class="kfref"></span><span class="kfneon">Coffee</span>${sign ? `<svg class="kfgold" viewBox="0 0 400 90"><defs><path id="kfarc" d="M20 70 Q200 40 380 70"/><linearGradient id="kfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3a6"/><stop offset=".55" stop-color="#c99a45"/><stop offset="1" stop-color="#8a6326"/></linearGradient></defs><text><textPath href="#kfarc" startOffset="50%" text-anchor="middle">${E(sign)}</textPath></text></svg>` : ''}</div>`;
  const TRANSOM = '<span class="kftr" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';

  /* ---------- 区画（メニューの紙） ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .kfp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'kfp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="kfno" aria-hidden="true">— No.${String(n + 1).padStart(2, '0')} —</span>`);
      s.appendChild(p); s.classList.add('kfsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：窓ごしの店内 ---------- */
  function kfHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="kfg${c === mid ? ' mid' : ''}" style="--i:${i}" aria-label="${E(c.name)}"><span class="kffg">${fig(c)}</span></a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const hero = `<section class="kfk"><div class="kfwin kfhero">
        ${inside(LITE ? 3 : 5, LITE ? 8 : 16)}
        <div class="kffigs">${figs}</div>
        ${glass('喫茶 ' + (SITE.en || SITE.title))}
        ${TRANSOM}
      </div>
      <div class="kfttl"><small>Rainy night, Jun-kissa</small><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}
        ${say ? `<p class="kfnote"><span>「${E(say)}」</span><small>── ${E(mid.short || mid.name)}</small></p>` : ''}
        <a class="kfbtn" href="#chars">扉をあける ▸ 登場人物</a></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '本日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>☕</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>☂</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="kfws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#e3a24f')};--i:${i}"><span class="kfwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="kfwl"><small>Blend No.${i + 1}</small><b>${E(w.name)}</b><em>登場人物 ${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="kfintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="kfhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="kfrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = kfHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis kfvis"').replace(/(<span class="bign">)/, `${inside(LITE ? 2 : 3, LITE ? 6 : 12)}${glass('')}${TRANSOM}$1`).replace(/(<div class="info"[^>]*>)/, `$1<span class="kfno" aria-hidden="true">— Character —</span>`); }
  /* キャラカード：喫茶店のマッチ箱（1枚ずつ色ちがい） */
  const MATCH = [['#8e2f2b', '#f3e3c4'], ['#2f4a3c', '#f3e3c4'], ['#c99a3c', '#2b1d15'], ['#263552', '#f3e3c4'], ['#efe0c0', '#8e2f2b'], ['#3f7a74', '#f6ecd6'], ['#5a2a4a', '#f3e3c4'], ['#d07a3c', '#2b1d15']];
  const MNAME = ['Jun-kissa', 'Coffee &amp; Cake', 'Since 1974', 'Rainy Blend', 'Siphon Coffee', 'Night Café'];
  const hsh = t => { let h = 0; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  { const f = cc; cc = c => { const h = hsh(c.id), m = MATCH[h % MATCH.length];
    return f(c).replace('style="--cc:', `style="--mc:${m[0]};--mi:${m[1]};--cc:`).replace('<span class="dots"></span>', `<span class="kfcb" aria-hidden="true"><i class="em"></i><i class="st"></i><b>${MNAME[(h >>> 4) % MNAME.length]}</b></span>`); }; }

  /* ページ切り替え：窓がふっと曇って、また晴れる（明るくしない） */
  const ld = document.createElement('div'); ld.id = 'kfld'; ld.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmK) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go'); try { sfx([[83, .05], [88, .12]], 'sine'); } catch (x) {} }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, filter: 'blur(8px)'}, {opacity: 0, filter: 'blur(8px)', offset: .35}, {opacity: 1, filter: 'blur(0)'}], {duration: LITE ? 350 : 1000, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('純喫茶モード中は使えません（フッターの「店を出る」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '店を出る（元の見た目）'; b.addEventListener('click', () => kfGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.kfoff')) { const n = document.getElementById('fnav'); const b = mk('kfoff kfoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.kfoff')) mx.appendChild(mk('kfoff'));

  /* ---------- 背景：雨の夜の街あかり ---------- */
  const bg = document.createElement('div'); bg.id = 'kfbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = Array.from({length: LITE ? 10 : 22}, () => { const c = ['#f2b55e', '#e98d4a', '#c9563f', '#8fb7a8', '#7d8fc9', '#f6d08a'][Math.floor(Math.random() * 6)];
    return `<i style="--x:${rnd(-5, 100).toFixed(0)}%;--y:${rnd(-5, 100).toFixed(0)}%;--s:${rnd(40, 180).toFixed(0)}px;--c:${c};--o:${rnd(.12, .38).toFixed(2)};--d:-${rnd(0, 30).toFixed(0)}s"></i>`; }).join('');
  document.body.prepend(bg);
  const fog = document.createElement('div'); fog.id = 'kffog'; fog.setAttribute('aria-hidden', 'true'); document.body.appendChild(fog);

  /* ---------- 窓ガラスの雨つぶ（画面ぜんたい） ---------- */
  const cv = document.createElement('canvas'); cv.id = 'kfrain'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
  const cx = cv.getContext('2d');
  const st = document.createElement('canvas'), sx = st.getContext('2d');   // とまっている雨つぶと、細かいくもり
  const SP = document.createElement('canvas'); SP.width = SP.height = 64;   // 雨つぶ1粒の絵
  { const g = SP.getContext('2d'), c = 32, r = 26;
    let gr = g.createRadialGradient(c, c + 4, r * .2, c, c, r); gr.addColorStop(0, 'rgba(210,225,245,.10)'); gr.addColorStop(.7, 'rgba(170,190,220,.16)'); gr.addColorStop(.9, 'rgba(30,34,46,.45)'); gr.addColorStop(1, 'rgba(20,24,34,.55)');
    g.fillStyle = gr; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill();
    gr = g.createRadialGradient(c, c + r * .55, 1, c, c + r * .55, r * .6); gr.addColorStop(0, 'rgba(255,228,180,.7)'); gr.addColorStop(1, 'rgba(255,228,180,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(c, c, r * .92, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(c - r * .35, c - r * .4, r * .26, r * .16, -.6, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.beginPath(); g.arc(c, c, r * .86, -2.6, -.6); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(c + r * .3, c + r * .35, r * .1, r * .06, -.6, 0, 7); g.fill(); }
  let W = 0, H = 0, D = 1, sliders = [], raf = 0, fr = 0;
  const drop = (g, x, y, r, sy) => g.drawImage(SP, x - r, y - r * (sy || 1), r * 2, r * 2 * (sy || 1));
  const sprinkle = n => { for (let i = 0; i < n; i++) { const x = Math.random() * W, y = Math.random() * H, k = Math.random();
      if (k < .55) { sx.fillStyle = `rgba(220,230,245,${rnd(.08, .2).toFixed(2)})`; sx.beginPath(); sx.arc(x, y, rnd(.7, 1.6) * D, 0, 7); sx.fill(); }
      else drop(sx, x, y, (k < .8 ? rnd(2, 4) : k < .95 ? rnd(4, 7) : rnd(7, 11)) * D); } };
  function size() {
    D = Math.min(devicePixelRatio || 1, LITE ? 1 : 1.5);
    W = cv.width = st.width = Math.round(innerWidth * D); H = cv.height = st.height = Math.round(innerHeight * D);
    sx.clearRect(0, 0, W, H); sprinkle(Math.min(LITE ? 260 : 480, Math.round(innerWidth * innerHeight / (LITE ? 3600 : 2600))));
    cx.clearRect(0, 0, W, H); cx.drawImage(st, 0, 0);
  }
  const spawn = (x, y, r) => sliders.push({x: x != null ? x : Math.random() * W, y: y != null ? y : Math.random() * H * .5, r: (r || rnd(5, 10)) * D, v: 0, a: rnd(.02, .06) * D, hold: rnd(10, 80), w: rnd(-.3, .3)});
  function tick() {
    raf = requestAnimationFrame(tick);
    if (document.hidden || (++fr & 1)) return;   // 30コマ／秒
    if (Math.random() < .12) sprinkle(1);
    if (fr % 240 === 0) { sx.globalCompositeOperation = 'destination-out'; sx.fillStyle = 'rgba(0,0,0,.06)'; sx.fillRect(0, 0, W, H); sx.globalCompositeOperation = 'source-over'; }
    if (sliders.length < (LITE ? 2 : 5) && Math.random() < .025) spawn();
    sx.globalCompositeOperation = 'destination-out';
    sliders = sliders.filter(s => {
      if (s.hold > 0) { s.hold--; return true; }
      s.v = Math.min(s.v + s.a, 5 * D); if (Math.random() < .015) { s.v = 0; s.hold = rnd(4, 30); }
      s.x += s.w * D * Math.random(); s.y += s.v;
      sx.beginPath(); sx.arc(s.x, s.y, s.r * .85, 0, 7); sx.fill();
      if (Math.random() < .25) s.trail = true;
      return s.y < H + 30;
    });
    sx.globalCompositeOperation = 'source-over';
    sliders.forEach(s => { if (s.trail) { s.trail = false; drop(sx, s.x + rnd(-1, 1) * D, s.y - s.r * rnd(1.4, 3), s.r * rnd(.18, .32)); } });
    cx.clearRect(0, 0, W, H); cx.drawImage(st, 0, 0);
    sliders.forEach(s => drop(cx, s.x, s.y, s.r, 1 + Math.min(s.v / (5 * D), 1) * .35));
  }
  size(); let rT = 0; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(size, 200); });
  if (!calmK) tick();
  /* タップすると、そこに雨つぶがひとつ流れる */
  if (!calmK) document.addEventListener('pointerdown', e => { if (e.target.closest('input,textarea,select')) return; if (sliders.length < 14) spawn(e.clientX * D, e.clientY * D, rnd(5, 8)); }, {passive: true});

  const io = 'IntersectionObserver' in window && !calmK ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('kfin2'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .kfsec:not(.kfwa)').forEach(s => { s.classList.add('kfwa'); if (io) io.observe(s); else s.classList.add('kfin2'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('kfx', isX(h)); cv.style.display = fog.style.display = isX(h) ? 'none' : ''; if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('kfok'), 30);
  setTimeout(() => { try { ach('kissa'); } catch (e) {} }, 1500);
};
