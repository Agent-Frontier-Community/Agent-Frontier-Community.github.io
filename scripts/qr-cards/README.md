# 渠道二维码与卡片生成工具

把各平台的二维码重绘成同样的尺寸、密度和样式，并生成带 logo 和品牌色边框的卡片图片。

## 使用

需要 Python 3.10 以上；生成卡片还需要本机装有 Chrome 或 Edge。

```bash
python3 -m pip install -r requirements.txt
```

```bash
python3 make.py
```

结果在 `output/qr/`（784×784 的二维码）和 `output/cards/`（1080 像素宽的卡片）。只要二维码时加 `--qr-only`，这时不需要浏览器。

## 换一个二维码

1. 读出新二维码里的链接：用手机系统相机或任意扫码工具对准它，复制识别出的网址。
2. 打开 `channels.json`，替换对应渠道的 `url`。
3. 重新运行 `python3 make.py`，用手机扫一遍确认。

## channels.json 的字段

| 字段 | 含义 |
| --- | --- |
| `community` | 卡片上的社区名 |
| `id` | 二维码的文件名 |
| `name` | 渠道名，也是卡片的文件名 |
| `hint` | 扫码说明 |
| `note` | 可选，多一行小字，例如“12 月 23 日前有效” |
| `logo` | `assets/` 里的平台图标 |
| `brand` | 边框和顶部底色 |
| `ink` | 二维码颜色，用品牌色的加深版，太浅会扫不出来 |
| `url` | 二维码的内容 |

二维码中间的标志是 `assets/community.png`，换成别的图时用浅底深色的。二维码和卡片的尺寸在 `make.py` 顶部调整。
