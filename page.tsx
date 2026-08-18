'use client';

import React, { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

// Type definitions for analytics data
interface Metrics {
  totalSales: string;
  totalSalesGrowth: string;
  totalSalesSub: string;
  activeUsers: string;
  activeUsersGrowth: string;
  activeUsersSub: string;
  revenue: string;
  revenueGrowth: string;
  revenueSub: string;
}

interface TimeframeData {
  label: string;
  metrics: Metrics;
  revenueTrends: {
    labels: string[];
    data: number[];
  };
  categorySales: {
    labels: string[];
    data: number[];
  };
  userActivity: {
    labels: string[];
    data: number[];
  };
}

const analyticsData: Record<string, TimeframeData> = {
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
      labels: ["Direct Search", "Organic Search", "Referral", "Social Media", "Email Marketing"],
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
      labels: ["Direct Search", "Organic Search", "Referral", "Social Media", "Email Marketing"],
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
      labels: ["Direct Search", "Organic Search", "Referral", "Social Media", "Email Marketing"],
      data: [30, 30, 22, 11, 7]
    }
  }
};

declare global {
  interface Window {
    Chart: any;
  }
}

export default function DashboardPage() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | 'ytd'>('30d');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [chartJsLoaded, setChartJsLoaded] = useState(false);

  const revenueCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const categoryCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const userActivityCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const revenueChartRef = useRef<any>(null);
  const categoryChartRef = useRef<any>(null);
  const userActivityChartRef = useRef<any>(null);

  const currentData = analyticsData[timeframe];

  // Initialize or update charts when Chart.js is ready or timeframe changes
  useEffect(() => {
    if (!chartJsLoaded || typeof window === 'undefined' || !window.Chart) {
      return;
    }

    const Chart = window.Chart;
    Chart.defaults.color = '#64748b';
    Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    Chart.defaults.font.size = 12;

    // 1. Line Chart: Revenue Trends (Professional Blue Gradient)
    if (revenueCanvasRef.current) {
      if (!revenueChartRef.current) {
        const ctx = revenueCanvasRef.current.getContext('2d');
        if (ctx) {
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(37, 99, 235, 0.16)');
          gradient.addColorStop(1, 'rgba(37, 99, 235, 0.00)');

          revenueChartRef.current = new Chart(ctx, {
            type: 'line',
            data: {
              labels: currentData.revenueTrends.labels,
              datasets: [{
                label: 'Gross Revenue ($)',
                data: currentData.revenueTrends.data,
                borderColor: '#2563eb',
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
                legend: { display: false },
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
                    label: function (context: any) {
                      return 'Revenue: $' + Number(context.parsed.y).toLocaleString();
                    }
                  }
                }
              },
              scales: {
                x: {
                  grid: { color: '#f1f5f9', drawBorder: false },
                  ticks: { color: '#64748b' }
                },
                y: {
                  grid: { color: '#e2e8f0', drawBorder: false },
                  ticks: {
                    color: '#64748b',
                    callback: function (value: number | string) {
                      const num = Number(value);
                      if (num >= 1000000) return '$' + (num / 1000000).toFixed(1) + 'M';
                      if (num >= 1000) return '$' + (num / 1000).toFixed(0) + 'k';
                      return '$' + num;
                    }
                  }
                }
              }
            }
          });
        }
      } else {
        revenueChartRef.current.data.labels = currentData.revenueTrends.labels;
        revenueChartRef.current.data.datasets[0].data = currentData.revenueTrends.data;
        revenueChartRef.current.update();
      }
    }

    // 2. Bar Chart: Product Categories
    if (categoryCanvasRef.current) {
      if (!categoryChartRef.current) {
        const ctx = categoryCanvasRef.current.getContext('2d');
        if (ctx) {
          categoryChartRef.current = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: currentData.categorySales.labels,
              datasets: [{
                label: 'Sales Volume ($)',
                data: currentData.categorySales.data,
                backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#94a3b8', '#cbd5e1'],
                borderRadius: 4,
                borderSkipped: false,
                maxBarThickness: 40
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#0f172a',
                  titleColor: '#ffffff',
                  bodyColor: '#cbd5e1',
                  borderColor: '#1e293b',
                  borderWidth: 1,
                  padding: 10,
                  cornerRadius: 6,
                  callbacks: {
                    label: function (context: any) {
                      return 'Sales: $' + Number(context.parsed.y).toLocaleString();
                    }
                  }
                }
              },
              scales: {
                x: {
                  grid: { display: false },
                  ticks: { color: '#64748b', font: { size: 11 } }
                },
                y: {
                  grid: { color: '#e2e8f0', drawBorder: false },
                  ticks: {
                    color: '#64748b',
                    callback: function (value: number | string) {
                      const num = Number(value);
                      if (num >= 1000) return '$' + (num / 1000).toFixed(0) + 'k';
                      return '$' + num;
                    }
                  }
                }
              }
            }
          });
        }
      } else {
        categoryChartRef.current.data.labels = currentData.categorySales.labels;
        categoryChartRef.current.data.datasets[0].data = currentData.categorySales.data;
        categoryChartRef.current.update();
      }
    }

    // 3. Pie/Doughnut Chart: User Activity
    if (userActivityCanvasRef.current) {
      if (!userActivityChartRef.current) {
        const ctx = userActivityCanvasRef.current.getContext('2d');
        if (ctx) {
          userActivityChartRef.current = new Chart(ctx, {
            type: 'doughnut',
            data: {
              labels: currentData.userActivity.labels,
              datasets: [{
                data: currentData.userActivity.data,
                backgroundColor: ['#2563eb', '#3b82f6', '#94a3b8', '#cbd5e1', '#64748b'],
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
                    label: function (context: any) {
                      return ' ' + context.label + ': ' + context.parsed + '%';
                    }
                  }
                }
              }
            }
          });
        }
      } else {
        userActivityChartRef.current.data.labels = currentData.userActivity.labels;
        userActivityChartRef.current.data.datasets[0].data = currentData.userActivity.data;
        userActivityChartRef.current.update();
      }
    }
  }, [chartJsLoaded, timeframe, currentData]);

  // Clean up charts on unmount
  useEffect(() => {
    return () => {
      if (revenueChartRef.current) revenueChartRef.current.destroy();
      if (categoryChartRef.current) categoryChartRef.current.destroy();
      if (userActivityChartRef.current) userActivityChartRef.current.destroy();
    };
  }, []);

  // CSV Export Handler
  const handleExportCSV = () => {
    const data = analyticsData[timeframe];
    if (!data) return;

    const rows: any[][] = [];

    // Header metadata
    rows.push(["=== BI & DATA ANALYTICS DASHBOARD EXPORT ==="]);
    rows.push(["Timeframe", data.label]);
    rows.push(["Generated At", new Date().toISOString()]);
    rows.push([]);

    // Metrics summary
    rows.push(["--- KEY PERFORMANCE METRICS ---"]);
    rows.push(["Metric", "Value", "Growth vs Prior Period", "Notes"]);
    rows.push(["Total Sales", data.metrics.totalSales, data.metrics.totalSalesGrowth, data.metrics.totalSalesSub]);
    rows.push(["Active Users", data.metrics.activeUsers, data.metrics.activeUsersGrowth, data.metrics.activeUsersSub]);
    rows.push(["Total Revenue", data.metrics.revenue, data.metrics.revenueGrowth, data.metrics.revenueSub]);
    rows.push([]);

    // Revenue Trend Over Time
    rows.push(["--- REVENUE TRENDS OVER TIME ---"]);
    rows.push(["Period Interval", "Gross Revenue (USD)"]);
    data.revenueTrends.labels.forEach((label, idx) => {
      rows.push([label, data.revenueTrends.data[idx]]);
    });
    rows.push([]);

    // Sales by Category
    rows.push(["--- SALES BY PRODUCT CATEGORY ---"]);
    rows.push(["Category", "Sales Volume (USD)"]);
    data.categorySales.labels.forEach((label, idx) => {
      rows.push([label, data.categorySales.data[idx]]);
    });
    rows.push([]);

    // User Activity Breakdown
    rows.push(["--- USER ACTIVITY & ACQUISITION ---"]);
    rows.push(["Channel", "Share Percentage (%)"]);
    data.userActivity.labels.forEach((label, idx) => {
      rows.push([label, data.userActivity.data[idx] + "%"]);
    });

    const csvContent = rows
      .map((e) =>
        e
          .map((item) => {
            const stringVal = item === undefined || item === null ? "" : String(item);
            if (stringVal.search(/("|,|\n)/g) >= 0) {
              return `"${stringVal.replace(/"/g, '""')}"`;
            }
            return stringVal;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const sanitizedTimeframe = timeframe.toLowerCase();
    const dateStamp = new Date().toISOString().slice(0, 10);

    link.setAttribute("href", url);
    link.setAttribute("download", `analytics_report_${sanitizedTimeframe}_${dateStamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Show toast
    setToastMessage(`CSV report (${data.label}) downloaded successfully!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <>
      <Script
        src="https://cdn.jsdelivr.net/npm/chart.js"
        strategy="afterInteractive"
        onLoad={() => setChartJsLoaded(true)}
      />

      <div className="bg-slate-100 text-slate-900 min-h-screen flex flex-col antialiased">
        <div className="flex flex-1 min-h-screen">
          
          {/* Sidebar */}
          <aside
            id="sidebar"
            className={`w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-4 fixed inset-y-0 left-0 z-40 transform md:translate-x-0 md:sticky md:top-0 md:h-screen overflow-y-auto transition-transform duration-200 ease-in-out ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div>
              <div className="flex items-center gap-3 px-2 py-4 mb-6 border-b border-slate-800">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-600/30">
                  BI
                </div>
                <div>
                  <h1 className="font-bold text-base tracking-tight text-white">InsightPulse</h1>
                  <p className="text-xs text-slate-400">BI & Data Analytics</p>
                </div>
              </div>

              <nav className="space-y-1">
                <a
                  href="#"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-slate-800 text-white border border-slate-700/60 shadow-sm"
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Overview
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  Sales Analytics
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  User Retention
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Reports
                </a>
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between px-2 py-1 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live Data Feed
                </span>
                <span className="font-mono text-slate-400">v2.4.0</span>
              </div>
            </div>
          </aside>

          {/* Mobile Overlay */}
          {sidebarOpen && (
            <div
              id="sidebarOverlay"
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
            ></div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 bg-slate-100">
            
            {/* Top Header */}
            <header className="h-16 border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs">
              <div className="flex items-center gap-3">
                <button
                  id="mobileMenuBtn"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
                  aria-label="Toggle menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-slate-900">Executive BI Dashboard</h2>
                  <p className="text-xs text-slate-500 hidden sm:block">
                    Real-time performance metrics & analytical trends
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative">
                  <label htmlFor="timeframeSelect" className="sr-only">
                    Select Timeframe
                  </label>
                  <select
                    id="timeframeSelect"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value as '7d' | '30d' | 'ytd')}
                    className="bg-white text-slate-800 border border-slate-200 text-xs sm:text-sm font-medium rounded-lg px-3 py-2 pr-8 shadow-xs hover:border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 appearance-none cursor-pointer"
                  >
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                    <option value="ytd">Year to Date</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <button
                  id="downloadCsvBtn"
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-xs sm:text-sm px-3.5 py-2 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span className="hidden sm:inline">Download CSV</span>
                  <span className="sm:hidden">CSV</span>
                </button>
              </div>
            </header>

            {/* Dashboard Content */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
              
              {/* Toast Notification */}
              <div
                id="toastNotification"
                className={`fixed bottom-6 right-6 z-50 transition-all duration-300 pointer-events-none bg-slate-900 border border-slate-800 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2.5 text-sm ${
                  toastMessage ? 'transform translate-y-0 opacity-100' : 'transform translate-y-20 opacity-0'
                }`}
              >
                <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span id="toastMessage">{toastMessage || 'CSV export successfully downloaded!'}</span>
              </div>

              {/* 3 Metric Cards */}
              <section aria-label="Key Performance Metrics" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                
                {/* Metric 1 */}
                <div
                  id="metric-total-sales"
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Sales</span>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div id="valTotalSales" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      {currentData.metrics.totalSales}
                    </div>
                    <div
                      id="growthTotalSales"
                      className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      <span>{currentData.metrics.totalSalesGrowth}</span>
                    </div>
                  </div>
                  <p id="subTotalSales" className="mt-2 text-xs text-slate-500">
                    {currentData.metrics.totalSalesSub}
                  </p>
                </div>

                {/* Metric 2 */}
                <div
                  id="metric-active-users"
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Users</span>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div id="valActiveUsers" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      {currentData.metrics.activeUsers}
                    </div>
                    <div
                      id="growthActiveUsers"
                      className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      <span>{currentData.metrics.activeUsersGrowth}</span>
                    </div>
                  </div>
                  <p id="subActiveUsers" className="mt-2 text-xs text-slate-500">
                    {currentData.metrics.activeUsersSub}
                  </p>
                </div>

                {/* Metric 3 */}
                <div
                  id="metric-revenue"
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Revenue</span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div id="valRevenue" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      {currentData.metrics.revenue}
                    </div>
                    <div
                      id="growthRevenue"
                      className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      <span>{currentData.metrics.revenueGrowth}</span>
                    </div>
                  </div>
                  <p id="subRevenue" className="mt-2 text-xs text-slate-500">
                    {currentData.metrics.revenueSub}
                  </p>
                </div>

              </section>

              {/* Charts Section */}
              <section aria-label="Visual Analytics Charts" className="space-y-6">
                
                {/* Line Chart */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900">Revenue Trends Over Time</h3>
                      <p className="text-xs text-slate-500">Trajectory and gross revenue fluctuations</p>
                    </div>
                    <span
                      id="revenueTimeframeBadge"
                      className="self-start sm:self-auto text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {currentData.label}
                    </span>
                  </div>
                  <div className="relative w-full h-72 sm:h-80">
                    <canvas ref={revenueCanvasRef} id="revenueLineChart"></canvas>
                  </div>
                </div>

                {/* Two Column Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Bar Chart */}
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-slate-900">Sales by Product Category</h3>
                          <p className="text-xs text-slate-500">Breakdown of gross volume per category</p>
                        </div>
                      </div>
                      <div className="relative w-full h-64 sm:h-72">
                        <canvas ref={categoryCanvasRef} id="categoryBarChart"></canvas>
                      </div>
                    </div>
                  </div>

                  {/* Pie / Doughnut Chart */}
                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-slate-900">User Activity Breakdown</h3>
                          <p className="text-xs text-slate-500">Acquisition & engagement channels</p>
                        </div>
                      </div>
                      <div className="relative w-full h-64 sm:h-72 flex items-center justify-center">
                        <canvas ref={userActivityCanvasRef} id="userActivityPieChart"></canvas>
                      </div>
                    </div>
                  </div>

                </div>

              </section>

            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
              <p>Data Analytics & Business Intelligence Dashboard &bull; Powered by Chart.js & Vanilla JavaScript</p>
            </footer>

          </div>

        </div>
      </div>
    </>
  );
}
