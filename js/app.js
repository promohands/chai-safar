/* Chai Safar demo. Answers stay on this phone (localStorage); there is no server yet. */
(function () {
  'use strict';
  const S = window.SAFAR, P = window.POINTS, A = window.ART;
  const app = document.getElementById('app'), KEY = 'chai-safar-demo';
  const $ = q => app.querySelector(q);
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- saved state ---------- */
  const fresh = () => ({ v: 1, code: '', city: 'karachi', light: 'auto', plays: {}, live: null });
  let st = fresh();
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) st = Object.assign(st, o); } catch (e) { /* private mode: play without saving */ }
  if (st.code && !S.doctors[st.code]) st = fresh();
  if (!S.cities.some(c => c.id === st.city && c.playable)) st.city = 'karachi';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } };

  const city = () => S.cities.find(c => c.id === st.city);
  const level = () => S.cities.indexOf(city());
  const doctor = () => S.doctors[st.code];
  const plays = () => st.plays[st.city] || {};
  const left = () => doctor().products.filter(p => !plays()[p]);
  const night = () => { const h = new Date().getHours(); return !!city().night && (st.light === 'night' || (st.light === 'auto' && (h >= 18 || h < 5))); };
  const art = kind => kind + '_' + city().id + (night() ? '_night' : '');

  const small = c => c.proper ? c.chai : c.chai.charAt(0).toLowerCase() + c.chai.slice(1);
  const spell = ms => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m ? m + ' min ' + (s % 60) + ' sec' : s + ' sec'; };
  const clock = s => { s = Math.round(s); const r = s % 60; return Math.floor(s / 60) + ':' + (r < 10 ? '0' : '') + r; };
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* most correct first, then fastest. National: only a doctor's best quiz counts. */
  function board(tab) {
    const list = S.players.filter(p => tab === 'all' || p.product === tab).map(p => Object.assign({}, p));
    let me = null;
    Object.keys(plays()).forEach(k => {
      if (tab !== 'all' && k !== tab) return;
      const r = plays()[k], m = { name: 'You', city: doctor().city, product: k, score: r.score, time: r.ms / 1000, me: true };
      if (!me || m.score > me.score || (m.score === me.score && m.time < me.time)) me = m;
    });
    if (me) list.push(me);
    list.sort((a, b) => b.score - a.score || a.time - b.time);
    list.forEach((p, i) => { p.rank = i + 1; });
    return { list, me };
  }

  /* ---------- timers that stop when the screen changes ---------- */
  let timers = [];
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  const stopTimers = () => { timers.forEach(clearTimeout); timers = []; clearInterval(tick); };

  /* ---------- pictures behind the screens ---------- */
  /* focus = the part of the 310 x 650 design that must stay visible between the top text and the card */
  const FOCUS = { hero: [26, 144, 262, 346], map: [6, 48, 298, 462], table: [0, 128, 310, 342], town: [0, 42, 310, 226], next: [0, 118, 310, 290], top: [0, 62, 310, 322] };
  let scene = null;
  const src = (n, png) => `<picture><source type="image/webp" srcset="img/${n}.webp"><img src="img/${n}.${png ? 'png' : 'jpg'}" alt="" draggable="false"></picture>`;
  const preload = n => { const i = new Image(); i.src = 'img/' + n + '.webp'; };
  const goodLine = () => { const c = navigator.connection; return !(c && (c.saveData || /2g/.test(c.effectiveType || ''))); };

  function setScene(name, focus, over, film) {
    const old = scene && scene.el;
    if (scene && scene.name === name) { $('.scene.on .over').innerHTML = over || ''; scene.focus = FOCUS[focus]; fit(); return; }
    const el = document.createElement('div'), edge = (P.edges && P.edges[name]) || ['#4fc3cf', '#17988c'];
    el.className = 'scene';
    el.style.background = `linear-gradient(${edge[0]} 50%, ${edge[1]} 50%)`;
    el.innerHTML = `<div class="world">${src(name)}<div class="over">${over || ''}</div></div>`;
    if (old) old.parentNode.insertBefore(el, old.nextSibling); else app.insertBefore(el, app.firstChild);
    scene = { el, name, focus: FOCUS[focus] };
    fit();
    let shown = false;
    const show = () => {
      if (shown) return; shown = true;
      el.classList.add('on');
      setTimeout(() => { app.querySelectorAll('.scene').forEach(s => { if (s !== scene.el) s.remove(); }); }, 420);
      if (film && !calm && goodLine()) setTimeout(() => play(el, name), 500);
    };
    const img = el.querySelector('img');
    if (img.complete && img.naturalWidth) show(); else { img.onload = show; img.onerror = show; setTimeout(show, 2500); }
  }
  function play(el, name) {
    if (!scene || scene.el !== el) return;
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    v.src = 'vid/' + name + '.mp4';
    el.querySelector('.world').insertBefore(v, el.querySelector('.over'));
    const p = v.play(); if (p && p.catch) p.catch(() => v.remove());
  }
  function fit() {
    if (!scene) return;
    const W = app.clientWidth, H = app.clientHeight, f = scene.focus, box = app.getBoundingClientRect();
    const a = $('[data-free="top"]'), z = $('[data-free="bottom"]');
    const t = a ? a.getBoundingClientRect().bottom - box.top + 4 : 0, b = z ? z.getBoundingClientRect().top - box.top - 4 : H;
    const room = Math.max(120, b - t);
    const s = Math.min(1.9, Math.max(W / 470, Math.min(W / f[2], room / f[3])));
    scene.el.style.setProperty('--k', Math.max(1, 1 / s).toFixed(3));
    const x = Math.min(0, Math.max(W - 470 * s, W / 2 - (f[0] + f[2] / 2 + 80) * s));
    const y = t + room / 2 - (f[1] + f[3] / 2 + 70) * s;
    scene.el.querySelector('.world').style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(4)})`;
  }

  /* ---------- screens ---------- */
  let screen = '';
  function ui(html, cls) {
    const old = $('.ui'), el = document.createElement('section');
    el.className = 'ui enter ' + (cls || ''); el.innerHTML = html;
    if (old) old.replaceWith(el); else app.insertBefore(el, $('.demo'));
    const h = el.querySelector('[data-focus]'); if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) { /* old browser */ } }
    return el;
  }
  function go(name, keep) {
    stopTimers(); if (name !== 'quiz') dropBrew();
    if (name !== 'welcome' && !doctor()) name = 'welcome';
    screen = name;
    if (!keep && location.hash !== '#' + name) history.pushState(null, '', '#' + name);
    app.classList.toggle('night', (name === 'cups' || name === 'quiz') && night());
    $('.demo').hidden = name === 'quiz';
    app.querySelectorAll('.fall,.toast,.wall').forEach(e => e.remove());
    SCREENS[name]();
  }

  const SCREENS = {
    welcome() {
      ui(`<p class="s c" style="font-weight:600">The Getz doctors' quiz</p><h1 class="t c" style="font-size:46px" data-focus>Chai Safar</h1><p class="ur c" lang="ur" style="font-size:19px;margin-top:-2px" data-free="top">کراچی سے کے ٹو، ہر شہر کی چائے</p><div class="sp"></div>
        <form class="card stack" data-free="bottom" novalidate><div class="truck"></div><label class="s" for="code" style="display:block;font-weight:600">Your Getz doctor code</label><input class="f" id="code" name="code" placeholder="Like PK-20417" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="12"><p class="err" role="alert" hidden></p><button class="b" type="submit">Start my safar</button><button class="link s" type="button" data-act="democode">Use the demo code</button><p class="s c" style="margin-top:0">Demo version, not an official Getz website</p></form>`);
      setScene('hero', 'hero', '', true); preload('map');
    },

    map() {
      const L = level(), c = city(), rest = left(), done = !rest.length, stops = P.map.stops;
      const dots = `<svg width="310" height="650" style="position:absolute;left:0;top:0;overflow:visible" aria-hidden="true">${P.map.route.filter(r => r[0] < L).map(r => `<circle cx="${r[1]}" cy="${r[2]}" r="${(26 / r[3]).toFixed(1)}" fill="#dd3b27"/>`).join('')}</svg>`;
      const glasses = stops.map((p, i) => i).reverse().map(i => {
        const p = stops[i], now = i === L, w = Math.round((now ? 500 : 330) / p[2]), part = now && !done && rest.length < doctor().products.length;
        return `<div class="stop${now ? ' now' : ''}" style="left:${p[0]}px;top:${p[1]}px;z-index:${20 - i}">${A.icon(S.cities[i], i < L || (now && done) ? 0.92 : part ? 0.45 : 0, w)}</div>`;
      }).join('');
      const p = stops[L], tag = `<span class="tag" style="left:${p[0]}px;top:${(p[1] - 500 / p[2] * 1.41 - 8).toFixed(0)}px;transform:translate(-50%,-100%);z-index:30">${c.name}</span>`;
      ui(`<div class="bar" data-free="top"><span class="pill" data-focus>Level ${L + 1} of 12</span><span><button class="pill" data-act="go" data-to="summit">Summit</button> <button class="pill" data-act="go" data-to="shelf">My shelf</button></span></div><div class="sp"></div>
        <div class="card stack" data-free="bottom"><div class="truck"></div><div class="bar"><div><h1 style="font-size:21px;font-weight:800;line-height:1.2">${c.name}</h1><p class="s">${done ? c.chai + ' collected. The next city opens next month.' : c.chai + ' is ready. ' + (rest.length === 1 ? '1 cup' : rest.length + ' cups') + ' to pour.'}</p></div><button class="b small" data-act="go" data-to="${done ? 'summit' : 'cups'}">${done ? 'Summit' : 'Go'}</button></div></div>`);
      setScene('map', 'map', dots + glasses + tag, true); preload(art('table'));
    },

    cups() {
      const c = city(), all = doctor().products, rest = left();
      if (!rest.length) return go('map');
      if (rest.indexOf(pick) < 0) pick = rest[0];
      const n = all.length, k = n === 3 ? 0.8 : 1, xs = { 1: [112], 2: [68, 242], 3: [50, 155, 260] }[n];
      const cups = all.map((id, i) => { const full = !!plays()[id], W = 200 * k; return `<div class="shade" style="left:${xs[i] - 78 * k}px;top:${456 - 14 * k}px;width:${160 * k}px;height:${34 * k}px"></div><div class="cup" data-cup="${id}" style="left:${xs[i] - W / 2}px;top:${460 - 245 * k}px;width:${W}px">${src(full ? 'cup' + level() : 'cupEmpty', true)}${full ? '<div class="steam" style="left:' + (W / 2 - 23) + 'px;top:' + (-50 * k) + 'px"><i></i><i></i><i></i></div>' : ''}</div>`; }).join('');
      const kettle = n === 3 ? '' : `<div class="cup kettle" style="left:${n === 2 ? 46 : 122}px;top:206px;width:200px">${src('kettle', true)}</div>`;
      ui(`<div class="bar"><span class="pill">Level ${level() + 1}</span><button class="pill" data-act="go" data-to="map">Back</button></div><h1 class="t onpic" style="margin-top:6px" data-focus>${c.name}</h1><p class="onpic" style="font-weight:600" data-free="top">pours ${small(c)}</p><div class="sp"></div>
        <div class="stack" data-free="bottom"><div class="cups">${all.map(id => { const r = plays()[id]; return `<button data-act="pick" data-id="${id}" aria-pressed="${id === pick}"${r ? ' disabled' : ''}><b>${S.products[id].name}</b><span class="s">${r ? 'Done, ' + r.score + ' of 7' : S.products[id].generic}</span></button>`; }).join('')}</div>
        <p class="s c" style="font-weight:600;color:#fff">7 questions, 20 sec each, one attempt</p><button class="b" data-act="pour">Pour my ${S.products[pick].name} cup</button><p class="s c" style="color:#fff">Sample questions, not medically reviewed</p></div>`);
      setScene(art('table'), 'table', kettle + cups); preload(art('town')); preload('cup' + level());
    },

    quiz() { if (!st.live) return go('map'); if (st.live.city !== st.city) { st.live = null; save(); return go('map'); } nextQuestion(true); },

    result() {
      if (!last || !plays()[last]) return go('map');
      const r = plays()[last], all = board('all').me, mine = board(last).me, rest = left(), nx = S.cities[level() + 1], top = all.rank <= 3;
      ui(`<h1 class="t" style="font-size:56px" data-focus>${r.score} of 7</h1><p data-free="top" style="margin-top:4px"><span class="pill">${S.products[last].name} cup, ${spell(r.ms)}</span></p><div class="sp"></div>
        <div class="card stack" data-free="bottom"><div class="truck"></div>${top ? '<p style="font-weight:800;font-size:19px">You made it to the summit!</p>' : ''}<div class="bar"><span>Rank in ${S.products[last].name}</span><b>${nth(mine.rank)}</b></div><div class="bar"><span>Rank in Pakistan</span><b>${nth(all.rank)}</b></div><p class="s">${rest.length ? 'You still have ' + (rest.length === 1 ? '1 cup' : rest.length + ' cups') + ' to pour in ' + city().name + '. Your best cup counts for Pakistan.' : city().name + ' is done. Next stop: ' + nx.name + ', for ' + small(nx) + '. Opens next month.'}</p>
        ${rest.length ? `<button class="b" data-act="go" data-to="cups">Pour my next cup</button><button class="link" data-act="go" data-to="summit">See who's at the summit</button>` : `<button class="b" data-act="go" data-to="summit">See who's at the summit</button><button class="link" data-act="go" data-to="shelf">See my chai shelf</button>`}</div>`);
      setScene('next' + (level() + 1), 'next'); preload('top');
      if (r.score >= 6 || top) confetti();
    },

    summit() {
      const tabs = ['all'].concat(doctor().products); if (tabs.indexOf(tab) < 0) tab = 'all';
      const { list, me } = board(tab), pts = P.top.tags, row = p => `<div class="lb${p.me ? ' me' : ''}"><b>${p.rank}</b><span><b>${p.name}</b><br><span class="s">${S.products[p.product].name}, ${p.city}</span></span><span><b>${p.score}/7</b><br><span class="s">${clock(p.time)}</span></span></div>`;
      const sign = (p, k, css) => `<span class="tag" style="${css};top:${pts[k][1]}px;transform:translateY(-50%)${k === 'a' ? '' : ' translateX(-50%)'}${p.me ? ';background:#ffd23f' : ''}">${p.rank}. ${p.name}<small>${p.score}/7 in ${clock(p.time)}</small></span>`;
      const over = sign(list[0], 'a', 'right:' + (-pts.a[0] + 9) + 'px') + sign(list[1], 'b', 'left:' + (pts.b[0] - 24) + 'px') + sign(list[2], 'c', 'left:' + (pts.c[0] + 10) + 'px');
      const n = H() < 600 ? 3 : 4, rows = list.slice(3, 3 + n); if (me && me.rank > 3 + n) rows[n - 1] = me;
      ui(`<div class="bar" style="margin-bottom:8px"><h1 style="font-size:21px;font-weight:800" data-focus>The summit</h1><button class="pill" data-act="go" data-to="map">Back</button></div><div class="tabs" role="tablist" data-free="top">${tabs.map(t => `<button role="tab" data-act="tab" data-id="${t}" aria-selected="${t === tab}">${t === 'all' ? 'Pakistan' : S.products[t].name}</button>`).join('')}</div><div class="sp"></div><div class="card" data-free="bottom" style="padding:8px 16px">${rows.map(row).join('')}</div><p class="s c" style="margin-top:7px;font-weight:600">${me ? 'Sample doctors and scores' : 'Pour a cup to join. Sample doctors and scores.'}</p>`);
      setScene('top', 'top', over, true);
    },

    shelf() {
      const L = level(), full = i => i < L || (i === L && !left().length), n = S.cities.filter((c, i) => full(i)).length;
      const w = document.createElement('div'); w.className = 'wall'; app.insertBefore(w, $('.ui'));
      ui(`<div class="bar"><h1 class="n" style="color:#fff;font-size:34px" data-focus>My chai shelf</h1><button class="pill" data-act="go" data-to="map">Back</button></div><div class="sp"></div>${A.shelf(S.cities, full, L)}<div class="sp"></div><p class="c" style="color:#fff;font-weight:600;margin-bottom:10px">${n ? n + ' of 12 chais collected' : 'Pour every cup in ' + city().name + ' to collect your first chai'}</p>${n ? '<button class="b sun" data-act="share">Share my shelf</button>' : `<button class="b sun" data-act="go" data-to="cups">Go to ${city().name}</button>`}`);
    }
  };
  let pick = '', last = '', tab = 'all';

  /* ---------- the chai timer ---------- */
  let brew = null, tick = 0;
  const H = () => app.clientHeight;
  const surface = sec => { const bar = $('.ask .bar'), t = (bar ? bar.offsetTop + bar.offsetHeight : 58) - 2; return t + (H() + 14 - t) * Math.min(1, sec / S.seconds); };
  function slide(y, secs, ease) { brew.style.transition = secs ? `transform ${secs}s ${ease || 'linear'}` : 'none'; brew.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`; void brew.offsetHeight; }
  function makeBrew() {
    if (brew) return;
    brew = document.createElement('div'); brew.className = 'brew'; brew.innerHTML = A.brew(city().brew);
    app.insertBefore(brew, $('.ui'));
    slide(H() + 20, 0);
  }
  function dropBrew() { if (brew) { brew.remove(); brew = null; } app.querySelectorAll('.glass,.ticks').forEach(e => e.remove()); }

  /* kettle tips, the cup fills, then chai floods the screen */
  function pour() {
    const all = doctor().products.length, el = $(`[data-cup="${pick}"]`), k = $('.kettle');
    st.live = { city: st.city, product: pick, idx: 0, answers: [], t0: 0, order: shuffle([0, 1, 2, 3, 4, 5, 6]), opts: [0, 1, 2, 3, 4, 5, 6].map(() => shuffle([0, 1, 2, 3])) };
    save();
    app.querySelectorAll('.ui button').forEach(b => { b.disabled = true; });
    const flood = () => { makeBrew(); slide(40, calm ? 0 : 0.75, 'cubic-bezier(.3,.7,.3,1)'); later(() => go('quiz'), calm ? 60 : 700); };
    if (calm || !el) return flood();
    const top = document.createElement('div'); top.style.cssText = 'position:absolute;top:0;left:0;width:100%;-webkit-clip-path:inset(85% 0 0 0);clip-path:inset(85% 0 0 0);transition:clip-path .8s linear,-webkit-clip-path .8s linear';
    top.innerHTML = src('cup' + level(), true); el.appendChild(top);
    if (k) {
      const x = parseFloat(el.style.left) + el.offsetWidth / 2, right = x > 155, kx = parseFloat(k.style.left) + 100;
      k.style.zIndex = 5; k.style.transition = 'transform .45s ease-in-out'; k.style.transformOrigin = '50% 65%';
      k.style.transform = `translate(${(right ? x - 74 : x + 74) - kx}px,-150px) scaleX(${right ? 1 : -1}) rotate(24deg)`;
      later(() => { const s = document.createElement('div'); s.style.cssText = `position:absolute;left:${x - 4}px;top:232px;width:8px;height:0;border-radius:4px;background:${city().mid};transition:height .22s linear;z-index:4`; el.parentNode.appendChild(s); void s.offsetHeight; s.style.height = '150px'; later(() => s.remove(), 900); }, 420);
    }
    later(() => { top.style.clipPath = top.style.webkitClipPath = 'inset(0 0 0 0)'; }, k ? 560 : 60);
    later(flood, (k ? 1420 : 900) + (all === 3 ? 0 : 0));
  }

  /* ---------- questions ---------- */
  function nextQuestion(first) {
    const v = st.live;
    if (first && v.t0) { /* came back after leaving: the clock kept running */
      if (Date.now() - v.t0 >= S.seconds * 1000) { v.answers.push([0, S.seconds * 1000]); v.idx++; v.t0 = 0; save(); if (v.idx < 7) toast('One cup went cold while you were away'); }
    }
    if (v.idx >= 7) return finish();
    const item = S.questions[v.product][v.order[v.idx]], opts = v.opts[v.idx], back = v.t0 ? (Date.now() - v.t0) / 1000 : 0;
    const el = ui(`<div class="bar" data-free="top"><span class="pill" data-focus>Question ${v.idx + 1} of 7</span><span class="pill red" role="timer"><span id="sec">${S.seconds}</span> sec</span></div><div class="sp"></div><div class="card" data-free="bottom">${item.c ? `<p class="s" style="margin-bottom:5px"><b>Patient case</b><br>${item.c}</p>` : ''}<h1 class="q" id="q">${item.q}</h1></div>${opts.map(i => `<button class="o" data-act="answer" data-i="${i}"><span>${item.a[i]}</span></button>`).join('')}`, 'ask');
    el.locked = true;
    setScene(art('town'), 'town');
    if (first) { makeBrew(); if (!$('.glass')) { const g = document.createElement('div'); g.className = 'glass'; const t = document.createElement('div'); t.className = 'ticks'; app.insertBefore(g, $('.ui')); app.insertBefore(t, $('.ui')); } }
    $('.ticks').innerHTML = A.rep(11, i => `<i style="top:${(surface(i * S.seconds / 10) + 18).toFixed(0)}px;width:${i % 5 ? 8 : 15}px"></i>`);
    const start = () => { if (!v.t0) { v.t0 = Date.now(); save(); } el.locked = false; run(); };
    if (back) { slide(surface(back), 0); start(); } else { slide(surface(0), calm ? 0 : 0.5, 'ease-out'); later(start, calm ? 0 : 520); }
  }
  function run() {
    const v = st.live, used = () => (Date.now() - v.t0) / 1000, out = $('#sec');
    const sync = () => { const u = used(); slide(surface(u), 0); slide(surface(S.seconds), Math.max(0.05, S.seconds - u)); };
    run.sync = sync; sync(); clearInterval(tick);
    const beat = () => { const n = Math.max(0, Math.ceil(S.seconds - used())); if (out.textContent !== String(n)) out.textContent = n; if (used() >= S.seconds) settle(-1, S.seconds * 1000); };
    beat(); tick = setInterval(beat, 100);
  }
  function settle(i, ms) {
    const el = $('.ask'), v = st.live; if (!el || el.locked) return;
    el.locked = true; clearInterval(tick); run.sync = null;
    slide(surface(ms / 1000), 0);
    const ok = i === 0;
    v.answers.push([ok ? 1 : 0, ms]); v.idx++; v.t0 = 0; save();
    app.querySelectorAll('.o').forEach(b => {
      const n = +b.getAttribute('data-i'); b.disabled = true;
      if (n === 0) { b.classList.add('right'); b.insertAdjacentHTML('beforeend', `<em>${ok ? 'Right!' : 'Right answer'}</em>`); }
      else if (n === i) { b.classList.add('wrong'); b.insertAdjacentHTML('beforeend', '<em>Not this one</em>'); } else b.classList.add('dim');
    });
    if (ok || i < 0) el.insertAdjacentHTML('beforeend', `<div class="shout" role="status">${ok ? `<span class="cheer">${S.cheers[(v.answers.reduce((n, x) => n + x[0], 0) - 1) % S.cheers.length]}</span>` : '<span class="ur" lang="ur">چائے ٹھنڈی ہو گئی</span><br><span class="pill" style="margin-top:6px">The chai went cold</span>'}</div>`);
    if (navigator.vibrate) try { navigator.vibrate(ok ? 25 : [30, 60, 30]); } catch (e) { /* ignore */ }
    later(() => nextQuestion(), ok ? 1150 : 2100);
  }
  function finish() {
    const v = st.live; last = v.product;
    (st.plays[v.city] = st.plays[v.city] || {})[v.product] = { score: v.answers.reduce((n, a) => n + a[0], 0), ms: v.answers.reduce((n, a) => n + a[1], 0), answers: v.answers };
    st.live = null; save(); go('result');
  }

  /* ---------- extras ---------- */
  function toast(text) { app.querySelectorAll('.toast').forEach(e => e.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text; app.appendChild(t); setTimeout(() => t.remove(), 2600); }
  function confetti() {
    if (calm) return;
    const f = document.createElement('div'); f.className = 'fall';
    f.innerHTML = A.rep(42, i => `<i style="left:${Math.random() * 100}%;background:${['#ffd23f', '#dd3b27', '#0d8a7e', '#fff', '#f0829b'][i % 5]};--x:${Math.random() * 120 - 60}px;--r:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * 0.9}s"></i>`);
    app.appendChild(f); setTimeout(() => f.remove(), 4200);
  }
  function share() {
    const got = Object.keys(plays()).map(k => plays()[k].score), best = got.length ? Math.max.apply(null, got) : 0;
    const url = location.href.split('#')[0], text = (best ? `I scored ${best} of 7 in ${city().name} on Chai Safar.` : 'I am playing Chai Safar, the quiz that is over before your chai goes cold.') + ' Can you beat me?';
    if (navigator.share) navigator.share({ title: 'Chai Safar', text, url }).catch(() => { /* closed */ });
    else window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
  }
  function sheet() {
    const on = (a, b) => ` aria-pressed="${a === b}"`, el = document.createElement('div');
    el.className = 'sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Demo controls');
    el.innerHTML = `<div class="card enter"><h2 style="font-size:21px;font-weight:800">Demo controls</h2><p class="s" style="margin-bottom:12px">Only for showing the demo. The real quiz won't have this.</p>
      <b>City</b><div class="opts">${S.cities.map((c, i) => c.playable ? `<button data-act="city" data-id="${c.id}"${on(c.id, st.city)}>${i + 1}. ${c.name}</button>` : '').join('')}</div>
      ${city().night ? `<b>${city().name} looks different after sunset</b><div class="opts">${[['auto', 'By the clock'], ['day', 'Day'], ['night', 'Ramadan night']].map(o => `<button style="flex-basis:28%" data-act="light" data-id="${o[0]}"${on(o[0], st.light)}>${o[1]}</button>`).join('')}</div>` : ''}
      <b>Doctor</b><div class="opts">${Object.keys(S.doctors).map(k => { const n = S.doctors[k].products.length; return `<button style="flex-basis:28%" data-act="doctor" data-id="${k}"${on(k, st.code)}>${n} product${n > 1 ? 's' : ''}</button>`; }).join('')}</div>
      <b>Other screens</b><div class="opts"><a href="rep.html">Rep's QR screen</a><a href="team.html">Getz dashboard</a></div>
      <button class="b" data-act="reset">Clear my answers and start again</button><button class="link" style="margin-top:6px" data-act="close">Close</button></div>`;
    app.appendChild(el); el.querySelector('button').focus();
  }
  const closeSheet = () => { const s = $('.sheet'); if (s) { s.remove(); $('.demo').focus(); } };

  function enter(code) {
    code = String(code).toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^PK/, 'PK-');
    if (S.doctors[code]) { st.code = code; save(); return go('map'); }
    const e = $('.err'); e.textContent = code ? "We don't know that code. In this demo, try " + S.demoCode + '.' : 'Please type your doctor code.'; e.hidden = false; $('#code').setAttribute('aria-invalid', 'true'); fit();
  }

  const ACTS = {
    go: e => go(e.getAttribute('data-to')), democode: () => { $('#code').value = S.demoCode; enter(S.demoCode); },
    pick: e => { pick = e.getAttribute('data-id'); app.querySelectorAll('[data-act="pick"]').forEach(b => b.setAttribute('aria-pressed', b === e)); $('[data-act="pour"]').textContent = 'Pour my ' + S.products[pick].name + ' cup'; },
    pour, answer: e => settle(+e.getAttribute('data-i'), Math.min(S.seconds * 1000, Date.now() - st.live.t0)),
    tab: e => { tab = e.getAttribute('data-id'); SCREENS.summit(); }, share, demo: sheet, close: closeSheet,
    city: e => { st.city = e.getAttribute('data-id'); save(); closeSheet(); go(doctor() ? 'map' : 'welcome'); },
    light: e => { st.light = e.getAttribute('data-id'); save(); closeSheet(); go(doctor() && left().length ? 'cups' : screen); },
    doctor: e => { st.code = e.getAttribute('data-id'); st.plays = {}; save(); closeSheet(); go('map'); },
    reset: () => { const c = st.city, l = st.light; st = Object.assign(fresh(), { city: c, light: l }); last = pick = ''; tab = 'all'; save(); closeSheet(); go('welcome'); }
  };
  app.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && !el.disabled) ACTS[el.getAttribute('data-act')](el); else if (e.target.classList.contains('sheet')) closeSheet(); });
  app.addEventListener('submit', e => { e.preventDefault(); enter($('#code').value); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
  window.addEventListener('popstate', () => {
    if (screen === 'quiz' && st.live) { history.pushState(null, '', '#quiz'); return toast('Finish your cup first'); }
    const n = location.hash.slice(1); go(SCREENS[n] && n !== 'quiz' ? n : doctor() ? 'map' : 'welcome', true);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && run.sync) run.sync(); });

  /* phones resize when bars slide away or the keyboard opens */
  function size() { document.documentElement.style.setProperty('--vh', window.innerHeight + 'px'); fit(); if (run.sync) run.sync(); }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', () => setTimeout(size, 250));

  app.innerHTML = '<button class="demo" data-act="demo" type="button">Demo</button>';
  size();
  if (st.live && doctor()) { ui(''); go('quiz'); } else go(doctor() ? 'map' : 'welcome');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
