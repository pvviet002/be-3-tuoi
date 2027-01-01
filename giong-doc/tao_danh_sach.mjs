/* Gom mọi câu cả web đọc thành danh_sach.csv. Chạy ở thư mục gốc của kho:
   npm i --no-save jsdom && node giong-doc/tao_danh_sach.mjs
   Mỗi trang được mở trong jsdom rồi lấy câu từ chính dữ liệu của trang, nên thêm chữ, thêm đồ vật thì chạy lại là đủ. */
import fs from 'fs'; import path from 'path'; import http from 'http'; import { createRequire } from 'module';
const R = process.cwd(), { JSDOM, VirtualConsole } = createRequire(path.join(process.env.KIEM || R, 'x.js'))('jsdom');
const srv = http.createServer((q, s) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.existsSync(f) ? (s.setHeader('content-type', f.endsWith('js') ? 'text/javascript' : 'text/html'), s.end(/(bai-bien|nong-trai)\.html$/.test(f) ? fs.readFileSync(f, 'utf8').replace('\nconst KHEN = ', '\nwindow.__lay = c => eval(c);\nconst KHEN = ') : fs.readFileSync(f))) : (s.statusCode = 404, s.end()); }).listen(0);
await new Promise(r => srv.on('listening', r));
const KHEN4 = `['Giỏi quá!','Đúng rồi!','Bé tuyệt vời!','Hoan hô!']`, SAI = `['Chưa đúng. Bé thử lại nhé!']`;
/* Biểu thức chạy trong trang, trả về mảng câu tiếng Việt; EN trả về câu tiếng Anh */
const VI = {
  'hoc-chu': `[...LETTERS.flatMap(L=>[cauChu(L),cauTim(L)]),...PRAISES,'Cùng chơi tìm chữ nhé!','Bé chạm vào chữ nào cũng được nhé!']`,
  'be-hoc-dem': `[...PRAISES,'Cùng đếm nào!',...NUM_WORDS.slice(1),...ITEM_TYPES.flatMap(t=>['Bé hãy kéo từng '+t.name+' vào giỏ để đếm nhé!','Có mấy '+t.name+'?',...[1,2,3,4,5].map(n=>'Có tất cả '+NUM_WORDS[n]+' '+t.name+'.')]),'Bé đếm rồi kéo số đúng vào ô nhé!',...[1,2,3,4,5].flatMap(n=>['Đây là số '+NUM_WORDS[n]+'.',NUM_WORDS.slice(1,n+1).join(', ')+'.']),'Bé đếm lại rồi thử nữa nhé!','Hoan hô! Bé đã hoàn thành và nhận được huy chương vàng!']`,
  'be-phan-loai': `[...PRAISES,'Cùng sắp xếp nào!','Kéo đồ chơi vào giỏ đúng màu nhé!','Kéo đồ chơi vào giỏ có hình giống nhé!','Kéo bạn gấu vào đúng thùng: to hay nhỏ nhé!','Chưa đúng rồi. Bé thử giỏ khác nhé!',...Object.values(COLORS).map(c=>'Đây là màu '+c.name+'.'),...SHAPES.map(c=>'Đây là hình '+c.name+'.'),'Bạn gấu to.','Bạn gấu nhỏ.','Hoan hô! Bé đã hoàn thành và nhận được huy chương vàng!']`,
  'hoc-do-vat': `['Đây là cái gì nhỉ?','Thử lại nhé!',...ITEMS.map(x=>x[1]),...${KHEN4}]`,
  'tieng-con-vat': `[...ANIMALS.flatMap(a=>['Con nào kêu '+a[2]+'?',a[1]+' kêu '+a[2]]),...${KHEN4},...${SAI}]`,
  'hoc-mau': `[...COLORS.flatMap(c=>{const g=current;current=c;const q=question();current=g;return [q,'Đây là màu '+c[0]+'.']}),...${KHEN4},...${SAI}]`,
  'hinh-khoi': `[...SHAPES.flatMap(c=>{const g=current;current=c;const q=question();current=g;return [q,'Đây là '+c[0]+'.']}),...${KHEN4},...${SAI}]`,
  'so-vui': `(()=>{const o=['Bên nào có ít hơn?','Bên nào có nhiều hơn?','Số nào còn thiếu?',...PRAISES,...${SAI}];for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){if(a>b)o.push(NUM[a]+' nhiều hơn '+NUM[b]+'.',NUM[b]+' ít hơn '+NUM[a]+'.');if(a+b<=10)o.push(NUM[a]+' cộng '+NUM[b]+' bằng mấy?',NUM[a]+' cộng '+NUM[b]+' bằng '+NUM[a+b]+'.')}for(let s=1;s<=7;s++)o.push([0,1,2,3].map(i=>NUM[s+i]).join(', ')+'.');return o})()`,
  'tap-viet-so': `[...NUM.flatMap(n=>['Bé viết số '+n+' nhé!','Đây là số '+n+'.']),'Đặt ngón tay vào chấm xanh rồi kéo theo đường chấm.','Bé đã viết được rồi!',...PRAISES]`,
  'tap-viet-chu': `(()=>{const g=mode,o=[];for(const m of ['upper','lower']){mode=m;LETTERS.forEach(l=>o.push(QUESTION(l[m==='upper'?0:1])))}mode=g;return [...o,'Đặt ngón tay vào chấm xanh rồi kéo theo đường chấm.','Bé đã viết được rồi!',...PRAISES]})()`,
  'hoc-tieng-anh': `TOPICS.flatMap(t=>t.words.map(w=>w[2]))`,
  'ghep_hinh': `[...LESSON_DATA.items.map(d=>'Đây là '+d.name+'.'),'Bé hãy tìm hình và kéo vào đúng bóng đen nhé!','Chào bé! Mình cùng ghép hình nhé!','Bé đã ghép xong tất cả các hình! Bé tuyệt vời!','Tuyệt vời!','Xuất sắc!','Hoan hô bé!','Bé thông minh quá!','Bé thử lại nhé!']`,
  'bai-bien': `(()=>{const t=k=>VAT[k][0],tl=k=>VAT[k][0].toLowerCase(),m=k=>MAU[k][1],C8=['do','vang','duong','la','cam','tim','hong','nau'],L4=['do','vang','duong','trang'],o=[...KHEN];
    C8.forEach(c=>{o.push('Con cá nào '+m(c)+'?','Đây là '+m(c)+'.');[2,3].forEach(n=>o.push('Bé bắt '+SO[n]+' con cá '+m(c)+' nhé!'))});o.push('một con!','hai con!');
    L4.forEach(c=>o.push(hoa(m(c)),'Vẫn là '+m(c)+'.'));for(const d in CONG){const [a,b]=CONG[d];o.push(hoa(m(a))+' với '+m(b)+' ra '+m(d)+'!','Ra '+m(d)+' rồi!');if(d!=='vangnhat')o.push('Bé pha '+m(a)+' với '+m(b)+' nhé!','Bé pha ra '+m(d)+' nhé!')}o.push('Bé thêm màu khác nhé!');
    for(const h in HINH){o.push('Đây là '+HINH[h]+'.','Cái nào giống '+HINH[h]+'?',hoa(HINH[h]));VATHINH[h].forEach(v=>o.push('Đây là '+tl(v)+'.',t(v)+' giống '+HINH[h]+'!'))}
    TRANH.forEach(x=>o.push('Bé kéo các hình vào, xây '+x.goi+' nhé!',hoa(x.goi)+' đẹp quá!'));Object.keys(VAT).slice(0,10).forEach(v=>o.push(t(v),'Hai '+tl(v)+'!','Đây là '+tl(v)+'.'));
    o.push('Bé tìm hai bạn giống nhau nhé!','Bé tìm đủ các đôi rồi!','Cái bóng này của ai?','Bé nhìn lại cái bóng nhé!','Bé giỏi quá! Bé chơi tiếp nhé!','Chào bé! Bé chọn trò chơi nhé!','Chào bé! Con cá nào màu đỏ?');return o})()`,
  'nong-trai': `(()=>{const m=k=>MAU[k][1],o=[...KHEN];['bo','lon','meo','cho','tho','cuu','ga','gacon','ech'].forEach(k=>['to hơn','to nhất','nhỏ hơn','nhỏ nhất'].forEach(x=>o.push(ten(k)+' nào '+x+'?')));
    o.push('Bé chạm từ nhỏ đến to nhé!','Bé chạm từ to đến nhỏ nhé!','Còn bạn to hơn nữa. Bé nhìn lại nhé!','Còn bạn nhỏ hơn nữa. Bé nhìn lại nhé!','Các bạn đứng theo thứ tự rồi!','Bạn này to hơn!','Bạn này to nhất!','Bạn này nhỏ hơn!','Bạn này nhỏ nhất!');
    [...CON,...RAU].forEach(k=>o.push(ten(k)));o.push('Bạn này khác các bạn!','Bạn này khác nhóm!');
    o.push('Bạn này có bạn giống mình rồi. Bé tìm bạn khác nhé!','Các bạn này là rau quả. Bé tìm bạn khác nhóm nhé!','Các bạn này là con vật.','Bạn này quay sang hướng khác!','Bạn nào khác nhóm?','Bạn nào khác các bạn?');
    [...RAU,'nam','gacon'].forEach(k=>o.push('Xe chở '+tenT(k)+'!'));o.push('Xe tiếp theo chở gì?','Xe còn trống chở gì?','Chưa phải rồi. Bé nhìn các xe phía trước nhé!');
    for(const c in AN)o.push(ten(c),ten(AN[c][0]),ten(c)+' thích '+AN[c][1]+'.');o.push('Bé cho các bạn ăn nhé! Bạn nào thích món nào?','Các bạn no rồi!');
    TRANH.forEach(x=>o.push('Bé tô màu '+x.goi+' nhé!',hoa(x.goi)+' đẹp quá!'));o.push('Bé thích màu nào?','Bé tô khéo quá!','Cục tẩy',...TO.filter(c=>c!=='trang').map(c=>hoa(m(c))));
    o.push('Bé nghe bạn Nghé gõ, rồi gõ lại nhé!','Bé gõ trống đi nào!','Đến lượt bé!','Bé nhớ giỏi lắm!','Bé gõ trống hay quá!','Mình nghe lại nhé!','Bé giỏi quá! Bé chơi tiếp nhé!','Chào bé! Bé chọn trò chơi nhé!','Chào bé! Con nào to nhất?');return o})()`
};
const EN = {
  'hoc-tieng-anh': `[...TOPICS.flatMap(t=>t.words.map(w=>w[0])),...PRAISES,'Try again!','Try again! Count with me.',...THINGS.map(t=>'How many '+t[2]+'?'),...THINGS.flatMap(t=>NUMW.slice(1).map((n,i)=>n+' '+(i?t[2]:t[1])))]`,
  'tap-viet-abc': `(()=>{const g=mode,o=[];for(const m of ['upper','lower']){mode=m;LETTERS.forEach(l=>o.push(...QUESTION(l[m==='upper'?0:1]).match(/[^.!?]+[.!?]*/g).map(x=>x.trim())))}mode=g;return [...o,'Put your finger on the green dot.',...PRAISES]})()`
};
const cau = new Map(), en = new Map(); let G;
for (const p of new Set([...Object.keys(VI), ...Object.keys(EN)])) {
  const vc = new VirtualConsole();
  const d = await JSDOM.fromURL(`http://localhost:${srv.address().port}/${p}.html`, { runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc, beforeParse(w) { w.ResizeObserver = class { observe() { } }; w.confetti = () => { }; Object.defineProperty(w.Element.prototype, 'clientWidth', { get: () => 390 }); Object.defineProperty(w.Element.prototype, 'clientHeight', { get: () => 760 }); w.SVGElement.prototype.getTotalLength = () => 100; w.SVGElement.prototype.getPointAtLength = n => ({ x: n, y: n }); } });
  await new Promise(r => setTimeout(r, 700)); const w = d.window; G = w.BeGiong;
  for (const c of VI[p] ? (w.__lay || w.eval)(VI[p]) : []) for (const s of G.tach(c)) { const t = G.tenTep(s), x = cau.get(t) || { s, k: G.khoa(s), g: new Set() }; if (x.k !== G.khoa(s)) throw 'Trùng tên tệp: ' + x.s + ' / ' + s; x.g.add(p); cau.set(t, x); }
  for (const s of EN[p] ? w.eval(EN[p]) : []) { const t = G.tenTep(s), x = en.get(t) || { s, g: new Set() }; x.g.add(p); en.set(t, x); }
  w.close();
}
/* Nhóm cần nghe lại kỹ: âm chữ cái, số, từ đơn, tiếng kêu. Máy đọc hay sai ở những câu ngắn này */
const nhom = (s, k) => /chữ .{1,5}( nhé| trong từ .*)?$/.test(k) && /^(đây là chữ|bé hãy tìm chữ|chữ )/.test(k) ? '1-am-chu-cai' : / kêu /.test(k) ? '2-tieng-keu' : /^[^ ]+( [^ ]+){0,2}$/.test(k) && !/^(bé|đúng|giỏi|hay|hoan|xuất|tuyệt|chưa|thử|cùng|chào|đến)/.test(k) ? '3-tu-don' : /(nhiều hơn|ít hơn|cộng|số (không|một|hai|ba|bốn|năm|sáu|bảy|tám|chín))|^(một|hai|ba|bốn|năm|sáu|bảy), /.test(k) ? '4-so' : '5-cau';
const Hoa = s => s[0].toUpperCase() + s.slice(1), q = s => '"' + s.replace(/"/g, '""') + '"';
const dong = [...cau].map(([t, x]) => ({ t, s: Hoa(x.s.replace(/[:]/g, ',')).replace(/([^.!?])$/, '$1.'), n: nhom(x.s, x.k), g: [...x.g].join(' ') })).sort((a, b) => a.n.localeCompare(b.n) || a.t.localeCompare(b.t));
fs.writeFileSync('giong-doc/danh_sach.csv', '\ufeffnhom,ten_tep,cau_doc,tro_dung\n' + dong.map(d => [d.n, d.t + '.mp3', q(d.s), q(d.g)].join(',')).join('\n') + '\n');
fs.writeFileSync('giong-doc/tieng_anh.csv', '\ufefften_tep,cau_doc,tro_dung\n' + [...en].map(([t, x]) => [t + '.mp3', q(x.s), q([...x.g].join(' '))].join(',')).join('\n') + '\n');
const dem = {}; dong.forEach(d => dem[d.n] = (dem[d.n] || 0) + 1);
console.log('Tiếng Việt', dong.length, dem, '| ký tự', dong.reduce((a, d) => a + d.s.length, 0), '| Tiếng Anh', en.size); process.exit();
