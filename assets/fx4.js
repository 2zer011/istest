/* fx4.js - lop nang cap them, ES5 thuan, khong thu vien. Khong sua engine.js / fx3.js.
   Nap SAU fx3.js va TRUOC engine.js (de boc duoc FX.enter truoc khi engine goi slide dau tien).
   1) Boc FX.enter: them 5 kieu chuyen slide data-t = tide | melt | burn | push | flip
      (fx3.js chi biet 11 kieu cu; cac kieu cu van do fx3.js lam).
   2) Moi slide them 1 lop nen .fx4l (quang sang + duong dong muc kieu ban do dia hinh, sinh bang toan, moi slide mot hinh).
   3) Them vien toi (#fx4vig) va hat min (#fx4grain) len sân khau.
   Moi thu bo try/catch: loi thi bai van chay nhu cu. Phim L (Lite) tat het. */
(function (w, d) {
  'use strict';
  var NEW = { tide: 1, melt: 1, burn: 1, push: 1, flip: 1 };
  var stage = d.getElementById('stage'), tClean = 0;

  function lite() { return /\blite\b/.test(d.body.className); }
  function clean() {
    var all = stage.querySelectorAll('.slide'), i;
    for (i = 0; i < all.length; i++) {
      all[i].setAttribute('class', (all[i].getAttribute('class') || '').replace(/(^|\s)(in|out)-[a-z]+|(^|\s)rev(?=\s|$)/g, ''));
    }
  }
  function trans(s, back) {
    var t = s.getAttribute('data-t'), old = stage.querySelector('.leave');
    if (!t || !NEW[t] || !old || lite()) return;
    s.setAttribute('class', s.getAttribute('class') + ' in-' + t + (back ? ' rev' : ''));
    old.setAttribute('class', old.getAttribute('class') + ' out-' + t + (back ? ' rev' : ''));
    tClean = setTimeout(clean, 1500);
  }

  /* So ngau nhien co hat giong -> moi slide mot hinh, lan nao mo cung nhu nhau */
  function rng(seed) { var s = seed * 9301 + 49297; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* Duong dong muc: vai "doi" (vong dong tam bi meo bang tong cac song sin), moi doi ~8 vong */
  function topo(seed) {
    var r = rng(seed), hills = 2 + Math.floor(r() * 2), h, k, j, out = '', n = 0;
    for (h = 0; h < hills; h++) {
      var cx = 120 + r() * 1040, cy = 90 + r() * 540, sx = 1.2 + r() * .7, sy = .7 + r() * .4;
      var p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28, a1 = .12 + r() * .1, a2 = .06 + r() * .08;
      for (k = 1; k <= 8; k++) {
        var base = k * (34 + r() * 3), pts = '';
        for (j = 0; j <= 56; j++) {
          var a = j / 56 * 6.2832, rad = base * (1 + a1 * Math.sin(3 * a + p1 + k * .18) + a2 * Math.sin(5 * a + p2) + .05 * Math.sin(2 * a + p3));
          pts += (j ? 'L' : 'M') + (cx + Math.cos(a) * rad * sx).toFixed(1) + ' ' + (cy + Math.sin(a) * rad * sy).toFixed(1);
        }
        out += '<path pathLength="1" style="animation-delay:' + (n * .09).toFixed(2) + 's;opacity:' + (1 - k * .07).toFixed(2) + '" d="' + pts + 'Z"/>';
        n++;
      }
    }
    return '<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + out + '</svg>';
  }

  function layers() {
    var slides = stage.querySelectorAll('.slide'), i, el, first, v, g;
    for (i = 0; i < slides.length; i++) {
      el = d.createElement('div'); el.className = 'bg fx4l'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<i class="o1"></i><i class="o2"></i><i class="o3"></i>' + topo(i + 3);
      first = slides[i].querySelector('svg.bg');       // chen ngay sau nen SVG cu: tren hinh ve nen, duoi chu va hinh day slide
      if (first && first.nextSibling) slides[i].insertBefore(el, first.nextSibling); else slides[i].insertBefore(el, slides[i].firstChild);
    }
    v = d.createElement('div'); v.id = 'fx4vig'; g = d.createElement('div'); g.id = 'fx4grain';
    stage.appendChild(v); stage.appendChild(g);
  }

  try {
    if (!stage) return;
    layers();
    if (w.FX && !w.FX.f4) {
      var orig = w.FX.enter;
      w.FX.enter = function (s, dir) {
        clearTimeout(tClean);
        orig.apply(this, arguments);
        try { trans(s, typeof dir === 'number' ? dir < 0 : !!dir); } catch (e) {}
      };
      w.FX.f4 = 1;
    }
  } catch (e) {}
})(window, document);
