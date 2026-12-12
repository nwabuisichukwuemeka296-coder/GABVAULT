
// GABVAULT - DASHBOARD MODULE

// 1. SAMPLE DASHBOARD DATA

const dashboardData = {
    totalRevenue: 1250000,
    totalOrders: 48,
    productsInStock: 156,
    lowStockProducts: 5
};


// 2. SELECT DASHBOARD ELEMENTS

const totalRevenueElement = document.getElementById("totalRevenue");
const totalOrdersElement = document.getElementById("totalOrders");
const productsInStockElement = document.getElementById("productsInStock");
const lowStockElement = document.getElementById("lowStock");


// 3. DISPLAY DASHBOARD STATISTICS

function displayDashboardStats() {

    if (totalRevenueElement) {
        totalRevenueElement.textContent =
            "₦" + dashboardData.totalRevenue.toLocaleString("en-NG");
    }

    if (totalOrdersElement) {
        totalOrdersElement.textContent =
            dashboardData.totalOrders.toLocaleString();
    }

    if (productsInStockElement) {
        productsInStockElement.textContent =
            dashboardData.productsInStock.toLocaleString();
    }

    if (lowStockElement) {
        lowStockElement.textContent =
            dashboardData.lowStockProducts.toLocaleString();
    }
}


// 4. SALES CHART DATA

const salesData = [
    { month: "Jan", sales: 120000 },
    { month: "Feb", sales: 180000 },
    { month: "Mar", sales: 150000 },
    { month: "Apr", sales: 250000 },
    { month: "May", sales: 200000 },
    { month: "Jun", sales: 300000 }
];


// 5. DISPLAY SALES CHART

function displaySalesChart() {

    const salesChart = document.getElementById("salesChart");

    if (!salesChart) return;

    const highestSales = Math.max(...salesData.map(item => item.sales));

    salesChart.innerHTML = "";

    salesData.forEach(function(item) {

        const barHeight = (item.sales / highestSales) * 100;

        const chartBar = document.createElement("div");

        chartBar.className = "chart-bar";

        chartBar.innerHTML = `
            <div class="bar-value">
                ₦${(item.sales / 1000).toFixed(0)}k
            </div>

            <div class="bar" style="height: ${barHeight}%"></div>

            <div class="bar-month">${item.month}</div>
        `;

        salesChart.appendChild(chartBar);

    });
}


// 6. INITIALIZE DASHBOARD

function initializeDashboard() {

    displayDashboardStats();

    displaySalesChart();

}

initializeDashboard();

console.log("GABVAULT Dashboard Connected Successfully!");
