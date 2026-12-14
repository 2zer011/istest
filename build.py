# -*- coding: utf-8 -*-
# Sinh decks/bai-17-vo-dia-li.html (45 slide). Chay: python3 build.py <thu-muc-repo>
import sys, os
OUT = sys.argv[1]

KQ, TQ, SQ, TN, TH = 'var(--kq)', 'var(--tq)', 'var(--sq)', 'var(--tn)', 'var(--th)'

ICONS = {
 'climate': '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M7 20a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.3A3.4 3.4 0 0 1 17 20z"/>',
 'drop': '<path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/>',
 'soil': '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4"/><path d="M3 16.5l9 4 9-4"/>',
 'leaf': '<path d="M12 21v-9"/><path d="M12 12C12 8 9 5 4 5c0 4 2 7 8 7z"/><path d="M12 14c0-3 2.5-5.5 7-5.5 0 3.5-2 5.5-7 5.5z"/>',
 'axe': '<path d="M5 20L15 10"/><path d="M11 4.5c4-1.5 8 0 9 4.5l-3.5 1.5-5.5-4z"/>',
 'mountain': '<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7.5 11.5l1.5 2 1.5-1.5"/>',
 'wave': '<path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0"/><path d="M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0"/>',
 'thermo': '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
 'ice': '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2"/>',
 'rain': '<path d="M7 14a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.3A3.4 3.4 0 0 1 17 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
 'cloud': '<path d="M7 18a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.3A3.4 3.4 0 0 1 17 18z"/>',
 'cactus': '<path d="M10 21V6a2 2 0 0 1 4 0v15"/><path d="M10 13H7a1 1 0 0 1-1-1V9M14 15h3a1 1 0 0 0 1-1v-3"/><path d="M4 21h16"/>',
 'tree': '<path d="M12 22v-6"/><path d="M12 16c-4 0-6-2.5-6-5.5 0-2 1-3.2 2.2-3.8C8 4.5 9.5 2 12 2s4 2.5 3.8 4.7C17 7.3 18 8.5 18 10.5c0 3-2 5.5-6 5.5z"/>',
 'palm': '<path d="M12 22c0-6 .5-9 1-11"/><path d="M13 11c-1-3-4-4-8-3 2 .5 4 1.5 5 3M13 11c1-3 4-4 8-3-2 .5-4 1.5-5 3M13 11c0-3-1.5-6-4-7 3-.2 5 1.5 5 4M13 11c1-3 3-5 6-5-2 1-3 3-3 5"/>',
 'search': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
 'chart': '<path d="M3 20h18M5 16l5-5 4 3 6-8"/><path d="M15 6h5v5"/>',
 'pick': '<path d="M5 20L14 11"/><path d="M4 10c3-5 11-6 16-3-4-1-9 0-12 4z"/>',
 'swap': '<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
 'globe': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 'users': '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 4.5 5"/>',
 'bubble': '<path d="M4 5h16v11H9l-5 4z"/>',
 'sprout': '<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 2 6 7 6z"/><path d="M12 15c0-3 2-5 6-5 0 3-2 5-6 5z"/>',
 'flood': '<path d="M3 11l9-6 9 6"/><path d="M5 11v4M19 11v4"/><path d="M2 17c2-2 3 2 5 0s3 2 5 0 3 2 5 0 3 2 5 0M2 21c2-2 3 2 5 0s3 2 5 0 3 2 5 0 3 2 5 0"/>',
 'bug': '<ellipse cx="12" cy="13" rx="4" ry="5.5"/><path d="M12 7.5V4M8.5 10L5 8M15.5 10L19 8M8 14H4M16 14h4M8.5 17.5L5 20M15.5 17.5L19 20"/>',
}
def ico(n, c=None):
    return '<svg class="ic" viewBox="0 0 24 24"%s>%s</svg>' % ((' style="--c:%s"' % c) if c else '', ICONS[n])

def node(label, icon=None, c=TQ, lk=False, step=True, num=None, cls=''):
    ib = '<span class="ib">%s</span>' % ico(icon) if icon else ''
    nm = '<span class="num">%s</span>' % num if num else ''
    return '<div class="node%s%s" style="--c:%s"%s>%s%s%s</div>' % (' lk' if lk else '', (' ' + cls) if cls else '', c, ' data-step' if step else '', nm, ib, label)

def chain(items, v=False):
    h = ''.join(node(lk=(i > 0), **it) for i, it in enumerate(items))
    return '<div class="chain%s">%s</div>' % (' v' if v else '', h)

def sl(inner, t='fade', scene=None, cls=''):
    return '<section class="slide %s" data-t="%s"%s>\n%s\n</section>' % (cls, t, (' data-scene="%s"' % scene) if scene else '', inner)

def head(kick, title):
    return '<p class="kick fx">%s</p>\n<h2 class="fx d1">%s</h2>' % (kick, title)

def q(text, lab='Câu hỏi', step=True):
    return '<div class="q"%s><small>%s</small>%s</div>' % (' data-step' if step else '', lab, text)

def ans(text, lab='Gợi ý', step=True):
    return '<div class="ans"%s><small>%s</small>%s</div>' % (' data-step' if step else '', lab, text)

def card(text, c='rgba(255,255,255,.35)', big=False, step=False, extra=''):
    return '<div class="card%s" style="--c:%s"%s%s>%s</div>' % (' big' if big else '', c, ' data-step' if step else '', extra, text)

def pair(a, b):
    f = lambda s, c: '<figure class="fx d2"><img src="../assets/img/%s" alt="%s"><figcaption>%s</figcaption></figure>' % (s, c, c)
    return '<div class="pair">%s%s</div>' % (f(*a), f(*b))

S = []

# 1 BIA
S.append(sl('''<div class="txt"><p class="kick fx">Địa lí 10 · Bài 17</p>
<h1 class="fx d1">Quy luật thống nhất<br>và hoàn chỉnh<br>của lớp vỏ địa lí</h1><div class="rule fx d2"></div>
<div class="chips fx d3"><span class="chip" style="--c:var(--kq)">Khí quyển</span><span class="chip" style="--c:var(--tq)">Thủy quyển</span><span class="chip" style="--c:var(--th)">Thạch quyển</span><span class="chip" style="--c:var(--tn)">Thổ nhưỡng quyển</span><span class="chip" style="--c:var(--sq)">Sinh quyển</span></div>
<p class="meta fx d4">Bấm / vuốt để chạy · F toàn màn hình · L chế độ nhẹ</p></div>''', 'fade', 'planet:cover', 'cover'))

