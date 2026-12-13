/* Engine slide nho, ES5 thuan, khong thu vien. Dieu khien: README. */
(function () {
  var stage = document.getElementById('stage');
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var bar = document.getElementById('bar'), num = document.getElementById('num'), blk = document.getElementById('blk');
  var cur = -1, steps = [], shown = 0, lt = 0;

  function fit() {
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    var t = 'scale(' + s + ')';
    stage.style.webkitTransform = t; stage.style.transform = t;
  }
  function stepsOf(i) { return [].slice.call(slides[i].querySelectorAll('[data-step]')); }
  function setSteps(n, fx) {
    var old = shown; shown = n;
    for (var k = 0; k < steps.length; k++) {
      steps[k].className = steps[k].className.replace(/\s?shown/g, '') + (k < n ? ' shown' : '');
    }
    if (fx && n > old && window.FX) FX.step(steps[n - 1]);
  }
  function go(i, endState) {
    if (i < 0 || i >= slides.length || i === cur) return;
    var dir = i > cur ? 1 : -1, pv = cur;
    for (var k = 0; k < slides.length; k++) {
      slides[k].className = slides[k].className.replace(/\s?(on|past|leave)/g, '');
      if (k < i) slides[k].className += ' past';
    }
    if (pv >= 0) {
      slides[pv].className += ' leave'; clearTimeout(lt);
      lt = setTimeout(function () { for (var m = 0; m < slides.length; m++) slides[m].className = slides[m].className.replace(/\s?leave/g, ''); }, 1500);
    }
    cur = i; slides[i].className += ' on';
    steps = stepsOf(i); setSteps(endState ? steps.length : 0, false);
    if (window.FX) FX.enter(slides[i], dir);
    bar.style.width = (slides.length > 1 ? cur / (slides.length - 1) * 100 : 100) + '%';
    num.innerHTML = (cur + 1) + ' / ' + slides.length;
    try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
  }
  function next() { if (shown < steps.length) setSteps(shown + 1, true); else go(cur + 1, false); }
  function prev() { if (shown > 0) setSteps(shown - 1); else go(cur - 1, true); }
  function fs() {
    var d = document, e = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); }
    else { var f = e.requestFullscreen || e.webkitRequestFullscreen || e.msRequestFullscreen; if (f) f.call(e); }
  }
  function lite(on) {
    var b = document.body;
    if (on === undefined) on = b.className.indexOf('lite') < 0;
    b.className = b.className.replace(/\s?lite/g, '') + (on ? ' lite' : '');
    try { localStorage.setItem('lite', on ? '1' : '0'); } catch (e) {}
  }

  document.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (k === 39 || k === 40 || k === 32 || k === 13 || k === 34) { next(); e.preventDefault(); }
    else if (k === 37 || k === 38 || k === 8 || k === 33) { prev(); e.preventDefault(); }
    else if (k === 36) go(0, false);
    else if (k === 35) go(slides.length - 1, false);
    else if (k === 70) fs();
    else if (k === 76) lite();
    else if (k === 66) blk.style.display = blk.style.display === 'block' ? 'none' : 'block';
  });
  var sx = 0, sy = 0, swiped = false;
  document.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false; }, false);
  document.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { swiped = true; dx < 0 ? next() : prev(); }
  }, false);
  document.addEventListener('click', function (e) {
    if (swiped) { swiped = false; return; }
    (e.clientX < window.innerWidth * 0.28) ? prev() : next();
  });
  window.addEventListener('resize', fit);

  try { if (localStorage.getItem('lite') === '1' || /[?&]lite/.test(location.search)) lite(true); } catch (e) {}
  fit();
  var h = parseInt((location.hash || '').replace('#', ''), 10);
  go(h > 0 && h <= slides.length ? h - 1 : 0, false);
})();
