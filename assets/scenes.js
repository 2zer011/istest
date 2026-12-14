/* scenes.js v3 - CINEMATIC EPIC (canh thuc, hung vi). Nen minh hoa Bai 17: nhieu lop thi sai (parallax), dinh nui khong lo, bien may, cuc quang,
   Ngan Ha, tia sang, suong the tich, bong nguoi nho be tao cam giac quy mo... Tat ca la SVG sinh bang toan, ES5 thuan, khong anh ngoai.
   Moi slide co data-scene="ten:tham-so". Moi canh tra ve NHIEU <svg class="ly lN"> xep chong (l0 tinh = bau troi,
   l1..l4 tu xa den gan). CSS (b17.css) cho moi lop troi cham -> chuyen dong thi sai; b17.js them hat (canvas),
   dolly-in khi vao slide, vignette, grain. SCENE_FX khai bao loai hat cho tung canh.
   Mau 5 quyen: khi quyen xanh troi, thuy quyen ngoc, sinh quyen xanh la, tho nhuong vang dat, thach quyen nau. */
(function (w, d) {
  var SC = {}, FXC = {}, KQ = '#8fd0ff', TQ = '#36d6d0', SQ = '#5fdc8e', TN = '#e0a94a', TH = '#c98660';
  var COL = [KQ, TQ, SQ, TN, TH], D = '', LY = [], Q = 0, PI2 = Math.PI * 2;

  function R(s) { s = s || 7; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function stopsOf(st) {
    var o = '', i;
    for (i = 0; i < st.length; i++) o += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '"' + (st[i][2] != null ? ' stop-opacity="' + st[i][2] + '"' : '') + '/>';
    return o;
  }
  /* gradient tu sinh id, tra ve url(#id) */
  function lg(u, st, a) { var id = u + 'g' + (++Q); D += '<linearGradient id="' + id + '" ' + (a || 'x1="0" y1="0" x2="0" y2="1"') + '>' + stopsOf(st) + '</linearGradient>'; return 'url(#' + id + ')'; }
  function rg(u, st, a) { var id = u + 'g' + (++Q); D += '<radialGradient id="' + id + '" ' + (a || 'cx=".5" cy=".5" r=".5"') + '>' + stopsOf(st) + '</radialGradient>'; return 'url(#' + id + ')'; }
  function fl(u, sd) { var id = u + 'f' + (++Q); D += '<filter id="' + id + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; return 'url(#' + id + ')'; }
  function clip(u, shape) { var id = u + 'c' + (++Q); D += '<clipPath id="' + id + '">' + shape + '</clipPath>'; return 'url(#' + id + ')'; }
  /* dat noi dung vao lop i (1 xa .. 4 gan) */
  function L(i, s) { LY[i] = (LY[i] || '') + s; }
  function mk(fn) {
    return function (p, u) {
      var base, s, i, h = '<svg class="ly l', t = ' viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
      D = ''; LY = []; Q = 0;
      base = fn(p || '', u) || '';
      s = h + '0"' + t + '<defs>' + D + '</defs>' + base + '</svg>';
      for (i = 1; i < 5; i++) if (LY[i]) s += h + i + '"' + t + LY[i] + '</svg>';
      D = ''; LY = [];
      return s;
    };
  }
  function sky(u, st) { return '<rect width="1280" height="720" fill="' + lg(u, st) + '"/>'; }
  function glow(u, x, y, r, c, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + rg(u, [[0, c, o], [0.35, c, o * 0.4], [1, c, 0]]) + '"/>'; }
  function nebula(u, list) {
    var o = '', i, c;
    for (i = 0; i < list.length; i++) { c = list[i]; o += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" fill="' + rg(u, [[0, c[4], c[5]], [0.5, c[4], c[5] * 0.4], [1, c[4], 0]]) + '" transform="rotate(' + (c[6] || 0) + ' ' + c[0] + ' ' + c[1] + ')"/>'; }
    return o;
  }
  function stars(n, seed, ymax, col) {
    var r = R(seed), o = '', i;
    for (i = 0; i < n; i++) o += '<circle class="tw" cx="' + n1(r() * 1280) + '" cy="' + n1(Math.pow(r(), 1.3) * ymax) + '" r="' + n1(0.5 + r() * 1.3) + '" fill="' + (col || '#fff') + '" style="animation-delay:-' + n1(r() * 4) + 's;animation-duration:' + n1(2 + r() * 3) + 's"/>';
    return o;
  }
  function flare(x, y, s, col, dl) {
    return '<path class="tw" fill="' + col + '" style="animation-delay:-' + (dl || 0) + 's;animation-duration:4s" d="M' + (x - s) + ' ' + y + 'L' + x + ' ' + n1(y - s * 0.1) + 'L' + (x + s) + ' ' + y + 'L' + x + ' ' + n1(y + s * 0.1) + 'ZM' + x + ' ' + (y - s) + 'L' + n1(x + s * 0.1) + ' ' + y + 'L' + x + ' ' + (y + s) + 'L' + n1(x - s * 0.1) + ' ' + y + 'Z"/><circle cx="' + x + '" cy="' + y + '" r="' + n1(s * 0.16) + '" fill="#fff"/>';
  }
  function smooth(p) {
    var o = 'M' + p[0][0] + ' ' + p[0][1], i, mx, my, l;
    for (i = 1; i < p.length - 1; i++) { mx = (p[i][0] + p[i + 1][0]) / 2; my = (p[i][1] + p[i + 1][1]) / 2; o += ' Q' + p[i][0] + ' ' + p[i][1] + ' ' + n1(mx) + ' ' + n1(my); }
    l = p[p.length - 1];
    return o + ' L' + l[0] + ' ' + l[1];
  }
  /* ham do cao song sin (doi nui mem) */
  function hf(base, amp, seed) {
    var r = R(seed), a = [], i;
    for (i = 0; i < 4; i++) a.push([amp * (0.6 / (i + 1) + 0.15 * r()), 0.004 + i * 0.0075 + r() * 0.003, r() * 6.3]);
    return function (x) { var y = base, j; for (j = 0; j < 4; j++) y += a[j][0] * Math.sin(x * a[j][1] + a[j][2]); return y; };
  }
  function rpath(f, close) {
    var p = [], x;
    for (x = -80; x <= 1360; x += 40) p.push([x, n1(f(x))]);
    return smooth(p) + (close ? ' L1360 760 L-80 760Z' : '');
  }
  function ridge(u, f, top, bot, rim) {
    var h = '<path d="' + rpath(f, 1) + '" fill="' + lg(u, [[0, top], [1, bot]]) + '"/>';
    if (rim) h += '<path d="' + rpath(f) + '" fill="none" stroke="' + rim + '" stroke-width="1.6"/>';
    return h;
  }
  /* nui nhon (midpoint displacement). tra ve {svg, f(x)->y} */
  function mtn(u, seed, base, amp, rough, top, bot, rim, snow) {
    var r = R(seed), n = 128, h = [], i, st, sc, j, mn = 9, mx = -9, pts = [], x, y, d, o, sn, zz = [], k;
    for (i = 0; i <= n; i++) h[i] = 0;
    h[0] = r(); h[n] = r();
    st = n; sc = 1;
    while (st > 1) { for (i = 0; i < n; i += st) { j = i + st / 2; h[j] = (h[i] + h[i + st]) / 2 + (r() - 0.5) * sc; } st /= 2; sc *= rough; }
    for (i = 0; i <= n; i++) { if (h[i] < mn) mn = h[i]; if (h[i] > mx) mx = h[i]; }
    for (i = 0; i <= n; i++) { x = -60 + 1400 * i / n; y = base - amp * (h[i] - mn) / (mx - mn); pts.push([n1(x), n1(y)]); }
    d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (i = 1; i <= n; i++) d += 'L' + pts[i][0] + ' ' + pts[i][1];
    o = '<path d="' + d + 'L1340 760L-60 760Z" fill="' + lg(u, [[0, top], [1, bot]]) + '"/>';
    if (rim) o += '<path d="' + d + '" fill="none" stroke="' + rim + '" stroke-width="1.8" stroke-linejoin="round"/>';
    if (snow) {
      sn = base - amp * snow;
      zz = 'M-60 0H1340V' + n1(sn);
      for (k = 1340; k > -60; k -= 38) zz += 'L' + k + ' ' + n1(sn + ((k * 7) % 31) - 8);
      o += '<path d="' + d + 'L1340 760L-60 760Z" fill="' + lg(u, [[0, '#ffffff', 0.9], [1, '#c4d6ff', 0.55]]) + '" clip-path="' + clip(u, '<path d="' + zz + 'Z"/>') + '"/>';
    }
    return { svg: o, f: function (px) { var q = (px + 60) / 1400 * n, a = Math.max(0, Math.min(n - 1, Math.floor(q))), t = q - a; return pts[a][1] * (1 - t) + pts[a + 1][1] * t; } };
  }
  function pines(f, x0, x1, gap, seed, h0, h1, col, op) {
    var r = R(seed), o = '', x, y, h, k;
    for (x = x0; x < x1; x += gap * (0.7 + r() * 0.6)) {
      y = f(x) + 4; h = h0 + r() * (h1 - h0); k = h * 0.28;
      o += '<path d="M' + n1(x) + ' ' + n1(y - h) + 'L' + n1(x + k * 0.6) + ' ' + n1(y - h * 0.55) + 'L' + n1(x + k * 0.3) + ' ' + n1(y - h * 0.55) + 'L' + n1(x + k) + ' ' + n1(y - h * 0.2) + 'L' + n1(x + k * 0.4) + ' ' + n1(y - h * 0.2) + 'L' + n1(x + k * 0.4) + ' ' + n1(y) + 'L' + n1(x - k * 0.4) + ' ' + n1(y) + 'L' + n1(x - k * 0.4) + ' ' + n1(y - h * 0.2) + 'L' + n1(x - k) + ' ' + n1(y - h * 0.2) + 'L' + n1(x - k * 0.3) + ' ' + n1(y - h * 0.55) + 'L' + n1(x - k * 0.6) + ' ' + n1(y - h * 0.55) + 'Z"/>';
    }
    return '<g fill="' + col + '"' + (op ? ' opacity="' + op + '"' : '') + '>' + o + '</g>';
  }
  /* may mem: elip gradient xuyen tam, troi cham */
  function cloud(u, x, y, s, col, op, dur, dl) {
    var g = rg(u, [[0, col, op], [0.55, col, op * 0.5], [1, col, 0]]), e = [[0, 0, 160, 44], [-80, -22, 96, 50], [10, -46, 110, 62], [96, -18, 80, 42], [-140, 8, 84, 32], [150, 10, 70, 28]], o = '', i;
    for (i = 0; i < e.length; i++) o += '<ellipse cx="' + e[i][0] + '" cy="' + e[i][1] + '" rx="' + e[i][2] + '" ry="' + e[i][3] + '" fill="' + g + '"/>';
    return '<g class="a-cl" style="animation-duration:' + (dur || 70) + 's;animation-delay:-' + (dl || 0) + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + o + '</g></g>';
  }
  function clouds(u, list) { var o = '', i, c; for (i = 0; i < list.length; i++) { c = list[i]; o += cloud(u, c[0], c[1], c[2], c[3], c[4], 52 + i * 17, i * 13); } return o; }
  /* suong the tich */
  function fog(u, y, col, op, seed, n) {
    var r = R(seed), o = '', i, g = rg(u, [[0, col, op], [0.6, col, op * 0.45], [1, col, 0]]);
    for (i = 0; i < (n || 3); i++) o += '<g class="a-mist" style="animation-duration:' + (30 + i * 11) + 's;animation-delay:-' + (i * 9) + 's"><ellipse cx="' + n1(100 + r() * 1080) + '" cy="' + n1(y + i * 16 + r() * 20) + '" rx="' + n1(420 + r() * 260) + '" ry="' + n1(28 + r() * 26) + '" fill="' + g + '"/></g>';
    return o;
  }
  /* tia sang than thanh toa tu (x,y) */
  function rays(u, x, y, n, col, op, a0, a1, len, seed) {
    var g = rg(u, [[0, col, op], [0.55, col, op * 0.35], [1, col, 0]], 'gradientUnits="userSpaceOnUse" cx="' + x + '" cy="' + y + '" r="' + len + '"'), r = R(seed || 5), o = '', i, a, wd;
    for (i = 0; i < n; i++) {
      a = a0 + (a1 - a0) * (i + r() * 0.9) / n; wd = 0.01 + r() * 0.04;
      o += '<path class="rz" d="M' + x + ' ' + y + 'L' + n1(x + len * Math.cos(a - wd)) + ' ' + n1(y + len * Math.sin(a - wd)) + 'L' + n1(x + len * Math.cos(a + wd)) + ' ' + n1(y + len * Math.sin(a + wd)) + 'Z" fill="' + g + '" style="animation-delay:-' + n1(r() * 9) + 's;animation-duration:' + n1(6 + r() * 7) + 's"/>';
    }
    return o;
  }
  function sun(u, x, y, r, c1, c2) {
    return glow(u, x, y, r * 11, c2, 0.5) + glow(u, x, y, r * 5, c1, 0.75) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + rg(u, [[0, '#ffffff'], [0.7, '#fffbe8'], [1, c1]]) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + n1(r * 1.9) + '" fill="none" stroke="' + c1 + '" stroke-opacity=".28" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + n1(r * 3.1) + '" fill="none" stroke="' + c2 + '" stroke-opacity=".14" stroke-width="3"/>';
  }
  function moon(u, x, y, r) {
    var o = glow(u, x, y, r * 6, '#a9c4ff', 0.5) + glow(u, x, y, r * 2.6, '#e8f0ff', 0.55), q = R(x + 3), i;
    o += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + rg(u, [[0, '#ffffff'], [0.55, '#e9eefc'], [1, '#9db0d6']], 'cx=".4" cy=".38" r=".66"') + '"/>';
    for (i = 0; i < 8; i++) o += '<circle cx="' + n1(x + (q() - 0.5) * r * 1.3) + '" cy="' + n1(y + (q() - 0.5) * r * 1.3) + '" r="' + n1(r * (0.06 + q() * 0.14)) + '" fill="#7d8fb8" opacity="' + n1(0.14 + q() * 0.14) + '"/>';
    return o + '<circle cx="' + x + '" cy="' + y + '" r="' + n1(r * 1.35) + '" fill="none" stroke="#cfe0ff" stroke-opacity=".18" stroke-width="2"/>';
  }
  /* ao anh ong kinh: cac vong sang doc theo duong thang */
  function lens(u, x, y, tx, ty, col) {
    var o = '', k = [0.25, 0.45, 0.7, 1.05, 1.4], z = [26, 14, 38, 20, 46], i;
    for (i = 0; i < k.length; i++) o += '<circle cx="' + n1(x + (tx - x) * k[i]) + '" cy="' + n1(y + (ty - y) * k[i]) + '" r="' + z[i] + '" fill="' + rg(u, [[0, col, 0], [0.8, col, 0.07], [0.93, col, 0.2], [1, col, 0]]) + '"/>';
    return o;
  }
  function birds(list, col) {
    var o = '', i, b;
    for (i = 0; i < list.length; i++) { b = list[i]; o += '<g class="a-bird" style="animation-duration:' + (34 + i * 6) + 's;animation-delay:-' + (i * 9) + 's"><g transform="translate(' + b[0] + ' ' + b[1] + ')"><path class="a-bf" style="animation-delay:-' + n1(i * 0.37) + 's" d="M0 0q7-9 14 0q7-9 14 0" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/></g></g>'; }
    return o;
  }
  /* rong bay: than + 2 canh dap */
  /* thanh tri: chuoi thap, mai nhon, cua so phat sang */
  function fall(u, x, y, wd, len) {
    var g = lg(u, [[0, '#ffffff', 0.15], [0.12, '#eafcff', 0.85], [1, '#9fe6ff', 0.12]]), o = '', i;
    o = '<rect x="' + x + '" y="' + y + '" width="' + wd + '" height="' + len + '" fill="' + g + '"/>';
    for (i = 0; i < 4; i++) o += '<line class="a-fall" x1="' + n1(x + wd * (0.15 + i * 0.23)) + '" x2="' + n1(x + wd * (0.15 + i * 0.23)) + '" y1="' + y + '" y2="' + (y + len) + '" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-dasharray="7 22" style="animation-delay:-' + (i * 0.23) + 's"/>';
    return o + '<ellipse cx="' + (x + wd / 2) + '" cy="' + (y + len) + '" rx="' + n1(wd * 2.6) + '" ry="' + n1(wd * 0.8) + '" fill="' + rg(u, [[0, '#fff', 0.7], [1, '#fff', 0]]) + '"/>';
  }
  /* dao bay: o = {fall, keep, trees, crys, cap, cap2} */
  /* vong phep (rune circle) */
  function aurora(u, y, h, cols, seed, op) {
    var r = R(seed), o = '', i, a, b, x, k, ph = r() * 6;
    for (i = 0; i < cols.length; i++) {
      a = []; b = [];
      for (x = -100; x <= 1400; x += 100) { k = y + i * 38 + Math.sin(x * 0.006 + ph + i) * 52 + Math.sin(x * 0.016 + i * 2) * 18; a.push([x, n1(k)]); b.push([x, n1(k + h * (0.7 + 0.5 * Math.sin(x * 0.01 + i)))]); }
      b.reverse();
      o += '<g class="a-aur" style="animation-duration:' + (13 + i * 4) + 's;animation-delay:-' + (i * 3) + 's"><path d="' + smooth(a.concat(b)) + 'Z" fill="' + lg(u, [[0, cols[i], 0], [0.35, cols[i], 0.55 * (op || 1)], [0.7, cols[i], 0.2 * (op || 1)], [1, cols[i], 0]]) + '"/></g>';
    }
    return o;
  }
  /* tia set: duong gap khuc */
  function bolt(x, y, len, seed, col) {
    var r = R(seed), p = 'M' + x + ' ' + y, i, cx = x, cy = y, br = '';
    for (i = 0; i < 9; i++) { cx += (r() - 0.5) * 70; cy += len / 9; p += 'L' + n1(cx) + ' ' + n1(cy); if (i === 4) br = 'M' + n1(cx) + ' ' + n1(cy) + 'l' + n1((r() - 0.3) * 90) + ' ' + n1(60 + r() * 40); }
    return '<g class="a-bolt" style="animation-delay:-' + n1(r() * 5) + 's"><path d="' + p + br + '" fill="none" stroke="' + (col || '#e9f3ff') + '" stroke-width="3.4" stroke-linejoin="round"/><path d="' + p + '" fill="none" stroke="#9fc4ff" stroke-width="10" opacity=".35"/></g>';
  }
  function butte(u, x, y, w, h, c1, c2) {
    var P = [[-1.45, 0], [-0.8, -0.48], [-0.64, -0.5], [-0.6, -1], [0.6, -1], [0.66, -0.56], [0.86, -0.52], [1.45, 0]], d = '', k, o, ys = '';
    for (k = 0; k < P.length; k++) d += (k ? 'L' : 'M') + n1(x + P[k][0] * w) + ' ' + n1(y + P[k][1] * h);
    for (k = 1; k < 9; k++) ys += '<path d="M' + n1(x - w * 1.5) + ' ' + n1(y - h * k * 0.11) + 'H' + n1(x + w * 1.5) + '" stroke="#000" stroke-opacity=".18" stroke-width="2"/>';
    o = '<path d="' + d + 'Z" fill="' + lg(u, [[0, c1], [1, c2]]) + '"/><g clip-path="' + clip(u, '<path d="' + d + 'Z"/>') + '">' + ys + '<rect x="' + n1(x - w * 1.5) + '" y="' + n1(y - h) + '" width="' + n1(w * 1.5) + '" height="' + h + '" fill="#000" opacity=".28"/><rect x="' + n1(x + w * 0.5) + '" y="' + n1(y - h) + '" width="' + n1(w * 0.18) + '" height="' + h + '" fill="#ffc890" opacity=".25"/></g><path d="' + d + '" fill="none" stroke="rgba(255,190,120,.5)" stroke-width="1.6"/>';
    return o;
  }
  /* ---- giu nguyen thu vien ve o tren; them cac mon cho canh thuc te ---- */
  function figure(x, y, s, col) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + col + '"><path d="M-4 0L-4.5 -27L-9 -27L-8 -50Q-8 -58 0 -58Q8 -58 8 -50L9 -27L4.5 -27L4 0Z"/><circle cx="0" cy="-65" r="6.6"/><path d="M-9 -52L-17 -44L-14 -30L-8 -36Z"/><path d="M-10 -52L-18 -22L-14 -21L-6 -44Z" opacity=".9"/><rect x="13" y="-66" width="2.2" height="66"/></g>';
  }
  /* vet sang anamorphic ngang cua ong kinh dien anh */
  function streak(u, x, y, len, col, op) {
    var g = lg(u, [[0, col, 0], [0.5, col, op], [1, col, 0]], 'x1="0" y1="0" x2="1" y2="0"');
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + len + '" ry="2.6" fill="' + g + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + n1(len * 0.7) + '" ry="14" fill="' + g + '" opacity=".22"/>';
  }
  /* Ngan Ha */
  function milky(u, cx, cy, len, ang, seed) {
    var r = R(seed), o = nebula(u, [[cx, cy, len, len * 0.1, '#d8e0ff', 0.36, ang], [cx, cy, len * 0.9, len * 0.2, '#7a7aff', 0.2, ang], [cx + len * 0.25, cy - len * 0.06, len * 0.35, len * 0.07, '#ffd9b0', 0.3, ang], [cx - len * 0.3, cy + len * 0.06, len * 0.3, len * 0.05, '#ffc0d8', 0.2, ang]]), a = ang * Math.PI / 180, i, t, off;
    for (i = 0; i < 260; i++) { t = (r() - 0.5) * 2 * len; off = (r() + r() + r() - 1.5) * len * 0.16; o += '<circle cx="' + n1(cx + t * Math.cos(a) - off * Math.sin(a)) + '" cy="' + n1(cy + t * Math.sin(a) + off * Math.cos(a)) + '" r="' + n1(0.4 + r() * 1.0) + '" fill="#fff" opacity="' + n1(0.3 + r() * 0.6) + '"/>'; }
    return o;
  }
  function crag(u, left, seed, c1, c2, rim) {
    var r = R(seed), p = [], i, x, y, d, sg = left ? 1 : -1, x0 = left ? -60 : 1340, top = left ? 420 : 450, ext = 420, xe = x0 - sg * ext;
    for (i = 0; i <= 14; i++) { x = x0 + sg * i * 32; y = top + Math.pow(i / 14, 1.35) * (760 - top) + (i ? (r() - 0.5) * 44 : 0); p.push([n1(x), n1(y)]); }
    /* dat dau/cuoi nam ngoai khung hinh (ext) => keo thi sai khong bao gio lo canh cat */
    d = 'M' + n1(xe) + ' 900L' + n1(xe) + ' ' + p[0][1] + 'L' + p[0][0] + ' ' + p[0][1];
    for (i = 1; i < p.length; i++) d += 'L' + p[i][0] + ' ' + p[i][1];
    return {
      svg: '<path d="' + d + 'L' + p[14][0] + ' 900Z" fill="' + lg(u, [[0, c1], [1, c2]]) + '"/><path d="' + d.replace(/^M[^L]+L[^L]+L/, 'M') + '" fill="none" stroke="' + rim + '" stroke-width="2"/>',
      f: function (px) { var k; for (k = 0; k < p.length - 1; k++) if ((px - p[k][0]) * (px - p[k + 1][0]) <= 0) return p[k][1] + (p[k + 1][1] - p[k][1]) * (px - p[k][0]) / (p[k + 1][0] - p[k][0] || 1); return 760; }
    };
  }
  function satellite(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="a-sat"><rect x="-8" y="-5" width="16" height="10" fill="#c8d0dc"/><rect x="-44" y="-4" width="34" height="8" fill="#2a4a8a" stroke="#9fb8e8" stroke-width=".8"/><rect x="10" y="-4" width="34" height="8" fill="#2a4a8a" stroke="#9fb8e8" stroke-width=".8"/><circle cx="0" cy="0" r="1.6" fill="#fff"/></g></g>';
  }
  function grid(u, cx, cy, c) {
    var o = '', i;
    for (i = 1; i <= 6; i++) o += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (i * 80) + '" ry="' + (i * 54) + '" fill="none" stroke="' + c + '" stroke-opacity=".16" stroke-width="1"/>';
    for (i = 0; i < 12; i++) o += '<line x1="' + cx + '" y1="' + cy + '" x2="' + n1(cx + Math.cos(i * 0.5236) * 520) + '" y2="' + n1(cy + Math.sin(i * 0.5236) * 360) + '" stroke="' + c + '" stroke-opacity=".12"/>';
    return o;
  }
  function houses(seed, x0, x1, y, col) {
    var r = R(seed), o = '', x, w, h;
    for (x = x0; x < x1; x += 26 + r() * 40) { w = 14 + r() * 14; h = 9 + r() * 8; o += '<path d="M' + n1(x) + ' ' + y + 'v-' + n1(h) + 'l' + n1(w / 2) + ' -7l' + n1(w / 2) + ' 7v' + n1(h) + 'Z" fill="' + col + '"/>' + (r() < 0.7 ? '<rect class="a-win" x="' + n1(x + w / 2 - 2) + '" y="' + n1(y - h + 2) + '" width="4" height="5" fill="#ffd27a" style="animation-delay:-' + n1(r() * 5) + 's"/>' : ''); }
    return o;
  }
  function glowFill(u, c) { return rg(u, [[0, c, 0.6], [1, c, 0]]); }

  /* ================= BIA / KET: binh minh nhin tu quy dao ================= */
  SC.planet = mk(function (p, u) {
    var end = p === 'end', r = R(21), o, i, cl, cy = 1450, rad = 900, lx = 1000, ly = cy - Math.sqrt(rad * rad - (lx - 640) * (lx - 640)), atm = end ? '#ffb070' : '#5cc2ff',
      bd = end ? [[0, '#120810'], [0.86, '#2e1a22'], [0.965, '#b4663a'], [1, '#ffd9a0']] : [[0, '#06142a'], [0.8, '#0c4a82'], [0.96, '#2a8ad0'], [1, '#b8ecff']];
    o = sky(u, end ? [[0, '#02030a'], [0.6, '#0a0a1c'], [1, '#2a1228']] : [[0, '#01030a'], [0.6, '#040a1e'], [1, '#0a1a44']]);
    o += milky(u, 700, 190, 980, -16, 4) + glow(u, lx, ly, 900, end ? '#ff9a58' : '#6aa8ff', 0.28);
    L(1, stars(150, 11, 520) + flare(190, 100, 20, '#fff', 1) + flare(1190, 290, 16, '#fff', 3) + '<g class="a-shoot"><path d="M900 90l-130 65" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>');
    if (!end) L(1, aurora(u, 470, 90, [SQ, TQ], 3, 0.7));
    o += '<circle cx="640" cy="' + cy + '" r="' + (rad + 70) + '" fill="' + rg(u, [[0.9, atm, 0], [0.955, atm, 0.7], [1, atm, 0]]) + '"/>';
    o += '<circle cx="640" cy="' + cy + '" r="' + rad + '" fill="' + rg(u, bd) + '"/>';
    cl = clip(u, '<circle cx="640" cy="' + cy + '" r="' + rad + '"/>');
    o += '<g clip-path="' + cl + '">';
    for (i = 0; i < 26; i++) o += '<path d="M' + n1(r() * 1280) + ' ' + n1(560 + r() * 160) + 'q' + n1(60 + r() * 120) + ' -' + n1(8 + r() * 14) + ' ' + n1(140 + r() * 260) + ' 0" fill="none" stroke="#fff" stroke-opacity="' + n1(0.08 + r() * 0.16) + '" stroke-width="' + n1(6 + r() * 14) + '" stroke-linecap="round"/>';
    o += '</g>';
    L(1, '<g clip-path="' + cl + '">' + (function () { var s = ''; for (i = 0; i < 160; i++) s += '<circle class="tw" cx="' + n1(r() * 1280) + '" cy="' + n1(600 + r() * 120) + '" r="' + n1(0.8 + r() * 1.3) + '" fill="#ffd98a" style="animation-delay:-' + n1(r() * 4) + 's"/>'; return s; })() + '</g>');
    o += glow(u, lx, ly, end ? 520 : 420, end ? '#ffb070' : '#ffd9a0', end ? 0.95 : 0.9) + '<ellipse cx="' + lx + '" cy="' + n1(ly + 2) + '" rx="' + (end ? 240 : 190) + '" ry="3" fill="#fff" opacity=".7"/>' + glow(u, lx, ly, end ? 90 : 70, '#fff', 1);
    L(1, streak(u, lx, ly, end ? 760 : 700, end ? '#ffd0a0' : '#bfe0ff', 0.85) + (end ? rays(u, lx, ly, 18, '#ffe2b0', 0.32, -2.9, -0.24, 800, 4) : ''));
    L(2, satellite(260, 190, 0.9));
    L(4, fog(u, 720, atm, 0.12, 6, 2));
    return o;
  });

  /* ================= BINH MINH tren day nui khong lo ================= */
  SC.dawn = mk(function (p, u) {
    var o, sx = 840, sy = 392, m1, m2, m3, cr, cl;
    o = sky(u, [[0, '#0a1032'], [0.3, '#2b3a7a'], [0.5, '#b25a86'], [0.68, '#ff9858'], [0.85, '#ffd08a'], [1, '#ffe9bd']]);
    o += nebula(u, [[260, 110, 520, 150, '#7a5cff', 0.26, -6], [980, 150, 480, 130, '#ff7aa8', 0.22, 6]]) + glow(u, sx, sy, 780, '#ff9a58', 0.62);
    m1 = mtn(u, 3, 540, 330, 0.56, '#9a78b8', '#f2906a', 'rgba(255,230,180,.85)', 0.66);
    L(1, stars(50, 4, 210, '#e4eeff') + '<g class="a-rise">' + sun(u, sx, sy, 62, '#fff1c8', '#ffb060') + '</g>' + rays(u, sx, sy, 18, '#ffe2a8', 0.5, -2.95, -0.2, 1200, 6) + streak(u, sx, sy, 800, '#ffe6b0', 0.8) + lens(u, sx, sy, 300, 650, '#ffe6b0'));
    L(1, m1.svg + fog(u, 540, '#ff9a68', 0.36, 2, 3));
    m2 = mtn(u, 8, 640, 290, 0.52, '#4e3e80', '#26224f', 'rgba(255,200,140,.75)', 0.74);
    L(2, m2.svg + fog(u, 620, '#ff9a6a', 0.34, 5, 3) + birds([[220, 190], [270, 170], [180, 220], [350, 160]], 'rgba(30,20,50,.75)'));
    m3 = mtn(u, 12, 700, 210, 0.5, '#1e2c44', '#0a121f', 'rgba(255,200,150,.45)');
    L(3, m3.svg + pines(m3.f, -20, 1300, 15, 7, 36, 74, '#070f18') + cloud(u, 160, 700, 3.2, '#ffc8a0', 0.62, 80, 0) + cloud(u, 760, 712, 3.6, '#ffd8b0', 0.6, 95, 30) + cloud(u, 1180, 690, 3, '#ffc090', 0.58, 70, 12));
    cl = crag(u, true, 11, '#0a1118', '#04070b', 'rgba(255,214,150,.4)'); cr = crag(u, false, 23, '#0a1118', '#04070b', 'rgba(255,214,150,.45)');
    L(4, cl.svg + cr.svg + figure(1196, n1(cr.f(1196) + 2), 0.78, '#02050a') + fog(u, 700, '#ffd9a8', 0.3, 9, 2));
    return o;
  });

  /* ================= MAT CAT: troi - nui - bien - rung - long dat ================= */
  SC.strata = mk(function (p, u) {
    var night = p === '2', o, i, r = R(9), f = hf(500, 22, 6), band = [[560, '#4c3322', '#2c1d14'], [610, '#6b4a30', '#3a2a1e'], [660, '#4b4f60', '#262a38'], [700, '#2c2446', '#120d22']], x, s, mg, st;
    o = sky(u, night ? [[0, '#04061a'], [0.5, '#16205a'], [1, '#3b5296']] : [[0, '#0a2a58'], [0.5, '#2f88ba'], [1, '#b0e4e8']]);
    if (night) o += milky(u, 760, 170, 900, -20, 4) + moon(u, 940, 150, 54); else o += glow(u, 800, 170, 700, '#fff2c0', 0.6);
    L(1, (night ? stars(90, 2, 330, '#e6f4ff') + aurora(u, 120, 150, [SQ, TQ, '#8a7cff'], 2, 0.8) : '<g class="a-rise">' + sun(u, 800, 176, 44, '#fff7d8', '#ffe29a') + '</g>' + rays(u, 800, 176, 12, '#fff1c0', 0.4, 0.2, 2.9, 760, 4) + streak(u, 800, 176, 600, '#fff2c0', 0.7)) + '<path d="M0 71H1280" stroke="#d6efff" stroke-opacity=".35" stroke-dasharray="14 10"/>');
    L(1, cloud(u, 230, 200, 1.6, '#eaf6ff', night ? 0.22 : 0.65, 80, 0) + cloud(u, 1060, 130, 1.3, '#eaf6ff', night ? 0.18 : 0.55, 95, 20));
    mg = mtn(u, 14, 480, 260, 0.52, night ? '#40507e' : '#6e92b8', night ? '#1c2850' : '#3a6482', 'rgba(220,240,255,.5)', 0.7);
    L(2, mg.svg + fog(u, 460, night ? '#7fa0ff' : '#fff', 0.3, 3, 2) + birds([[640, 250], [690, 236]], night ? 'rgba(10,20,40,.6)' : 'rgba(20,40,60,.7)'));
    s = '<path d="' + rpath(f, 1) + '" fill="' + lg(u, [[0, '#56402a'], [1, '#2c1d14']]) + '"/>';
    for (i = 0; i < band.length; i++) s += '<path d="' + rpath(hf(band[i][0], 14, 5 + i * 3), 1) + '" fill="' + lg(u, [[0, band[i][1]], [1, band[i][2]]]) + '"/>';
    s += '<path d="' + rpath(f, 1).replace(/ L1360 760 L-80 760Z$/, '') + '" fill="none" stroke="#7ee08a" stroke-width="5"/>';
    L(3, '<g>' + s + '</g><path d="M60 ' + n1(f(60)) + 'Q260 ' + n1(f(260) + 96) + ' 520 ' + n1(f(520)) + 'Z" fill="' + lg(u, [[0, '#53e0e8', 0.95], [1, '#0a5a78']]) + '"/><g class="a-wv"><path d="M40 ' + n1(f(60) + 6) + 'Q150 ' + n1(f(60) - 4) + ' 260 ' + n1(f(60) + 6) + 'T480 ' + n1(f(60) + 6) + '" fill="none" stroke="#e8ffff" stroke-opacity=".7" stroke-width="2.4"/></g>');
    L(3, pines(f, 540, 1300, 16, 5, 34, 70, '#0e3a28') + pines(f, 520, 1300, 40, 9, 60, 110, '#082a1c') + figure(1090, n1(f(1090) + 2), 0.7, '#05100a'));
    st = '';
    for (i = 0; i < 9; i++) { x = n1(760 + i * 44 + r() * 20); st += '<path d="M' + x + ' 586l' + n1(8 + r() * 6) + ' ' + n1(30 + r() * 46) + 'l' + n1(8 + r() * 6) + ' -' + n1(30 + r() * 46) + 'Z" fill="#07040a"/>'; }
    L(4, '<ellipse cx="960" cy="650" rx="200" ry="64" fill="#07040f" opacity=".95"/>' + glow(u, 960, 690, 260, '#ff7a2a', 0.5) + '<ellipse cx="960" cy="690" rx="150" ry="14" fill="#ffb060" opacity=".6"/>');
    for (i = 0; i < 6; i++) { x = n1(r() * 1280); L(4, '<path class="a-vein" d="M' + x + ' ' + n1(560 + r() * 100) + 'q' + n1(30 + r() * 30) + ' ' + n1(-10 - r() * 20) + ' ' + n1(60 + r() * 50) + ' ' + n1(6 + r() * 18) + '" fill="none" stroke="#ff9a4a" stroke-width="2.4" stroke-linecap="round"/>'); }
    L(4, glow(u, 640, 760, 760, '#ff4a1a', 0.5));
    return o;
  });

  /* ================= DET: cuc quang nam mau tren ho nuoc ================= */
  SC.weave = mk(function (p, u) {
    var o, m, f = hf(650, 26, 7), cols = [SQ, TQ, '#8a7cff', '#ff7ac8', KQ];
    o = sky(u, [[0, '#02040e'], [0.6, '#071a2c'], [1, '#0c3340']]) + milky(u, 640, 220, 1050, -22, 5);
    L(1, stars(120, 5, 400) + flare(240, 90, 20, '#fff', 1) + aurora(u, 40, 230, cols, 4, 0.95));
    m = mtn(u, 7, 540, 180, 0.52, '#0e2a3e', '#06121c', 'rgba(160,220,255,.32)', 0.72);
    L(2, m.svg + fog(u, 540, '#6fe8ff', 0.16, 3, 2));
    L(2, '<rect y="548" width="1280" height="190" fill="' + lg(u, [[0, '#0a2a38'], [1, '#02080f']]) + '"/>' + (function () { var s = '', k; for (k = 0; k < 5; k++) s += '<g class="a-aur" style="animation-duration:' + (12 + k * 3) + 's;animation-delay:-' + (k * 2) + 's"><ellipse cx="' + (260 + k * 190) + '" cy="' + (590 + k * 12) + '" rx="170" ry="16" fill="' + cols[k] + '" opacity=".22"/></g>'; return s; })());
    L(3, '<path d="' + rpath(f, 1) + '" fill="#030a12"/>' + pines(f, -20, 460, 17, 3, 44, 96, '#02070d') + pines(f, 860, 1300, 17, 9, 44, 96, '#02070d'));
    L(3, '<g transform="translate(980 ' + n1(f(980) + 6) + ')"><path d="M0 0L-18 34H18Z" fill="#1a0e08"/><path d="M0 4L-8 34H8Z" fill="#ffb060"/></g>' + glow(u, 980, n1(f(980) + 26), 90, '#ff9a4a', 0.55) + figure(1030, n1(f(1030) + 4), 0.6, '#02060a'));
    L(4, fog(u, 700, '#6fe8ff', 0.12, 8, 2));
    return o;
  });

  /* ================= HEM NUI: cac tang da nhin tu mep vach ================= */
  SC.rock = mk(function (p, u) {
    var o, r = R(4), cs = ['#9a5a3a', '#b8703f', '#7a422a', '#c88a52', '#5a3220', '#d49a62'], m1, m2, m3, hz = 452, i, x, y;
    o = sky(u, [[0, '#18284a'], [0.35, '#c4684c'], [0.7, '#ffb878'], [1, '#ffe2b0']]) + glow(u, 700, hz - 40, 760, '#ffd9a0', 0.75);
    /* mat troi thap giua khe nui, nhin doc theo hem nui */
    L(1, '<g class="a-rise">' + sun(u, 700, hz - 70, 38, '#fff6d8', '#ffc880') + '</g>' + rays(u, 700, hz - 70, 14, '#ffe2a8', 0.34, -2.9, -0.24, 900, 7));
    m1 = mtn(u, 33, hz + 6, 120, 0.5, '#d9926a', '#b0704c', 'rgba(255,230,190,.55)', 0);
    m2 = mtn(u, 41, hz + 40, 90, 0.52, '#b4705a', '#8a4c3c', 'rgba(255,214,170,.4)', 0);
    L(1, m1.svg + fog(u, hz - 10, '#ffd8a8', 0.5, 4, 3) + m2.svg + fog(u, hz + 24, '#ffc090', 0.4, 6, 2));
    /* dong song uon luon tu chan troi toi truoc mat, phan chieu anh mat troi */
    L(2, '<path d="M640 ' + (hz + 20) + 'C640 ' + (hz + 50) + ' 700 ' + (hz + 90) + ' 640 ' + (hz + 140) + 'C570 ' + (hz + 200) + ' 470 ' + (hz + 220) + ' 400 790L1000 790C940 730 900 690 840 ' + (hz + 130) + 'C790 ' + (hz + 80) + ' 760 ' + (hz + 50) + ' 700 ' + (hz + 20) + 'Z" fill="' + lg(u, [[0, '#ffe6b8'], [0.35, '#e8a888'], [0.7, '#6a8a9a'], [1, '#24384a']]) + '"/>' +
      '<path d="M690 ' + (hz + 30) + 'C700 ' + (hz + 90) + ' 660 ' + (hz + 150) + ' 640 ' + (hz + 230) + '" stroke="#fff3d0" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      (function () { var q = '', k; for (k = 0; k < 14; k++) q += '<ellipse class="tw" cx="' + n1(560 + r() * 220) + '" cy="' + n1(hz + 50 + r() * 200) + '" rx="' + n1(10 + r() * 22) + '" ry="1.6" fill="#fff6dc" style="animation-delay:-' + n1(r() * 4) + 's"/>'; return q; })());
    /* vach sang xuyen khe */
    L(2, '<path d="M760 0L600 ' + hz + 'H820Z" fill="' + lg(u, [[0, '#ffe6b0', 0.26], [1, '#ffe6b0', 0.02]]) + '"/>');
    /* vach da dang bac thang: moi lop tram tich la mot bac, co mat tren sang va mat dung toi */
    function wall(left, seed) {
      var q = R(seed), pts = [], k, d, bands = '', yy = 0, c, hi = '', lo = '', xa, xb, ya, yb, ex = left ? -400 : 1700, Y0 = -20, N, base;
      for (y = Y0; y <= 800; y += 46) {
        x = left ? 250 + 70 * Math.sin(y * 0.011 + seed) + q() * 50 - (y > 300 ? (y - 300) * 0.3 : 0) : 790 + 80 * Math.sin(y * 0.01 + seed) + q() * 56 + (y > 300 ? (y - 300) * 0.34 : 0);
        pts.push([n1(x), y]);
      }
      N = pts.length;
      d = 'M' + ex + ' ' + Y0;
      for (k = 0; k < N - 1; k++) { d += 'L' + pts[k][0] + ' ' + pts[k][1] + 'L' + pts[k][0] + ' ' + pts[k + 1][1]; }
      d += 'L' + ex + ' 800Z';
      for (k = 0; k < N - 1; k++) {
        xa = pts[k][0]; ya = pts[k][1]; yb = pts[k + 1][1]; xb = k < N - 2 ? pts[k + 1][0] : xa;
        hi += '<path d="M' + xa + ' ' + yb + 'L' + xb + ' ' + yb + '" stroke="rgba(255,226,170,.6)" stroke-width="3"/>';
        lo += '<path d="M' + xa + ' ' + ya + 'V' + yb + '" stroke="rgba(30,10,4,.55)" stroke-width="4"/>';
        if (q() < 0.5) lo += '<path d="M' + n1(xa + (left ? -1 : 1) * (30 + q() * 90)) + ' ' + ya + 'l' + n1((q() - 0.5) * 16) + ' ' + (yb - ya) + '" stroke="rgba(30,10,4,.35)" stroke-width="2" fill="none"/>';
      }
      while (yy < 800) { c = cs[Math.floor(q() * cs.length)]; k = 20 + q() * 40; bands += '<rect x="-400" y="' + n1(yy) + '" width="2200" height="' + n1(k) + '" fill="' + c + '" opacity="' + n1(0.85 + q() * 0.15) + '"/>'; yy += k; }
      return '<g clip-path="' + clip(u, '<path d="' + d + '"/>') + '">' + bands + '<rect x="-400" width="2200" height="800" fill="' + lg(u, left ? [[0, '#000', 0.5], [0.55, '#000', 0.3], [1, '#000', 0.04]] : [[0, '#000', 0.02], [0.45, '#000', 0.35], [1, '#000', 0.6]], 'x1="0" y1="0" x2="1" y2="0"') + '"/><rect x="-400" width="2200" height="800" fill="' + lg(u, [[0, '#000', 0], [1, '#000', 0.5]]) + '"/>' + hi + lo + '</g>';
    }
    L(2, wall(false, 5));
    L(3, wall(true, 3));
    /* tien canh: mom da phang, nguoi dung han tren do (khong con lo lung giua troi) */
    L(4, '<path d="M-60 900L-60 700L200 690L290 664L470 662L530 700L760 742L900 800L900 900Z" fill="' + lg(u, [[0, '#1a0e08'], [1, '#050302']]) + '"/><path d="M290 664L470 662" stroke="#ffc880" stroke-opacity=".6" stroke-width="3"/>' + figure(392, 662, 0.95, '#05030a') + fog(u, 700, '#ffc890', 0.22, 5, 2));
    return o;
  });

  /* ================= VONG TUAN HOAN NUOC: thac nuoc tren cao nguyen khong lo ================= */
  SC.cycle = mk(function (p, u) {
    var o, i, m1, f = hf(660, 28, 9), d, k, q = R(7), cols = ['#ff6a6a', '#ffb05a', '#ffe66a', '#6aff9a', '#6ad0ff', '#8a7cff'], s = '';
    o = sky(u, [[0, '#0a3a6e'], [0.5, '#4aa6cc'], [1, '#d8f0e6']]) + glow(u, 1160, 90, 760, '#fff0b8', 0.7);
    m1 = mtn(u, 4, 520, 230, 0.52, '#9ec4e4', '#5a8aa8', 'rgba(255,255,255,.5)', 0.74);
    L(1, '<g class="a-sun">' + sun(u, 1160, 90, 36, '#fff6d0', '#fff0b8') + '</g>' + rays(u, 1160, 90, 14, '#fff0b8', 0.42, 1.4, 2.95, 900, 2) + m1.svg + fog(u, 520, '#e8fbff', 0.5, 6, 3));
    L(2, cloud(u, 300, 150, 2, '#3d4f66', 0.8, 70, 0) + cloud(u, 520, 110, 1.6, '#2c3b52', 0.85, 85, 12) + cloud(u, 180, 130, 1.3, '#4a5d74', 0.75, 60, 22));
    d = 'M640 760L640 300';
    for (k = 640; k <= 1260; k += 30) d += 'L' + k + ' ' + n1(170 + q() * 26);
    d += 'L1260 760Z';
    s = '<path d="' + d + '" fill="' + lg(u, [[0, '#c09a74'], [0.4, '#7a5a44'], [1, '#2a1f1a']], 'x1="0" y1="0" x2="1" y2="0"') + '"/><g clip-path="' + clip(u, '<path d="' + d + '"/>') + '">';
    for (i = 0; i < 5; i++) s += '<rect x="620" y="' + n1(300 + i * 90 + q() * 20) + '" width="660" height="' + n1(3 + q() * 4) + '" fill="#000" opacity=".18"/>';
    for (i = 0; i < 7; i++) s += '<path d="M' + n1(650 + q() * 600) + ' 190l' + n1((q() - 0.5) * 14) + ' 500" stroke="#000" stroke-opacity=".28" stroke-width="' + n1(1 + q() * 3) + '"/>';
    s += '</g><path d="M640 ' + 180 + 'Q760 150 900 164T1260 170V200H640Z" fill="' + lg(u, [[0, '#6fb86a'], [1, '#2a6a3a']]) + '"/>';
    L(2, s + fall(u, 880, 168, 34, 560) + fall(u, 1040, 172, 14, 540) + fall(u, 760, 176, 10, 520));
    for (i = 0; i < cols.length; i++) L(2, '<path d="M520 700A' + (300 - i * 10) + ' ' + (300 - i * 10) + ' 0 0 1 ' + (1180) + ' 700" fill="none" stroke="' + cols[i] + '" stroke-width="10" stroke-opacity=".14"/>');
    L(3, cloud(u, 900, 700, 3.4, '#fff', 0.8, 60, 0) + cloud(u, 640, 690, 2.4, '#f2fbff', 0.7, 75, 20) + cloud(u, 1180, 700, 2.6, '#fff', 0.75, 70, 40));
    for (i = 0; i < 8; i++) L(3, '<path class="a-evap" d="M' + (90 + i * 70) + ' 660c-16-60 20-110 0-180s16-100 4-160" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-dasharray="6 16" stroke-linecap="round" style="animation-delay:-' + (i * 0.7) + 's"/>');
    L(4, '<path d="' + rpath(f, 1) + '" fill="' + lg(u, [[0, '#1f7a56'], [1, '#0a2e22']]) + '"/>' + pines(f, 0, 1300, 13, 6, 34, 70, '#08301f') + figure(210, n1(f(210) + 2), 0.8, '#03140c') + fog(u, 690, '#fff', 0.3, 4, 2));
    return o;
  });

  /* ================= LUOI LIEN KET: thien ha va cac chom sao ================= */
  SC.mesh = mk(function (p, u) {
    var o, r = R(33), pts = [], i, j, k, dx, dy, dd, e = '', nd = '', cx = 960, cy = 330, g = '', t, a, rd, h;
    o = sky(u, [[0, '#02050f'], [1, '#081a30']]) + milky(u, 400, 380, 800, -32, 8) + glow(u, cx, cy, 480, '#ffd9a0', 0.3);
    for (k = 0; k < 2; k++) for (i = 0; i < 46; i++) { t = i / 45; a = k * Math.PI + t * 4.4; rd = 30 + t * 340; g += '<ellipse cx="' + n1(Math.cos(a) * rd) + '" cy="' + n1(Math.sin(a) * rd * 0.44) + '" rx="' + n1(26 + t * 46) + '" ry="' + n1(14 + t * 24) + '" fill="' + rg(u, [[0, t < 0.5 ? '#ffe0b0' : '#a8c8ff', 0.5 - t * 0.28], [1, '#7aa8ff', 0]]) + '" transform="rotate(' + n1(a * 57.3) + ' ' + n1(Math.cos(a) * rd) + ' ' + n1(Math.sin(a) * rd * 0.44) + ')"/>'; for (j = 0; j < 4; j++) g += '<circle cx="' + n1(Math.cos(a + (r() - 0.5) * 0.4) * rd * (0.9 + r() * 0.2)) + '" cy="' + n1(Math.sin(a + (r() - 0.5) * 0.4) * rd * 0.44 * (0.9 + r() * 0.2)) + '" r="' + n1(0.6 + r() * 1.3) + '" fill="#fff" opacity="' + n1(0.5 + r() * 0.5) + '"/>'; }
    L(1, stars(110, 7, 700) + '<g transform="translate(' + cx + ' ' + cy + ') rotate(-22)">' + g + '</g>' + glow(u, cx, cy, 110, '#fff2d0', 0.95));
    for (i = 0; i < 34; i++) pts.push([n1(40 + r() * 760), n1(40 + r() * 520), r() < 0.2 ? 3.6 : 2]);
    for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) { dx = pts[i][0] - pts[j][0]; dy = pts[i][1] - pts[j][1]; dd = Math.sqrt(dx * dx + dy * dy); if (dd < 170) e += '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[j][0] + '" y2="' + pts[j][1] + '" stroke="#bfd8ff" stroke-opacity="' + n1(0.4 - dd / 500) + '" stroke-width="1"/>'; }
    for (i = 0; i < pts.length; i++) nd += '<circle class="a-pulse" cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + pts[i][2] + '" fill="#fff" style="animation-delay:-' + n1(r() * 4) + 's"/>';
    L(2, e + nd);
    h = mtn(u, 15, 700, 130, 0.52, '#07101a', '#02050a', 'rgba(160,200,255,.25)');
    L(3, h.svg + figure(300, n1(h.f(300) + 2), 0.8, '#010306'));
    L(4, fog(u, 716, '#8fb8ff', 0.12, 3, 2));
    return o;
  });

  /* ================= DOI: bao tren rung (cut = rung bi chat pha) ================= */
  SC.hill = mk(function (p, u) {
    var cut = p === 'cut', f = hf(450, 70, 12), f2 = hf(580, 40, 4), o, i, r = R(6), m1, x;
    o = sky(u, [[0, '#08121c'], [0.55, '#243e46'], [1, '#52726a']]) + glow(u, 700, 120, 600, '#9fe0d0', 0.2);
    L(1, cloud(u, 300, 110, 2.6, '#0d171f', 0.92, 70, 0) + cloud(u, 980, 80, 2.4, '#0a131a', 0.92, 85, 20) + cloud(u, 650, 190, 1.8, '#35505a', 0.6, 60, 30) + bolt(860, 90, 330, 7) + bolt(420, 100, 260, 13));
    L(1, '<rect class="a-flashbg" width="1280" height="720" fill="#cfe6ff"/>');
    m1 = mtn(u, 20, 480, 260, 0.52, '#3a5260', '#1f3a40', 'rgba(190,230,230,.3)', 0.8);
    L(1, m1.svg + fog(u, 470, '#a8c8c0', 0.4, 7, 3));
    L(2, ridge(u, f, '#2c5a40', '#12301f', 'rgba(190,240,200,.3)') + pines(f, 0, 1300, 13, 3, 32, 62, '#0e2c1c'));
    if (cut) {
      (function () {
        var d = 'M600 ' + n1(f(600) + 3), xx, yy, q = R(31);
        for (xx = 640; xx <= 940; xx += 40) d += 'L' + xx + ' ' + n1(f(xx) + 3 + q() * 6);
        for (yy = f(940) + 20; yy < 660; yy += 40) d += 'L' + n1(950 + q() * 36 - (yy - f(940)) * 0.08) + ' ' + n1(yy);
        for (xx = 940; xx >= 570; xx -= 46) d += 'L' + xx + ' ' + n1(660 - q() * 16);
        for (yy = 640; yy > f(600); yy -= 40) d += 'L' + n1(590 - q() * 30 + (660 - yy) * 0.06) + ' ' + n1(yy);
        L(2, '<path d="' + d + 'Z" fill="' + lg(u, [[0, '#a8743e'], [0.5, '#7a4e2a'], [1, '#3c2616']]) + '"/>');
      })();
      for (i = 0; i < 10; i++) { x = n1(620 + r() * 300); L(2, '<rect x="' + x + '" y="' + n1(f(700) + 28 + r() * 140) + '" width="9" height="6" rx="2" fill="#2a1a10"/>'); }
      for (i = 0; i < 8; i++) L(2, '<path class="a-ero" d="M' + n1(630 + i * 45) + ' ' + n1(f(700) + 40) + 'q' + n1(r() * 20 - 10) + ' 60 ' + n1(r() * 30 - 15) + ' ' + n1(130 + r() * 40) + '" fill="none" stroke="#b07a48" stroke-width="3.4" stroke-linecap="round" style="animation-delay:-' + n1(r() * 6) + 's"/>');
    }
    L(3, ridge(u, f2, '#16402a', '#081c12', 'rgba(190,240,200,.25)') + pines(f2, 0, 1300, 18, 9, 44, 90, '#07170f'));
    L(4, '<rect y="650" width="1280" height="90" fill="' + lg(u, cut ? [[0, '#8a6a3a'], [1, '#2e2210']] : [[0, '#1f6d86'], [1, '#08283a']]) + '"/><g class="a-wv"><path d="M-100 656Q-20 646 60 656T220 656T380 656T540 656T700 656T860 656T1020 656T1180 656T1340 656V760H-100Z" fill="' + (cut ? '#b08a50' : '#7ad6e8') + '" opacity=".28"/></g>' + fog(u, 640, '#a8c8c0', 0.34, 5, 2));
    return o;
  });

  /* ================= DONG VAT CHAT - NANG LUONG: song anh sang chay ve bien ================= */
  SC.flow = mk(function (p, u) {
    var o, i, k, t, L1 = [], R1 = [], x, y, w, m, f = hf(700, 22, 3), sx = 980, sy = 340, s = '', q = R(5);
    o = sky(u, [[0, '#0a1230'], [0.35, '#3a3a78'], [0.6, '#e88a58'], [0.78, '#ffd08a'], [1, '#ffe8b8']]) + glow(u, sx, sy, 800, '#ffb468', 0.7);
    m = mtn(u, 6, 500, 120, 0.52, '#7a6aa0', '#d88a6a', 'rgba(255,225,170,.7)', 0.8);
    L(1, '<g class="a-rise">' + sun(u, sx, sy, 56, '#fff4c8', '#ffb45e') + '</g>' + rays(u, sx, sy, 16, '#ffe2a8', 0.4, -2.95, -0.2, 1100, 3) + streak(u, sx, sy, 760, '#ffe6b0', 0.8) + m.svg + fog(u, 480, '#ffb078', 0.4, 4, 3));
    for (i = 0; i <= 30; i++) { t = i / 30; y = 500 + t * 260; x = 900 - 560 * t + 90 * Math.sin(t * 7) * (0.3 + t); w = 6 + 190 * t * t; L1.push([n1(x - w), n1(y)]); R1.push([n1(x + w), n1(y)]); }
    R1.reverse();
    s = '<path d="' + smooth(L1.concat(R1)) + 'Z" fill="' + lg(u, [[0, '#ffe2a8'], [0.4, '#d89a78'], [1, '#2a5a78']]) + '"/>';
    for (i = 0; i < 40; i++) { t = 0.05 + q() * 0.9; y = 500 + t * 260; x = 900 - 560 * t + 90 * Math.sin(t * 7) * (0.3 + t) + (q() - 0.5) * 140 * t * t; s += '<rect class="tw" x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(6 + t * 40) + '" height="' + n1(1.4 + t * 2) + '" fill="#fff" style="animation-delay:-' + n1(q() * 4) + 's"/>'; }
    L(2, '<path d="' + rpath(hf(590, 26, 8), 1) + '" fill="' + lg(u, [[0, '#3a4a5a'], [1, '#14202c']]) + '"/>' + s);
    L(3, '<path d="' + rpath(f, 1) + '" fill="#06101a"/><path d="M-80 760L-80 560Q200 600 330 700L430 760Z" fill="#050d16"/>' + pines(f, -20, 300, 16, 3, 40, 90, '#040a12') + pines(f, 1000, 1300, 16, 5, 40, 90, '#040a12') + figure(140, 650, 0.9, '#02060a') + birds([[300, 220], [350, 200], [260, 244]], 'rgba(40,20,30,.7)'));
    L(4, fog(u, 712, '#ffb078', 0.25, 6, 2));
    return o;
  });

  /* ================= O LUC GIAC: cot da bazan (Giant's Causeway) ================= */
  SC.hex = mk(function (p, u) {
    var o, r = R(9), j, x, y, rr, i, a, h, top = '', side = '', pts, hz = 505, c, fx = 0.5, k;
    o = sky(u, [[0, '#0c1a2e'], [0.4, '#3a4a6a'], [0.6, '#e8905a'], [0.7, '#ffd08a'], [0.701, '#14344e'], [1, '#071a2c']]) + glow(u, 860, hz, 700, '#ffb468', 0.6);
    L(1, '<g class="a-rise">' + sun(u, 860, hz - 8, 46, '#fff4c8', '#ffb45e') + '</g>' + streak(u, 860, hz - 8, 700, '#ffe6b0', 0.7) + cloud(u, 300, 250, 2.4, '#3a2a4a', 0.6, 80, 0) + cloud(u, 1000, 200, 2, '#5a3a4a', 0.55, 90, 20));
    L(1, '<g class="a-wv"><path d="M-100 ' + (hz + 14) + 'Q0 ' + (hz + 6) + ' 100 ' + (hz + 14) + 'T300 ' + (hz + 14) + 'T500 ' + (hz + 14) + 'T700 ' + (hz + 14) + 'T900 ' + (hz + 14) + 'T1100 ' + (hz + 14) + 'T1300 ' + (hz + 14) + 'V620H-100Z" fill="#ffd9a0" opacity=".18"/></g>');
    y = hz + 34; rr = 16;
    for (j = 0; j < 12; j++) {
      for (x = (j % 2 ? 0 : rr * 0.866) - 80; x < 1380; x += rr * 1.732) {
        h = rr * (0.4 + r() * 1.1); pts = []; for (i = 0; i < 6; i++) { a = Math.PI / 6 + i * Math.PI / 3; pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a) * fx]); }
        c = Math.floor(40 + r() * 36 + j * 2);
        side += '<path d="M' + n1(pts[0][0]) + ' ' + n1(pts[0][1]) + 'L' + n1(pts[1][0]) + ' ' + n1(pts[1][1]) + 'L' + n1(pts[2][0]) + ' ' + n1(pts[2][1]) + 'v' + n1(h) + 'L' + n1(pts[1][0]) + ' ' + n1(pts[1][1] + h) + 'L' + n1(pts[0][0]) + ' ' + n1(pts[0][1] + h) + 'Z" fill="rgb(' + (c - 22) + ',' + (c - 16) + ',' + (c - 8) + ')"/>';
        top += '<path d="M' + n1(pts[0][0]) + ' ' + n1(pts[0][1]) + pts.slice(1).map(function (q) { return 'L' + n1(q[0]) + ' ' + n1(q[1]); }).join('') + 'Z" fill="rgb(' + c + ',' + (c + 8) + ',' + (c + 18) + ')" stroke="rgba(255,200,150,.35)" stroke-width="' + n1(0.6 + j * 0.12) + '"/>';
        if (r() < 0.12) top += '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rr * 0.5) + '" ry="' + n1(rr * 0.2) + '" fill="#9fd0ff" opacity=".35"/>';
      }
      L(3, side + top); side = ''; top = '';
      y += rr * 1.5 * fx; rr *= 1.22;
    }
    L(4, fog(u, 600, '#ffc890', 0.2, 6, 2));
    return o;
  });

  SC.warming = mk(function (p, u) {
    var o, i, sx = 900, sy = 484, s = '';
    o = '<rect width="1280" height="486" fill="' + lg(u, [[0, '#14051f'], [0.35, '#6a1638'], [0.65, '#e4552a'], [1, '#ffbc5e']]) + '"/>';
    o += '<rect y="484" width="1280" height="236" fill="' + lg(u, [[0, '#2a7a98'], [0.3, '#0d4466'], [1, '#05182c']]) + '"/>';
    o += nebula(u, [[400, 130, 540, 140, '#ff4a7a', 0.3, -6], [1000, 200, 500, 120, '#ff9a4a', 0.24, 8]]);
    L(1, stars(40, 9, 190, '#ffd9c0') + '<g class="a-rise">' + sun(u, sx, sy, 92, '#fff0c0', '#ff7a3a') + '</g>');
    for (i = 0; i < 9; i++) s += '<rect x="' + (sx - 30 - i * 22) + '" y="' + (494 + i * 15) + '" width="' + (60 + i * 44) + '" height="3.4" fill="#ffd9a0" opacity="' + n1(0.65 - i * 0.06) + '"/>';
    L(1, s);
    L(2, cloud(u, 300, 210, 1.8, '#ff8a6a', 0.5, 70, 0) + cloud(u, 1040, 140, 1.3, '#ffa07a', 0.45, 85, 24) + cloud(u, 640, 300, 1.2, '#7a2040', 0.55, 60, 12));
    L(3, '<g class="a-wv"><path d="M-100 504Q-20 496 60 504T220 504T380 504T540 504T700 504T860 504T1020 504T1180 504T1340 504V760H-100Z" fill="#2a86a8" opacity=".35"/></g><g class="a-wv2"><path d="M-100 568Q-20 558 60 568T220 568T380 568T540 568T700 568T860 568T1020 568T1180 568T1340 568V760H-100Z" fill="#12607f" opacity=".5"/></g>');
    L(3, '<g class="melt"><path d="M640 560l50-84l60 14l44 66z" fill="#eaf7ff"/><path d="M640 560l44-34l44 34z" fill="#b9d8ea"/></g><g class="melt m2"><path d="M1040 580l56-96l70 18l34 78z" fill="#eaf7ff"/><path d="M1040 580l50-36l44 38z" fill="#b9d8ea"/></g><g class="melt m3"><path d="M800 640l36-50l46 10l30 40z" fill="#eaf7ff"/></g>');
    L(4, '<path d="M-60 760L-60 600Q40 560 120 620T300 640L360 760Z" fill="#12060c"/><path d="M-60 600Q40 560 120 620T300 640" fill="none" stroke="#ff7a3a" stroke-opacity=".55" stroke-width="2"/>' + fog(u, 690, '#ff8a4a', 0.22, 5, 2));
    /* nhiet ke ma thuat */
    L(4, '<rect x="1226" y="100" width="28" height="330" rx="14" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="1240" cy="446" r="30" fill="#ff5a4a"/>' + glow(u, 1240, 446, 80, '#ff5a4a', 0.5) + '<rect class="merc" x="1233" y="120" width="14" height="320" fill="#ff5a4a"/>' + (function () { var t = '', k; for (k = 0; k < 7; k++) t += '<line x1="1214" x2="1222" y1="' + (130 + k * 48) + '" y2="' + (130 + k * 48) + '" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>'; return t; })());
    return o;
  });

  SC.rain = mk(function (p, u) {
    var o, i, r = R(3), m, f = hf(650, 28, 4);
    o = sky(u, [[0, '#04070e'], [0.5, '#16222f'], [1, '#2a3e4e']]) + glow(u, 760, 140, 560, '#7aa8ff', 0.2);
    L(1, cloud(u, 220, 120, 2.6, '#0b121a', 0.95, 70, 0) + cloud(u, 760, 90, 3, '#080d14', 0.95, 90, 20) + cloud(u, 1120, 150, 2.2, '#101a24', 0.9, 80, 10) + cloud(u, 520, 230, 2.2, '#2a3c4c', 0.7, 60, 30) + bolt(780, 120, 380, 5) + bolt(300, 130, 300, 11) + bolt(1100, 150, 260, 17));
    L(1, '<rect class="a-flashbg" width="1280" height="720" fill="#d6e8ff"/>');
    m = mtn(u, 17, 560, 250, 0.52, '#2c4256', '#12202c', 'rgba(170,210,240,.4)', 0);
    L(2, m.svg + '<g>' + houses(5, 40, 700, 630, '#050a10') + '</g>' + fog(u, 560, '#9fc0d0', 0.34, 4, 3));
    L(2, fall(u, 760, 420, 20, 230) + fall(u, 960, 450, 14, 200));
    L(3, '<path d="' + rpath(f, 1) + '" fill="' + lg(u, [[0, '#17302a'], [1, '#07130f']]) + '"/>' + pines(f, 0, 1300, 15, 6, 36, 70, '#06120e'));
    L(4, '<rect y="670" width="1280" height="70" fill="' + lg(u, [[0, '#5a6a6a'], [1, '#202a2c']]) + '"/><g class="a-wv"><path d="M-100 676Q-20 664 60 676T220 676T380 676T540 676T700 676T860 676T1020 676T1180 676T1340 676V760H-100Z" fill="#a9b8b0" opacity=".35"/></g>' + fog(u, 660, '#c8dce4', 0.3, 7, 2));
    return o;
  });

  SC.drought = mk(function (p, u) {
    var o, i, r = R(6), s = '', x, y, k, cx, cy, m1, m2, f = hf(600, 24, 6);
    o = sky(u, [[0, '#3a1608'], [0.4, '#b4491e'], [0.72, '#f0a050'], [1, '#ffe0a8']]) + glow(u, 840, 230, 680, '#fff0c0', 0.7);
    L(1, '<g class="a-rise">' + sun(u, 840, 230, 62, '#ffffff', '#ffd9a0') + '</g>' + rays(u, 840, 230, 12, '#fff0c0', 0.3, 0.1, 3, 900, 4));
    m1 = mtn(u, 22, 470, 170, 0.5, '#d88a52', '#a8542c', 'rgba(255,230,180,.55)', 0);
    L(1, m1.svg + fog(u, 480, '#ffd9a0', 0.4, 3, 3));
    m2 = mtn(u, 27, 560, 150, 0.52, '#a8502c', '#6a2e1a', 'rgba(255,200,140,.4)', 0);
    L(2, m2.svg + butte(u, 930, 610, 120, 300, '#b4603a', '#6a2e1a') + butte(u, 1150, 610, 80, 210, '#a85a34', '#5a2816') + butte(u, 740, 610, 60, 140, '#c4703e', '#7a3a1e') + birds([[300, 190], [350, 170], [260, 210]], 'rgba(40,12,6,.8)'));
    L(3, '<path d="' + rpath(f, 1) + '" fill="' + lg(u, [[0, '#e8a860'], [1, '#8a4a28']]) + '"/><path d="' + rpath(hf(655, 16, 9), 1) + '" fill="' + lg(u, [[0, '#cc7a40'], [1, '#6a3418']]) + '"/>');
    s = '<g fill="none" stroke="#2a1208" stroke-linecap="round">';
    for (i = 0; i < 34; i++) { x = n1(r() * 1360 - 40); y = n1(670 + r() * 70); k = 20 + (y - 660) * 0.5; cx = x; cy = y; s += '<path d="M' + x + ' ' + y + 'l' + n1((r() - 0.5) * k * 2) + ' ' + n1(r() * k * 0.4) + 'l' + n1((r() - 0.5) * k * 2) + ' ' + n1(r() * k * 0.5) + 'l' + n1((r() - 0.5) * k * 2) + ' ' + n1(r() * k * 0.6) + '" stroke-width="' + n1(1.4 + (y - 660) / 30) + '" opacity=".7"/>'; }
    L(3, s + '</g>' + figure(600, 676, 0.9, '#120602') + '<g stroke="#1a0a04" stroke-width="5" fill="none" stroke-linecap="round"><path d="M180 700V610M180 640l-26-34M180 628l30-40M180 612l-14-26"/><path d="M420 720V650M420 674l22-26M420 664l-18-22"/></g>');
    for (i = 0; i < 3; i++) L(4, '<g class="a-dev" style="animation-duration:' + (26 + i * 9) + 's;animation-delay:-' + (i * 11) + 's"><path d="M0 0q40-12 80 0q-40 12-80 0M-8 -30q48-14 96 0q-48 14-96 0M-14 -62q56-16 112 0q-56 16-112 0" fill="none" stroke="#f0d0a0" stroke-opacity=".35" stroke-width="6" transform="translate(' + (260 + i * 330) + ' ' + (660 + i * 14) + ')"/></g>');
    L(4, fog(u, 700, '#ffd9a0', 0.26, 5, 2));
    return o;
  });

  SC.bloom = mk(function (p, u) {
    var o, i, k, r = R(8), s = '', f1 = hf(560, 40, 7), f2 = hf(620, 30, 3), f3 = hf(680, 24, 11), x, y, c, m, cols = ['#ff5ab4', '#ff8ad0', '#c46aff', '#ffd0ec', '#ff6a9a'];
    o = sky(u, [[0, '#050722'], [0.4, '#251a5a'], [0.68, '#8a3a7e'], [1, '#e8789a']]);
    o += nebula(u, [[640, 200, 780, 70, '#cfa8ff', 0.4, -24], [500, 260, 640, 120, '#6a7aff', 0.3, -24], [900, 140, 540, 60, '#ffd0ec', 0.26, -24]]) + moon(u, 960, 190, 66);
    L(1, stars(140, 6, 400, '#f0e6ff') + flare(200, 90, 20, '#fff', 1) + flare(520, 250, 14, '#ffe6ff', 2) + '<g class="a-shoot"><path d="M820 80l-110 55" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>');
    m = mtn(u, 41, 560, 190, 0.5, '#5a3a8a', '#2a1a4e', 'rgba(255,200,240,.45)', 0.8);
    L(1, m.svg + fog(u, 540, '#ff9ad0', 0.34, 4, 3));
    L(2, '<path d="' + rpath(f1, 1) + '" fill="' + lg(u, [[0, '#6a3a6e'], [1, '#2a1438']]) + '"/>');
    for (i = 0; i < 160; i++) { x = n1(r() * 1360 - 40); y = n1(f1(x) + 6 + r() * 54); c = cols[Math.floor(r() * 5)]; s += '<circle cx="' + x + '" cy="' + y + '" r="' + n1(1.5 + (y - 560) / 40) + '" fill="' + c + '" opacity=".85"/>'; }
    L(2, s);
    L(3, '<path d="' + rpath(f2, 1) + '" fill="' + lg(u, [[0, '#4a2658'], [1, '#1c0e2a']]) + '"/>');
    s = '';
    for (i = 0; i < 90; i++) { x = n1(r() * 1360 - 40); y = n1(f2(x) + 8 + r() * 70); c = cols[Math.floor(r() * 5)]; s += '<g transform="translate(' + x + ' ' + y + ') scale(' + n1(0.5 + (y - 620) / 90) + ')"><path d="M0 0V18" stroke="#2a5a3a" stroke-width="1.6"/><circle r="9" fill="' + glowFill(u, c) + '"/><circle r="4.4" fill="' + c + '"/><circle r="1.8" fill="#fff"/></g>'; }
    L(3, s);
    L(4, '<path d="' + rpath(f3, 1) + '" fill="' + lg(u, [[0, '#2a1438'], [1, '#0c0614']]) + '"/>');
    s = '';
    for (i = 0; i < 14; i++) {
      x = n1(40 + r() * 1200); y = n1(f3(x) + 30 + r() * 70); c = cols[i % 5];
      s += '<g transform="translate(' + x + ' ' + y + ')"><g class="a-sway"><path d="M0 0Q' + n1((r() - 0.5) * 30) + ' -50 0 -90" stroke="#1f5a38" stroke-width="3.4" fill="none"/><g transform="translate(0 -92)">' + '<circle r="46" fill="' + glowFill(u, c) + '"/>';
      for (k = 0; k < 6; k++) s += '<ellipse cx="0" cy="-15" rx="9" ry="17" fill="' + c + '" transform="rotate(' + (k * 60) + ')" opacity=".92"/>';
      s += '<circle r="5" fill="#fff0a0"/></g></g></g>';
    }
    L(4, s + fog(u, 700, '#ff8ac8', 0.16, 6, 2));
    return o;
  });
  function glowFill_unused() {}
  SC.jungle = mk(function (p, u) {
    var o, i, r = R(5), x, s = '', t, y, m;
    o = sky(u, [[0, '#e8f6a0'], [0.3, '#6cc88a'], [0.7, '#0f5a44'], [1, '#04251c']]);
    o += glow(u, 220, 40, 700, '#fff6b8', 0.7);
    L(1, rays(u, 200, -30, 22, '#fff3b0', 0.55, 0.3, 1.5, 1100, 5));
    m = mtn(u, 9, 520, 150, 0.52, '#2c8a70', '#0e4a3c', 'rgba(220,255,200,.3)');
    L(1, m.svg + fog(u, 470, '#d8ffd0', 0.5, 7, 3));
    /* den tho bac thang trong suong */
    L(1, fall(u, 1130, 250, 26, 330));
    for (i = 0; i < 9; i++) {
      x = n1(40 + i * 150 + (r() - 0.5) * 70); t = n1(34 + r() * 30); y = 760;
      s += '<g><path d="M' + (x - t * 1.7) + ' 760Q' + (x - t) + ' 640 ' + (x - t * 0.5) + ' 560L' + (x - t * 0.5) + ' -20H' + (x + t * 0.5) + 'L' + (x + t * 0.5) + ' 560Q' + (x + t) + ' 640 ' + (x + t * 1.7) + ' 760Z" fill="' + lg(u, [[0, '#0a2a20'], [1, '#04140f']], 'x1="0" y1="0" x2="1" y2="0"') + '"/></g>';
    }
    L(2, s);
    s = '';
    for (i = 0; i < 28; i++) { x = n1(r() * 1300); y = n1(r() * 120); s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n1(70 + r() * 90) + '" ry="' + n1(34 + r() * 40) + '" fill="' + (r() < 0.5 ? '#0b3a2a' : '#12503a') + '" opacity=".92"/>'; }
    L(3, s);
    s = '';
    for (i = 0; i < 20; i++) { x = n1(r() * 1300); t = n1(120 + r() * 300); s += '<g class="a-hang" style="animation-delay:-' + n1(r() * 5) + 's"><path d="M' + x + ' 0Q' + n1(x + (r() - 0.5) * 40) + ' ' + n1(t / 2) + ' ' + n1(x + (r() - 0.5) * 30) + ' ' + t + '" stroke="#0c4a30" stroke-width="' + n1(2 + r() * 3) + '" fill="none"/><circle cx="' + n1(x + (r() - 0.5) * 30) + '" cy="' + t + '" r="' + n1(3 + r() * 3) + '" fill="#79ffb0" opacity=".6"/></g>'; }
    L(3, s);
    s = '';
    for (i = 0; i < 12; i++) { x = n1(r() * 1300); s += '<g transform="translate(' + x + ' 740)"><g class="a-sway"><path d="M0 0Q-30 -90 -80 -130Q-30 -100 0 -10Q30 -110 90 -150Q30 -90 0 0Q10 -140 -10 -190Q30 -120 0 0Z" fill="#031a12"/></g></g>'; }
    L(4, s + fog(u, 690, '#b8ffd0', 0.18, 5, 2));
    return o;
  });

  SC.contour = mk(function (p, u) {
    var n = parseInt(p, 10) || 1, c = COL[(n - 1) % 5], c2 = COL[n % 5], o, r = R(n * 7 + 3), cx = 980, cy = 360, i, k, a, rr, pts, ph = [r() * 6, r() * 6, r() * 6], s = '', h;
    o = sky(u, [[0, '#04070f'], [1, '#0a1c2c']]);
    o += nebula(u, [[cx, cy, 600, 340, c, 0.3, -10], [260, 640, 440, 200, c2, 0.2, 6], [640, 100, 520, 140, '#6a4cff', 0.18, 0]]);
    L(1, stars(90, n + 3, 560) + flare(260, 100 + n * 6, 18, '#fff', 1) + grid(u, cx, cy, c));
    for (i = 1; i <= 16; i++) {
      pts = [];
      for (k = 0; k <= 48; k++) { a = k / 48 * PI2; rr = i * 21 * (1 + 0.14 * Math.sin(2 * a + ph[0] + i * 0.05) + 0.09 * Math.sin(3 * a + ph[1]) + 0.05 * Math.sin(5 * a + ph[2])); pts.push([n1(cx + rr * 1.35 * Math.cos(a)), n1(cy + rr * 0.95 * Math.sin(a))]); }
      s += '<path d="' + smooth(pts) + 'Z" fill="' + (i % 4 === 0 ? c : 'none') + '" fill-opacity=".05" stroke="' + c + '" stroke-opacity="' + n1(0.7 - i * 0.03) + '" stroke-width="' + (i % 4 ? 1.3 : 2.4) + '"/>';
    }
    L(2, s + '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="' + rg(u, [[0, '#fff'], [0.4, c, 0.9], [1, c, 0]]) + '"/>');
    L(2, '<g class="a-ring" style="animation-duration:6s"><ellipse cx="' + cx + '" cy="' + cy + '" rx="200" ry="140" fill="none" stroke="' + c + '" stroke-width="3"/></g><g class="a-ring" style="animation-duration:6s;animation-delay:-3s"><ellipse cx="' + cx + '" cy="' + cy + '" rx="200" ry="140" fill="none" stroke="' + c2 + '" stroke-width="2"/></g>');
    h = mtn(u, n * 5 + 1, 700, 130, 0.52, '#08121c', '#03070c', 'rgba(200,240,255,.28)');
    L(3, h.svg + figure(1100 - n * 20, n1(h.f(1100 - n * 20) + 2), 0.7, '#010305'));
    L(4, fog(u, 710, c, 0.14, n + 2, 2));
    return o;
  });


  /* ================= v4: CANH MOI - quiz (theo nhom cau), stage (ket qua), task (hanh dong) ================= */
  function turbine(x, y, s, col, dur) {
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + col + '"><path d="M-2.2 0L-1.2 -92L1.2 -92L2.2 0Z"/><g transform="translate(0 -92)"><circle r="46" fill="none"/>';
    o += '<g class="a-turb" style="animation-duration:' + (dur || 9) + 's"><circle r="46" fill="none"/>';
    o += '<path d="M-1.6 0L-0.6 -44L0.6 -44L1.6 0Z"/><path d="M-1.6 0L-0.6 -44L0.6 -44L1.6 0Z" transform="rotate(120)"/><path d="M-1.6 0L-0.6 -44L0.6 -44L1.6 0Z" transform="rotate(240)"/></g><circle r="3.4"/></g></g>';
    return o;
  }
  function shoot(x, y, len, dl, col) {
    return '<g class="a-shoot" style="animation-delay:-' + dl + 's"><path d="M' + x + ' ' + y + 'l' + len + ' ' + n1(len * 0.42) + '" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="#fff"/></g>';
  }
  SC.quiz = mk(function (p, u) {
    var n = parseInt(p, 10) || 1, g = n <= 3 ? 0 : n <= 6 ? 1 : n <= 8 ? 2 : 3, r = R(n * 13 + 5), c, pal, o, i, pts = [], s = '', m, m2, f, e;
    pal = [['#050a1c', '#0d2a4a', '#8fd0ff'], ['#0b0716', '#2f1a3e', '#e09a6a'], ['#041418', '#0c3a44', '#36d6d0'], ['#04140c', '#0c3a24', '#5fdc8e']][g];
    if (n === 8) pal = ['#120a1c', '#4a1f44', '#ff9ad0'];
    c = pal[2];
    o = sky(u, [[0, pal[0]], [0.62, pal[1]], [1, '#0b1a26']]);
    o += nebula(u, [[1000, 200, 560, 220, c, 0.24, -8], [200, 120, 420, 150, '#6a4cff', 0.16, 6], [640, 600, 700, 120, c, 0.1, 0]]);
    for (i = 0; i < 9; i++) pts.push([n1(780 + r() * 440), n1(70 + r() * 330)]);
    for (i = 0; i < 9; i++) {
      s += '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[(i + 1) % 9][0] + '" y2="' + pts[(i + 1) % 9][1] + '" stroke="' + c + '" stroke-opacity=".38" stroke-width="1.3"/>';
      if (i % 2) s += '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[(i + 4) % 9][0] + '" y2="' + pts[(i + 4) % 9][1] + '" stroke="' + c + '" stroke-opacity=".2" stroke-width="1"/>';
    }
    for (i = 0; i < 9; i++) s += '<circle class="tw" cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + n1(3 + r() * 3) + '" fill="#fff" style="animation-delay:-' + n1(r() * 4) + 's"/><circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="16" fill="' + glowFill(u, c) + '"/>';
    L(1, stars(110, n + 9, 520) + s + shoot(120 + n * 30, 60, 150, 1 + n % 4, '#fff') + shoot(700, 140, 120, 5 + n % 3, c));
    if (g === 0) L(1, aurora(u, 120, 130, [c, '#5fdc8e'], n, 0.8));
    if (g === 1 || g === 3) L(1, moon(u, 1140, 120, 32));
    m = mtn(u, n * 3 + 2, 650, 230, 0.5, g === 1 ? '#3a2438' : '#12283a', '#04080e', 'rgba(' + (g === 1 ? '255,190,140' : '170,230,255') + ',.4)', g === 0 ? 0.72 : 0);
    L(2, m.svg + fog(u, 640, c, 0.16, n, 2));
    m2 = mtn(u, n * 5 + 7, 705, 120, 0.5, '#0a1620', '#03070c', 'rgba(190,240,255,.2)');
    if (n === 7) {
      L(3, '<rect x="400" y="610" width="940" height="150" fill="' + lg(u, [[0, '#1c6f86', 0.9], [1, '#06222e']]) + '"/>');
      for (i = 0; i < 16; i++) L(3, '<path class="tw" d="M' + n1(460 + r() * 800) + ' ' + n1(625 + r() * 90) + 'h' + n1(30 + r() * 60) + '" stroke="#cfeeff" stroke-width="1.4" stroke-opacity=".5" style="animation-delay:-' + n1(r() * 4) + 's"/>');
      L(3, '<path d="M-60 520L420 520L500 760L-60 760Z" fill="' + lg(u, [[0, '#2a3844'], [1, '#0a1218']]) + '"/><path d="M-60 520H420" stroke="rgba(190,230,255,.5)" stroke-width="3"/>');
      for (i = 0; i < 6; i++) L(3, '<path class="dash" d="M' + (200 + i * 36) + ' 522V740" stroke="#cfeeff" stroke-opacity=".7" stroke-width="5" stroke-dasharray="18 12" fill="none"/>');
    } else if (n === 8) {
      L(3, butte(u, 980, 700, 150, 170, '#6a3a3a', '#26101a') + butte(u, 330, 720, 110, 110, '#583030', '#1c0c14'));
      for (i = 0; i < 46; i++) L(3, '<circle class="tw" cx="' + n1(r() * 1280) + '" cy="' + n1(690 + r() * 70) + '" r="' + n1(3 + r() * 4) + '" fill="' + (i % 3 ? '#ff9ad0' : '#ffd0ec') + '" style="animation-delay:-' + n1(r() * 4) + 's"/>');
    } else if (g === 1) {
      L(3, butte(u, 900, 690, 130, 150, '#5a3a40', '#1a0e14') + m2.svg);
    } else {
      L(3, m2.svg + pines(m2.f, -20, 1300, 14, n + 3, 40, 90, '#03080a'));
    }
    L(4, fog(u, 712, c, 0.16, n + 2, 2) + figure(180 + n * 90, 735, 0.8, '#010305'));
    return o;
  });

  SC.stage = mk(function (p, u) {
    var o, i, x, a, s = '', r = R(11), cols = ['#8fd0ff', '#f4dfa0', '#ff9ad0'];
    o = sky(u, [[0, '#06081c'], [0.5, '#1a1244'], [1, '#3a1f5c']]);
    o += nebula(u, [[640, 330, 700, 260, '#8a5cff', 0.3, 0], [300, 120, 420, 130, '#36d6d0', 0.16, 8], [1000, 140, 420, 130, '#ff7aa8', 0.16, -8]]);
    L(1, stars(120, 17, 420));
    for (i = 0; i < 3; i++) {
      x = 220 + i * 420;
      s += '<g class="a-beam" style="animation-duration:' + (7 + i * 2) + 's;animation-delay:-' + (i * 2.4) + 's;transform-origin:' + x + 'px -20px"><path d="M' + (x - 14) + ' -20L' + (x + 14) + ' -20L' + (x + 230) + ' 700L' + (x - 230) + ' 700Z" fill="' + lg(u, [[0, cols[i], 0.5], [1, cols[i], 0]]) + '"/></g>';
    }
    L(1, s);
    L(2, '<ellipse cx="640" cy="700" rx="760" ry="150" fill="' + rg(u, [[0, '#ffd9a0', 0.75], [0.5, '#c46aff', 0.28], [1, '#c46aff', 0]]) + '"/>' + '<ellipse cx="640" cy="690" rx="520" ry="46" fill="none" stroke="#f4dfa0" stroke-opacity=".5" stroke-width="2"/><ellipse class="a-ring" cx="640" cy="690" rx="300" ry="26" fill="none" stroke="#fff" stroke-width="2"/>');
    for (i = 0; i < 26; i++) L(3, flare(n1(r() * 1280), n1(60 + r() * 600), n1(8 + r() * 14), cols[i % 3], n1(r() * 4)));
    L(4, fog(u, 716, '#c9a6ff', 0.2, 4, 2));
    return o;
  });

  SC.task = mk(function (p, u) {
    var v = p || 'a', o, m1, m2, m3, i, r = R(v === 'a' ? 21 : 33), x, f;
    if (v === 'a') {
      o = sky(u, [[0, '#1a2f6b'], [0.35, '#6a6fb0'], [0.6, '#f09a7a'], [0.82, '#ffd59a'], [1, '#fff0c8']]);
      o += glow(u, 900, 400, 760, '#ffb070', 0.6);
      L(1, stars(40, 5, 200, '#e4eeff') + sun(u, 900, 400, 56, '#fff1c8', '#ffb060') + rays(u, 900, 400, 16, '#ffe2a8', 0.45, -3.0, -0.15, 1200, 6) + birds([[260, 180], [320, 160], [220, 210]], 'rgba(40,30,60,.7)'));
      m1 = mtn(u, 9, 520, 230, 0.55, '#8a7ab8', '#e8906a', 'rgba(255,230,180,.8)', 0.5);
      L(1, m1.svg + fog(u, 520, '#ffb888', 0.34, 2, 3));
      m2 = mtn(u, 14, 610, 170, 0.5, '#3f6a6a', '#1c3a40', 'rgba(255,215,160,.55)');
      L(2, m2.svg + turbine(300, n1(m2.f(300)), 0.8, '#e8eef2', 12) + turbine(520, n1(m2.f(520)), 0.65, '#e8eef2', 9) + turbine(1000, n1(m2.f(1000)), 0.9, '#f2f6f8', 11) + turbine(1170, n1(m2.f(1170)), 0.7, '#f2f6f8', 8));
      for (i = 0; i < 5; i++) { f = hf(640 + i * 24, 14 + i * 3, 40 + i); L(3, ridge(u, f, i % 2 ? '#2f7a4a' : '#3f8a4a', '#0e2a1a', 'rgba(255,230,160,' + n1(0.5 - i * 0.07) + ')')); }
      f = hf(690, 10, 77);
      L(3, '<path d="' + rpath(hf(704, 12, 91)) + '" fill="none" stroke="rgba(160,220,255,.5)" stroke-width="5"/>');
      L(4, ridge(u, hf(730, 8, 5), '#0f2418', '#04090a', 'rgba(255,214,150,.4)') + figure(1130, 722, 0.8, '#02050a') + fog(u, 716, '#ffd9a8', 0.26, 8, 2));
    } else {
      o = sky(u, [[0, '#0a0c2a'], [0.4, '#3a2a6a'], [0.65, '#d0607a'], [0.85, '#ff9a60'], [1, '#ffd08a']]);
      o += nebula(u, [[300, 120, 500, 140, '#7a5cff', 0.26, -6], [1000, 140, 460, 120, '#ff7aa8', 0.2, 6]]);
      L(1, stars(80, 4, 260, '#e4eeff') + moon(u, 1120, 300, 34));
      m1 = mtn(u, 6, 600, 230, 0.55, '#5a3a78', '#2a1a46', 'rgba(255,190,150,.6)');
      L(1, m1.svg + fog(u, 580, '#ff9a6a', 0.3, 3, 2));
      m2 = mtn(u, 19, 690, 140, 0.5, '#1a2840', '#080e18', 'rgba(255,200,150,.3)');
      L(2, m2.svg + pines(m2.f, -20, 640, 16, 5, 44, 96, '#050c10'));
      x = '';
      for (i = 0; i < 18; i++) { var bw = 28 + r() * 34, bh = 70 + r() * 150, bx = 660 + i * 34; x += '<rect x="' + bx + '" y="' + n1(700 - bh) + '" width="' + n1(bw) + '" height="' + n1(bh) + '" fill="#0b1020"/>'; for (var k = 0; k < 7; k++) if (r() < 0.55) x += '<rect class="a-win" x="' + n1(bx + 5 + (k % 3) * 9) + '" y="' + n1(700 - bh + 8 + Math.floor(k / 3) * 18 + (k % 3)) + '" width="5" height="8" fill="#ffd98a" style="animation-delay:-' + n1(r() * 4) + 's"/>'; }
      L(3, x + '<rect x="600" y="690" width="800" height="80" fill="#05080e"/>');
      L(3, turbine(180, 690, 0.7, '#cfd8e6', 11) + turbine(420, 700, 0.55, '#cfd8e6', 8));
      L(4, fog(u, 712, '#ffb890', 0.2, 6, 2) + figure(900, 740, 0.9, '#010305'));
    }
    return o;
  });


  /* loai hat (canvas) cho tung canh */
  FXC = {
    planet: { k: 'dust', n: 50, c: ['#cfe4ff', '#ffe2a8'] }, dawn: { k: 'mote', n: 60, c: ['#ffe2a0', '#ffc27a'] },
    strata: { k: 'mote', n: 50, c: ['#bfeaff', '#fff2c0'] }, weave: { k: 'mote', n: 40, c: ['#bfe8ff', '#ffe2a0'] },
    rock: { k: 'dust', n: 80, c: ['#ffd9a0', '#f0b878'] }, cycle: { k: 'rain', n: 40, c: ['#e0f4ff'] },
    mesh: { k: 'mote', n: 40, c: ['#bfd8ff', '#ffffff'] }, hill: { k: 'rain', n: 180, c: ['#cfe8ee'] },
    flow: { k: 'mote', n: 60, c: ['#ffe2a8', '#fff2d0'] }, hex: { k: 'dust', n: 50, c: ['#ffe2c0', '#ffffff'], fast: 1 },
    warming: { k: 'ember', n: 70, c: ['#ff9a4a', '#ffd06a', '#ff6a3a'] }, rain: { k: 'rain', n: 260, c: ['#dff0ff'], heavy: 1 },
    drought: { k: 'dust', n: 100, c: ['#f6d9a8', '#ffe6bc'], fast: 1 }, bloom: { k: 'petal', n: 46, c: ['#ff8ad0', '#ffd0ec', '#c46aff'] },
    jungle: { k: 'mote', n: 70, c: ['#fff3b0', '#d8ff9a'] }, quiz: { k: 'mote', n: 50, c: ['#fff', '#bfe8ff'] }, stage: { k: 'petal', n: 46, c: ['#f4dfa0', '#8fd0ff', '#ff9ad0', '#5fdc8e'] }, task: { k: 'mote', n: 60, c: ['#ffe2a0', '#fff3d0'] }, contour: { k: 'mote', n: 60, c: ['#fff'] }
  };
  w.SCENES = SC;
  w.SCENE_FX = FXC;
})(window, document);