# 2 KHOI DONG
S.append(sl('''<p class="kick fx">Khởi động</p>
<div class="row2"><div class="l" style="width:520px;margin-right:30px">
<video class="vid fx d1" controls preload="none" playsinline poster="../assets/img/poster-khoi-dong.jpg" src="../videos/bien-doi-khi-hau.mp4"></video>
<p class="cap">Xem video rồi trả lời hai câu hỏi.</p></div>
<div class="r">%s%s%s%s</div></div>''' % (
    q('Nếu chỉ một thành phần tự nhiên thay đổi, điều gì có thể xảy ra với các thành phần còn lại của cảnh quan?', 'Câu 1', False),
    ans('Khi một thành phần thay đổi, các thành phần khác cũng có thể thay đổi theo. Ví dụ rừng giảm làm dòng chảy mặt tăng, đất bị xói mòn, nước sông đục và cảnh quan bị biến đổi.'),
    q('Qua video, em rút ra nhận xét gì về mối quan hệ giữa khí hậu, địa hình, nước, đất và sinh vật trong lớp vỏ địa lí?', 'Câu 2', False),
    ans('Các thành phần tự nhiên không tồn tại độc lập mà có mối quan hệ chặt chẽ, tác động qua lại và phụ thuộc lẫn nhau. Sự thay đổi của một thành phần có thể ảnh hưởng đến các thành phần khác và toàn bộ cảnh quan.')),
    'wipe', 'dawn', ''))

# 3 MUC I
S.append(sl('''<div class="bn fx">I</div><h1 class="fx d1">Vỏ địa lí</h1><p class="sub fx d2">Khái niệm · Giới hạn · So sánh với vỏ Trái Đất</p>''', 'rise', 'strata', 'sect'))

# 4 KHAI NIEM
S.append(sl(head('I · Vỏ địa lí', 'a) Khái niệm') + '''
<div class="card big fx d2" style="--c:var(--tq)">Vỏ địa lí là lớp vỏ của Trái Đất bao gồm các lớp vỏ thành phần (<b class="k">khí quyển</b>, <b class="h">thạch quyển</b>, <b class="t">thủy quyển</b>, <b class="n">thổ nhưỡng quyển</b> và <b class="s">sinh quyển</b>) <b style="color:var(--gold)">xâm nhập và tác động lẫn nhau</b> tạo nên thể tổng hợp tự nhiên <b style="color:var(--gold)">thống nhất và hoàn chỉnh</b>.</div>
<div class="chips fx d3" style="margin-top:14px"><span class="chip" style="--c:var(--kq)">Khí quyển</span><span class="chip" style="--c:var(--tq)">Thủy quyển</span><span class="chip" style="--c:var(--sq)">Sinh quyển</span><span class="chip" style="--c:var(--tn)">Thổ nhưỡng quyển</span><span class="chip" style="--c:var(--th)">Thạch quyển</span></div>
''' + q('Vỏ địa lí gồm những thành phần tự nhiên nào? <span class="mute" style="font-weight:400">→ Bấm từng quyển ở slide kế tiếp.</span>'), 'zoom', 'weave', ''))

# 5 NAM QUYEN
def ring_labels():
    return ''
earth = '''<svg class="earthsvg fx d2" viewBox="0 0 430 430" aria-label="Năm lớp vỏ thành phần">
<defs><radialGradient id="eg1" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
<circle class="er" cx="215" cy="215" r="210" fill="#2b6fa8" fill-opacity=".55" stroke="#8fd0ff" stroke-width="3"/>
<circle class="er" cx="215" cy="215" r="174" fill="#17809e" fill-opacity=".85" stroke="#36d6d0" stroke-width="3"/>
<circle class="er" cx="215" cy="215" r="138" fill="#2a8a52" fill-opacity=".9" stroke="#5fdc8e" stroke-width="3"/>
<circle class="er" cx="215" cy="215" r="102" fill="#b8892f" fill-opacity=".95" stroke="#e0a94a" stroke-width="3"/>
<circle class="er" cx="215" cy="215" r="66" fill="#8a5a3a" stroke="#c98660" stroke-width="3"/>
<circle cx="215" cy="215" r="210" fill="url(#eg1)" pointer-events="none"/>
<g class="er-spin"><circle cx="215" cy="215" r="192" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="22 20" stroke-width="2"/><circle cx="215" cy="215" r="156" fill="none" stroke="#fff" stroke-opacity=".4" stroke-dasharray="3 12" stroke-width="3" stroke-linecap="round"/></g>
<g font-family="Segoe UI,Roboto,Arial,sans-serif" font-size="13" font-weight="700" fill="#fff" text-anchor="middle" pointer-events="none" style="paint-order:stroke;stroke:rgba(0,0,0,.55);stroke-width:3px">
<text x="215" y="33">Khí quyển</text><text x="215" y="69">Thủy quyển</text><text x="215" y="105">Sinh quyển</text><text x="215" y="141">Thổ nhưỡng</text><text x="215" y="212" font-size="14">VỎ</text><text x="215" y="230" font-size="14">ĐỊA LÍ</text></g>
</svg>'''
def sph(c, col, n, dsc, b, tag):
    return '<button class="sph" style="--c:%s" data-c="%s" data-n="%s" data-d="%s" data-b="%s"><i class="dot"></i>%s<span>%s</span></button>' % (c, col, n, dsc, b, n, tag)
S.append(sl(head('I · Vỏ địa lí', '5 thành phần tự nhiên của vỏ địa lí') + '''
<div class="sph-wrap"><div style="margin-top:2px">''' +
    sph(KQ, '#8fd0ff', 'Khí quyển', 'Lớp không khí bao quanh Trái Đất.', 'mây, mưa, gió, nhiệt độ…', 'Không khí') +
    sph(TQ, '#36d6d0', 'Thủy quyển', 'Toàn bộ nước trên Trái Đất.', 'sông, hồ, biển, đại dương, băng…', 'Nước') +
    sph(SQ, '#5fdc8e', 'Sinh quyển', 'Toàn bộ sinh vật trên Trái Đất.', 'rừng, động vật, vi sinh vật…', 'Sinh vật') +
    sph(TN, '#e0a94a', 'Thổ nhưỡng quyển', 'Lớp đất trên bề mặt Trái Đất.', 'lớp đất tơi xốp, có độ phì…', 'Đất') +
    sph(TH, '#c98660', 'Thạch quyển', 'Lớp vỏ rắn ngoài cùng của Trái Đất.', 'đá, núi, địa hình…', 'Đá, địa hình') +
    '''<div class="card" id="sphInfo" style="--c:var(--gold)"><h3 id="sphName">Chọn một quyển</h3><p id="sphDesc" class="mute">Bấm vào từng thành phần (hoặc vòng tròn) để xem khái niệm và biểu hiện.</p></div></div>''' + earth + '</div>' +
    q('Thành phần nào ảnh hưởng trực tiếp đến sự sống?', 'Thảo luận'), 'fade', 'rock', ''))

