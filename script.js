/**
 * BI & Data Analytics Dashboard Engine
 * Professional Polish Theme - Vanilla JavaScript + Chart.js
 */

// 1. Mock Analytics Datasets for different timeframes
const analyticsData = {
  "7d": {
    label: "Last 7 Days",
    metrics: {
      totalSales: "$34,180",
      totalSalesGrowth: "+18.2%",
      totalSalesSub: "840 orders completed this week",
      activeUsers: "8,920",
      activeUsersGrowth: "+11.4%",
      activeUsersSub: "81.2% retention engagement rate",
      revenue: "$86,400",
      revenueGrowth: "+14.6%",
      revenueSub: "98.1% of weekly revenue target"
    },
    revenueTrends: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      data: [9800, 11400, 10200, 13600, 14800, 12900, 13700]
    },
    categorySales: {
      labels: ["Electronics", "Software & Cloud", "Apparel", "Home & Office", "Digital Services"],
      data: [12400, 10200, 4800, 3900, 2880]
    },
    userActivity: {
      labels: ["Direct", "Organic Search", "Referral", "Social", "Email Campaign"],
      data: [35, 25, 18, 12, 10]
    }
  },

  "30d": {
    label: "Last 30 Days",
    metrics: {
      totalSales: "$148,250",
      totalSalesGrowth: "+12.4%",
      totalSalesSub: "3,420 orders completed in period",
      activeUsers: "24,890",
      activeUsersGrowth: "+8.1%",
      activeUsersSub: "76.3% retention engagement rate",
      revenue: "$392,400",
      revenueGrowth: "+15.7%",
      revenueSub: "94.2% of target revenue achieved"
    },
    revenueTrends: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      data: [82000, 96500, 104200, 109700]
    },
    categorySales: {
      labels: ["Electronics", "Software & Cloud", "Apparel", "Home & Office", "Digital Services"],
      data: [54000, 46200, 22400, 15150, 10500]
    },
    userActivity: {
      labels: ["Direct", "Organic Search", "Referral", "Social", "Email Campaign"],
      data: [32, 28, 20, 12, 8]
    }
  },

  "ytd": {
    label: "Year to Date",
    metrics: {
      totalSales: "$1,280,600",
      totalSalesGrowth: "+24.8%",
      totalSalesSub: "28,650 orders completed in 2026",
      activeUsers: "118,400",
      activeUsersGrowth: "+19.3%",
      activeUsersSub: "79.8% annualized retention rate",
      revenue: "$3,410,000",
      revenueGrowth: "+22.1%",
      revenueSub: "103.5% of annual revenue target"
    },
    revenueTrends: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      data: [360000, 395000, 420000, 410000, 455000, 470000, 445000, 455000]
    },
    categorySales: {
      labels: ["Electronics", "Software & Cloud", "Apparel", "Home & Office", "Digital Services"],
      data: [480000, 395000, 185000, 130600, 90000]
    },
    userActivity: {
      labels: ["Direct", "Organic Search", "Referral", "Social", "Email Campaign"],
      data: [30, 30, 22, 11, 7]
    }
  }
};

// Chart.js Instances Reference
let revenueChart = null;
let categoryChart = null;
let userActivityChart = null;

// Global Chart.js Configuration Defaults for Professional Polish Light Theme
function setupChartDefaults() {
  Chart.defaults.color = '#64748b'; // Slate 500
  Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  Chart.defaults.font.size = 12;
}

// 2. Initialize Line Chart: Revenue Trends Over Time (Professional Blue)
function initRevenueLineChart(initialData) {
  const ctx = document.getElementById('revenueLineChart').getContext('2d');
  
  // Clean Professional Gradient: Blue to transparent
  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, 'rgba(37, 99, 235, 0.16)');
  gradient.addColorStop(1, 'rgba(37, 99, 235, 0.00)');

  revenueChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: initialData.revenueTrends.labels,
      datasets: [{
        label: 'Gross Revenue ($)',
        data: initialData.revenueTrends.data,
        borderColor: '#2563eb', // Professional Primary Blue
        backgroundColor: gradient,
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#cbd5e1',
          borderColor: '#1e293b',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            label: function(context) {
              return 'Revenue: $' + context.parsed.y.toLocaleString();
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: '#f1f5f9',
            drawBorder: false
          },
          ticks: {
            color: '#64748b'
          }
        },
        y: {
          grid: {
            color: '#e2e8f0',
            drawBorder: false
          },
          ticks: {
            color: '#64748b',
            callback: function(value) {
              if (value >= 1000000) return '$' + (value / 1000000).toFixed(1) + 'M';
              if (value >= 1000) return '$' + (value / 1000).toFixed(0) + 'k';
              return '$' + value;
            }
          }
        }
      }
    }
  });
}

