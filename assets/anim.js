/* anim.js - Bai 17 v4: tach tu tieu de, anh sang moi truong, thi sai chuot, no sang dung/sai, phao hoa ket qua.
   ES5 thuan. Nap SAU b17.js, TRUOC engine.js (boc FX.enter cua b17.js). */
(function (w, d) {
  var slides = [].slice.call(d.querySelectorAll('.slide')), st = d.getElementById('stage');
  function all(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function lite() { return d.body.className.indexOf('lite') >= 0; }

  /* ---------- tach tung tu cho h1/h2 (bo qua phan .grad vi chu gradient de vo) ---------- */
  function split(h) {
    var walker = [], i, n, tn = [], parts, frag, k, sp, idx = 0;
    (function walk(el) {
      var c = el.firstChild;
      while (c) {
        if (c.nodeType === 3) tn.push(c);
        else if (c.nodeType === 1 && (' ' + (c.className || '') + ' ').search(/ (grad|w) /) < 0 && c.tagName !== 'BR') walk(c);
        c = c.nextSibling;
      }
    })(h);
    for (i = 0; i < tn.length; i++) {
      parts = tn[i].nodeValue.split(/(\s+)/); frag = d.createDocumentFragment();
      for (k = 0; k < parts.length; k++) {
        if (!parts[k]) continue;
        if (/^\s+$/.test(parts[k])) { frag.appendChild(d.createTextNode(parts[k])); continue; }
        sp = d.createElement('span'); sp.className = 'w'; sp.style.setProperty('--i', idx++); sp.appendChild(d.createTextNode(parts[k])); frag.appendChild(sp);
      }
      tn[i].parentNode.replaceChild(frag, tn[i]);
    }
  }
  all('.slide h1, .slide h2').forEach(split);

  /* ---------- anh sang moi truong (3 vet sang troi) gan vao nen sau khi b17.js dung nen ---------- */
  function amb(s) {
    var b = s.__bg;
    if (!b || b.querySelector('.amb')) return;
    var a = d.createElement('div'), h = '<i></i><i></i><i></i><u class="shaft2"></u><u class="shaft2"></u><u class="shaft2"></u><u class="bank b1"></u><u class="bank b2"></u>', k, z;
    for (k = 0; k < 18; k++) { z = 4 + Math.round(Math.random() * 10); h += '<u class="bk" style="left:' + Math.round(Math.random() * 100) + '%;width:' + z + 'px;height:' + z + 'px;--t:' + (14 + Math.random() * 16).toFixed(1) + 's;--dl:-' + (Math.random() * 20).toFixed(1) + 's;--sx:' + Math.round((Math.random() - 0.5) * 160) + 'px"></u>'; }
    a.className = 'amb'; a.innerHTML = h;
    b.insertBefore(a, b.querySelector('.vg') || null);
  }

  /* ---------- tien canh co lay dong lay mau toi theo canh ---------- */
  var GRASS = { dawn: 1, strata: 1, rock: 1, hill: 1, flow: 1, drought: 1, bloom: 1, jungle: 1, task: 1, quiz: 1, rain: 1, contour: 1 };
  var NIGHT = { planet: 1, mesh: 1, weave: 1, quiz: 1, stage: 1, bloom: 1, rain: 1, cycle: 1, contour: 1 };
  function rr(a, b) { return a + Math.random() * (b - a); }
  function fg(s, nm) {
    var o = '', i, x, h, l, c, cols = ['rgba(2,7,10,.55)', 'rgba(2,6,8,.93)'], k, pass;
    if (!GRASS[nm] || s.__bg.querySelector('.fgs')) return;
    for (pass = 0; pass < 2; pass++) {
      c = cols[pass];
      for (i = 0; i < (pass ? 70 : 90); i++) {
        x = rr(-10, 1290); h = rr(pass ? 26 : 40, pass ? 78 : 100); l = rr(-26, 26);
        o += '<path class="bl" style="animation-delay:-' + rr(0, 4).toFixed(2) + 's;animation-duration:' + rr(3, 6).toFixed(1) + 's" fill="' + c + '" d="M' + x.toFixed(1) + ' 130Q' + (x + l * 0.4).toFixed(1) + ' ' + (130 - h * 0.6).toFixed(1) + ' ' + (x + l).toFixed(1) + ' ' + (130 - h).toFixed(1) + 'Q' + (x + l * 0.4 + 5).toFixed(1) + ' ' + (130 - h * 0.55).toFixed(1) + ' ' + (x + 6).toFixed(1) + ' 130Z"/>';
      }
    }
    for (k = 0; k < 3; k++) o += '<ellipse class="lf" style="animation-delay:-' + (k * 2.3) + 's" cx="' + (k === 0 ? 30 : k === 1 ? 1230 : 620) + '" cy="150" rx="' + (k === 2 ? 90 : 130) + '" ry="' + (k === 2 ? 36 : 62) + '" fill="rgba(2,8,10,.78)"/>';
    var v = d.createElement('div');
    v.innerHTML = '<svg class="fgs" viewBox="0 0 1280 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + o + '</svg>';
    s.__bg.appendChild(v.firstChild);
  }

  /* ---------- su kien ngau nhien: dan chim (ngay), sao bang (dem), con gio cuon la ---------- */
  var curS = null;
  function spawn(kind) {
    var s = curS, b = s && s.__bg, host, nm, e, i, h = '', cols = ['#7fd18a', '#e0a94a', '#5fdc8e', '#c98660'];
    if (!b || lite() || d.hidden) return;
    host = b.querySelector('.evl'); if (!host) { host = d.createElement('div'); host.className = 'evl'; b.insertBefore(host, b.querySelector('.vg') || null); }
    nm = (s.getAttribute('data-scene') || '').split(':')[0];
    e = d.createElement('div');
    if (kind === 'sky') {
      if (NIGHT[nm]) { e.className = 'ev-ss'; e.style.left = Math.round(rr(60, 760)) + 'px'; e.style.top = Math.round(rr(30, 240)) + 'px'; }
      else {
        e.className = 'ev-fl'; e.style.top = Math.round(rr(50, 230)) + 'px'; e.style.setProperty('--t', Math.round(rr(13, 19)) + 's');
        for (i = 0; i < 7; i++) h += '<svg style="position:absolute;left:' + Math.round(i * 22 + rr(-6, 6)) + 'px;top:' + Math.round(Math.abs(i - 3) * 9 + rr(0, 8)) + 'px" width="22" height="10" viewBox="0 0 22 10"><path class="a-bf" style="animation-delay:-' + rr(0, 0.5).toFixed(2) + 's" d="M0 8Q5 0 11 7Q17 0 22 8" fill="none" stroke="rgba(10,14,24,.7)" stroke-width="1.8" stroke-linecap="round"/></svg>';
        e.innerHTML = h;
      }
    } else {
      e.className = 'evl-g'; e.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%';
      for (i = 0; i < 16; i++) h += '<i class="ev-lf" style="--y:' + Math.round(rr(18, 92)) + '%;--s:' + Math.round(rr(9, 18)) + 'px;--c:' + (NIGHT[nm] ? '#9fd8ff' : cols[i % 4]) + ';--t:' + rr(5, 8).toFixed(1) + 's;--dl:' + rr(0, 2.2).toFixed(2) + 's"></i>';
      e.innerHTML = h;
    }
    host.appendChild(e);
    setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, kind === 'sky' && !NIGHT[nm] ? 20000 : 10000);
  }
  var evN = 0;
  setInterval(function () { evN++; spawn(evN % 3 === 0 ? 'gust' : 'sky'); }, 7000);
  setTimeout(function () { spawn('sky'); }, 2500);


  /* ---------- chi tiet rieng tung canh ---------- */
  var PK = {
    storm: { rain: 1, hill: 1, cycle: 1 }, ripple: { rain: 1, hill: 1 },
    heat: { warming: 1, drought: 1, rock: 1 },
    water: { warming: 1, strata: 1, cycle: 1, flow: 1 },
    wind: { rock: 1, drought: 1, hex: 1, flow: 1, dawn: 1, hill: 1 },
    lens: { dawn: 1, strata: 1, task: 1, flow: 1, rock: 1, warming: 1, drought: 1, jungle: 1 },
    spark: { planet: 1, mesh: 1, weave: 1, quiz: 1, stage: 1, contour: 1, bloom: 1 }
  };
  function has(k, nm, par) { return PK[k][nm] || (k === 'water' && nm === 'quiz' && par === '7') || (k === 'water' && nm === 'task' && par === 'a'); }
  function dtl(s, nm, par) {
    var b = s.__bg, h = '', i, e, y, st2 = '';
    if (!b || b.querySelector('.dtl')) return;
    if (has('heat', nm)) h += '<u class="heat" style="top:' + (nm === 'warming' ? 52 : 60) + '%"></u><u class="heat h2" style="top:' + (nm === 'warming' ? 62 : 70) + '%"></u>';
    if (has('water', nm, par)) for (i = 0; i < 46; i++) { y = 74 + Math.random() * 24; h += '<u class="glint" style="left:' + Math.round(rr(2, 96)) + '%;top:' + y.toFixed(1) + '%;width:' + Math.round(rr(26, 90)) + 'px;--t:' + rr(2, 5).toFixed(1) + 's;--dl:-' + rr(0, 5).toFixed(1) + 's"></u>'; }
    if (has('wind', nm)) for (i = 0; i < 12; i++) h += '<u class="wind" style="top:' + Math.round(rr(8, 90)) + '%;width:' + Math.round(rr(120, 320)) + 'px;--t:' + rr(2.2, 4.6).toFixed(1) + 's;--dl:-' + rr(0, 5).toFixed(1) + 's"></u>';
    if (has('lens', nm)) { h += '<div class="lensf">'; for (i = 0; i < 6; i++) { e = Math.round(rr(60, 190)); h += '<i style="left:' + Math.round(8 + i * 15 + rr(-4, 4)) + '%;top:' + Math.round(14 + i * 10 + rr(-4, 4)) + '%;width:' + e + 'px;height:' + e + 'px;animation-delay:-' + rr(0, 8).toFixed(1) + 's;animation-duration:' + rr(6, 12).toFixed(1) + 's"></i>'; } h += '</div>'; }
    e = d.createElement('div'); e.className = 'dtl'; e.innerHTML = h;
    b.insertBefore(e, b.querySelector('.vg') || null);
  }
  function bolt() {
    var x = rr(15, 85), p = 'M' + (x * 12.8).toFixed(0) + ' 0', cx = x * 12.8, cy = 0, i, br = '';
    for (i = 0; i < 9; i++) { cx += rr(-60, 60); cy += rr(35, 62); p += 'L' + cx.toFixed(0) + ' ' + cy.toFixed(0); if (i === 4) br = 'M' + cx.toFixed(0) + ' ' + cy.toFixed(0) + 'l' + Math.round(rr(-90, 90)) + ' ' + Math.round(rr(60, 110)); }
    return { x: x, svg: '<svg viewBox="0 0 1280 720" preserveAspectRatio="none"><path d="' + p + br + '" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"/><path d="' + p + '" fill="none" stroke="#9fc4ff" stroke-width="10" opacity=".4" stroke-linejoin="round"/></svg>' };
  }
  function dyn() {
    var s = curS, b = s && s.__bg, nm, par, c, e, i, t, bo;
    if (!b || lite() || d.hidden) return;
    c = b.querySelector('.dtl'); if (!c) return;
    nm = (s.getAttribute('data-scene') || '').split(':')[0];
    t = +new Date();
    if (has('ripple', nm)) for (i = 0; i < 3; i++) { e = d.createElement('u'); e.className = 'rpl'; e.style.left = Math.round(rr(3, 97)) + '%'; e.style.top = Math.round(rr(84, 97)) + '%'; c.appendChild(e); (function (q) { setTimeout(function () { if (q.parentNode) q.parentNode.removeChild(q); }, 1400); })(e); }
    if (has('spark', nm) && Math.random() < 0.55) { e = d.createElement('u'); e.className = 'sp4'; e.style.left = Math.round(rr(3, 97)) + '%'; e.style.top = Math.round(rr(4, 70)) + '%'; c.appendChild(e); (function (q) { setTimeout(function () { if (q.parentNode) q.parentNode.removeChild(q); }, 1900); })(e); }
    if (has('storm', nm) && t > (s.__nl || 0)) {
      s.__nl = t + rr(5500, 12000); bo = bolt(); e = d.createElement('div'); e.className = 'lit'; e.style.setProperty('--lx', bo.x + '%'); e.innerHTML = bo.svg; c.appendChild(e);
      setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1100);
    }
  }
  setInterval(dyn, 450);
  w.B17D = { bolt: function () { var s = curS; if (s) s.__nl = 0; } };

  /* ---------- thi sai theo chuot (chi may co chuot, tat khi che do nhe) ---------- */
  var raf = 0, px = 0, py = 0;
  d.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    px = e.clientX / w.innerWidth * 2 - 1; py = e.clientY / w.innerHeight * 2 - 1;
    if (raf) return;
    raf = w.requestAnimationFrame(function () { raf = 0; if (lite()) return; d.body.style.setProperty('--mx', px.toFixed(3)); d.body.style.setProperty('--my', py.toFixed(3)); });
  }, false);

  /* ---------- toa do trong stage (1280x720) ---------- */
  function pos(x, y) {
    var r = st.getBoundingClientRect(), sc = r.width / 1280;
    return [(x - r.left) / sc, (y - r.top) / sc];
  }
  function burst(x, y, cols) {
    var p = pos(x, y), i, e, a, v, n = 16;
    for (i = 0; i < n; i++) {
      e = d.createElement('i'); e.className = 'spk'; a = Math.PI * 2 * i / n + Math.random() * 0.4; v = 50 + Math.random() * 80;
      e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.style.background = cols[i % cols.length];
      e.style.setProperty('--dx', Math.round(Math.cos(a) * v) + 'px'); e.style.setProperty('--dy', Math.round(Math.sin(a) * v) + 'px');
      st.appendChild(e);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 950); })(e);
    }
  }
  function confetti(n) {
    var i, e, c = ['#f4dfa0', '#8fd0ff', '#ff9ad0', '#5fdc8e', '#36d6d0'];
    for (i = 0; i < n; i++) {
      e = d.createElement('i'); e.className = 'cf'; e.style.left = Math.round(Math.random() * 1280) + 'px'; e.style.background = c[i % 5];
      e.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 240) + 'px'); e.style.setProperty('--rot', Math.round(360 + Math.random() * 720) + 'deg');
      e.style.setProperty('--t', (2.6 + Math.random() * 2).toFixed(1) + 's'); e.style.setProperty('--dl', (Math.random() * 1.2).toFixed(2) + 's');
      st.appendChild(e);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 6200); })(e);
    }
  }
  /* dap an dung -> no sang xanh; dung het ca cau dung/sai cung vay (chay sau handler cua b17.js) */
  all('.opt,.stmt button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      if (lite()) return;
      var host = b.className.indexOf('opt') >= 0 ? b : b.parentNode.parentNode, r;
      if (host.className.indexOf(' ok') >= 0) { r = b.getBoundingClientRect(); burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, ['#5fdc8e', '#f4dfa0', '#bfffd8']); }
    }, false);
  });

  /* ---------- diem so dem tu 0 + phao hoa khi >= 9/10 ---------- */
  function resultIntro(s) {
    var n = d.getElementById('scN'), m, tot, k = 0, t;
    if (!n) return;
    m = /^(\d+)/.exec(n.textContent || ''); tot = m ? +m[1] : 0;
    if (tot <= 0) return;
    (function tick() { k++; n.innerHTML = Math.min(tot, k) + '<small>/10</small>'; if (k < tot) t = setTimeout(tick, 110); })();
    if (tot >= 9 && !lite()) setTimeout(function () { confetti(60); }, 500);
  }

  /* ---------- thong bao che do nhe (de biet vi sao nen dung yen) ---------- */
  function toast(t) {
    var e = d.createElement('div'); e.className = 'toast'; e.innerHTML = t; st.appendChild(e);
    setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 3300);
  }
  d.addEventListener('keydown', function (e) { if (e.keyCode === 76) setTimeout(function () { toast(lite() ? 'Chế độ nhẹ: BẬT (tắt hiệu ứng nền)' : 'Chế độ nhẹ: TẮT (đủ hiệu ứng)'); }, 20); }, false);
  setTimeout(function () { if (lite()) toast('Đang ở chế độ nhẹ · bấm L để bật hiệu ứng nền'); }, 700);

  /* ---------- boc FX.enter ---------- */
  var FX0 = w.FX && w.FX.enter;
  if (FX0) w.FX.enter = function (s) {
    FX0.apply(w.FX, arguments);
    curS = s;
    amb(s); dtl(s, (s.getAttribute('data-scene') || '').split(':')[0], (s.getAttribute('data-scene') || '').split(':')[1]); fg(s, (s.getAttribute('data-scene') || '').split(':')[0]);
    if (s.className.indexOf('res') >= 0) resultIntro(s);
  };
})(window, document);
