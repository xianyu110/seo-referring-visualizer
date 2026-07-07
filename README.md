# Stripe Checkout Referring Map

一个可直接发布到 GitHub Pages 的静态可视化网站，用来展示 `checkout.stripe.com`
这类目标域名的 referring websites / 引荐域名数据。

> 说明：这是非官方示例项目，不隶属于 Stripe 或 seo.box。当前页面内置的是静态示例数据，
> 用于复刻 `https://seo.box/referring/` 这类 SEO 流量来源页面的结构和可视化方式。

## 功能

- 顶部概览指标：Referring Domains、Referring Visits、Referring IPs、Tracked Sources
- Top Referring Domains 横向条形图
- 30 天趋势线图
- 可搜索、可排序的 referring domains 表格
- 一键导出 CSV
- 纯静态 HTML/CSS/JS，无后端、无构建步骤、无外部依赖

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

示例数据在 `app.js` 的 `domainData` 和 `trendData` 中。

如果后续要替换成真实导出的 SEO 数据，只需要保持字段一致：

```js
{
  domain: "example.com",
  visits: 120000,
  share: 1.7,
  referringDomains: 420,
  referringIps: 300,
  firstSeen: "2026-06-01"
}
```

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

本项目先使用 `imagegen` 生成了完整桌面首页设计概念图，然后按该视觉方向实现为可交互网页。
概念图保存在：

```text
assets/design-concept.png
```
