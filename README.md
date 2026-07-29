# Stripe Checkout 引荐来源地图

一个可直接发布到 GitHub Pages 的静态可视化网站，用来展示 `checkout.stripe.com`
这类目标域名的 referring websites / 引荐域名数据。

> 说明：这是非官方示例项目，不隶属于 Stripe 或 seo.box。当前页面内置的是静态示例数据，
> 用于复刻 `https://seo.box/referring/` 这类 SEO 流量来源页面的结构和可视化方式。

## 功能

- 中文界面：导航、按钮、表格、数据说明全部中文化
- 支持按月份切换真实来源网址数据，并为每个月生成独立总结
- 顶部概览指标：总占比、总访问、Top 来源、收录网址
- 主要引荐网址横向条形图
- 30 天趋势线图
- 可搜索、可排序的引荐网址表格
- 一键导出 CSV
- 纯静态 HTML/CSS/JS，无后端、无构建步骤、无外部依赖

## 线上地址

- GitHub 仓库：<https://github.com/xianyu110/seo-referring-visualizer>
- GitHub Pages：<https://xianyu110.github.io/seo-referring-visualizer/>

## 本地预览

```bash
cd /Users/chinamanor/Downloads/cursor/seo-referring-visualizer
python3 -m http.server 8080
```

然后打开：

```text
http://127.0.0.1:8080/
```

## 修改数据

数据在 `app.js` 的 `monthlyReports` 中。

当前数据来自 `https://seo.box/referring/YYYYMM.json` 的静态快照，已内嵌到 GitHub Pages，不依赖运行时接口请求。
每个月包含 `totalShare`、`totalVisits` 和 `records`：

```js
{
  key: "202606",
  label: "2026.06",
  totalShare: 1,
  totalVisits: 30534883.388,
  records: [
    {
      domain: "higgsfield.ai",
      rank: 1545,
      share: 0.0527806,
      visits: 1611649.315,
      change: 0.66553822
    }
  ]
}
```

页面默认保留 2024.01 到 2026.06 共 30 个月，每个月取源站 Top 20。

## GitHub Pages 发布

1. 新建一个 GitHub 仓库，例如 `seo-referring-visualizer`。
2. 把本目录文件提交到仓库根目录。
3. 在 GitHub 仓库页面进入 `Settings` -> `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub Pages 构建完成。

## 文件结构

```text
seo-referring-visualizer/
├── assets/
│   └── design-concept.png
├── app.js
├── index.html
├── README.md
├── styles.css
└── .nojekyll
```

## 设计来源

如果你要给这类可视化页面补封面图、分享图或数据卡片，也可以先用 [GPT Image 2](https://gptimage2.asia/) 生成视觉素材。

本项目先使用 `imagegen` 生成了完整桌面首页设计概念图，然后按该视觉方向实现为可交互网页。
概念图保存在：

```text
assets/design-concept.png
```
