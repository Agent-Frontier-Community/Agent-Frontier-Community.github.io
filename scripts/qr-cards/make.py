#!/usr/bin/env python3
"""生成统一样式的渠道二维码和卡片图片。

内容都在 channels.json 里，改完运行：

    python3 make.py              # 二维码 + 卡片
    python3 make.py --qr-only    # 只要二维码（不需要 Chrome）

二维码用 Pillow 绘制；卡片用本机的 Chrome / Edge 无界面截图。
"""
import argparse
import html
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

import qrcode
from PIL import Image, ImageColor, ImageDraw
from qrcode.constants import ERROR_CORRECT_H, ERROR_CORRECT_M, ERROR_CORRECT_Q

HERE = Path(__file__).resolve().parent
ASSETS = HERE / 'assets'

# ---- 二维码样式 ----
VERSION = 7          # 统一为 45×45 格，所有码密度一致
N = 17 + 4 * VERSION
QUIET = 2            # 图内留白，卡片的白底会再补足
UNIT = 64            # 绘制时每格的像素，最后缩小以抗锯齿
SIZE = 784           # 输出边长（像素）
LOGO = 9             # 中心标志占的格数
WHITE = (255, 255, 255)

# ---- 卡片样式 ----
CARD_W = 216         # 卡片图片的宽（CSS 像素，含四周白边）
CARD_SCALE = 5       # 放大倍数：216 × 5 = 1080 像素宽

CARD_HTML = """<!doctype html><meta charset="utf-8"><style>
*{{box-sizing:border-box}}
body{{margin:0;background:#fff;color:#0c0e13;line-height:1.75;-webkit-font-smoothing:antialiased;
  font-family:'PingFang SC','Hiragino Sans GB','Noto Sans SC','Microsoft YaHei',system-ui,sans-serif}}
.box{{width:{w}px;height:{h}px;padding:12px}}
.card{{--brand:{brand};height:100%;display:flex;flex-direction:column;align-items:center;overflow:hidden;
  text-align:center;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--brand) 55%,#fff)}}
.head{{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:9.6px 6px;
  font-weight:600;font-size:16px;line-height:1.5;background:color-mix(in srgb,var(--brand) 9%,#fff)}}
.head img{{width:24px;height:24px;display:block}}
.code{{width:calc(100% - 16px);display:block;margin:9.6px 0 5.6px}}
.cap{{flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:7px}}
.cap b{{font-weight:600;font-size:15.2px;line-height:1.6}}
.cap span{{color:#565c6b;font-size:13.6px;line-height:1.6}}
.cap .note{{color:#6a7180;font-size:12.5px}}
</style><div class="box"><div class="card">
<div class="head"><img src="{logo}" alt="">{name}</div>
<img class="code" src="{qr}" alt="">
<div class="cap"><b>{community}</b><span>{hint}</span>{note}</div>
</div></div>"""


def matrix(url):
    """在固定版本下用能放得下的最高纠错等级，返回黑白格矩阵。"""
    for level in (ERROR_CORRECT_H, ERROR_CORRECT_Q, ERROR_CORRECT_M):
        qr = qrcode.QRCode(version=VERSION, error_correction=level, border=0)
        qr.add_data(url)
        try:
            qr.make(fit=False)
            return qr.get_matrix()
        except qrcode.exceptions.DataOverflowError:
            continue
    raise SystemExit(f'链接太长，请调大 make.py 里的 VERSION：{url}')


