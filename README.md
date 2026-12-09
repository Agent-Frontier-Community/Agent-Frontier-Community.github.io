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
| 颜色、字体 | `src/styles/global.css` 顶部的变量 |

网站只展示已经有的内容：

- 三个栏目是说文（Talks，论文报告）、笔谈（Blog，观点文章）和争鸣（Counterpoints，不同路线的对谈）。
- 导航栏始终显示三个栏目；某个栏目还没有内容时，栏目页显示“正在筹备中”。三个栏目都没有内容时，首页显示“我们做什么”的简介。
- 加入第一条内容后，首页自动换成“下一场说文 / 往期说文 / 最新笔谈 / 争鸣”。
- `src/site.ts` 里的社区入口只有填了链接的才会显示。
- 说文和争鸣属于“即将开始”还是“往期”由 `date` 自动判断。

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建发布。首次使用需要在仓库 Settings → Pages 中把 Source 设为 **GitHub Actions**。
