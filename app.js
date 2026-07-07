const domainData = [
  {
    domain: "google.com",
    visits: 1360000,
    share: 19.1,
    referringDomains: 3912,
    referringIps: 2103,
    firstSeen: "2017-02-15",
  },
  {
    domain: "youtube.com",
    visits: 642000,
    share: 9.0,
    referringDomains: 1842,
    referringIps: 1102,
    firstSeen: "2017-03-11",
  },
  {
    domain: "facebook.com",
    visits: 487000,
    share: 6.8,
    referringDomains: 1728,
    referringIps: 1009,
    firstSeen: "2017-02-15",
  },
  {
    domain: "instagram.com",
    visits: 314000,
    share: 4.4,
    referringDomains: 1324,
    referringIps: 811,
    firstSeen: "2018-05-26",
  },
  {
    domain: "x.com",
    visits: 272000,
    share: 3.8,
    referringDomains: 1090,
    referringIps: 742,
    firstSeen: "2023-07-24",
  },
  {
    domain: "reddit.com",
    visits: 241000,
    share: 3.4,
    referringDomains: 836,
    referringIps: 604,
    firstSeen: "2016-12-02",
  },
  {
    domain: "tiktok.com",
    visits: 182000,
    share: 2.6,
    referringDomains: 623,
    referringIps: 452,
    firstSeen: "2020-02-10",
  },
  {
    domain: "linkedin.com",
    visits: 158000,
    share: 2.2,
    referringDomains: 590,
    referringIps: 398,
    firstSeen: "2017-01-04",
  },
  {
    domain: "medium.com",
    visits: 119000,
    share: 1.7,
    referringDomains: 421,
    referringIps: 300,
    firstSeen: "2017-08-19",
  },
  {
    domain: "shopify.com",
    visits: 110000,
    share: 1.5,
    referringDomains: 392,
    referringIps: 277,
    firstSeen: "2018-11-03",
  },
  {
    domain: "github.com",
    visits: 93000,
    share: 1.3,
    referringDomains: 318,
    referringIps: 239,
    firstSeen: "2017-06-21",
  },
  {
    domain: "notion.so",
    visits: 78000,
    share: 1.1,
    referringDomains: 244,
    referringIps: 190,
    firstSeen: "2020-09-13",
  },
  {
    domain: "figma.com",
    visits: 64000,
    share: 0.9,
    referringDomains: 202,
    referringIps: 166,
    firstSeen: "2019-04-18",
  },
  {
    domain: "webflow.com",
    visits: 52000,
    share: 0.7,
    referringDomains: 188,
    referringIps: 142,
    firstSeen: "2019-10-25",
  },
  {
    domain: "producthunt.com",
    visits: 46000,
    share: 0.6,
    referringDomains: 141,
    referringIps: 99,
    firstSeen: "2018-03-08",
  },
];

const trendData = [
  602, 631, 613, 662, 621, 615, 629, 641, 738, 779, 792, 765, 776, 809, 793,
  822, 817, 854, 903, 861, 941, 882, 907, 861, 920, 891, 936, 957, 1041, 991,
];

const state = {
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

function getFilteredRows() {
  const query = state.query.trim().toLowerCase();
  const rows = query
    ? domainData.filter((item) => item.domain.toLowerCase().includes(query))
    : [...domainData];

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

function renderMetrics() {
  const totalVisits = domainData.reduce((sum, item) => sum + item.visits, 0);
  const totalReferringDomains = domainData.reduce((sum, item) => sum + item.referringDomains, 0);
  const totalIps = domainData.reduce((sum, item) => sum + item.referringIps, 0);
  const metrics = [
    ["Referring Domains", formatNumber.format(totalReferringDomains), "+3.6%"],
    ["Referring Visits", compactNumber(totalVisits), "+8.7%"],
    ["Referring IPs", formatNumber.format(totalIps), "+8.9%"],
    ["Tracked Sources", formatNumber.format(domainData.length), "Static sample"],
  ];

  document.getElementById("metricGrid").innerHTML = metrics
    .map(
      ([label, value, change]) => `
        <div class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${change}</small>
        </div>
      `,
    )
    .join("");
}

function renderBars() {
  const rows = [...domainData].sort((a, b) => b.visits - a.visits).slice(0, state.limit);
  const maxVisits = Math.max(...domainData.map((item) => item.visits));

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
  const chart = document.querySelector(".trend-chart");
  const grid = chart.querySelector(".grid-lines");
  const width = 560;
  const height = 240;
  const padding = 22;
  const min = Math.min(...trendData) * 0.92;
  const max = Math.max(...trendData) * 1.05;
  const points = trendData.map((value, index) => {
    const x = padding + (index / (trendData.length - 1)) * (width - padding * 2);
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

  document.getElementById("trendLine").setAttribute("d", linePath);
  document.getElementById("trendArea").setAttribute("d", areaPath);
}

function renderTable() {
  const rows = getFilteredRows();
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
  const header = ["rank", "domain", "visits", "share", "referring_domains", "referring_ips", "first_seen"];
  const rows = getFilteredRows().map((item, index) => [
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
  link.download = "stripe-checkout-referring-domains.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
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

renderMetrics();
renderBars();
renderTrend();
renderTable();
updateSortButtons();
bindEvents();
