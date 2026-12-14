
// GABVAULT - SALES MANAGEMENT


// 1. GET SALES ELEMENTS

const totalSalesRevenue = document.getElementById("totalSalesRevenue");
const todaySalesRevenue = document.getElementById("todaySalesRevenue");
const totalTransactions = document.getElementById("totalTransactions");
const totalProductsSold = document.getElementById("totalProductsSold");

const salesTableBody = document.getElementById("salesTableBody");

const salesSearch = document.getElementById("salesSearch");
const salesDateFilter = document.getElementById("salesDateFilter");


// 2. GET SAVED SALES

function getSales() {

    const savedSales = localStorage.getItem("gabvaultSales");

    return savedSales ? JSON.parse(savedSales) : [];

}


// 3. GET SAVED PRODUCTS

function getSalesProducts() {

    const savedProducts = localStorage.getItem("gabvaultProducts");

    return savedProducts ? JSON.parse(savedProducts) : [];

}


// 4. FORMAT CURRENCY

function formatSalesCurrency(amount) {

    return "₦" + Number(amount).toLocaleString("en-NG");

}


// 5. DISPLAY SALES SUMMARY

function displaySalesSummary() {

    const sales = getSales();

    const today = new Date();

    let totalRevenue = 0;
    let todaysRevenue = 0;
    let productsSold = 0;

    sales.forEach(function(sale) {

        const saleDate = new Date(sale.date);

        totalRevenue += Number(sale.total) || 0;

        if (saleDate.toDateString() === today.toDateString()) {
            todaysRevenue += Number(sale.total) || 0;
        }

        sale.items.forEach(function(item) {

            productsSold += Number(item.quantity) || 0;

        });

    });

    totalSalesRevenue.textContent = formatSalesCurrency(totalRevenue);

    todaySalesRevenue.textContent = formatSalesCurrency(todaysRevenue);

    totalTransactions.textContent = sales.length;

    totalProductsSold.textContent = productsSold;

}


// 6. DISPLAY SALES TRANSACTIONS

