#!/usr/bin/env python3
"""Biến các tệp âm thanh thô thành bộ giọng của web.
Chạy ở thư mục gốc của kho:   python giong-doc/xu_ly.py <thư mục tệp thô>
Tệp thô: tên trùng cột ten_tep trong giong-doc/danh_sach.csv, đuôi .wav (hoặc .mp3, .flac, .m4a).
Kết quả: giong/<ten_tep>.mp3 và giong-ds.js. Chạy lại nhiều lần được; câu thu lại thì chép đè tệp thô rồi chạy lại.
Cần ffmpeg trong PATH. Chỉ dùng thư viện có sẵn của Python."""
import csv, json, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

THO = Path(sys.argv[1]); DANH = Path('giong-doc/danh_sach.csv'); RA = Path('giong'); RA.mkdir(exist_ok=True)
DICH, DINH = -19.0, -2.0   # độ to trung bình (dB RMS, phần có tiếng) và đỉnh cho phép (dB)
CAT = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,'
       'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse')

def ff(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', *a], capture_output=True, text=True, encoding='utf8', errors='replace')
def tim(ten):
    for d in ('.wav', '.flac', '.m4a', '.mp3'):
        if (THO / (ten + d)).exists(): return THO / (ten + d)
def lam(h):
    ten = h['ten_tep'][:-4]; f = tim(ten)
    if not f: return ten, None, 'thiếu'
    do = ff('-i', str(f), '-af', CAT + ',volumedetect', '-f', 'null', '-').stderr
    tb, dinh = re.search(r'mean_volume: (-?[\d.]+)', do), re.search(r'max_volume: (-?[\d.]+)', do)
    if not tb or float(dinh[1]) < -40: return ten, None, 'gần như không có tiếng'
    tang = min(DICH - float(tb[1]), DINH - float(dinh[1]) + 4)   # cho bộ hãm đỉnh gánh tối đa 4 dB
    ra = RA / (ten + '.mp3')
    r = ff('-y', '-i', str(f), '-af', f'{CAT},volume={tang:.2f}dB,alimiter=limit={10 ** (DINH / 20):.3f}:level=disabled,aresample=24000',
           '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', str(ra))
    if r.returncode: return ten, None, r.stderr[-200:]
    g = re.search(r'time=(\d+):(\d+):([\d.]+)', r.stderr.split('\r')[-1]) or re.findall(r'time=(\d+):(\d+):([\d.]+)', r.stderr)[-1]
    giay = int(g[1]) * 60 + float(g[2]) if not hasattr(g, 'group') else int(g[2]) * 60 + float(g[3])
    chu = len(h['cau_doc'])
    return ten, round(giay, 2), 'ngắn bất thường' if giay < .25 + chu * .03 else 'dài bất thường' if giay > 1.6 + chu * .14 else ''

ds = list(csv.DictReader(DANH.open(encoding='utf-8-sig')))
with ThreadPoolExecutor(os.cpu_count() or 4) as p: kq = list(p.map(lam, ds))
t = {ten: g for ten, g, _ in kq if g}
Path('giong-ds.js').write_text('/* Danh sách câu đã thu: { tên tệp: số giây }. Tệp này do giong-doc/xu_ly.py ghi ra, không sửa tay. */\n'
    'window.BE_GIONG = ' + json.dumps({'v': time.strftime('%Y%m%d%H%M'), 't': t}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf8')
for ten, g, loi in kq:
    if loi: print(f'{loi:28} {ten}' + (f'  ({g} giây)' if g else ''))
print(f'Xong {len(t)}/{len(ds)} câu, {sum(t.values()) / 60:.1f} phút, {sum((RA / (x + ".mp3")).stat().st_size for x in t) / 1e6:.1f} MB')