# 6 MOI QUAN HE
cyc = '''<div class="cyc fx d2">
<div class="node s1" style="--c:var(--kq);left:6px;top:14px" data-step><span class="ib">%s</span>KHÍ HẬU</div>
<div class="node s2" style="--c:var(--tq);left:358px;top:14px" data-step><span class="ib">%s</span>NƯỚC</div>
<div class="node s3" style="--c:var(--tn);left:358px;top:282px" data-step><span class="ib">%s</span>ĐẤT</div>
<div class="node s4" style="--c:var(--sq);left:6px;top:282px" data-step><span class="ib">%s</span>SINH VẬT</div>
<svg viewBox="0 0 560 400" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><marker id="ah" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="#f4dfa0" stroke-width="2"/></marker></defs>
<g stroke="#f4dfa0" stroke-width="3.5" stroke-dasharray="12 10" class="dash" marker-end="url(#ah)"><path d="M208 66H350"/><path d="M456 120V276"/><path d="M350 334H208"/><path d="M104 280V122"/></g>
<g stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="4 8"><path d="M190 110L370 290"/><path d="M370 110L190 290"/></g></svg>
<div class="mid">TÁC ĐỘNG<br>QUA LẠI</div></div>''' % (ico('climate', 'var(--kq)'), ico('drop', 'var(--tq)'), ico('soil', 'var(--tn)'), ico('leaf', 'var(--sq)'))
S.append(sl(head('I · Vỏ địa lí', 'Mối quan hệ giữa các thành phần') + '<div class="row2">' + cyc + '<div class="r" style="margin-left:26px;padding-top:30px">' +
    card('Các thành phần tự nhiên trong vỏ địa lí <b style="color:var(--gold)">luôn tác động qua lại và ảnh hưởng lẫn nhau</b>.', 'var(--sq)', True, True) +
    ans('Mưa nhiều (khí hậu) → nước sông dâng, đục → đất bị bào mòn → cây cối và cảnh quan thay đổi.', 'Ví dụ') + '</div></div>', 'split', 'cycle', ''))

# 7 GIOI HAN
lim = '''<svg viewBox="0 0 620 380" aria-label="Giới hạn của lớp vỏ địa lí">
<defs><linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6fb0"/><stop offset="1" stop-color="#9bd6f0"/></linearGradient><linearGradient id="lsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a9ac4"/><stop offset="1" stop-color="#0d4a78"/></linearGradient><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9c58"/><stop offset="1" stop-color="#2a7a46"/></linearGradient></defs>
<rect width="620" height="58" fill="#0a1030"/><circle cx="40" cy="14" r="1.5" fill="#fff"/><circle cx="170" cy="30" r="1.2" fill="#fff"/><circle cx="330" cy="12" r="1.5" fill="#fff"/><circle cx="470" cy="36" r="1.2" fill="#fff"/><circle cx="580" cy="16" r="1.5" fill="#fff"/>
<rect y="58" width="620" height="26" fill="#8fd0ff" fill-opacity=".3"/><line x1="0" x2="620" y1="58" y2="58" stroke="#8fd0ff" stroke-dasharray="8 6"/><line x1="0" x2="620" y1="84" y2="84" stroke="#8fd0ff" stroke-dasharray="8 6"/>
<rect y="84" width="620" height="114" fill="url(#lsky)"/>
<g fill="#fff" opacity=".85"><ellipse cx="420" cy="118" rx="44" ry="10"/><circle cx="402" cy="110" r="14"/><circle cx="426" cy="104" r="17"/><circle cx="448" cy="112" r="12"/></g>
<circle cx="540" cy="116" r="16" fill="#fff0bd"/>
<path d="M0 198 L0 168 C50 150 100 120 150 142 S250 180 330 198Z" fill="#7a9a8a"/>
<path d="M0 198 L0 252 L334 252 L334 198 C260 190 200 160 150 160 C100 160 50 178 0 168Z" fill="url(#lg)"/>
<rect y="252" width="334" height="26" fill="#b98a32"/><rect y="278" width="334" height="102" fill="#6a4630"/>
<g stroke="#4a3022" stroke-width="2" opacity=".7"><path d="M0 300C80 292 160 312 334 298"/><path d="M0 330C90 322 180 340 334 328"/><path d="M0 358C100 350 200 366 334 356"/></g>
<path d="M334 198 H620 V380 H334Z" fill="#6a4630"/>
<path d="M334 198 H620 V248 C596 254 574 270 546 300 L506 330 L474 304 C436 266 386 256 334 238Z" fill="url(#lsea)"/>
<path d="M334 238 C386 256 436 266 474 304 L506 330 L546 300 C574 270 596 254 620 248 V380 H334Z" fill="#5a3c2a"/>
<g fill="#2f8f55" opacity=".95"><path d="M60 188l9-26 9 26z"/><path d="M92 184l8-22 8 22z"/><path d="M230 184l9-26 9 26z"/><path d="M270 190l8-22 8 22z"/></g>
<path class="vo" d="M3 58 H617 V246 C596 252 574 268 546 298 L506 328 L474 302 C436 264 386 254 338 236 V280 H3Z"/>
<text class="t" x="12" y="20">Khí quyển phía trên · ngoài vỏ địa lí</text>
<text class="t" x="12" y="76">Lớp ô-dôn · giới hạn trên</text>
<text class="t" x="12" y="104">Khí quyển (dưới lớp ô-dôn)</text>
<text class="t" x="12" y="222">Sinh quyển · Thổ nhưỡng quyển</text>
<text class="t" x="12" y="270">Vỏ phong hóa</text>
<text class="t" x="12" y="330">Thạch quyển (phần trên)</text>
<text class="t" x="352" y="226">Thủy quyển</text>
<text class="t" x="520" y="360" text-anchor="middle">Đáy vực thẳm</text>
<text class="t" x="12" y="372" fill="#fff" style="opacity:.0">.</text>
</svg>'''
S.append(sl(head('I · Vỏ địa lí', 'b) Giới hạn của lớp vỏ địa lí') + '<div class="lim"><div class="scene" data-step style="display:flex">' + lim +
    '<div class="brace"><i></i><b>30 – 35<br>km</b></div></div><div class="info">' + q('Nêu giới hạn của lớp vỏ địa lí?', 'Câu hỏi', False) +
    ans('Bao gồm toàn bộ thủy quyển, sinh quyển và bộ phận phía trên của thạch quyển cùng với phần khí quyển bên dưới lớp ô-dôn. Chiều dày khoảng 30 – 35 km.', 'Ghi nhớ') + '</div></div>', 'wipe', 'rock', ''))

# 7b HINH 17.1
def lay(y, h, fill, txt, tc='#fff'):
    return '<rect x="40" y="%d" width="300" height="%d" fill="%s"/><text x="190" y="%d" text-anchor="middle" fill="%s" font-size="17" font-weight="700">%s</text>' % (y, h, fill, y + h / 2 + 6, tc, txt)
