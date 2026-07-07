const baseDomains = [
  ["google.com", 1360000, 19.1, 3912, 2103, "2017-02-15"],
  ["youtube.com", 642000, 9.0, 1842, 1102, "2017-03-11"],
  ["facebook.com", 487000, 6.8, 1728, 1009, "2017-02-15"],
  ["instagram.com", 314000, 4.4, 1324, 811, "2018-05-26"],
  ["x.com", 272000, 3.8, 1090, 742, "2023-07-24"],
  ["reddit.com", 241000, 3.4, 836, 604, "2016-12-02"],
  ["tiktok.com", 182000, 2.6, 623, 452, "2020-02-10"],
  ["linkedin.com", 158000, 2.2, 590, 398, "2017-01-04"],
  ["medium.com", 119000, 1.7, 421, 300, "2017-08-19"],
  ["shopify.com", 110000, 1.5, 392, 277, "2018-11-03"],
  ["github.com", 93000, 1.3, 318, 239, "2017-06-21"],
  ["notion.so", 78000, 1.1, 244, 190, "2020-09-13"],
  ["figma.com", 64000, 0.9, 202, 166, "2019-04-18"],
  ["webflow.com", 52000, 0.7, 188, 142, "2019-10-25"],
  ["producthunt.com", 46000, 0.6, 141, 99, "2018-03-08"],
];

const monthlyReports = [
  {
    key: "2026-06",
    label: "2026 年 6 月",
    period: "2026.06",
    change: 8.7,
    multipliers: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    trend: [
      602, 631, 613, 662, 621, 615, 629, 641, 738, 779, 792, 765, 776, 809, 793,
      822, 817, 854, 903, 861, 941, 882, 907, 861, 920, 891, 936, 957, 1041, 991,
    ],
    summary: [
      "Google 仍是最大入口，单月估算访问量 1.36M，占比 19.1%，搜索入口的头部优势明显。",
      "YouTube、Facebook、Instagram 合计贡献约 1.44M 访问，社交与视频内容对 Checkout 跳转仍然关键。",
      "GitHub、Notion、Figma、Webflow 等工具社区来源占比不高，但更接近开发者和创作者决策场景。",
    ],
  },
  {
    key: "2026-05",
    label: "2026 年 5 月",
    period: "2026.05",
    change: 5.2,
    multipliers: [0.92, 0.95, 0.9, 0.88, 0.82, 0.93, 0.78, 0.86, 0.9, 0.96, 0.84, 0.88, 0.82, 0.8, 0.76],
    trend: [
      548, 559, 571, 568, 592, 604, 588, 610, 623, 618, 634, 642, 631, 657, 666,
      681, 674, 690, 707, 698, 724, 718, 731, 742, 754, 748, 761, 776, 786, 793,
    ],
    summary: [
      "5 月整体流量较 6 月低一档，但趋势仍保持稳定爬升，说明 Checkout 引荐来源没有出现明显断层。",
      "Google 和 YouTube 继续占据前两位，头部来源结构稳定，适合作为长期基线观察。",
      "TikTok、Product Hunt 等发现型渠道相对偏弱，本月更像搜索与既有社交网络驱动的流量结构。",
    ],
  },
  {
    key: "2026-04",
    label: "2026 年 4 月",
    period: "2026.04",
    change: -2.4,
    multipliers: [0.84, 0.8, 0.86, 0.72, 0.76, 0.88, 0.64, 0.82, 0.78, 0.9, 0.75, 0.7, 0.68, 0.66, 0.61],
    trend: [
      590, 584, 573, 568, 561, 548, 553, 542, 535, 529, 538, 522, 514, 509, 518,
      506, 498, 503, 495, 489, 497, 482, 476, 470, 464, 472, 461, 455, 449, 442,
    ],
    summary: [
      "4 月趋势为小幅回落，说明头部来源虽然稳定，但中长尾渠道的增量不足。",
      "Reddit 和 Shopify 的相对韧性更好，内容讨论和商家生态可能在低增长月份承担稳定入口。",
      "如果这是实盘数据，4 月应重点复盘内容投放节奏、社媒活动窗口和产品发布节点。",
    ],
  },
];

