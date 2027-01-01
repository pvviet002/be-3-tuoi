/* chung.js — phần sống động dùng chung: cảnh nền, bạn thỏ, luống hoa, nút về Sân Chơi.
   Chỉ NHÌN các trang (sao, lời khen, màn đang mở) rồi vẽ thêm; không đổi luật chơi và không ghi dữ liệu nào. */
(function () {
  'use strict';
  var TRO = document.body.getAttribute('data-tro') || '';
  var $ = function (s, g) { return (g || document).querySelector(s); };
  var HOA = ['#FF6FA5', '#FFCB3D', '#8D79E6', '#FF9A3D', '#4FA8F5', '#F0506E'];

  function bongHoa(i) {
    var c = HOA[i % HOA.length], n = c === '#FFCB3D' ? '#F08A24' : '#FFDD66', p = '', k;
    for (k = 0; k < 5; k++) p += '<circle cx="20" cy="9" r="7.6" transform="rotate(' + k * 72 + ' 20 18)"/>';
    return '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 24V60" stroke="#3E9A4E" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M20 48Q9 47 6 37Q18 37 20 48ZM20 54Q31 53 34 43Q22 43 20 54Z" fill="#4DB05C"/>' +
      '<g fill="' + c + '">' + p + '</g><circle cx="20" cy="18" r="6.4" fill="' + n + '"/></svg>';
  }
  /* Thỏ đứng cả người, cùng nét với thỏ ở trang chủ */
  var V = ' fill="#FFF6EA" stroke="#EFDCC6" stroke-width="3.5"';
  var THO = '<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="192" rx="52" ry="7" fill="rgba(40,80,40,.22)"/>' +
    '<ellipse cx="74" cy="40" rx="14" ry="36"' + V + ' transform="rotate(-9 74 40)"/><ellipse cx="74" cy="44" rx="6.5" ry="24" fill="#FFC9D9" transform="rotate(-9 74 44)"/>' +
    '<ellipse cx="126" cy="40" rx="14" ry="36"' + V + ' transform="rotate(9 126 40)"/><ellipse cx="126" cy="44" rx="6.5" ry="24" fill="#FFC9D9" transform="rotate(9 126 44)"/>' +
    '<path d="M62 150Q60 190 78 190H122Q140 190 138 150Z"' + V + ' stroke-linejoin="round"/><path d="M70 148Q100 168 130 148L128 160Q100 178 72 160Z" fill="var(--nhan,#FF6FA5)"/>' +
    '<circle cx="100" cy="104" r="53"' + V + '/>' +
    '<g class="mat-mo"><circle cx="81" cy="96" r="7" fill="#4A4458"/><circle cx="119" cy="96" r="7" fill="#4A4458"/><circle cx="83.5" cy="93.5" r="2.3" fill="#fff"/><circle cx="121.5" cy="93.5" r="2.3" fill="#fff"/></g>' +
    '<g class="mat-vui" stroke="#4A4458" stroke-width="4.5" fill="none" stroke-linecap="round"><path d="M73 97Q81 88 89 97"/><path d="M111 97Q119 88 127 97"/></g>' +
    '<path d="M95 108H105L100 114Z" fill="#FF8FB4"/><path d="M100 114Q100 120 93 122M100 114Q100 120 107 122" stroke="#C9A0AC" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="67" cy="110" r="7.5" fill="#FFC9D9"/><circle cx="133" cy="110" r="7.5" fill="#FFC9D9"/>' +
    '<ellipse cx="62" cy="158" rx="11" ry="15"' + V + ' transform="rotate(24 62 158)"/><ellipse cx="138" cy="158" rx="11" ry="15"' + V + ' transform="rotate(-24 138 158)"/>' +
    '<ellipse cx="84" cy="190" rx="15" ry="8"' + V + '/><ellipse cx="116" cy="190" rx="15" ry="8"' + V + '/></svg>';

  /* Mỗi trò có một món đồ riêng trên đồi, còn trời, đồi, cờ thì giống nhau cả web. Gốc toạ độ ở chân món đồ. */
  var W = ' stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';
  function khoi(x, y, c, t) { return '<rect x="' + x + '" y="' + y + '" width="46" height="46" rx="9" fill="' + c + '"' + W + '/><text x="' + (x + 23) + '" y="' + (y + 34) + '" text-anchor="middle" font-family="Baloo 2,system-ui" font-weight="800" font-size="31" fill="#fff">' + t + '</text>'; }
  function but(c) { return '<g transform="rotate(14)"><path d="M-15 0V-96H15V0L0 24Z" fill="#F7D9A8"' + W + '/><path d="M-15-4V-104H15V-4L7 2-1-4-8 2Z" fill="' + c + '"/><path d="M-5-4V-104H5V-4L-1-4Z" fill="#fff" opacity=".35"/><path d="M-5 16 0 24 5 16Z" fill="#4A4458"/><rect x="-16" y="-122" width="32" height="20" rx="9" fill="#FF8FB4"' + W + '/></g>'; }
  function xo(x, y, c) { return '<g transform="translate(' + x + ',' + y + ')"><path d="M-25-46A25 30 0 0 1 25-46" fill="none" stroke="#8B85A0" stroke-width="4"/><path d="M-28-48H28L22 0H-22Z" fill="#F4F1FA"' + W + '/><ellipse cy="-48" rx="28" ry="8" fill="' + c + '"' + W + '/><path d="M-27-44Q-22-16-14-22-8-28-4-12 2-2 6-24 10-40 27-44L28-49H-28Z" fill="' + c + '"/></g>'; }
  var DO = {
    dovat: '<path d="M-58-50H58L50 0H-50Z" fill="#E8A25C"' + W + '/><rect x="-64" y="-62" width="128" height="18" rx="9" fill="#C97F3B"' + W + '/><circle cx="-26" cy="-82" r="23" fill="#FF6B57"' + W + '/><path d="M-48-84Q-26-72-4-84" stroke="#fff" stroke-width="4" fill="none"/><rect x="8" y="-100" width="36" height="36" rx="7" fill="#43B97F"' + W + ' transform="rotate(10 26-82)"/><path d="m0-38 4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z" fill="#FFCB3D"/>',
    convat: '<path d="M-50-58 0-98 50-58V0H-50Z" fill="#E98B5B"' + W + '/><path d="M-64-52 0-106 64-52" stroke="#B9532F" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 0V-28A22 22 0 0 1 22-28V0Z" fill="#6B4630"/><path d="M-10-66h20M0-66v0" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
    mau: xo(-46, 0, '#EF4444') + xo(46, 0, '#3B82F6') + xo(0, 8, '#FACC15'),
    hinh: '<rect x="-62" y="-50" width="50" height="50" rx="8" fill="#3B82F6"' + W + '/><rect x="-8" y="-50" width="68" height="50" rx="8" fill="#FF9A3D"' + W + '/><path d="M-36-98-8-53H-64Z" fill="#FACC15"' + W + '/><circle cx="27" cy="-77" r="25" fill="#EF4444"' + W + '/>',
    anh: '<g transform="translate(0,-150)"><path d="M-46 0A46 48 0 1 1 46 0Q40 34 14 50H-14Q-40 34-46 0Z" fill="#F0506E"' + W + '/><path d="M-16-45Q-30 0-8 50M16-45Q30 0 8 50" stroke="#FFD9DF" stroke-width="5" fill="none"/><path d="M-13 50-10 70M13 50 10 70" stroke="#8B6B4A" stroke-width="3"/><rect x="-16" y="68" width="32" height="23" rx="6" fill="#C8A15C"' + W + '/></g>',
    so: khoi(-50, -46, '#FF6FA5', '1') + khoi(2, -46, '#4FA8F5', '2') + khoi(-24, -95, '#FFB414', '3'),
    vietso: but('#C026D3'), vietchu: but('#0E9F9E'), abc: but('#F59E0B'),
    ghep: '<path d="M-52-56h34a11 11 0 1 1 20 0h34v22a11 11 0 1 1 0 20V0H-52Z" fill="#43B97F"' + W + '/><path d="M-30-112h56v40H8a10 10 0 1 0-18 0h-20Z" fill="#FF9A3D"' + W + ' transform="rotate(-7)"/>'
  };
  var MAU_CO = ['#FF6FA5', '#FFCB3D', '#43B97F', '#4FA8F5', '#8D79E6', '#FF9A3D'];
  /* Cảnh nền: đồi bám chân khung, cờ và mặt trời bám đầu khung, nên màn nào cũng thấy đủ và cùng một cỡ */
  function canh() {
    var o = document.createElement('div'), co = '', i, x;
    o.className = 'c-canh'; o.setAttribute('aria-hidden', 'true');
    for (i = 0; i < 13; i++) { x = 4 + i * 74; co += '<path d="M' + x + ' ' + (4 + 20 * Math.sin((x + 14) / 920 * Math.PI)).toFixed(1) + 'l13 28 14-28" fill="' + MAU_CO[i % 6] + '"/>'; }
    var may = '<path d="M20 36a14 14 0 0 1 2-28 19 19 0 0 1 36-4 13 13 0 0 1 10 32z" fill="#fff"/>';
    var cay = '<rect x="-5" y="26" width="10" height="26" rx="5" fill="#B07B4C"/><circle cx="-14" cy="14" r="17" fill="#5FBF5F"/><circle cx="14" cy="14" r="17" fill="#6FCB6F"/><circle cy="-2" r="19" fill="#7DD87D"/><circle cx="-6" cy="8" r="3" fill="#FF6FA5"/><circle cx="10" cy="2" r="3" fill="#FFCB3D"/>';
    var tia = ''; for (i = 0; i < 8; i++) tia += '<path d="M0-50V-62" transform="rotate(' + i * 45 + ')"/>';
    o.innerHTML =
      '<svg class="c-may c-may1" viewBox="-2 -14 84 54">' + may + '</svg><svg class="c-may c-may2" viewBox="-2 -14 84 54">' + may + '</svg>' +
      '<svg class="c-troi" viewBox="-70 -70 140 140"><g class="c-tia" stroke="#FFD970" stroke-width="8" stroke-linecap="round">' + tia + '</g><circle r="38" fill="#FFCB3D"/><circle cx="-12" cy="-3" r="4" fill="#7A5C00"/><circle cx="12" cy="-3" r="4" fill="#7A5C00"/><path d="M-10 9Q0 17 10 9" stroke="#7A5C00" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-20" cy="6" r="5" fill="#FFB3C1"/><circle cx="20" cy="6" r="5" fill="#FFB3C1"/></svg>' +
      '<svg class="c-co" viewBox="0 0 920 60" preserveAspectRatio="xMidYMin slice"><path d="M-10 4Q460 48 930 4" fill="none" stroke="#fff" stroke-width="5"/><g stroke="#fff" stroke-width="2.5" stroke-linejoin="round">' + co + '</g></svg>' +
      '<svg class="c-doi" viewBox="0 340 920 280" preserveAspectRatio="xMidYMax slice"><ellipse cx="180" cy="710" rx="540" ry="215" fill="#93DE93"/>' + (TRO === 'nha' ? '' : '<g transform="translate(345,478) scale(1.1)">' + cay + '</g>') +
      '<ellipse cx="760" cy="730" rx="580" ry="240" fill="#6FC96F"/><g transform="translate(570,532)">' + (DO[TRO] || '') + '</g><ellipse cx="460" cy="780" rx="660" ry="245" fill="#55B855"/></svg>';
    return o;
  }

  function choiLop(e, lop, ms) { e.classList.remove(lop); void e.offsetWidth; e.classList.add(lop); setTimeout(function () { e.classList.remove(lop); }, ms); }
  function vui(tho, ms) { choiLop(tho, 'nhay', 950); tho.classList.add('vui'); clearTimeout(tho._v); tho._v = setTimeout(function () { tho.classList.remove('vui'); }, ms || 1800); }

  function mung(n) {
    var o = document.createElement('div'), i, t = '';
    o.className = 'c-mung'; o.setAttribute('role', 'status');
    for (i = 0; i < 26; i++) t += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;background:' + HOA[i % 6] + ';animation-delay:' + (Math.random() * .7).toFixed(2) + 's;--lx:' + (Math.random() * 120 - 60 | 0) + 'px;--q:' + (Math.random() * 900 - 450 | 0) + 'deg"></i>';
    o.innerHTML = t + '<div class="bien"><span class="vui">' + THO + '</span>' + n + ' ngôi sao rồi!</div>';
    document.body.appendChild(o); setTimeout(function () { o.remove(); }, 2700);
  }

  function khungChuan() {
    var st = $('main.stage'), bar = $('.bar', st), mute = $('#mute'), sc = $('#score');
    st.insertBefore(canh(), st.firstChild);
    if (mute && bar) bar.insertBefore(mute, sc);
    var vuon = document.createElement('div'); vuon.className = 'c-vuon'; vuon.setAttribute('aria-hidden', 'true'); st.appendChild(vuon);
    var tho = document.createElement('button'); tho.type = 'button'; tho.className = 'c-tho'; tho.setAttribute('aria-label', 'Bạn thỏ'); tho.innerHTML = THO; st.appendChild(tho);
    tho.addEventListener('click', function () { vui(tho, 1200); });

    var so = function () { return parseInt((sc.textContent.match(/\d+/) || [0])[0], 10); }, cu = so();
    new MutationObserver(function () {
      var n = so(); if (n === cu) return;
      if (n > cu) {
        vui(tho); choiLop(sc, 'nay', 520);
        if (n % 5 === 0) setTimeout(function () { mung(n); }, 350);
      }
      cu = n;
      var can = Math.min(n, 10);
      while (vuon.children.length > can) vuon.removeChild(vuon.lastChild);
      while (vuon.children.length < can) { var h = document.createElement('div'); h.className = 'c-hoa'; h.innerHTML = bongHoa(vuon.children.length); vuon.appendChild(h); }
    }).observe(sc, { childList: true, characterData: true, subtree: true });

    [].forEach.call(document.querySelectorAll('.praise'), function (p) {
      new MutationObserver(function () {
        var chua = /thử lại|try again/i.test(p.textContent);
        p.classList.toggle('chua', chua);
        if (chua) choiLop(tho, 'nghieng', 720);
      }).observe(p, { childList: true, characterData: true, subtree: true });
    });
  }

  /* Ba trò có trang bìa riêng: ở bìa nút nhà về Sân Chơi, trong màn chơi nút mũi tên về bìa */
  function coBia() {
    var nha = $('#btn-home'), bia = $('#screen-home'), loa = $('#btn-sound'), to = $('#btn-fs');
    var oBia = function () { return !bia.classList.contains('hidden'); };
    function ve() {
      nha.classList.toggle('i-nha', oBia()); nha.classList.toggle('i-ve', !oBia());
      var t = oBia() ? 'Về Sân Chơi Của Bé' : 'Về trang bìa'; nha.setAttribute('aria-label', t); nha.title = t;
    }
    nha.addEventListener('click', function (e) { if (!oBia()) return; e.stopImmediatePropagation(); e.preventDefault(); location.href = 'index.html'; }, true);
    new MutationObserver(ve).observe(bia, { attributes: true, attributeFilter: ['class'] }); ve();
    var st = $('.garden-stage') || $('.stage'); st.insertBefore(canh(), st.firstChild);
    loa.classList.add('i-loa'); to.classList.add('i-to');
    function veLoa() { var s = $('#sound-label'), tat = s ? s.textContent.trim() === '🔇' : (typeof soundOn !== 'undefined' && !soundOn); loa.classList.toggle('tat', tat); loa.setAttribute('aria-pressed', String(!tat)); }
    new MutationObserver(veLoa).observe(loa, { childList: true, characterData: true, subtree: true }); veLoa();
    var sao = $('#star-display'), chip = sao && sao.parentNode, s0 = sao && +sao.textContent;
    if (sao) new MutationObserver(function () { var n = +sao.textContent; if (n > s0 && s0 !== 0) choiLop(chip, 'nay', 520); s0 = n; }).observe(sao, { childList: true, characterData: true, subtree: true });
  }

  function trangChu() {
    var st = $('.stage'); st.insertBefore(canh(), st.firstChild);
    var tho = $('.header .mascot'), dau = $('.header'), vuon = $('#vuon'), LOI = ['Chào bé!', 'Mình chơi nhé!', 'Hi hi!', 'Bé giỏi lắm!'], k = 0, hen;
    function chao() {
      choiLop(tho, 'nhay', 950); tho.classList.add('vui');
      var c = $('.loi-tho'); if (c) c.remove();
      c = document.createElement('div'); c.className = 'loi-tho'; c.textContent = LOI[k++ % LOI.length]; dau.appendChild(c);
      clearTimeout(hen); hen = setTimeout(function () { c.remove(); tho.classList.remove('vui'); }, 2600);
    }
    if (tho) { tho.addEventListener('click', chao); setTimeout(chao, 900); }
    /* Bố mẹ tắt hết trò trong một nhóm thì ẩn luôn tên nhóm */
    function anNhom() { [].forEach.call(document.querySelectorAll('.khu'), function (k) { k.style.display = [].some.call(k.querySelectorAll('.card'), function (c) { return c.style.display !== 'none'; }) ? '' : 'none'; }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', anNhom); else anNhom();
    if (!vuon || !window.BeTracker) return;
    /* Vườn hoa hôm nay: số câu bé trả lời đúng, đọc từ nhật ký có sẵn của khu phụ huynh */
    var d = BeTracker.load(BeTracker.PK, {})[BeTracker.dayKey()] || {}, n = 0, g, i, t = '';
    for (g in d) n += d[g].correct || 0;
    for (i = 0; i < Math.min(n, 40); i++) t += '<div class="c-hoa" style="animation-delay:' + (i * .04).toFixed(2) + 's">' + bongHoa(i * 7 % 6 + (i / 6 | 0)) + '</div>';
    vuon.querySelector('.hang').innerHTML = t;
    vuon.querySelector('p').textContent = n ? 'Hôm nay vườn của bé nở ' + n.toLocaleString('vi-VN') + ' bông hoa' : 'Trả lời đúng một câu, vườn nở một bông hoa';
  }

  if ($('main.stage') && document.body.classList.contains('san')) khungChuan();
  else if (document.body.classList.contains('canh')) coBia();
  else if (TRO === 'ghep') document.body.insertBefore(canh(), document.body.firstChild);
  else if (TRO === 'nha') trangChu();

  /* Màn nghỉ (bố mẹ tắt trò, hết giờ): bạn thỏ ngủ thay cho mặt ngủ */
  function ngu() { var o = document.getElementById('be-lock'), m = o && o.firstChild; if (m && !m.querySelector('svg')) { m.className = 'vui'; m.innerHTML = THO; m.firstChild.style.cssText = 'width:170px;height:170px'; } }
  ngu(); new MutationObserver(ngu).observe(document.body, { childList: true });
})();