h171 = '<svg viewBox="0 0 640 440" style="width:640px;height:440px;border-radius:14px;border:1.5px solid rgba(255,255,255,.28);background:#050b1a;font-family:Inter,Arial,sans-serif">' + \
    lay(10, 56, '#1c2a5a', 'Tầng bình lưu (có lớp ô-dôn)') + lay(66, 90, '#2a6fb0', 'Tầng đối lưu') + \
    lay(156, 40, '#3f9c58', 'Thủy · Sinh · Thổ nhưỡng quyển') + lay(196, 40, '#b98a32', 'Đá trầm tích') + lay(236, 56, '#8a5a3c', 'Tầng đá granit') + \
    lay(292, 56, '#4a3a3a', 'Tầng đá badan') + lay(348, 82, '#a8402a', 'Manti (phần trên)') + \
    '<path d="M352 66V236" stroke="#f4dfa0" stroke-width="5" fill="none"/><text x="364" y="146" fill="#f4dfa0" font-size="18" font-weight="800">Vỏ địa lí</text><text x="364" y="168" fill="#f4dfa0" font-size="15">30 – 35 km</text>' + \
    '<path d="M352 196V348" stroke="#5fdc8e" stroke-width="5" fill="none"/><text x="364" y="266" fill="#5fdc8e" font-size="18" font-weight="800">Vỏ Trái Đất</text><text x="364" y="288" fill="#5fdc8e" font-size="15">5 – 70 km</text></svg>'
S.append(sl(head('I · Vỏ địa lí', 'Hình 17.1 · Sơ đồ lớp vỏ địa lí') + '<div class="row2"><div class="l" style="margin-right:30px">' + h171 + '</div><div class="r">' +
    q('Vỏ địa lí và vỏ Trái Đất chồng lấn nhau ở những lớp nào?', 'Quan sát', False) +
    ans('Cả hai cùng có <b>đá trầm tích</b> (phần trên của thạch quyển). Vỏ địa lí còn có khí quyển bên dưới lớp ô-dôn, thủy quyển, sinh quyển; vỏ Trái Đất còn có granit, badan.', 'Nhận xét') + '</div></div>', 'fade', 'strata', ''))

# 8 BANG SO SANH
def tr(a, b, c):
    return '<tr data-step><td>%s</td><td>%s</td><td>%s</td></tr>' % (a, b, c)
S.append(sl(head('I · Vỏ địa lí', 'Sự khác nhau: vỏ địa lí và vỏ Trái Đất') + '<table><tr><th>Tiêu chí</th><th>Vỏ địa lí</th><th>Vỏ Trái Đất</th></tr>' +
    tr('Giới hạn', 'Tính từ giới hạn dưới của lớp ô-dôn đến đáy vực thẳm đại dương; ở lục địa xuống hết lớp vỏ phong hóa', 'Từ bề mặt Trái Đất đến phần trên của lớp manti') +
    tr('Chiều dày', 'Khoảng 30 đến 35 km', 'Dao động từ 5 km (ở đại dương) đến 70 km (ở lục địa)') +
    tr('Thành phần cấu tạo', 'Gồm 5 bộ phận: khí quyển, thạch quyển, thủy quyển, thổ nhưỡng quyển và sinh quyển', 'Gồm 3 tầng đá: trầm tích, granit, badan') + '</table>', 'rise', 'strata:2', ''))

# 8b SO DO TU DUY: VO DIA LI
def mm(center, c, branches):
    b = ''.join('<div class="card" style="--c:%s" data-step><h3>%s</h3><p class="mute">%s</p></div>' % (col, t, d) for t, d, col in branches)
    return '<div class="mm"><div class="mmc" style="--c:%s">%s</div><div class="grid g2">%s</div></div>' % (c, center, b)
S.append(sl(head('Tóm tắt', 'Sơ đồ tư duy · Vỏ địa lí') + mm('VỎ ĐỊA LÍ', 'var(--gold)', [
    ('Khái niệm', 'Lớp vỏ của Trái Đất gồm các lớp vỏ thành phần xâm nhập, tác động lẫn nhau tạo thành thể tổng hợp tự nhiên.', KQ),
    ('Giới hạn', 'Từ lớp ô-dôn đến đáy vực thẳm đại dương; ở lục địa hết lớp vỏ phong hóa. Dày khoảng 30 – 35 km.', TQ),
    ('Các lớp vỏ thành phần', 'Khí quyển · Thạch quyển · Thủy quyển · Thổ nhưỡng quyển · Sinh quyển.', SQ),
    ('Khác vỏ Trái Đất', 'Vỏ Trái Đất: 3 tầng đá (trầm tích, granit, badan), dày 5 – 70 km.', TN)]), 'zoom', 'strata:2', ''))

# 9 MUC II
S.append(sl('''<div class="bn fx">II</div><h1 class="fx d1">Quy luật <span class="grad">thống nhất và hoàn chỉnh</span></h1><p class="sub fx d2">Khái niệm · Nguyên nhân · Biểu hiện · Ý nghĩa</p>''', 'iris', 'mesh', 'sect'))

# 10 QUAN SAT
S.append(sl(head('II · Quy luật thống nhất', '1. Quan sát hiện tượng tự nhiên') + chain([
    dict(label='PHÁ RỪNG', icon='axe', c=SQ), dict(label='ĐẤT BỊ XÓI MÒN', icon='mountain', c=TN), dict(label='SÔNG NGÒI BỊ BỒI LẮNG', icon='wave', c=TQ), dict(label='SINH VẬT SUY GIẢM', icon='leaf', c=SQ)]) +
    q('Vì sao phá rừng lại ảnh hưởng đến đất và sinh vật?', 'Câu 1') + q('Các thành phần tự nhiên có tồn tại độc lập không?', 'Câu 2'), 'fade', 'hill:cut', ''))

# 11 SU THONG NHAT
S.append(sl(head('II · Quy luật thống nhất', 'Sự thống nhất của tự nhiên') + '<div class="grid g3">' +
    node('KHÍ QUYỂN', 'cloud', KQ) + node('THỦY QUYỂN', 'drop', TQ) + node('THẠCH QUYỂN', 'mountain', TH) +
    node('THỔ NHƯỠNG QUYỂN', 'soil', TN) + node('SINH QUYỂN', 'leaf', SQ) + node('TÁC ĐỘNG QUA LẠI', 'swap', 'var(--gold)') + '</div>' +
    card('Để hiểu vì sao tự nhiên là một thể thống nhất, chúng ta tìm hiểu <b style="color:var(--gold)">quy luật thống nhất, hoàn chỉnh</b>.', 'var(--gold)', True, True), 'zoom', 'mesh', ''))

