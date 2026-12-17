# 知行 · AgentFrontier

关注 AI Agent 的开放学术社区网站。Astro 静态站，部署在 GitHub Pages。

## 本地开发

```bash
npm install
```

```bash
npm run dev
```

## 日常更新

| 要做的事 | 改哪里 |
| --- | --- |
| 新增一期说文（Talk） | 复制 `src/content/talks/_template.md` 并改名 |
| Talk 结束后补回放 | 在该期文件头部填 `video` / `slides` / `paper` 链接 |
| 发一篇笔谈（Blog） | 复制 `src/content/blog/_template.md` 并改名，文件名即 URL |
| 新增一期争鸣（Counterpoints） | 复制 `src/content/counterpoints/_template.md` 并改名 |
| 说文的时间、参与方式说明 | `src/pages/talks/about.astro`（页面地址 `/talks/about/`） |
| 栏目的名称与介绍 | `src/site.ts` 里的 `sections` |
| 关注方向、社区入口 | `src/site.ts` |
| 首页“社区提供什么”“加入我们”的文字 | `src/site.ts` 里的 `offers` 和 `joins` |
| 联系方式里的二维码 | 链接在 `scripts/qr-cards/channels.json`，页面上的文字和有效期在 `src/site.ts` 的 `contacts` |
| 首屏的成立公告按钮 | `src/site.ts` 里的 `launchPost`，留空即不显示 |
| 颜色、字体 | `src/styles/global.css` 顶部的变量 |

网站只展示已经有的内容：

- 三个栏目是说文（Talks，论文报告）、笔谈（Blog，观点文章）和争鸣（Counterpoints，不同路线的对谈）。
- 笔谈的 `kind` 可填 观点、解读、访谈、公告，默认是观点；人物访谈也发在笔谈里。
- 导航栏始终显示三个栏目；某个栏目还没有内容时，栏目页显示“正在筹备中”。
- 首页的“下一场说文 / 往期说文 / 最新笔谈 / 争鸣”有内容才出现；“我们是谁 / 社区提供什么 / 加入我们”始终显示。
- `src/site.ts` 里的社区入口只有填了链接的才会显示。
- 换二维码：把新链接填进 `scripts/qr-cards/channels.json`，运行 `python3 scripts/qr-cards/make.py --qr-out public/qr --cards-out brand/qr-cards`，会同时更新网站用的二维码和 `brand/qr-cards/` 里的卡片图片。
- 有有效期的码（如微信群码）在 `contacts` 里填上 `note` 和 `expires`，过期后会自动从网站上消失。
- 说文和争鸣属于“即将开始”还是“往期”由 `date` 自动判断。

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建发布。首次使用需要在仓库 Settings → Pages 中把 Source 设为 **GitHub Actions**。