// 3. Initialize Bar Chart: Sales by Product Category
function initCategoryBarChart(initialData) {
  const ctx = document.getElementById('categoryBarChart').getContext('2d');
  
  categoryChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: initialData.categorySales.labels,
      datasets: [{
        label: 'Sales Volume ($)',
        data: initialData.categorySales.data,
        backgroundColor: [
          '#2563eb', // Primary Blue
          '#3b82f6', // Bright Blue
          '#60a5fa', // Light Blue
          '#94a3b8', // Slate Medium
          '#cbd5e1'  // Slate Light
        ],
        borderRadius: 4,
        borderSkipped: false,
        maxBarThickness: 40
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#cbd5e1',
          borderColor: '#1e293b',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 6,
          callbacks: {
            label: function(context) {
              return 'Sales: $' + context.parsed.y.toLocaleString();
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#64748b',
            font: {
              size: 11
            }
          }
        },
        y: {
          grid: {
            color: '#e2e8f0',
            drawBorder: false
          },
          ticks: {
            color: '#64748b',
            callback: function(value) {
              if (value >= 1000) return '$' + (value / 1000).toFixed(0) + 'k';
              return '$' + value;
            }
          }
        }
      }
    }
  });
}

// 4. Initialize Pie/Doughnut Chart: User Activity Breakdown
function initUserActivityPieChart(initialData) {
  const ctx = document.getElementById('userActivityPieChart').getContext('2d');
  
  userActivityChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: initialData.userActivity.labels,
      datasets: [{
        data: initialData.userActivity.data,
        backgroundColor: [
          '#2563eb', // Primary Blue
          '#3b82f6', // Light Blue
          '#94a3b8', // Slate 400
          '#cbd5e1', // Slate 300
          '#64748b'  // Slate 500
        ],
        borderColor: '#ffffff',
        borderWidth: 2,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#475569',
            padding: 12,
            boxWidth: 10,
            boxHeight: 10,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#cbd5e1',
          borderColor: '#1e293b',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 6,
          callbacks: {
            label: function(context) {
              return ' ' + context.label + ': ' + context.parsed + '%';
            }
          }
        }
      }
    }
  });
}

// 5. Update UI Metric Cards and Charts dynamically based on selected timeframe
function updateDashboard(timeframeKey) {
  const data = analyticsData[timeframeKey];
  if (!data) return;

  // Update Metric Card Values
  document.getElementById('valTotalSales').textContent = data.metrics.totalSales;
  document.getElementById('growthTotalSales').innerHTML = `
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
    </svg>
    <span>${data.metrics.totalSalesGrowth}</span>
  `;
  document.getElementById('subTotalSales').textContent = data.metrics.totalSalesSub;

  document.getElementById('valActiveUsers').textContent = data.metrics.activeUsers;
  document.getElementById('growthActiveUsers').innerHTML = `
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
    </svg>
    <span>${data.metrics.activeUsersGrowth}</span>
  `;
  document.getElementById('subActiveUsers').textContent = data.metrics.activeUsersSub;

  document.getElementById('valRevenue').textContent = data.metrics.revenue;
  document.getElementById('growthRevenue').innerHTML = `
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
    </svg>
    <span>${data.metrics.revenueGrowth}</span>
  `;
  document.getElementById('subRevenue').textContent = data.metrics.revenueSub;

  // Update Badge Label
  document.getElementById('revenueTimeframeBadge').textContent = data.label;

  // Update Line Chart Data
  if (revenueChart) {
    revenueChart.data.labels = data.revenueTrends.labels;
    revenueChart.data.datasets[0].data = data.revenueTrends.data;
    revenueChart.update();
  }

  // Update Bar Chart Data
  if (categoryChart) {
    categoryChart.data.labels = data.categorySales.labels;
    categoryChart.data.datasets[0].data = data.categorySales.data;
    categoryChart.update();
  }

  // Update Pie Chart Data
  if (userActivityChart) {
    userActivityChart.data.labels = data.userActivity.labels;
    userActivityChart.data.datasets[0].data = data.userActivity.data;
    userActivityChart.update();
  }
}