# 12 KHAI NIEM QUY LUAT
S.append(sl(head('II · 2. Quy luật thống nhất và hoàn chỉnh', 'a) Khái niệm') +
    card('Là quy luật về mối quan hệ <b class="t">quy định lẫn nhau</b> giữa các thành phần và mỗi bộ phận lãnh thổ trong vỏ địa lí.', 'var(--sq)', True) +
    q('Quy luật này cho thấy điều gì về tự nhiên?') + '<div class="grid g4">' +
    node('KHÍ HẬU', 'climate', KQ) + node('NƯỚC', 'drop', TQ) + node('ĐẤT', 'soil', TN) + node('SINH VẬT', 'leaf', SQ) + '</div>', 'slide', 'mesh', ''))

# 13 NGUYEN NHAN
S.append(sl(head('II · 2. Quy luật thống nhất và hoàn chỉnh', 'Nguyên nhân') +
    card('Do tất cả các thành phần của vỏ địa lí <b>không tồn tại và phát triển độc lập</b> mà luôn tác động, trao đổi <b style="color:var(--tn)">vật chất và năng lượng</b> với nhau tạo nên thể thống nhất và hoàn chỉnh.', 'var(--tq)', True) +
    '<div class="chain" style="max-width:640px">' + node('VẬT CHẤT', 'swap', KQ) + node('NĂNG LƯỢNG', 'chart', TN, lk=True, cls='both') .replace('<span class="ib">', '<i class="bk"></i><span class="ib">', 1) + '</div>', 'rise', 'flow', ''))

# 14 HOAT DONG NHOM
def team(n, t, p, c, ic):
    return '<div class="card team" style="--c:%s"><h3>%s%s</h3><p>%s</p></div>' % (c, ico(ic, c), 'Nhóm %d · %s' % (n, t), p)
S.append(sl(head('II · Biểu hiện của quy luật', 'b) Hoạt động nhóm <span class="mute" style="font-weight:500;font-size:28px">(3–4 học sinh)</span>') + '<div class="grid g2">' +
    team(1, 'Biến đổi khí hậu', 'Phân tích tác động của biến đổi khí hậu?', KQ, 'thermo') + team(2, 'Rừng', 'Con người tác động đến rừng như thế nào?', SQ, 'tree') +
    team(3, 'Mưa nhiều', 'Thay đổi nguồn nước khi mưa nhiều tác động đến thành phần tự nhiên như thế nào?', TQ, 'rain') +
    team(4, 'Mưa ít', 'Thay đổi nguồn nước khi mưa ít tác động đến thành phần tự nhiên như thế nào?', TN, 'cactus') + '</div>' +
    '<div class="row"><span class="timer" id="tm">05:00</span><button class="btn primary" id="tmGo">▶ Bắt đầu 5 phút</button><button class="btn" id="tmReset">↺ Đặt lại</button></div>', 'slide', 'hex', ''))

# 15 BAO CAO NHOM
S.append(sl(head('II · Biểu hiện của quy luật', 'Báo cáo nhóm') + '<p class="mute">Đại diện nhóm trình bày – nội dung trình bày gồm:</p>' +
    chain([dict(label='Nguyên nhân', c=TH, num=1), dict(label='Thành phần bị ảnh hưởng', c=TQ, num=2), dict(label='Kết quả', c='#fb7185', num=3)]) +
    card('<b style="color:var(--tn)">GV chuẩn hóa kiến thức</b> qua 3 tình huống phân tích ở các slide tiếp theo.', 'var(--tn)', False, True), 'iris', 'hex', ''))

# 16 BDKH
S.append(sl(head('Phân tích tình huống 1', 'Biến đổi khí hậu') + '''<div class="row2"><div class="l" style="width:470px;margin-right:34px"><figure class="hero fx d2"><img src="../assets/img/bang-tan.jpg" alt="Băng tan, nước biển dâng"><figcaption>Băng tan, nước biển dâng</figcaption></figure></div><div class="r">''' +
    chain([dict(label='NHIỆT ĐỘ TĂNG', icon='thermo', c='#fb7185'), dict(label='BĂNG TAN', icon='ice', c=KQ), dict(label='MỰC NƯỚC BIỂN THAY ĐỔI', icon='wave', c=TQ), dict(label='SINH VẬT BỊ ẢNH HƯỞNG', icon='leaf', c=SQ)], True) + '</div></div>' +
    q('Chuỗi tác động trên cho thấy điều gì?'), 'zoom', 'warming', ''))

# 17 VIDEO BDKH
S.append(sl(head('Tư liệu · Tình huống 1', 'Biến đổi khí hậu gây thiệt hại lớn cho toàn cầu') +
    '<div style="width:740px"><video class="vid fx d2" controls preload="none" playsinline poster="../assets/img/bang-tan.jpg" src="../videos/vtv24-bien-doi-khi-hau-thiet-hai.mp4"></video><p class="cap">Nguồn video: VTV24.</p></div>', 'wipe', 'warming:v', ''))

# 18 PHA RUNG
S.append(sl(head('Phân tích tình huống 2', 'Phá rừng') + chain([
    dict(label='Mất rừng', icon='tree', c=TH), dict(label='Giảm giữ đất', icon='soil', c=TN), dict(label='Xói mòn', icon='mountain', c='#fb7185'), dict(label='Thay đổi môi trường', icon='globe', c=TQ)]) +
    card('Con người tác động đến <b class="s">sinh vật (rừng)</b> → kéo theo thay đổi của <b class="n">đất</b>, <b class="t">nước</b>, <b class="k">khí hậu</b>.', 'var(--sq)', False, True) +
    pair(('rung-suy-thoai.jpg', 'Rừng suy thoái'), ('sat-lo-dat.jpg', 'Đất sạt lở, xói mòn')), 'rise', 'hill:cut', ''))

# 18b SO DO HAU QUA PHA RUNG
S.append(sl(head('Phân tích tình huống 2', 'Sơ đồ hậu quả của việc phá rừng bừa bãi') + chain([
    dict(label='Phá rừng bừa bãi', icon='axe', c=SQ), dict(label='Mất lớp phủ thực vật', icon='tree', c=TH)]) + '<div class="grid g4">' +
    node('Mất cân bằng khí quyển', 'cloud', KQ) + node('Đất bị xâm thực', 'soil', TN) + node('Mực nước ngầm hạ thấp', 'drop', TQ) + node('Động vật mất nơi cư trú', 'bug', SQ) + '</div>' +
    chain([dict(label='Địa hình biến đổi', icon='mountain', c='#fb7185')]), 'fade', 'hill:cut', ''))

# 19 MUA NHIEU
S.append(sl(head('Phân tích tình huống 3 · Mưa nhiều', 'Mưa nhiều') + chain([
    dict(label='MƯA NHIỀU', icon='rain', c=KQ), dict(label='DÒNG CHẢY TĂNG', icon='wave', c=TQ), dict(label='XÓI MÒN ĐẤT', icon='mountain', c=TN), dict(label='ẢNH HƯỞNG THỰC VẬT', icon='leaf', c=SQ)]) +
    pair(('lu-lut.jpg', 'Lũ ngập làng mạc'), ('sat-lo-bo-song.jpg', 'Sạt lở bờ sông')), 'fade', 'rain', ''))

