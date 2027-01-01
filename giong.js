/* giong.js — bộ phát giọng đọc dùng chung cho mọi trò.
   Tiếng Việt: chỉ phát câu thu sẵn trong thư mục giong/ (danh sách ở giong-ds.js). Câu nào chưa có tệp thì im lặng,
   KHÔNG dùng giọng của máy, vì giọng máy đọc sai dấu tiếng Việt.
   Tiếng Anh: có tệp thì phát tệp, chưa có thì dùng giọng tiếng Anh của máy.
   Dùng:  BeGiong.noi('Giỏi quá! Đây là màu đỏ.', xong)   tách thành từng câu, phát nối nhau, xong thì gọi xong()
          BeGiong.chuoi([['dog','en'],['con chó','vi']], xong)     BeGiong.im() để dừng */
(function () {
  'use strict';
  var DS = window.BE_GIONG || { v: '0', t: {} }, GOC = 'giong/';
  var luot = 0, xongCu = null, cho = null, mo = false, may = null, url = {}, thu = [];
  var synth = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null;

  /* Tên tệp tính thẳng từ câu: bỏ dấu câu, chữ thường, thêm mã 4 ký tự để "chữ a" và "chữ á" không trùng nhau */
  function khoa(c) { return String(c).normalize('NFC').toLowerCase().replace(/[.,!?:;…"“”()\/–—-]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function tenTep(c) {
    var k = khoa(c), h = 2166136261, i;
    for (i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); }
    h = ((h >>> 16) ^ h) & 0xffff;
    return k.replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44).replace(/-$/, '') + '-' + ('000' + h.toString(16)).slice(-4);
  }
  function tach(c) { return (String(c).match(/[^.!?…]+[.!?…]*/g) || []).map(function (s) { return s.trim(); }).filter(function (s) { return khoa(s); }); }

  function tai(t) {
    if (url[t]) return url[t];
    return url[t] = fetch(GOC + t + '.mp3?v=' + DS.v).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return URL.createObjectURL(b); }).catch(function (e) { delete url[t]; throw e; });
  }
  function loa() { if (!may) { may = new Audio(); may.preload = 'auto'; } return may; }

  function phatTep(t, l) {
    return tai(t).then(function (u) {
      if (l !== luot) return;
      return new Promise(function (ok, hong) {
        var a = loa(), het = setTimeout(ok, ((DS.t[t] || 4) + 1.5) * 1000);
        function xong() { clearTimeout(het); a.onended = a.onerror = null; ok(); }
        a.onended = xong; a.onerror = xong; a.src = u;
        var p = a.play(); if (p && p.catch) p.catch(function (e) { clearTimeout(het); hong(e); });
      });
    });
  }
  function phatMay(c, l) {
    if (!synth) return nghi(500);
    return new Promise(function (ok) {
      var v = synth.getVoices() || [], u = new SpeechSynthesisUtterance(c), het = setTimeout(ok, 1500 + c.length * 150);
      var g = v.filter(function (x) { return /^en[-_]US/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0];
      u.lang = 'en-US'; if (g) u.voice = g; u.rate = .78; u.pitch = 1.1;
      u.onend = u.onerror = function () { clearTimeout(het); ok(); };
      may_u = u; synth.speak(u);
    });
  }
  var may_u = null;   /* giữ tham chiếu, Safari có lúc dọn mất câu đang đọc */
  function nghi(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Dừng ngay. Người đang chờ câu cũ vẫn được báo là xong, để trò chơi không bị kẹt khi bé bấm nghe lại */
  function im() { luot++; cho = null; if (xongCu) { setTimeout(xongCu, 0); xongCu = null; } if (may) { may.onended = may.onerror = null; try { may.pause(); } catch (e) {} } if (synth) try { synth.cancel(); } catch (e) {} }

  function chuoi(ds, xong) {
    im();
    var l = luot, viec = []; xongCu = xong || null;
    ds.forEach(function (d) { (d[1] === 'en' ? [d[0]] : tach(d[0])).forEach(function (c) { viec.push([c, d[1]]); }); });
    viec.forEach(function (v) { var t = tenTep(v[0]); v.push(DS.t[t] !== undefined ? t : ''); if (v[2]) tai(t).catch(function () {}); else if (v[1] !== 'en' && thu.indexOf(v[0]) < 0) thu.push(v[0]); });
    return viec.reduce(function (p, v) {
      return p.then(function () {
        if (l !== luot) return;
        if (!v[2]) return v[1] === 'en' ? phatMay(v[0], l) : nghi(350 + v[0].length * 45);
        return phatTep(v[2], l).catch(function (e) {
          /* Điện thoại chưa cho phát tiếng trước lần chạm đầu: nhớ lại, chạm một cái là đọc */
          if (e && e.name === 'NotAllowedError' && l === luot) cho = ds;
          return v[1] === 'en' ? phatMay(v[0], l) : nghi(400);
        });
      });
    }, Promise.resolve()).then(function () { if (l !== luot) return; xongCu = null; if (xong) xong(); });
  }

  /* Mở loa ngay trong lần chạm đầu (bắt buộc trên iPhone, iPad) */
  var IM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function moLoa() {
    if (mo) return; mo = true;
    ['pointerup', 'touchend', 'keydown'].forEach(function (e) { document.removeEventListener(e, moLoa, true); });
    var a = loa(), c = cho, l = luot;
    if (a.paused) { a.src = IM; var p = a.play(); if (p && p.catch) p.catch(function () {}); }
    if (c) setTimeout(function () { if (l === luot && cho === c) chuoi(c); }, 60);
  }
  ['pointerup', 'touchend', 'keydown'].forEach(function (e) { document.addEventListener(e, moLoa, true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) im(); });
  window.addEventListener('pagehide', im);

  /* Tải dần cả bộ giọng để mất mạng vẫn nghe được: chỉ khi máy rảnh, có Wi-Fi hoặc không bật tiết kiệm dữ liệu */
  function taiDan() {
    var n = navigator.connection || {}, t = Object.keys(DS.t), i = 0;
    if (!t.length || !('caches' in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller || n.saveData || n.type === 'cellular') return;
    caches.open('giong-' + DS.v).then(function (c) {
      return c.keys().then(function (k) {
        var co = {}; k.forEach(function (r) { co[r.url.split('/').pop().split('?')[0]] = 1; });
        t = t.filter(function (x) { return !co[x + '.mp3']; });
        (function tiep() { if (i >= t.length || document.hidden) return; fetch(GOC + t[i++] + '.mp3?v=' + DS.v).then(function () { setTimeout(tiep, 120); }, function () {}); })();
      });
    }).catch(function () {});
  }
  window.addEventListener('load', function () { setTimeout(taiDan, 6000); });

  window.BeGiong = {
    noi: function (c, xong) { return chuoi([[c, 'vi']], xong); }, chuoi: chuoi, im: im,
    tenTep: tenTep, tach: tach, khoa: khoa, thieu: thu, co: function () { return Object.keys(DS.t).length; }
  };
})();
