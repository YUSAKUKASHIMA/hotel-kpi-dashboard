// サンプルデータ
const months = ['4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月', '1月', '2月', '3月'];

const data = {
  occ: [68, 72, 78, 92, 95, 85, 76, 70, 74, 65, 62, 82.5],
  revpar: [7200, 7800, 8900, 13200, 14500, 11800, 9200, 7600, 8800, 6800, 6500, 10560],
  revenue: [10800, 11700, 13350, 19800, 21750, 17700, 13800, 11400, 13200, 10200, 9750, 15840],
};

// Chart.js グローバル設定
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = '#334155';
Chart.defaults.font.family = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

// 稼働率 & RevPAR チャート
const occRevparCtx = document.getElementById('occRevparChart').getContext('2d');
new Chart(occRevparCtx, {
  type: 'bar',
  data: {
    labels: months,
    datasets: [
      {
        label: '稼働率 (%)',
        data: data.occ,
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderRadius: 4,
        yAxisID: 'y',
        order: 2,
      },
      {
        label: 'RevPAR (¥)',
        data: data.revpar,
        type: 'line',
        borderColor: '#34d399',
        backgroundColor: 'rgba(52, 211, 153, 0.1)',
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#34d399',
        fill: true,
        yAxisID: 'y1',
        order: 1,
      },
    ],
  },
  options: {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    scales: {
      y: {
        position: 'left',
        min: 0,
        max: 100,
        ticks: { callback: (v) => v + '%' },
        grid: { color: '#1e293b' },
      },
      y1: {
        position: 'right',
        min: 0,
        ticks: { callback: (v) => '¥' + v.toLocaleString() },
        grid: { display: false },
      },
    },
    plugins: {
      legend: { position: 'top' },
    },
  },
});

// 売上推移チャート
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
new Chart(revenueCtx, {
  type: 'line',
  data: {
    labels: months,
    datasets: [
      {
        label: '売上 (千円)',
        data: data.revenue,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#f59e0b',
        fill: true,
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        ticks: { callback: (v) => '¥' + v.toLocaleString() + 'K' },
        grid: { color: '#1e293b' },
      },
    },
    plugins: {
      legend: { position: 'top' },
    },
  },
});

// 客室タイプ別 売上構成
const roomTypeCtx = document.getElementById('roomTypeChart').getContext('2d');
new Chart(roomTypeCtx, {
  type: 'doughnut',
  data: {
    labels: ['スタンダード', 'デラックス', 'スイート', 'ファミリー'],
    datasets: [
      {
        data: [35, 30, 20, 15],
        backgroundColor: ['#3b82f6', '#8b5cf6', '#f59e0b', '#34d399'],
        borderColor: '#1e293b',
        borderWidth: 3,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: (ctx) => ctx.label + ': ' + ctx.parsed + '%',
        },
      },
    },
  },
});

// 予約チャネル別 比率
const channelCtx = document.getElementById('channelChart').getContext('2d');
new Chart(channelCtx, {
  type: 'doughnut',
  data: {
    labels: ['自社サイト', 'OTA (Booking.com等)', '電話/直接', '旅行代理店'],
    datasets: [
      {
        data: [25, 45, 18, 12],
        backgroundColor: ['#06b6d4', '#ec4899', '#f97316', '#a78bfa'],
        borderColor: '#1e293b',
        borderWidth: 3,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: (ctx) => ctx.label + ': ' + ctx.parsed + '%',
        },
      },
    },
  },
});

// 期間切り替えボタン
document.querySelectorAll('.period-selector button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelector('.period-selector .active').classList.remove('active');
    btn.classList.add('active');
  });
});