# 20 MUA GIAM
S.append(sl(head('Phân tích tình huống 3 · Mưa giảm', 'Mưa giảm') + chain([
    dict(label='MƯA GIẢM', icon='cloud', c=KQ), dict(label='NGUỒN NƯỚC ÍT ĐI', icon='drop', c=TQ), dict(label='ĐẤT KHÔ HẠN', icon='cactus', c=TN), dict(label='SINH VẬT GIẢM', icon='leaf', c=SQ)]) +
    q('Vì sao mưa giảm lại dẫn đến khô hạn và làm sinh vật giảm?', 'Giải thích') +
    pair(('dat-nut-ne.jpg', 'Đất nứt nẻ vì hạn'), ('cay-chet-kho.jpg', 'Cây chết khô')), 'rise', 'drought', ''))

# 21 ATACAMA
S.append(sl(head('Tư liệu', 'Hoa nở ở sa mạc khô cằn nhất thế giới') + '''<div class="row2"><div class="l" style="width:560px;margin-right:30px"><video class="vid fx d2" controls preload="none" playsinline poster="../assets/img/poster-atacama.jpg" src="../videos/hoa-no-sa-mac.mp4"></video></div><div class="r">''' +
    card('<h3 style="color:var(--gold)">Liên hệ quy luật</h3><p>Năm El Niño, dòng biển ấm tiến xuống làm mưa rơi ở hoang mạc A-ta-ca-ma → thực vật sinh sôi rực rỡ.</p><p style="margin-top:10px"><b class="t">Thủy quyển</b> + <b class="k">khí quyển</b> → tác động đến <b class="s">sinh quyển</b>.</p>', 'var(--gold)', False, True) + '</div></div>', 'iris', 'bloom', ''))

# 22 MOT THANH PHAN DOI
S.append(sl(head('II · Biểu hiện của quy luật', 'Một thành phần thay đổi → các thành phần khác bị ảnh hưởng') +
    chain([dict(label='Khí hậu thay đổi', icon='climate', c=KQ), dict(label='Nước thay đổi', icon='drop', c=TQ), dict(label='Đất, sinh vật thay đổi', icon='sprout', c=SQ)]) +
    card('Trong vỏ địa lí, bất cứ lãnh thổ nào cũng bao gồm nhiều thành phần tác động và phụ thuộc lẫn nhau. Nếu một thành phần thay đổi sẽ dẫn tới sự thay đổi của các thành phần khác còn lại và <b style="color:var(--gold)">toàn bộ lãnh thổ</b>.', 'var(--sq)', True, True), 'split', 'mesh', ''))

# 23 RUNG NHIET DOI
S.append(sl(head('II · Ví dụ', 'Mối quan hệ trong hệ sinh thái · Rừng nhiệt đới') + chain([
    dict(label='Khí hậu nóng ẩm', icon='climate', c=KQ), dict(label='Đất giàu dinh dưỡng', icon='soil', c=TN), dict(label='Thực vật phát triển', icon='palm', c=SQ), dict(label='Động vật phong phú', icon='bug', c='#fb7185')]) +
    card('Ba thành phần gắn bó chặt chẽ: khí hậu quy định đất và sinh vật; thực vật lại góp phần điều hòa khí hậu, giữ đất và giữ nước.', 'var(--sq)', False, True), 'wipe', 'jungle', ''))

# 24 Y NGHIA
def ym(t, p, c, ic):
    return '<div class="card" style="--c:%s" data-step><h3>%s&nbsp;%s</h3><p class="mute">%s</p></div>' % (c, ico(ic, c).replace('<svg ', '<svg style="width:30px;height:30px;vertical-align:-6px" '), t, p)
S.append(sl(head('II · Quy luật thống nhất', 'c) Ý nghĩa thực tiễn của quy luật') + '<p class="mute">Hiểu quy luật giúp:</p><div class="grid g2">' +
    ym('Nhận thức đúng tự nhiên', 'Hiểu rõ các thành phần và mối quan hệ trong tự nhiên.', KQ, 'search') +
    ym('Dự báo sự thay đổi', 'Dự đoán được những biến đổi của tự nhiên trong tương lai.', TQ, 'chart') +
    ym('Khai thác hợp lí tài nguyên', 'Sử dụng tài nguyên hiệu quả, bền vững.', TN, 'pick') +
    ym('Bảo vệ môi trường', 'Gìn giữ môi trường sống trong lành cho hiện tại và tương lai.', SQ, 'sprout') + '</div>', 'slide', 'task:a', ''))

# 24b SO DO TU DUY: QUY LUAT
S.append(sl(head('Tóm tắt', 'Sơ đồ tư duy · Quy luật thống nhất và hoàn chỉnh') + mm('QUY LUẬT THỐNG NHẤT VÀ HOÀN CHỈNH', 'var(--gold)', [
    ('Khái niệm', 'Mối quan hệ quy định lẫn nhau giữa các thành phần và mỗi bộ phận lãnh thổ trong vỏ địa lí.', KQ),
    ('Nguyên nhân', 'Các thành phần không tồn tại độc lập, luôn trao đổi vật chất và năng lượng với nhau.', TQ),
    ('Biểu hiện', 'Một thành phần thay đổi → các thành phần khác và toàn bộ lãnh thổ thay đổi theo.', TN),
    ('Ý nghĩa', 'Dự báo trước sự thay đổi của các thành phần tự nhiên trước khi sử dụng chúng. Cần nghiên cứu tỉ mỉ, chính xác đặc điểm địa lí của vùng trước khi sử dụng.', SQ)]), 'zoom', 'task:a', ''))

# 25 MUC III
S.append(sl('''<div class="bn fx">III</div><h1 class="fx d1">Củng cố &amp; <span class="grad">luyện tập</span></h1><p class="sub fx d2">Trò chơi · Liên hệ thực tiễn · 10 câu trắc nghiệm</p>''', 'rise', 'contour:1', 'sect'))

# 26 TRO CHOI
def fl(n, qq, a, c):
    return '<div class="card flip" style="--c:%s"><span class="num">%d</span><h3>%s</h3><p class="flipA">%s</p><p class="flipH">Bấm để xem đáp án</p></div>' % (c, n, qq, a)
S.append(sl(head('Củng cố · Trò chơi', '“Ai hiểu tự nhiên hơn?”') + '<p class="mute">Câu hỏi nhanh – bấm vào ô để xem đáp án.</p><div class="grid g2">' +
    fl(1, 'Vỏ địa lí là gì?', 'Lớp vỏ của Trái Đất gồm các lớp vỏ thành phần (khí quyển, thạch quyển, thủy quyển, thổ nhưỡng quyển, sinh quyển) xâm nhập và tác động lẫn nhau tạo nên thể tổng hợp tự nhiên thống nhất và hoàn chỉnh.', TQ) +
    fl(2, 'Quy luật thống nhất thể hiện điều gì?', 'Mối quan hệ quy định lẫn nhau giữa các thành phần và mỗi bộ phận lãnh thổ: một thành phần thay đổi sẽ kéo theo sự thay đổi của các thành phần khác và toàn bộ lãnh thổ.', SQ) + '</div>', 'zoom', 'contour:2', ''))