// 6. CSV Export Feature using Vanilla JavaScript Blob & Download Attribute
function exportDatasetAsCSV(timeframeKey) {
  const data = analyticsData[timeframeKey];
  if (!data) return;

  const rows = [];
  
  // Section 1: Header & Metadata
  rows.push(["=== BI & DATA ANALYTICS DASHBOARD EXPORT ==="]);
  rows.push(["Timeframe", data.label]);
  rows.push(["Generated At", new Date().toISOString()]);
  rows.push([]);

  // Section 2: Key Metrics Summary
  rows.push(["--- KEY PERFORMANCE METRICS ---"]);
  rows.push(["Metric", "Value", "Growth vs Prior Period", "Notes"]);
  rows.push(["Total Sales", data.metrics.totalSales, data.metrics.totalSalesGrowth, data.metrics.totalSalesSub]);
  rows.push(["Active Users", data.metrics.activeUsers, data.metrics.activeUsersGrowth, data.metrics.activeUsersSub]);
  rows.push(["Total Revenue", data.metrics.revenue, data.metrics.revenueGrowth, data.metrics.revenueSub]);
  rows.push([]);

  // Section 3: Revenue Trend Over Time
  rows.push(["--- REVENUE TRENDS OVER TIME ---"]);
  rows.push(["Period Interval", "Gross Revenue (USD)"]);
  data.revenueTrends.labels.forEach((label, idx) => {
    rows.push([label, data.revenueTrends.data[idx]]);
  });
  rows.push([]);

  // Section 4: Sales by Category
  rows.push(["--- SALES BY PRODUCT CATEGORY ---"]);
  rows.push(["Category", "Sales Volume (USD)"]);
  data.categorySales.labels.forEach((label, idx) => {
    rows.push([label, data.categorySales.data[idx]]);
  });
  rows.push([]);

  // Section 5: User Activity Breakdown
  rows.push(["--- USER ACTIVITY & ACQUISITION ---"]);
  rows.push(["Channel", "Share Percentage (%)"]);
  data.userActivity.labels.forEach((label, idx) => {
    rows.push([label, data.userActivity.data[idx] + "%"]);
  });

  // Convert array of rows to CSV formatted string
  const csvContent = rows.map(e => e.map(item => {
    const stringVal = (item === undefined || item === null) ? "" : String(item);
    if (stringVal.search(/("|,|\n)/g) >= 0) {
      return `"${stringVal.replace(/"/g, '""')}"`;
    }
    return stringVal;
  }).join(",")).join("\n");

  // Create Blob & Trigger Download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const sanitizedTimeframe = timeframeKey.toLowerCase().replace(/[^a-z0-9]/g, "_");
  const dateStamp = new Date().toISOString().slice(0, 10);
  
  link.setAttribute("href", url);
  link.setAttribute("download", `analytics_report_${sanitizedTimeframe}_${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  // Show Toast Notification
  showToast(`CSV report (${data.label}) downloaded successfully!`);
}

// Toast notification helper
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast) return;

  if (toastMsg) toastMsg.textContent = message;
  toast.classList.add('toast-visible');

  setTimeout(() => {
    toast.classList.remove('toast-visible');
  }, 3500);
}

// 7. Mobile Sidebar Drawer Logic
function setupSidebarToggle() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (!mobileMenuBtn || !sidebar || !overlay) return;

  function openSidebar() {
    sidebar.classList.add('open');
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  }

  mobileMenuBtn.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay.addEventListener('click', closeSidebar);
}

// 8. Application Initialization
document.addEventListener('DOMContentLoaded', () => {
  setupChartDefaults();

  const initialTimeframe = '30d';
  const initialData = analyticsData[initialTimeframe];

  // Initialize Charts with default 30d dataset
  initRevenueLineChart(initialData);
  initCategoryBarChart(initialData);
  initUserActivityPieChart(initialData);

  // Setup Sidebar Mobile Toggle
  setupSidebarToggle();

  // Setup Timeframe Dropdown Listener
  const timeframeSelect = document.getElementById('timeframeSelect');
  if (timeframeSelect) {
    timeframeSelect.value = initialTimeframe;
    timeframeSelect.addEventListener('change', (e) => {
      updateDashboard(e.target.value);
    });
  }

  // Setup Download CSV Button Listener
  const downloadBtn = document.getElementById('downloadCsvBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const currentSelected = timeframeSelect ? timeframeSelect.value : '30d';
      exportDatasetAsCSV(currentSelected);
    });
  }
});
