



/* =========================================
   GABVAULT - DASHBOARD MODULE
========================================= */


/* 1. SAMPLE SALES DATA */

const monthlySales = [
    { month: "Jan", amount: 120000 },
    { month: "Feb", amount: 180000 },
    { month: "Mar", amount: 150000 },
    { month: "Apr", amount: 250000 },
    { month: "May", amount: 200000 },
    { month: "Jun", amount: 300000 }
];

// Temporary demonstration figures.
// We will replace these with actual sales records later.
const sampleRevenue = 1250000;
const sampleOrders = 48;


/* 2. SELECT DASHBOARD ELEMENTS */

const revenueElement = document.getElementById("totalRevenue");
const ordersElement = document.getElementById("totalOrders");
const stockElement = document.getElementById("productsInStock");
const lowStockElement = document.getElementById("lowStock");

const salesChartElement = document.getElementById("salesChart");


/* 3. GET PRODUCT INFORMATION */

function getDashboardProductStats() {

    // Check whether the products module has loaded.
    if (typeof products === "undefined") {
        return {
            totalStock: 0,
            lowStock: 0
        };
    }

    let totalStock = 0;
    let lowStock = 0;

    products.forEach(function(product) {

        totalStock += Number(product.quantity) || 0;

        if (Number(product.quantity) <= 5) {
            lowStock++;
        }

    });

    return {
        totalStock: totalStock,
        lowStock: lowStock
    };
}


/* 4. DISPLAY DASHBOARD STATISTICS */

function displayDashboardStats() {

    const productStats = getDashboardProductStats();

    if (revenueElement) {
        revenueElement.textContent =
            "₦" + sampleRevenue.toLocaleString("en-NG");
    }

    if (ordersElement) {
        ordersElement.textContent =
            sampleOrders.toLocaleString("en-NG");
    }

    if (stockElement) {
        stockElement.textContent =
            productStats.totalStock.toLocaleString("en-NG");
    }

    if (lowStockElement) {
        lowStockElement.textContent =
            productStats.lowStock.toLocaleString("en-NG");
    }

}


/* 5. DISPLAY MONTHLY SALES CHART */

function displaySalesChart() {

    if (!salesChartElement) return;

    salesChartElement.innerHTML = "";

    const highestSales = Math.max(
        ...monthlySales.map(function(item) {
            return item.amount;
        })
    );

    monthlySales.forEach(function(item) {

        const chartBar = document.createElement("div");

        chartBar.className = "chart-bar";

        const barHeight = (item.amount / highestSales) * 100;

        chartBar.innerHTML = `
            <span class="bar-value">
                ₦${(item.amount / 1000).toFixed(0)}k
            </span>

            <div class="bar-wrapper">
                <div class="bar" style="height: ${barHeight}%"></div>
            </div>

            <span class="bar-month">${item.month}</span>
        `;

        salesChartElement.appendChild(chartBar);

    });

}


/* 6. INITIALIZE DASHBOARD */

function initializeDashboard() {

    displayDashboardStats();

    displaySalesChart();

    console.log("GABVAULT Dashboard Initialized Successfully!");

}


/* 7. RUN AFTER ALL HTML AND JS FILES LOAD */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeDashboard);

} else {

    initializeDashboard();

}

// // GABVAULT - DASHBOARD MODULE

// // 1. SAMPLE DASHBOARD DATA

// const dashboardData = {
//     totalRevenue: 1250000,
//     totalOrders: 48,
//     productsInStock: 156,
//     lowStockProducts: 5
// };


// // 2. SELECT DASHBOARD ELEMENTS

// const totalRevenueElement = document.getElementById("totalRevenue");
// const totalOrdersElement = document.getElementById("totalOrders");
// const productsInStockElement = document.getElementById("productsInStock");
// const lowStockElement = document.getElementById("lowStock");


// // 3. DISPLAY DASHBOARD STATISTICS

// function displayDashboardStats() {

//     if (totalRevenueElement) {
//         totalRevenueElement.textContent =
//             "₦" + dashboardData.totalRevenue.toLocaleString("en-NG");
//     }

//     if (totalOrdersElement) {
//         totalOrdersElement.textContent =
//             dashboardData.totalOrders.toLocaleString();
//     }

//     if (productsInStockElement) {
//         productsInStockElement.textContent =
//             dashboardData.productsInStock.toLocaleString();
//     }

//     if (lowStockElement) {
//         lowStockElement.textContent =
//             dashboardData.lowStockProducts.toLocaleString();
//     }
// }


// // 4. SALES CHART DATA

// const salesData = [
//     { month: "Jan", sales: 120000 },
//     { month: "Feb", sales: 180000 },
//     { month: "Mar", sales: 150000 },
//     { month: "Apr", sales: 250000 },
//     { month: "May", sales: 200000 },
//     { month: "Jun", sales: 300000 }
// ];


// // 5. DISPLAY SALES CHART

// function displaySalesChart() {

//     const salesChart = document.getElementById("salesChart");

//     if (!salesChart) return;

//     const highestSales = Math.max(...salesData.map(item => item.sales));

//     salesChart.innerHTML = "";

//     salesData.forEach(function(item) {

//         const barHeight = (item.sales / highestSales) * 100;

//         const chartBar = document.createElement("div");

//         chartBar.className = "chart-bar";

//         chartBar.innerHTML = `
//             <div class="bar-value">
//                 ₦${(item.sales / 1000).toFixed(0)}k
//             </div>

//             <div class="bar" style="height: ${barHeight}%"></div>

//             <div class="bar-month">${item.month}</div>
//         `;

//         salesChart.appendChild(chartBar);

//     });
// }


// // 6. INITIALIZE DASHBOARD

// function initializeDashboard() {

//     displayDashboardStats();

//     displaySalesChart();

// }

// initializeDashboard();

// console.log("GABVAULT Dashboard Connected Successfully!");
