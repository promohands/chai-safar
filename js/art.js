/* Small drawings: chai glasses, biscuit, waves and the shelf. */
window.ART = (function () {
  'use strict';
  const K = '#2b1140';
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  /* a glass at x,y. level: 0 empty to 1 full */
  function glass(x, y, s, c, foam, level, op) {
    const y0 = 20 + (1 - level) * 190, w = 78 - 21 * y0 / 220;
    return `<g transform="translate(${x} ${y})scale(${s})" opacity="${op || 1}"><path d="M-85 0-64 220Q-62 236-46 236H46Q62 236 64 220L85 0Z" fill="#fff" opacity=".42"/>` +
      (level ? `<path d="M${-w} ${y0}-57 214Q-55 227-42 227H42Q55 227 57 214L${w} ${y0}Z" fill="${c}"/><path d="M${w * 0.4} ${y0} 24 227H42Q55 227 57 214L${w} ${y0}Z" fill="${K}" opacity=".15"/><ellipse cy="${y0}" rx="${w}" ry="10" fill="${foam}"/>` : '') +
      rep(7, i => `<path d="M${-62 + i * 19.4} 92 ${-48 + i * 15} 224h6L${-53 + i * 19.4} 92Z" fill="#fff" opacity=".22"/>`) +
      `<path d="M-72 16-56 196h9L-60 16Z" fill="#fff" opacity=".65"/><path d="M-62 220Q-60 236-46 236H46Q60 236 62 220Z" fill="#fff" opacity=".5"/><ellipse rx="85" ry="10" fill="none" stroke="#fff" stroke-width="5"/></g>`;
  }
  const icon = (city, level, w) => `<svg viewBox="-90 -14 180 254" width="${w}" height="${Math.round(w * 254 / 180)}" aria-hidden="true">${glass(0, 0, 1, city.mid, city.foam, level)}</svg>`;

  const biscuit = `<svg viewBox="-42 -42 84 84" aria-hidden="true"><g fill="#e9b45f">${rep(18, i => `<circle cx="${(32 * Math.cos(i * Math.PI / 9)).toFixed(1)}" cy="${(32 * Math.sin(i * Math.PI / 9)).toFixed(1)}" r="5.6"/>`)}<circle r="33"/></g><path d="M-15 35A38 38 0 0 0 35-15 44 44 0 0 1-15 35Z" fill="#c4853a"/>${rep(10, i => `<circle cx="${(24 * Math.cos(i * Math.PI / 5)).toFixed(1)}" cy="${(24 * Math.sin(i * Math.PI / 5)).toFixed(1)}" r="1.9" fill="#a76b28"/>`)}<text y="5" text-anchor="middle" font-size="15" font-weight="800" fill="#8a5019">QUIZ</text></svg>`;

  const wave = (fill, base, amp) => `<svg viewBox="0 0 620 44" width="100%" height="44" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${base}q38.75 ${-amp} 77.5 0${rep(7, () => 't77.5 0')}V44H0Z" fill="${fill}"/></svg>`;

  const toppings = {
    none: [],
    saffron: [['#d8431f', 16, 3], ['#c2331a', 12, 3], ['#d8431f', 18, 3], ['#e2612b', 13, 3], ['#c2331a', 16, 3], ['#d8431f', 12, 3]],
    elaichi: [['#7fae3f', 13, 7], ['#6b9a34', 12, 7], ['#f3e2c0', 15, 6], ['#7fae3f', 13, 7], ['#6b9a34', 12, 7]],
    pista: [['#7fae3f', 17, 5], ['#fff3d6', 17, 5], ['#7fae3f', 17, 5], ['#fff3d6', 17, 5], ['#7fae3f', 17, 5], ['#fff3d6', 17, 5]]
  };

  /* the chai that fills the phone. The app slides it down as time runs out. */
  function brew(b) {
    return `<div class="wave back" style="top:0">${wave(b[2], 24, 15)}</div><div class="biscuit">${biscuit}</div><div class="wave" style="top:16px">${wave(b[0], 22, 12)}</div><div class="body" style="top:58px;background:linear-gradient(${b[0]},${b[1]})"></div>` +
      `<div class="bits">${toppings[b[3]].map((t, i) => `<i style="left:${6 + i * 11.5 + (i * 17) % 5}%;top:${i % 2 ? 11 : 1}px;width:${t[1]}px;height:${t[2]}px;background:${t[0]};transform:rotate(${(i * 53) % 90 - 40}deg)"></i>`).join('')}</div>`;
  }

  /* twelve glasses. full(i) says whether stop i is collected */
  function shelf(cities, full, now) {
    return `<svg class="shelf" viewBox="0 0 310 398" role="img" aria-label="Shelf with 12 glasses">` + rep(3, r => {
      const y = 22 + r * 126;
      return `<rect x="8" y="${y + 80}" width="294" height="7" fill="${K}" opacity=".25"/><rect x="8" y="${y + 70}" width="294" height="11" rx="3" fill="#a65f2b"/><rect x="8" y="${y + 70}" width="294" height="4" rx="2" fill="#cf8748"/>` + rep(4, i => {
        const n = r * 4 + i, c = cities[n], x = 47 + i * 72, f = full(n);
        return (n === now ? `<circle cx="${x}" cy="${y + 32}" r="41" fill="#fff" opacity=".28"/>` : '') + glass(x, y + 2, 0.29, c.mid, c.foam, f ? 0.92 : 0, f ? 1 : 0.62) +
          `<text x="${x}" y="${y + 101}" text-anchor="middle" font-size="13.5" font-weight="${f ? 800 : 500}" fill="#fff"${c.name.length > 9 ? ' textLength="70" lengthAdjust="spacingAndGlyphs"' : ''}>${c.name}</text>`;
      });
    }) + '</svg>';
  }
  return { rep, glass, icon, brew, shelf };
})();