# 27 RUNG KHAI THAC
S.append(sl(head('Củng cố · Liên hệ thực tiễn', 'Một khu rừng bị khai thác quá mức') + q('Đất thay đổi? Nước thay đổi? Sinh vật thay đổi?', 'Em dự đoán', False) + '<div class="grid g3">' +
    '<div class="card" style="--c:var(--tn)" data-step><h3>%s Đất</h3><p>Mất lớp phủ thực vật → dễ bị xói mòn, rửa trôi.</p></div>' % ico('soil', 'var(--tn)').replace('<svg ', '<svg style="width:28px;height:28px;vertical-align:-6px" ') +
    '<div class="card" style="--c:var(--tq)" data-step><h3>%s Nước</h3><p>Nước ngấm xuống đất ít đi → mực nước ngầm giảm, dòng chảy mặt tăng, sông dễ bồi lắng.</p></div>' % ico('drop', 'var(--tq)').replace('<svg ', '<svg style="width:28px;height:28px;vertical-align:-6px" ') +
    '<div class="card" style="--c:var(--sq)" data-step><h3>%s Sinh vật</h3><p>Mất nơi sống → đa dạng sinh học suy giảm.</p></div>' % ico('leaf', 'var(--sq)').replace('<svg ', '<svg style="width:28px;height:28px;vertical-align:-6px" ') + '</div>', 'fade', 'hill:cut', ''))

# 28-37 TRAC NGHIEM
def dots(n):
    return '<div class="qdots">' + ''.join('<i class="qd%s" data-q="%d"></i>' % (' cur' if i == n - 1 else '', i) for i in range(10)) + '</div>'
def mc(n, a, qq, opts, ex, t):
    o = ''.join('<button class="opt" data-j="%d"><b>%s</b>%s</button>' % (j, 'ABCD'[j], x) for j, x in enumerate(opts))
    return sl('%s<p class="kick fx">Trắc nghiệm · Câu %d/10</p><h2>Câu %d: %s</h2><div class="opts">%s</div><div class="ans explain"><small>Đáp án %s</small>%s</div>' % (dots(n), n, n, qq, o, 'ABCD'[a], ex), t, 'quiz:%d' % n, 'qz qmc" data-n="%d" data-a="%d' % (n, a))
def tf(n, kind_info, items, ex, t):
    o = ''.join('<div class="stmt" data-a="%d"><b>%s)</b><p>%s</p><div class="tf"><button data-v="1">Đúng</button><button data-v="0">Sai</button></div></div>' % (a, 'abcd'[i], x) for i, (a, x) in enumerate(items))
    return sl('%s<p class="kick fx">Trắc nghiệm đúng/sai · Câu %d/10</p><h2>Câu %d: Cho thông tin sau:</h2><div class="card">%s</div><div class="opts">%s</div><div class="ans explain"><small>Đáp án</small>%s</div>' % (dots(n), n, n, kind_info, o, ex), t, 'quiz:%d' % n, 'qz qtf" data-n="%d' % n)

T = ['fade', 'wipe', 'slide', 'fade', 'zoom', 'wipe', 'slide', 'fade']
S.append(mc(1, 1, 'Thành phần nào sau đây không thuộc cấu tạo của vỏ địa lí?', ['Thổ nhưỡng quyển.', 'Lớp manti dưới.', 'Thủy quyển.', 'Sinh quyển.'], 'Lớp manti dưới nằm ngoài vỏ địa lí; vỏ địa lí chỉ gồm các quyển thành phần.', T[0]))
S.append(mc(2, 0, 'Giới hạn phía trên của vỏ địa lí là', ['giới hạn dưới của tầng ô-dôn.', 'toàn bộ tầng đối lưu.', 'giới hạn trên của tầng bình lưu.', 'toàn bộ khí quyển.'], 'Vỏ địa lí chỉ gồm phần khí quyển bên dưới lớp ô-dôn.', T[1]))
S.append(mc(3, 1, 'Giới hạn của lớp vỏ địa lí ở lục địa là', ['lớp vỏ Trái Đất.', 'lớp vỏ phong hóa.', 'tầng trầm tích.', 'tầng badan.'], 'Ở lục địa, vỏ địa lí xuống hết lớp vỏ phong hóa.', T[2]))
S.append(mc(4, 1, 'Hiện tượng nào sau đây không phải là biểu hiện của quy luật thống nhất và hoàn chỉnh?', ['Phá rừng làm đất bị xói mòn, khí hậu biến đổi.', 'Lượng mưa thay đổi từ Xích đạo về hai cực.', 'Xây đập thủy điện làm thay đổi hệ sinh thái vùng cửa sông.', 'Khí hậu nóng lên làm băng cực tan, nước biển dâng.'], 'A, C, D đều là chuỗi tác động giữa các thành phần; B mô tả sự phân bố theo vĩ độ (quy luật địa đới).', T[3]))
S.append(mc(5, 2, 'Phát biểu nào sau đây không đúng với vỏ địa lí?', ['Giới hạn ở trên là nơi tiếp giáp với tầng ô-dôn.', 'Giới hạn dưới của đại dương đến nơi sâu nhất.', 'Ranh giới trùng hoàn toàn với lớp vỏ Trái Đất.', 'Ranh giới có sự trùng hợp với toàn sinh quyển.'], 'Vỏ địa lí khác vỏ Trái Đất về giới hạn, chiều dày và thành phần nên không trùng hoàn toàn.', T[4]))
S.append(mc(6, 2, 'Hiện tượng đất đai bị xói mòn trơ sỏi đá là do các hoạt động chủ yếu của', ['Khai thác khoáng sản.', 'Ngăn đập làm thủy điện.', 'Phá rừng đầu nguồn.', 'Khí hậu biến đổi.'], 'Mất rừng đầu nguồn → mất lớp phủ giữ đất → xói mòn mạnh.', T[5]))
S.append(mc(7, 0, 'Theo quy luật thống nhất và hoàn chỉnh, khi xây dựng các hồ chứa nước lớn (thủy điện, thủy lợi), người ta phải quan tâm nhất đến vấn đề gì ở vùng hạ lưu?', ['Chế độ dòng chảy và hệ sinh thái vùng cửa sông bị thay đổi.', 'Nguy cơ sóng thần từ đại dương truyền vào.', 'Khí hậu vùng hạ lưu sẽ biến thành hoang mạc.', 'Mực nước ngầm vùng hạ lưu sẽ dâng cao làm ngập úng.'], 'Đập làm đổi chế độ dòng chảy → kéo theo thay đổi hệ sinh thái ở hạ lưu.', T[6]))
S.append(mc(8, 1, 'Hiện tượng ở hoang mạc A-ta-ca-ma nở hoa (năm El Niño, dòng biển ấm tiến xuống làm mưa rơi ở hoang mạc khô cằn nhất thế giới, thực vật sinh sôi rực rỡ) thể hiện sự tác động của thành phần nào đến thành phần nào?', ['Thạch quyển, thủy quyển đến sinh quyển.', 'Thủy quyển và khí quyển đến sinh quyển.', 'Khí quyển, sinh quyển đến thạch quyển.', 'Sinh quyển, thạch quyển đến thủy quyển.'], 'Dòng biển ấm (thủy quyển) + mưa (khí quyển) → thực vật nở hoa (sinh quyển).', T[7]))
S.append(tf(9, '', [(1, 'Các dãy núi cao tạo ra bức chắn địa hình, làm thay đổi sự phân bố lượng mưa giữa sườn đón gió và sườn khuất gió.'),
    (0, 'Khi địa hình được nâng cao, nhiệt độ không khí sẽ tăng lên làm cho thảm thực vật phát triển rậm rạp hơn.'),
    (1, 'Sự thay đổi của thảm thực vật theo độ cao ở miền núi là kết quả của sự thay đổi nhiệt độ và độ ẩm do địa hình mang lại.'),
    (0, 'Sự tương tác giữa địa hình - khí hậu - sinh vật ở miền núi không chịu sự chi phối của quy luật thống nhất và hoàn chỉnh.')],
    'a) Đúng · b) Sai (lên cao nhiệt độ giảm) · c) Đúng · d) Sai', 'fade').replace('<div class="card"></div>', '<div class="card">Mối quan hệ giữa địa hình, khí hậu và sinh vật được thể hiện rất rõ nét trong lớp vỏ địa lí. Sự vận động của thạch quyển tạo ra các dãy núi cao, từ đó làm thay đổi các yếu tố khí hậu và dẫn đến sự phân hóa của thảm thực vật.</div>'))
