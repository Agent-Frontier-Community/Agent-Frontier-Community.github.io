"""重制联系方式里的二维码：同样的尺寸、密度和样式，输出到 public/qr/。

用法：改下面的链接，然后运行 python3 scripts/make-qr.py（需要 pip install "qrcode[pil]"）。
微信群码每 7 天过期：用扫码工具读出新群码里的链接，替换 wechat-group，
再改 src/site.ts 里对应的 expires。
"""
from pathlib import Path

import qrcode
from PIL import Image, ImageColor, ImageDraw
from qrcode.constants import ERROR_CORRECT_H, ERROR_CORRECT_M, ERROR_CORRECT_Q

ROOT = Path(__file__).resolve().parent.parent
# 颜色取品牌色的加深版：和白底的对比度要在 4.5 左右，太浅会扫不出来。
CODES = {
    'wechat-mp': ('#0a7f45', 'http://weixin.qq.com/r/mp/USDl-SPEyH63rWee93VD'),
    'xiaohongshu': ('#d81e3a', 'http://xhslink.com/m/61pZVu3QgPP'),
    'bilibili': ('#cf3a6e', 'https://b23.tv/4cpyc3Y'),
    'feishu-group': ('#2456d6', 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=9d0p2a2a-4974-4682-92b2-d114f30f3331&qr_code=true'),
    'wechat-group': ('#0a7f45', 'https://weixin.qq.com/g/AwYAAPGyBv2Yi7KpglFOQkHToM3zJTJ9_PyCTfg9-X18U0J5xmFKpHvftIgPFx3H'),
}

VERSION = 7          # 统一为 45×45 格，五个码密度一致
N = 17 + 4 * VERSION
QUIET = 2            # 图内留白，页面上的白色卡片会再补足
UNIT = 64            # 绘制时每格的像素，最后缩小以抗锯齿
SIZE = 784           # 输出边长
WHITE = (255, 255, 255)
LOGO = 9             # 中心标志占的格数


def matrix(data):
    # 在固定版本下用能放得下的最高纠错等级
    for level in (ERROR_CORRECT_H, ERROR_CORRECT_Q, ERROR_CORRECT_M):
        qr = qrcode.QRCode(version=VERSION, error_correction=level, border=0)
        qr.add_data(data)
        try:
            qr.make(fit=False)
            return qr.get_matrix()
        except qrcode.exceptions.DataOverflowError:
            continue
    raise SystemExit(f'链接太长，请调大 VERSION：{data}')


def draw(data, color, mark):
    m = matrix(data)
    ink = ImageColor.getrgb(color)
    logo = Image.new('RGB', mark.size, WHITE)
    logo.paste(ink, (0, 0), mark)
    side = (N + 2 * QUIET) * UNIT
    img = Image.new('RGB', (side, side), WHITE)
    d = ImageDraw.Draw(img)

    def box(x, y, w, h, r, fill, inset=0.0):
        a = [(QUIET + x + inset) * UNIT, (QUIET + y + inset) * UNIT,
             (QUIET + x + w - inset) * UNIT - 1, (QUIET + y + h - inset) * UNIT - 1]
        d.rounded_rectangle(a, radius=r * UNIT, fill=fill)

    eyes = [(0, 0), (N - 7, 0), (0, N - 7)]
    in_eye = lambda x, y: any(ex <= x < ex + 7 and ey <= y < ey + 7 for ex, ey in eyes)
    lo = (N - LOGO) // 2
    in_logo = lambda x, y: lo <= x < lo + LOGO and lo <= y < lo + LOGO

    for y in range(N):
        for x in range(N):
            if m[y][x] and not in_eye(x, y) and not in_logo(x, y):
                box(x, y, 1, 1, 0.3, ink, inset=0.04)
    for x, y in eyes:
        box(x, y, 7, 7, 1.7, ink)
        box(x + 1, y + 1, 5, 5, 1.0, WHITE)
        box(x + 2, y + 2, 3, 3, 0.7, ink)

    w = int((LOGO - 0.6) * UNIT)
    p = (side - w) // 2
    img.paste(logo.resize((w, w), Image.LANCZOS), (p, p))
    return img.resize((SIZE, SIZE), Image.LANCZOS)


def load_logo():
    # 从头像里取出标志本身，去掉四周留白，作为上色用的蒙版
    g = Image.open(ROOT / 'brand/avatar-light-1024.png').convert('L')
    mask = g.point(lambda v: max(0, min(255, int((235 - v) * 255 / 190))))
    mask = mask.crop(mask.getbbox())
    s = max(mask.size)
    out = Image.new('L', (s, s), 0)
    out.paste(mask, ((s - mask.width) // 2, (s - mask.height) // 2))
    return out


if __name__ == '__main__':
    mark = load_logo()
    for name, (color, data) in CODES.items():
        out = ROOT / 'public/qr' / f'{name}.png'
        draw(data, color, mark).quantize(32).save(out, optimize=True)
        print(out.relative_to(ROOT), out.stat().st_size // 1024, 'KB')
