let chart;

async function loadBitcoinData(days) {
    const url = `https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=${days}`;

    const response = await fetch(url);
    const data = await response.json();

    const prices = data.prices;

    const labels = prices.map(item => {
        const date = new Date(item[0]);
        return date.toLocaleDateString();
    });

    const values = prices.map(item => item[1]);

    drawChart(labels, values);
}

function drawChart(labels, values) {
    const ctx = document.getElementById('btcChart').getContext('2d');

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cena BTC (USD)',
                data: values,
                borderColor: 'blue',
                fill: false
            }]
        }
    });
}

document.getElementById('loadBtn').addEventListener('click', () => {
    const days = document.getElementById('daysSelect').value;
    loadBitcoinData(days);
});

loadBitcoinData(7);