S.append(tf(10, '', [(1, 'Rừng bị phá hủy làm mất lớp phủ thực vật, khiến đất dễ bị xói mòn, rửa trôi khi có mưa lớn.'),
    (0, 'Việc phá rừng ở thượng nguồn không gây ảnh hưởng gì đến chế độ nước sông ở vùng hạ lưu.'),
    (1, 'Mất rừng làm giảm lượng nước ngấm xuống đất, dẫn đến mực nước ngầm sụt giảm.'),
    (1, 'Hậu quả của việc phá rừng minh chứng rằng con người cần phải tính toán kĩ lưỡng trước khi can thiệp vào tự nhiên để tránh phá vỡ tính thống nhất của vỏ địa lí.')],
    'a) Đúng · b) Sai · c) Đúng · d) Đúng', 'wipe').replace('<div class="card"></div>', '<div class="card">Con người là một nhân tố có tác động mạnh mẽ đến tự nhiên. Việc tàn phá rừng diện rộng ở các vùng núi thượng nguồn không chỉ làm suy giảm đa dạng sinh học mà còn gây ra nhiều hiện tượng tiêu cực ở các vùng hạ lưu sông.</div>'))

# 38 KET QUA
S.append(sl('''<p class="kick fx">Kết quả</p>
<div class="score"><svg viewBox="0 0 120 120"><defs><linearGradient id="scg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36d6d0"/><stop offset="1" stop-color="#e0a94a"/></linearGradient></defs><circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,.14)"/><circle id="scRing" cx="60" cy="60" r="50"/></svg><div class="n" id="scN">0<small>/10</small></div></div>
<h2 id="scMsg">Làm các câu trắc nghiệm để xem điểm</h2><p class="mute" id="scDetail" style="text-align:center">Đã làm 0/10 câu · đúng 0 câu</p>
<div class="qdots">''' + ''.join('<i class="qd" data-q="%d"></i>' % i for i in range(10)) + '</div>', 'fade', 'stage', 'res'))

# 39 VAN DUNG
S.append(sl(head('Vận dụng', 'Nhiệm vụ: “Phân tích một tác động của con người đến tự nhiên nơi em sống”') +
    '<p>Học sinh tạo sơ đồ để phân tích tác động của con người đến tự nhiên nơi em sống.</p>' +
    chain([dict(label='Nguyên nhân', c=TH, num=1), dict(label='Thành phần bị ảnh hưởng', c=TQ, num=2), dict(label='Hậu quả', c='#fb7185', num=3)]) +
    card('<b>Ví dụ:</b> chặt cây · xả rác xuống sông · khai thác cát · đốt rừng …', 'var(--tn)', False, True), 'iris', 'task:b', ''))

# 40 TONG KET
S.append(sl('<p class="kick fx">Tổng kết bài học</p>' + q('Vì sao cần hiểu quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí?', 'Câu hỏi cuối', False) +
    '<div class="grid g4">' + node('KHÍ HẬU', 'climate', KQ) + node('NƯỚC', 'drop', TQ) + node('ĐẤT', 'soil', TN) + node('SINH VẬT', 'leaf', SQ) + '</div>' +
    '<div class="card big" style="--c:var(--gold);text-align:center" data-step><small class="mute" style="letter-spacing:.14em;text-transform:uppercase">Thông điệp</small><br><b>Bảo vệ một thành phần tự nhiên chính là bảo vệ sự cân bằng của toàn bộ lớp vỏ địa lí.</b></div>', 'zoom', 'weave', ''))

# 41 KET
S.append(sl('''<div class="txt"><p class="kick fx">Kết thúc bài học</p><h1 class="fx d1">Tiết học đến đây<br>là kết thúc</h1><div class="rule fx d2"></div><p class="sub fx d3">Chúc các em học tốt!</p></div>''', 'fade', 'planet:end', 'end" data-finale="1'))

head_html = '''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Địa lí 10 - Bài 17 - Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí</title>
<link rel="stylesheet" href="../assets/engine.css">
<link rel="stylesheet" href="../assets/b17.css">
<link rel="stylesheet" href="../assets/anim.css">
</head>
<body>
<div id="stage">

'''
tail = '''

</div>
<div id="bar"></div><div id="num"></div><div id="blk"></div>
<div id="rot">Xoay ngang điện thoại để xem slide rõ hơn · chạm để ẩn</div>
<script src="../assets/scenes.js"></script>
<script src="../assets/b17.js"></script>
<script src="../assets/anim.js"></script>
<script src="../assets/engine.js"></script>
</body></html>
'''
os.makedirs(os.path.join(OUT, 'decks'), exist_ok=True)
html = head_html + '\n'.join(S) + tail
open(os.path.join(OUT, 'decks', 'bai-17-vo-dia-li.html'), 'w', encoding='utf8').write(html)
print(len(S), 'slides', len(html), 'bytes')
