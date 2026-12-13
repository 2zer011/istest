/* bai17.js - tuong tac rieng cua Bai 17, ES5 thuan. Nap SAU fx3/fx4, TRUOC engine.js. */
(function (d) {
  function all(s) { return [].slice.call(d.querySelectorAll(s)); }
  function stop(e) { e.stopPropagation(); }
  function guard(el) { el.addEventListener('click', stop, false); el.addEventListener('keydown', stop, false); }
  all('.opt,.stmt button,.sph,.er,.flip,.btn,video').forEach(guard);

  /* video: dung khi roi slide */
  if (window.FX && FX.enter) {
    var oe = FX.enter;
    FX.enter = function () { all('video').forEach(function (v) { try { v.pause(); } catch (e) {} }); return oe.apply(this, arguments); };
  }

  /* 5 quyen */
  var sb = all('.sph'), er = all('.er');
  function pick(i) {
    for (var k = 0; k < sb.length; k++) { sb[k].className = 'sph' + (k === i ? ' on' : ''); er[k].className = 'er' + (k === i ? ' on' : ''); }
    var b = sb[i], n = d.getElementById('sphName');
    n.innerHTML = b.getAttribute('data-n'); n.style.color = b.getAttribute('data-c');
    d.getElementById('sphDesc').innerHTML = b.getAttribute('data-d') + '<br><b>Biểu hiện:</b> ' + b.getAttribute('data-b');
  }
  sb.forEach(function (b, i) { b.onclick = function () { pick(i); }; er[i].onclick = function () { pick(i); }; });

  /* the lat */
  all('.flip').forEach(function (c) { c.onclick = function () { c.querySelector('.flipA').style.display = 'block'; var h = c.querySelector('.flipH'); if (h) h.style.display = 'none'; }; });

  /* dong ho 5 phut */
  var tmI = 0, tmS = 300, tm = d.getElementById('tm');
  function draw() { tm.innerHTML = (tmS < 600 ? '0' : '') + Math.floor(tmS / 60) + ':' + (tmS % 60 < 10 ? '0' : '') + (tmS % 60); }
  d.getElementById('tmGo').onclick = function () { clearInterval(tmI); tm.style.color = ''; tmI = setInterval(function () { if (--tmS <= 0) { tmS = 0; clearInterval(tmI); tm.style.color = '#fb7185'; } draw(); }, 1000); };
  d.getElementById('tmReset').onclick = function () { clearInterval(tmI); tmS = 300; tm.style.color = ''; draw(); };

  /* trac nghiem + ket qua */
  var res = [], i;
  for (i = 0; i < 10; i++) res.push(null);
  function score() {
    var tot = 0, done = 0, k;
    for (k = 0; k < 10; k++) { if (res[k] !== null) { done++; tot += res[k]; } }
    d.getElementById('scN').innerHTML = tot + '<small>/10</small>';
    d.getElementById('scRing').style.strokeDashoffset = 314 - 314 * tot / 10;
    d.getElementById('scMsg').innerHTML = tot >= 9 ? 'Xuất sắc!' : tot >= 7 ? 'Bạn làm rất tốt!' : tot >= 5 ? 'Khá ổn, cố lên!' : 'Cùng ôn lại nhé!';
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
  score();
})(document);