const state = {
  monthKey: monthlyReports[0].key,
  sortKey: "visits",
  sortDirection: "desc",
  query: "",
  limit: 10,
};

const formatNumber = new Intl.NumberFormat("en-US");

function compactNumber(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(value >= 10000000 ? 0 : 2)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
}

function getActiveReport() {
  return monthlyReports.find((report) => report.key === state.monthKey) ?? monthlyReports[0];
}

function getDomainData(report = getActiveReport()) {
  return baseDomains.map(([domain, visits, share, referringDomains, referringIps, firstSeen], index) => {
    const multiplier = report.multipliers[index] ?? 1;
    return {
      domain,
      visits: Math.round(visits * multiplier),
      share: Number((share * multiplier).toFixed(1)),
      referringDomains: Math.round(referringDomains * (0.88 + multiplier * 0.12)),
      referringIps: Math.round(referringIps * (0.86 + multiplier * 0.14)),
      firstSeen,
    };
  });
}

function getFilteredRows() {
  const query = state.query.trim().toLowerCase();
  const rows = query
    ? getDomainData().filter((item) => item.domain.toLowerCase().includes(query))
    : getDomainData();

  rows.sort((a, b) => {
    const aValue = a[state.sortKey];
    const bValue = b[state.sortKey];
    const direction = state.sortDirection === "asc" ? 1 : -1;

    if (typeof aValue === "string") {
      return aValue.localeCompare(bValue) * direction;
    }

    return (aValue - bValue) * direction;
  });

  return rows;
}

function renderMonthOptions() {
  document.getElementById("monthSelect").innerHTML = monthlyReports
    .map(
      (report) => `
        <option value="${report.key}"${report.key === state.monthKey ? " selected" : ""}>${report.label}</option>
      `,
    )
    .join("");
}

function renderMetrics() {
  const report = getActiveReport();
  const domainData = getDomainData(report);
  const totalVisits = domainData.reduce((sum, item) => sum + item.visits, 0);
  const totalReferringDomains = domainData.reduce((sum, item) => sum + item.referringDomains, 0);
  const totalIps = domainData.reduce((sum, item) => sum + item.referringIps, 0);
  const metrics = [
    ["引荐域名数", formatNumber.format(totalReferringDomains), `${report.change >= 0 ? "+" : ""}${report.change.toFixed(1)}%`],
    ["引荐访问量", compactNumber(totalVisits), `${report.change >= 0 ? "+" : ""}${report.change.toFixed(1)}%`],
    ["引荐 IP 数", formatNumber.format(totalIps), `${report.change >= 0 ? "+" : ""}${(report.change + 0.2).toFixed(1)}%`],
    ["已跟踪来源", formatNumber.format(domainData.length), report.period],
  ];

  document.getElementById("periodLabel").textContent = `${report.label}示例数据`;
  document.getElementById("metricGrid").innerHTML = metrics
    .map(
      ([label, value, change]) => `
        <div class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small class="${String(change).startsWith("-") ? "change-negative" : ""}">${change}</small>
        </div>
      `,
    )
    .join("");
}

function renderBars() {
  const report = getActiveReport();
  const domainData = getDomainData(report);
  const rows = [...domainData].sort((a, b) => b.visits - a.visits).slice(0, state.limit);
  const maxVisits = Math.max(...domainData.map((item) => item.visits));

  document.getElementById("barSubtitle").textContent = `${report.label}按来源域名估算的访问量排名。`;
  document.getElementById("barChart").innerHTML = rows
    .map((item) => {
      const width = Math.max(4, (item.visits / maxVisits) * 100);
      return `
        <div class="bar-row">
          <div class="bar-label">${item.domain}</div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${width}%"></div>
          </div>
          <div class="bar-value">${compactNumber(item.visits)} (${item.share.toFixed(1)}%)</div>
        </div>
      `;
    })
    .join("");
}