function displaySalesRecords(saleList = getSales()) {

    salesTableBody.innerHTML = "";

    if (saleList.length === 0) {

        salesTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    No sales transactions found.
                </td>
            </tr>
        `;

        return;
    }

    saleList.forEach(function(sale) {

        const row = document.createElement("tr");

        const productNames = sale.items.map(function(item) {
            return item.name;
        }).join(", ");

        const formattedDate = new Date(sale.date).toLocaleString("en-NG");

        row.innerHTML = `
            <td>${sale.id}</td>
            <td>${sale.customer}</td>
            <td>${productNames}</td>
            <td>${formatSalesCurrency(sale.total)}</td>
            <td>${formattedDate}</td>
            <td>
                <button class="edit-btn" onclick="viewSale('${sale.id}')">
                    View
                </button>
            </td>
        `;

        salesTableBody.appendChild(row);

    });

}


// 7. SEARCH SALES

function filterSales() {

    const sales = getSales();

    const searchValue = salesSearch.value.toLowerCase().trim();

    const selectedDate = salesDateFilter.value;

    const today = new Date();

    const filteredSales = sales.filter(function(sale) {

        const matchesSearch =
            String(sale.id).toLowerCase().includes(searchValue) ||
            sale.customer.toLowerCase().includes(searchValue);

        const saleDate = new Date(sale.date);

        let matchesDate = true;

        if (selectedDate === "today") {

            matchesDate =
                saleDate.toDateString() === today.toDateString();

        } else if (selectedDate === "week") {

            const weekAgo = new Date();

            weekAgo.setDate(today.getDate() - 7);

            matchesDate = saleDate >= weekAgo && saleDate <= today;

        } else if (selectedDate === "month") {

            matchesDate =
                saleDate.getMonth() === today.getMonth() &&
                saleDate.getFullYear() === today.getFullYear();

        }

        return matchesSearch && matchesDate;

    });

    displaySalesRecords(filteredSales);

}


// 8. CONNECT SEARCH AND FILTER

salesSearch.addEventListener("input", filterSales);

salesDateFilter.addEventListener("change", filterSales);


// 9. INITIALIZE SALES

function initializeSales() {

    displaySalesSummary();

    displaySalesRecords();

}

initializeSales();



// 10. NEW SALE MODAL ELEMENTS

const saleModal = document.getElementById("saleModal");
const newSaleBtn = document.getElementById("newSaleBtn");
const closeSaleModal = document.getElementById("closeSaleModal");
const cancelSaleBtn = document.getElementById("cancelSaleBtn");

const saleProduct = document.getElementById("saleProduct");
const saleQuantity = document.getElementById("saleQuantity");

// 11. LOAD PRODUCTS INTO SALE DROPDOWN

function populateSaleProducts() {
    const products = getSalesProducts();

    saleProduct.innerHTML = `
        <option value="">Choose a product</option>
    `;

    products.forEach(function(product) {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent =
            `${product.name} - ₦${Number(product.sellingPrice).toLocaleString("en-NG")} (${product.quantity} available)`;

        // Prevent selection of products with no stock
        option.disabled = Number(product.quantity) <= 0;

        saleProduct.appendChild(option);
    });
}

// 12. OPEN AND CLOSE SALE MODAL

function openSaleModal() {
    populateSaleProducts();
    saleModal.classList.add("active");
}

function closeSaleModalWindow() {
    saleModal.classList.remove("active");
}

newSaleBtn.addEventListener("click", openSaleModal);

closeSaleModal.addEventListener("click", closeSaleModalWindow);

cancelSaleBtn.addEventListener("click", closeSaleModalWindow);

// Close modal when clicking outside its content
saleModal.addEventListener("click", function(event) {
    if (event.target === saleModal) {
        closeSaleModalWindow();
    }
});
 

// 13. SALES CART

let saleCart = [];

// 14. GET SELECTED PRODUCT

function getSelectedSaleProduct() {
    const productId = Number(saleProduct.value);
    const products = getSalesProducts();

    return products.find(function(product) {
        return Number(product.id) === productId;
    });
}

// 15. ADD PRODUCT TO CART

function addProductToSaleCart() {
    const selectedProduct = getSelectedSaleProduct();
    const quantity = Number(saleQuantity.value);

    if (!selectedProduct) {
        alert("Please select a product.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    if (quantity > Number(selectedProduct.quantity)) {
        alert("The requested quantity is greater than the available stock.");
        return;
    }

    const existingItem = saleCart.find(function(item) {
        return Number(item.productId) === Number(selectedProduct.id);
    });

    const existingQuantity = existingItem
        ? existingItem.quantity
        : 0;

    if (existingQuantity + quantity > Number(selectedProduct.quantity)) {
        alert("The total quantity in your cart exceeds available stock.");
        return;
    }

    if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.subtotal =
            existingItem.quantity * existingItem.unitPrice;
    } else {
        saleCart.push({
            productId: selectedProduct.id,
            name: selectedProduct.name,
            sku: selectedProduct.sku,
            unitPrice: Number(selectedProduct.sellingPrice),
            quantity: quantity,
            subtotal: Number(selectedProduct.sellingPrice) * quantity
        });
    }

    displaySaleCart();

    saleProduct.value = "";
    saleQuantity.value = 1;
}

// 16. CONNECT ADD PRODUCT BUTTON

const addSaleProductBtn = document.getElementById("addSaleProductBtn");

addSaleProductBtn.addEventListener("click", addProductToSaleCart);



// 17. DISPLAY SALES CART

function displaySaleCart() {
    const saleCartTableBody = document.getElementById("saleCartTableBody");
    const saleTotalAmount = document.getElementById("saleTotalAmount");

    saleCartTableBody.innerHTML = "";

    if (saleCart.length === 0) {
        saleCartTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;padding:20px;">
                    No products added yet.
                </td>
            </tr>
        `;

        saleTotalAmount.textContent = "₦0";
        return;
    }

    let totalAmount = 0;

    saleCart.forEach(function(item, index) {
        const row = document.createElement("tr");

        totalAmount += item.subtotal;

        row.innerHTML = `
            <td>${item.name}</td>
            <td>₦${item.unitPrice.toLocaleString("en-NG")}</td>
            <td>${item.quantity}</td>
            <td>₦${item.subtotal.toLocaleString("en-NG")}</td>
            <td>
                <button
                    type="button"
                    class="delete-btn"
                    onclick="removeSaleCartItem(${index})">
                    Remove
                </button>
            </td>
        `;

        saleCartTableBody.appendChild(row);
    });

    saleTotalAmount.textContent =
        "₦" + totalAmount.toLocaleString("en-NG");
}

// 18. REMOVE PRODUCT FROM CART

function removeSaleCartItem(index) {
    saleCart.splice(index, 1);
    displaySaleCart();
}



// 19. SAVE SALES TRANSACTION

const newSaleForm = document.getElementById("newSaleForm");

newSaleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("saleCustomer").value.trim();

    // CHECK CUSTOMER NAME
    if (!customerName) {
        alert("Please enter the customer's name.");
        return;
    }

    // CHECK CART
    if (saleCart.length === 0) {
        alert("Please add at least one product to the sale.");
        return;
    }

    // GET LATEST PRODUCTS FROM INVENTORY
    const products = getSalesProducts();

    // VALIDATE STOCK BEFORE MAKING ANY CHANGES
    for (const item of saleCart) {
        const product = products.find(function(product) {
            return Number(product.id) === Number(item.productId);
        });

        if (!product) {
            alert(item.name + " could not be found in inventory.");
            return;
        }

        if (Number(product.quantity) < item.quantity) {
            alert("Insufficient stock for " + item.name + ". Please update the cart.");
            return;
        }
    }

    // GENERATE TRANSACTION ID
    const saleId = "SALE-" + Date.now();

    // CALCULATE TOTAL
    const totalAmount = saleCart.reduce(function(total, item) {
        return total + item.subtotal;
    }, 0);

    const saleDate = new Date().toISOString();

    // CREATE SALES RECORD
    const newSale = {
        id: saleId,
        customer: customerName,
        items: saleCart.map(function(item) {
            return { ...item };
        }),
        total: totalAmount,
        date: saleDate
    };

    // GET EXISTING SALES
    const sales = getSales();

    // GET STOCK MOVEMENT HISTORY
    const stockHistory = getStockHistory();

    // DEDUCT STOCK AND RECORD EACH MOVEMENT
    saleCart.forEach(function(item) {
        const product = products.find(function(product) {
            return Number(product.id) === Number(item.productId);
        });

        const previousStock = Number(product.quantity);

        product.quantity = previousStock - item.quantity;

        stockHistory.unshift({
            id: Date.now() + Math.floor(Math.random() * 100000),
            productName: product.name,
            sku: product.sku,
            type: "out",
            previousStock: previousStock,
            quantity: item.quantity,
            newStock: product.quantity,
            reason: "Sale transaction " + saleId,
            date: saleDate
        });
    });

    // SAVE SALES, PRODUCTS AND STOCK HISTORY
    sales.unshift(newSale);

    localStorage.setItem("gabvaultSales", JSON.stringify(sales));
    localStorage.setItem("gabvaultProducts", JSON.stringify(products));
    localStorage.setItem("gabvaultStockHistory", JSON.stringify(stockHistory));

    // REFRESH SALES DASHBOARD
    initializeSales();

    // REFRESH INVENTORY IF ITS FUNCTIONS ARE AVAILABLE
    if (typeof initializeInventory === "function") {
        initializeInventory();
    }

    if (typeof displayStockHistory === "function") {
        displayStockHistory();
    }

    if (typeof displayProducts === "function") {
        displayProducts();
    }

    // CLEAR CART AND CLOSE FORM
    saleCart = [];
    displaySaleCart();

    newSaleForm.reset();
    closeSaleModalWindow();

    alert("Sale recorded successfully! Transaction ID: " + saleId);
});


// 20. VIEW SALE DETAILS

const viewSaleModal = document.getElementById("viewSaleModal");

const closeViewSaleModal = document.getElementById("closeViewSaleModal");
const closeViewSaleBtn = document.getElementById("closeViewSaleBtn");

function viewSale(saleId) {

    const sales = getSales();

    const selectedSale = sales.find(function(sale) {
        return String(sale.id) === String(saleId);
    });

    if (!selectedSale) {
        alert("Sales transaction not found.");
        return;
    }

    // DISPLAY TRANSACTION INFORMATION
    document.getElementById("viewSaleId").textContent = selectedSale.id;

    document.getElementById("viewSaleCustomer").textContent =
        selectedSale.customer;

    document.getElementById("viewSaleDate").textContent =
        new Date(selectedSale.date).toLocaleString("en-NG");

    // DISPLAY PURCHASED PRODUCTS
    const viewSaleItemsBody =
        document.getElementById("viewSaleItemsBody");

    viewSaleItemsBody.innerHTML = "";

    selectedSale.items.forEach(function(item) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${formatSalesCurrency(item.unitPrice)}</td>
            <td>${item.quantity}</td>
            <td>${formatSalesCurrency(item.subtotal)}</td>
        `;

        viewSaleItemsBody.appendChild(row);

    });

    // DISPLAY TOTAL
    document.getElementById("viewSaleTotal").textContent =
        formatSalesCurrency(selectedSale.total);

    // OPEN MODAL
    viewSaleModal.classList.add("active");
}

// CLOSE VIEW SALE MODAL

function closeViewSaleWindow() {
    viewSaleModal.classList.remove("active");
}

closeViewSaleModal.addEventListener("click", closeViewSaleWindow);

closeViewSaleBtn.addEventListener("click", closeViewSaleWindow);

viewSaleModal.addEventListener("click", function(event) {
    if (event.target === viewSaleModal) {
        closeViewSaleWindow();
    }
});
