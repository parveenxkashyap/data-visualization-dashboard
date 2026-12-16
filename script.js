const DATASETS = {
    all: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        sales: [12000, 15000, 10000, 17000, 20000, 25000],
        traffic: [3000, 4000, 3500, 4500, 5000, 6000],
        colors: ['#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#4bc0c0', '#9966ff'],
    },
    q1: {
        labels: ['January', 'February', 'March'],
        sales: [12000, 15000, 10000],
        traffic: [3000, 4000, 3500],
        colors: ['#ff6384', '#36a2eb', '#cc65fe'],
    },
    q2: {
        labels: ['April', 'May', 'June'],
        sales: [17000, 20000, 25000],
        traffic: [4500, 5000, 6000],
        colors: ['#ffce56', '#4bc0c0', '#9966ff'],
    },
};

function updateSummary(periodData) {
    const summaryEl = document.getElementById('kpiSummary');
    if (!summaryEl) return;
    const totalSales = periodData.sales.reduce((sum, val) => sum + val, 0);
    const totalTraffic = periodData.traffic.reduce((sum, val) => sum + val, 0);
    summaryEl.textContent = `Total Sales: $${totalSales.toLocaleString()} • Total Traffic: ${totalTraffic.toLocaleString()} visits`;
}

document.addEventListener('DOMContentLoaded', () => {
    const initial = DATASETS.all;
    updateSummary(initial);

    const barChart = new Chart(document.getElementById('barChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: initial.labels,
            datasets: [{
                label: 'Monthly Sales ($)',
                data: initial.sales,
                backgroundColor: initial.colors,
                borderWidth: 1,
            }],
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'top' } },
            scales: { y: { beginAtZero: true } },
        },
    });

    const lineChart = new Chart(document.getElementById('lineChart').getContext('2d'), {
        type: 'line',
        data: {
            labels: initial.labels,
            datasets: [{
                label: 'Website Traffic',
                data: initial.traffic,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
            }],
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'top' } },
            scales: { y: { beginAtZero: true } },
        },
    });

    new Chart(document.getElementById('pieChart').getContext('2d'), {
        type: 'pie',
        data: {
            labels: ['Desktop', 'Tablet', 'Mobile'],
            datasets: [{
                data: [55, 25, 20],
                backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe'],
            }],
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'top' } },
        },
    });

    const filterEl = document.getElementById('periodFilter');
    if (filterEl) {
        filterEl.addEventListener('change', (event) => {
            const period = DATASETS[event.target.value] || DATASETS.all;
            barChart.data.labels = period.labels;
            barChart.data.datasets[0].data = period.sales;
            barChart.data.datasets[0].backgroundColor = period.colors;
            barChart.update();

            lineChart.data.labels = period.labels;
            lineChart.data.datasets[0].data = period.traffic;
            lineChart.update();

            updateSummary(period);
        });
    }
});