function renderTrend() {
  const report = getActiveReport();
  const chart = document.querySelector(".trend-chart");
  const grid = chart.querySelector(".grid-lines");
  const width = 560;
  const height = 240;
  const padding = 22;
  const min = Math.min(...report.trend) * 0.92;
  const max = Math.max(...report.trend) * 1.05;
  const points = report.trend.map((value, index) => {
    const x = padding + (index / (report.trend.length - 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / (max - min)) * (height - padding * 2);
    return [x, y];
  });

  grid.innerHTML = [0.25, 0.5, 0.75]
    .map((ratio) => {
      const y = padding + ratio * (height - padding * 2);
      return `<line x1="${padding}" x2="${width - padding}" y1="${y}" y2="${y}" />`;
    })
    .join("");

  const linePath = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${linePath} L${width - padding},${height - padding} L${padding},${height - padding} Z`;
  const changeText = `${report.change >= 0 ? "+" : ""}${report.change.toFixed(1)}%`;

  document.getElementById("trendLine").setAttribute("d", linePath);
  document.getElementById("trendArea").setAttribute("d", areaPath);
  document.getElementById("trendSubtitle").textContent = `${report.label}模拟 30 天引荐访问变化。`;
  document.getElementById("trendChange").textContent = changeText;
  document.getElementById("trendChange").classList.toggle("change-negative", report.change < 0);
}

function renderSummary() {
  const report = getActiveReport();
  document.getElementById("summaryLead").textContent = `${report.label}引荐来源结构摘要。`;
  document.getElementById("monthlySummary").innerHTML = report.summary
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function renderTable() {
  const report = getActiveReport();
  const rows = getFilteredRows();
  document.getElementById("tableSubtitle").textContent = `${report.label}来源明细，可搜索和排序。`;
  document.getElementById("domainRows").innerHTML = rows
    .map(
      (item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td><a class="domain-link" href="https://${item.domain}" target="_blank" rel="noreferrer">${item.domain}</a></td>
          <td>${compactNumber(item.visits)}</td>
          <td>${item.share.toFixed(1)}%</td>
          <td>${formatNumber.format(item.referringDomains)}</td>
          <td>${item.firstSeen}</td>
        </tr>
      `,
    )
    .join("");
}

function updateSortButtons() {
  document.querySelectorAll(".sort-button").forEach((button) => {
    const isActive = button.dataset.sort === state.sortKey;
    button.classList.toggle("is-sorted", isActive);
    if (isActive) {
      button.setAttribute("aria-sort", state.sortDirection === "asc" ? "ascending" : "descending");
    } else {
      button.removeAttribute("aria-sort");
    }
  });
}

function exportCsv() {
  const report = getActiveReport();
  const header = ["月份", "排名", "域名", "访问量", "占比", "引荐域名数", "引荐IP数", "首次发现"];
  const rows = getFilteredRows().map((item, index) => [
    report.label,
    index + 1,
    item.domain,
    item.visits,
    item.share,
    item.referringDomains,
    item.referringIps,
    item.firstSeen,
  ]);
  const csv = [header, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `stripe-checkout-referring-domains-${report.key}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function renderDashboard() {
  renderMetrics();
  renderBars();
  renderTrend();
  renderSummary();
  renderTable();
  updateSortButtons();
}

function bindEvents() {
  document.getElementById("monthSelect").addEventListener("change", (event) => {
    state.monthKey = event.target.value;
    state.query = "";
    document.getElementById("domainSearch").value = "";
    renderDashboard();
  });

  document.getElementById("rankLimit").addEventListener("change", (event) => {
    state.limit = Number(event.target.value);
    renderBars();
  });

  document.getElementById("domainSearch").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderTable();
  });

  document.querySelectorAll(".sort-button").forEach((button) => {
    button.addEventListener("click", () => {
      const nextKey = button.dataset.sort;
      if (state.sortKey === nextKey) {
        state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = nextKey;
        state.sortDirection = nextKey === "domain" ? "asc" : "desc";
      }

      updateSortButtons();
      renderTable();
    });
  });

  document.getElementById("exportCsv").addEventListener("click", exportCsv);
}

renderMonthOptions();
renderDashboard();
bindEvents();