def load_mark():
    """从社区头像（浅底深色）里取出标志本身，作为上色用的蒙版。"""
    g = Image.open(ASSETS / 'community.png').convert('L')
    mask = g.point(lambda v: max(0, min(255, int((235 - v) * 255 / 190))))
    mask = mask.crop(mask.getbbox())
    s = max(mask.size)
    out = Image.new('L', (s, s), 0)
    out.paste(mask, ((s - mask.width) // 2, (s - mask.height) // 2))
    return out


def draw_qr(url, color, mark):
    m = matrix(url)
    ink = ImageColor.getrgb(color)
    side = (N + 2 * QUIET) * UNIT
    img = Image.new('RGB', (side, side), WHITE)
    d = ImageDraw.Draw(img)

    def box(x, y, size, radius, fill, inset=0.0):
        a = [(QUIET + x + inset) * UNIT, (QUIET + y + inset) * UNIT,
             (QUIET + x + size - inset) * UNIT - 1, (QUIET + y + size - inset) * UNIT - 1]
        d.rounded_rectangle(a, radius=radius * UNIT, fill=fill)

    eyes = [(0, 0), (N - 7, 0), (0, N - 7)]
    lo = (N - LOGO) // 2

    def reserved(x, y):
        in_eye = any(ex <= x < ex + 7 and ey <= y < ey + 7 for ex, ey in eyes)
        return in_eye or (lo <= x < lo + LOGO and lo <= y < lo + LOGO)

    # 普通格：略带圆角的小方块
    for y in range(N):
        for x in range(N):
            if m[y][x] and not reserved(x, y):
                box(x, y, 1, 0.3, ink, inset=0.04)
    # 三个定位角
    for x, y in eyes:
        box(x, y, 7, 1.7, ink)
        box(x + 1, y + 1, 5, 1.0, WHITE)
        box(x + 2, y + 2, 3, 0.7, ink)
    # 中心标志，染成同色
    w = int((LOGO - 0.6) * UNIT)
    p = (side - w) // 2
    img.paste(ink, (p, p), mark.resize((w, w), Image.LANCZOS))
    return img.resize((SIZE, SIZE), Image.LANCZOS).quantize(32)


def find_browser():
    if os.environ.get('CHROME'):
        return os.environ['CHROME']
    for name in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser',
                 'chrome', 'msedge', 'microsoft-edge'):
        if shutil.which(name):
            return shutil.which(name)
    for path in (
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        r'C:\Program Files\Google\Chrome\Application\chrome.exe',
        r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    ):
        if Path(path).exists():
            return path
    raise SystemExit('没找到 Chrome 或 Edge。装一个，或用环境变量 CHROME 指定路径；只要二维码可加 --qr-only。')


def render_card(browser, channel, community, qr_path, out, height):
    e = html.escape
    note = channel.get('note')
    page = CARD_HTML.format(
        w=CARD_W, h=height, brand=channel['brand'],
        logo=(ASSETS / channel['logo']).as_uri(), qr=qr_path.resolve().as_uri(),
        name=e(channel['name']), community=e(community), hint=e(channel['hint']),
        note=f'<span class="note">{e(note)}</span>' if note else '',
    )
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        src, shot = Path(tmp) / 'card.html', Path(tmp) / 'card.png'
        src.write_text(page, encoding='utf-8')
        subprocess.run([
            browser, '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--allow-file-access-from-files', f'--user-data-dir={tmp}/profile',
            f'--force-device-scale-factor={CARD_SCALE}', f'--window-size={CARD_W},{height}',
            f'--screenshot={shot}', src.as_uri(),
        ], check=True, timeout=60, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if not shot.exists():
            raise SystemExit(f'卡片截图失败：{channel["name"]}')
        shutil.copyfile(shot, out)


def main():
    ap = argparse.ArgumentParser(description='生成渠道二维码和卡片图片')
    ap.add_argument('--config', type=Path, default=HERE / 'channels.json')
    ap.add_argument('--qr-out', type=Path, default=HERE / 'output/qr', help='二维码输出目录')
    ap.add_argument('--cards-out', type=Path, default=HERE / 'output/cards', help='卡片输出目录')
    ap.add_argument('--qr-only', action='store_true', help='只生成二维码，不生成卡片')
    args = ap.parse_args()

    config = json.loads(args.config.read_text(encoding='utf-8'))
    channels = config['channels']
    mark = load_mark()
    args.qr_out.mkdir(parents=True, exist_ok=True)
    for c in channels:
        draw_qr(c['url'], c['ink'], mark).save(args.qr_out / f'{c["id"]}.png', optimize=True)
        print('二维码', args.qr_out / f'{c["id"]}.png')
    if args.qr_only:
        return

    browser = find_browser()
    args.cards_out.mkdir(parents=True, exist_ok=True)
    # 只要有一张带备注，所有卡片都加高，保证尺寸一致
    height = 336 if any(c.get('note') for c in channels) else 320
    for c in channels:
        out = args.cards_out / f'{c["name"]}.png'
        render_card(browser, c, config['community'], args.qr_out / f'{c["id"]}.png', out, height)
        print('卡片', out)


if __name__ == '__main__':
    main()
