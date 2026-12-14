/* b17.js - gan nen theo slide, hieu ung bam, tuong tac rieng cua Bai 17. ES5 thuan.
   Nap SAU scenes.js, TRUOC engine.js (engine goi FX.enter / FX.step). */
(function (w, d) {
  var uid = 0, last = null, slides = [].slice.call(d.querySelectorAll('.slide'));
  function all(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function stop(e) { e.stopPropagation(); }

  /* ---------- nen SVG nhieu lop + hat canvas: chi gan cho slide dang chieu + slide vua roi ---------- */
  var ACC = { planet: '#8fc0ff', dawn: '#ffd09a', strata: '#cfeeff', weave: '#9ffcff', rock: '#ff9ae0', cycle: '#e8fbff', mesh: '#8fd0ff', hill: '#9fd0c0', flow: '#ffd9a0', hex: '#6fe8ff', warming: '#ff8a4a', rain: '#a8c8ff', drought: '#ffd9a0', bloom: '#ff9ad0', jungle: '#fff3b0', quiz: '#8fd0ff', stage: '#f4dfa0', task: '#ffd9a0' };
  var CC = ['#8fd0ff', '#36d6d0', '#5fdc8e', '#e0a94a', '#c98660'];
  function mount(s) {
    var a, p, f, b, acc, k;
    if (s.__bg || !w.SCENES) return;
    a = s.getAttribute('data-scene'); if (!a) return;
    p = a.split(':'); f = w.SCENES[p[0]]; if (!f) return;
    b = d.createElement('div'); b.className = 'bg';
    try { b.innerHTML = '<div class="cam">' + f(p[1] || '', 'u' + (++uid) + '-') + '</div><canvas class="fxc" width="1600" height="900"></canvas><div class="vg"></div><div class="gr"></div><div class="bloom"></div><div class="sweep"></div>'; } catch (e) { return; }
    acc = p[0] === 'contour' ? CC[((parseInt(p[1], 10) || 1) - 1) % 5] : ACC[p[0]] || '#ffd9a0';
    if (p[0] === 'planet' && p[1] === 'end') acc = '#ffb070';
    if (p[0] === 'quiz') { k = parseInt(p[1], 10) || 1; acc = k === 8 ? '#ff9ad0' : k <= 3 ? '#8fd0ff' : k <= 6 ? '#e09a6a' : k === 7 ? '#36d6d0' : '#5fdc8e'; }
    b.style.setProperty('--acc', acc);
    s.insertBefore(b, s.firstChild); s.__bg = b;
    initFx(s, b, p);
  }
  function unmount(s) { if (s.__bg) { s.removeChild(s.__bg); s.__bg = null; s.__fx = null; } }

  /* ---------- he thong hat (canvas): bui, dom dom, tro bay, mua, canh hoa ---------- */
  var PS = { cur: null, run: 0, t: 0, spr: {} };
  function rgba(h, a) { var n = parseInt(h.charAt(0) === '#' ? h.slice(1) : h, 16); if (h.length === 4) { n = parseInt(h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2) + h.charAt(3) + h.charAt(3), 16); } return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function sprite(c) {
    var k, x, g;
    if (PS.spr[c]) return PS.spr[c];
    k = d.createElement('canvas'); k.width = k.height = 48; x = k.getContext('2d');
    g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, rgba(c, 0.95)); g.addColorStop(0.5, rgba(c, 0.26)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, 48, 48);
    return (PS.spr[c] = k);
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function spawn(k, cfg, first) {
    var c = cfg.c[Math.floor(Math.random() * cfg.c.length)], x = rnd(-20, 1300), y = first ? rnd(0, 720) : 740 + rnd(0, 40), P = { k: k, c: c, x: x, y: first ? y : y, ph: rnd(0, 6.28), a: rnd(0.5, 1) };
    if (k === 'ember') { P.s = rnd(2.5, 7); P.vx = rnd(-10, 14); P.vy = -rnd(24, 80); }
    else if (k === 'spore') { P.y = rnd(60, 720); P.s = rnd(4, 11); P.vx = rnd(-9, 9); P.vy = rnd(-9, 6); }
    else if (k === 'mote') { P.s = rnd(2.2, 6); P.vx = rnd(-4, 6); P.vy = -rnd(4, 18); }
    else if (k === 'dust') { P.y = rnd(40, 720); P.s = rnd(1.8, 5); P.vx = cfg.fast ? rnd(110, 330) : rnd(12, 48); P.vy = rnd(-8, 6); if (!first) P.x = -30; }
    else if (k === 'rain') { P.x = rnd(-100, 1400); P.y = first ? rnd(0, 720) : -40; P.vy = rnd(780, 1100) * (cfg.heavy ? 1.15 : 1); P.vx = -P.vy * 0.17; P.s = rnd(14, 34) * (cfg.heavy ? 1.2 : 1); P.a = rnd(0.25, 0.55); }
    else if (k === 'petal') { P.y = first ? rnd(0, 720) : -20; P.x = rnd(0, 1300); P.s = rnd(4, 8); P.vy = rnd(22, 56); P.vx = rnd(-12, 18); P.r = rnd(0, 6.28); P.vr = rnd(-1.6, 1.6); }
    return P;
  }
  function initFx(s, b, p) {
    var cfg = w.SCENE_FX && w.SCENE_FX[p[0]], cv = b.querySelector('.fxc'), f, i, n;
    if (!cfg || !cv || !cv.getContext) return;
    if (p[0] === 'contour') cfg = { k: cfg.k, n: cfg.n, c: [CC[((parseInt(p[1], 10) || 1) - 1) % 5], '#ffffff'] };
    if (p[0] === 'quiz') { i = parseInt(p[1], 10) || 1; cfg = i === 8 ? { k: 'petal', n: 30, c: ['#ff8ad0', '#ffd0ec'] } : i >= 9 ? { k: 'spore', n: 40, c: ['#d8ff9a', '#fff3b0'] } : cfg; }
    if (p[0] === 'planet' && p[1] === 'end') cfg = { k: 'dust', n: 60, c: ['#ffd0a0', '#ffe2a8'] };
    f = { cv: cv, ctx: cv.getContext('2d'), cfg: cfg, list: [] };
    n = cfg.n; for (i = 0; i < n; i++) f.list.push(spawn(cfg.k, cfg, true));
    s.__fx = f;
  }
  function fxLoop(t) {
    var f = PS.cur, dt, ctx, i, P, L, k, al, sp, sc = 1.25;
    PS.run = w.requestAnimationFrame(fxLoop);
    if (!f || d.hidden || d.body.className.indexOf('lite') >= 0) { PS.t = t; return; }
    dt = Math.min(0.05, (t - PS.t) / 1000 || 0.016); PS.t = t;
    ctx = f.ctx; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1600, 900); ctx.setTransform(sc, 0, 0, sc, 0, 0);
    L = f.list; k = f.cfg.k;
    ctx.globalCompositeOperation = (k === 'rain') ? 'source-over' : 'lighter';
    for (i = 0; i < L.length; i++) {
      P = L[i]; P.ph += dt * 2;
      if (k === 'rain') {
        P.x += P.vx * dt; P.y += P.vy * dt;
        ctx.strokeStyle = rgba(P.c, P.a); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(P.x - P.vx / P.vy * P.s, P.y - P.s); ctx.stroke();
        if (P.y > 740) L[i] = spawn(k, f.cfg, false);
        continue;
      }
      if (k === 'petal') {
        P.x += (P.vx + Math.sin(P.ph) * 26) * dt; P.y += P.vy * dt; P.r += P.vr * dt;
        ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = rgba(P.c, 0.8);
        ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(P.r); ctx.scale(1, 0.5 + 0.5 * Math.sin(P.ph * 1.3)); ctx.beginPath(); ctx.ellipse(0, 0, P.s, P.s * 0.55, 0, 0, 6.283); ctx.fill(); ctx.restore();
        if (P.y > 750 || P.x > 1340) L[i] = spawn(k, f.cfg, false);
        continue;
      }
      if (k === 'ember') { P.x += (P.vx + Math.sin(P.ph) * 16) * dt; P.y += P.vy * dt; al = P.a * (0.55 + 0.45 * Math.sin(P.ph * 3)); if (P.y < -20) L[i] = spawn(k, f.cfg, false); }
      else if (k === 'spore') { P.vx += rnd(-12, 12) * dt; P.vy += rnd(-12, 12) * dt; P.vx *= 0.99; P.vy *= 0.99; P.x += P.vx * dt; P.y += P.vy * dt; al = P.a * (0.35 + 0.65 * Math.abs(Math.sin(P.ph * 0.6))); if (P.x < -30) P.x = 1310; else if (P.x > 1310) P.x = -30; if (P.y < 20) P.y = 700; else if (P.y > 740) P.y = 30; }
      else if (k === 'mote') { P.x += (P.vx + Math.sin(P.ph) * 8) * dt; P.y += P.vy * dt; al = P.a * (0.2 + 0.8 * Math.abs(Math.sin(P.ph * 0.8))); if (P.y < -20) { P.y = 740; P.x = rnd(-20, 1300); } }
      else { P.x += P.vx * dt; P.y += (P.vy + Math.sin(P.ph) * 6) * dt; al = P.a * (f.cfg.fast ? 0.5 : 0.35 + 0.35 * Math.abs(Math.sin(P.ph * 0.7))); if (P.x > 1320) { P.x = -30; P.y = rnd(40, 720); } }
      sp = sprite(P.c); ctx.globalAlpha = al > 1 ? 1 : al; ctx.drawImage(sp, P.x - P.s * 2, P.y - P.s * 2, P.s * 4, P.s * 4);
    }
    ctx.globalAlpha = 1;
  }
  function fxSwitch(s) { PS.cur = s.__fx || null; if (!PS.run) PS.run = w.requestAnimationFrame(fxLoop); }

  /* ---------- FX: engine goi khi vao slide / khi bam hien 1 khoi ---------- */
  var FX = w.FX = {
    enter: function (s) {
      var k, v;
      all('video').forEach(function (x) { try { x.pause(); } catch (e) {} });
      mount(s); fxSwitch(s);
      for (k = 0; k < slides.length; k++) if (slides[k] !== s && slides[k] !== last) unmount(slides[k]);
      last = s;
      clearTimeout(FX.t); FX.t = setTimeout(function () { for (var m = 0; m < slides.length; m++) if (slides[m] !== last) unmount(slides[m]); }, 1700);
      v = s.querySelector('.cnt'); if (v) count(v);
      if (s.getAttribute('data-finale')) leaves(s);
    },
    step: function (el) {
      var st = d.getElementById('stage'), sr, er, sc, rp;
      if (d.body.className.indexOf('lite') >= 0 || !st) return;
      sr = st.getBoundingClientRect(); er = el.getBoundingClientRect(); sc = sr.width / 1280;
      rp = d.createElement('div'); rp.className = 'ripple';
      rp.style.left = ((er.left + er.width / 2 - sr.left) / sc) + 'px'; rp.style.top = ((er.top + er.height / 2 - sr.top) / sc) + 'px';
      st.appendChild(rp); setTimeout(function () { if (rp.parentNode) rp.parentNode.removeChild(rp); }, 900);
    }
  };
  function count(el) {
    var to = +el.getAttribute('data-to'), t0 = +new Date(), dur = 1200;
    (function tick() { var p = Math.min(1, (+new Date() - t0) / dur); el.innerHTML = Math.round(to * p); if (p < 1) setTimeout(tick, 33); })();
  }
  function leaves(s) {
    var i, e, h = '', c = ['#5fdc8e', '#e0a94a', '#36d6d0', '#8fd0ff'];
    if (s.querySelector('.lv')) return;
    for (i = 0; i < 22; i++) h += '<i class="lv" style="left:' + Math.round(Math.random() * 100) + '%;background:' + c[i % 4] + ';animation-delay:' + (Math.random() * 5).toFixed(2) + 's;animation-duration:' + (6 + Math.random() * 5).toFixed(1) + 's"></i>';
    e = d.createElement('div'); e.className = 'lvs'; e.innerHTML = h; s.appendChild(e);
  }

  /* ---------- an goi y xoay ngang tren dien thoai doc ---------- */
  var rot = d.getElementById('rot');
  if (rot) rot.addEventListener('click', function (e) { e.stopPropagation(); rot.style.display = 'none'; rot.className += ' off'; }, false);

  /* ---------- chan click lan sang slide ---------- */
  all('.opt,.stmt button,.sph,.er,.flip,.btn,video,.qd').forEach(function (el) {
    el.addEventListener('click', stop, false);
    /* chi chan Space/Enter (nut tu bam); mui ten van chuyen slide, rieng video giu phim tua */
    el.addEventListener('keydown', function (e) { if (el.tagName === 'VIDEO' || e.keyCode === 13 || e.keyCode === 32) e.stopPropagation(); }, false);
  });

  /* ---------- 5 quyen ---------- */
  var sb = all('.sph'), er = all('.er');
  function pick(i) {
    var b = sb[i], n = d.getElementById('sphName'), k;
    for (k = 0; k < sb.length; k++) { sb[k].className = 'sph' + (k === i ? ' on' : ''); er[k].setAttribute('class', 'er' + (k === i ? ' on' : '')); }
    n.innerHTML = b.getAttribute('data-n'); n.style.color = b.getAttribute('data-c');
    d.getElementById('sphDesc').innerHTML = b.getAttribute('data-d') + '<br><b>Biểu hiện:</b> ' + b.getAttribute('data-b');
  }
  sb.forEach(function (b, i) { b.onclick = function () { pick(i); }; });
  er.forEach(function (e, i) { e.onclick = function () { pick(i); }; });

  /* ---------- the lat ---------- */
  all('.flip').forEach(function (c) {
    c.onclick = function () { c.className += c.className.indexOf(' open') < 0 ? ' open' : ''; };
  });

  /* ---------- dong ho 5 phut ---------- */
  var tm = d.getElementById('tm'), tmI = 0, tmS = 300;
  function draw() { if (tm) tm.innerHTML = '0' + Math.floor(tmS / 60) + ':' + (tmS % 60 < 10 ? '0' : '') + (tmS % 60); }
  if (tm) {
    d.getElementById('tmGo').onclick = function () { clearInterval(tmI); tm.className = 'timer'; tmI = setInterval(function () { if (--tmS <= 0) { tmS = 0; clearInterval(tmI); tm.className = 'timer end'; } draw(); }, 1000); };
    d.getElementById('tmReset').onclick = function () { clearInterval(tmI); tmS = 300; tm.className = 'timer'; draw(); };
  }

  /* ---------- trac nghiem + diem ---------- */
  var res = [], i, msg = ['Cùng ôn lại nhé!', 'Cùng ôn lại nhé!', 'Khá ổn, cố lên!', 'Bạn làm rất tốt!', 'Xuất sắc!'];
  for (i = 0; i < 10; i++) res.push(null);
  function score() {
    var tot = 0, done = 0, k, dots = all('.qd'), n = d.getElementById('scN');
    for (k = 0; k < 10; k++) if (res[k] !== null) { done++; tot += res[k]; }
    for (k = 0; k < dots.length; k++) { var q = +dots[k].getAttribute('data-q'); dots[k].className = 'qd' + (dots[k].className.indexOf('cur') >= 0 ? ' cur' : '') + (res[q] === 1 ? ' ok' : res[q] === 0 ? ' bad' : ''); }
    if (!n) return;
    n.innerHTML = tot + '<small>/10</small>';
    d.getElementById('scRing').style.strokeDashoffset = 314 - 314 * tot / 10;
    d.getElementById('scMsg').innerHTML = done === 0 ? 'Làm các câu trắc nghiệm để xem điểm' : done < 10 ? 'Còn ' + (10 - done) + ' câu chưa làm' : (tot >= 9 ? msg[4] : tot >= 7 ? msg[3] : tot >= 5 ? msg[2] : msg[0]);
    d.getElementById('scDetail').innerHTML = 'Đã làm ' + done + '/10 câu · đúng ' + tot + ' câu';
  }
  all('.qmc').forEach(function (s) {
    var n = +s.getAttribute('data-n'), a = +s.getAttribute('data-a'), os = s.querySelectorAll('.opt');
    [].forEach.call(os, function (b, j) { b.onclick = function () {
      if (s.getAttribute('data-done')) return; s.setAttribute('data-done', 1);
      os[a].className += ' ok'; if (j !== a) b.className += ' bad';
      res[n - 1] = j === a ? 1 : 0; s.querySelector('.explain').className += ' show'; score();
    }; });
  });
  all('.qtf').forEach(function (s) {
    var n = +s.getAttribute('data-n'), sts = s.querySelectorAll('.stmt'), right = 0, got = 0;
    [].forEach.call(sts, function (st) { [].forEach.call(st.querySelectorAll('button'), function (b) { b.onclick = function () {
      if (st.getAttribute('data-done')) return; st.setAttribute('data-done', 1); b.className += ' pick';
      var ok = +b.getAttribute('data-v') === +st.getAttribute('data-a'); st.className += ok ? ' ok' : ' bad'; if (ok) right++;
      if (++got === sts.length) { res[n - 1] = right === sts.length ? 1 : 0; s.querySelector('.explain').className += ' show'; score(); }
    }; }); });
  });
  score(); draw();
})(window, document);
