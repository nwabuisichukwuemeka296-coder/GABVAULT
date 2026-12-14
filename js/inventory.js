
// GABVAULT - INVENTORY MANAGEMENT


// 1. GET INVENTORY ELEMENTS

const totalInventoryProducts = document.getElementById("totalInventoryProducts");
const totalStockUnits = document.getElementById("totalStockUnits");
const lowStockItems = document.getElementById("lowStockItems");
const outOfStockItems = document.getElementById("outOfStockItems");

const inventoryTableBody = document.getElementById("inventoryTableBody");

const inventorySearch = document.getElementById("inventorySearch");
const inventoryCategoryFilter = document.getElementById("inventoryCategoryFilter");


// 2. GET PRODUCTS FROM LOCAL STORAGE

function getInventoryProducts() {

    const savedProducts = localStorage.getItem("gabvaultProducts");

    return savedProducts ? JSON.parse(savedProducts) : [];
}


// 3. DISPLAY INVENTORY SUMMARY

function displayInventorySummary() {

    const products = getInventoryProducts();

    let totalUnits = 0;
    let lowStock = 0;
    let outOfStock = 0;

    products.forEach(function(product) {

        const quantity = Number(product.quantity) || 0;

        totalUnits += quantity;

        if (quantity === 0) {
            outOfStock++;
        } else if (quantity <= 5) {
            lowStock++;
        }

    });

    totalInventoryProducts.textContent = products.length;

    totalStockUnits.textContent = totalUnits;

    lowStockItems.textContent = lowStock;

    outOfStockItems.textContent = outOfStock;

}


// 4. DISPLAY INVENTORY RECORDS

function displayInventoryRecords(productList = getInventoryProducts()) {

    inventoryTableBody.innerHTML = "";

    if (productList.length === 0) {

        inventoryTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    No inventory records found.
                </td>
            </tr>
        `;

        return;
    }

    productList.forEach(function(product) {

        const quantity = Number(product.quantity) || 0;

        let stockStatus = "";
        let statusClass = "";

        if (quantity === 0) {

            stockStatus = "Out of Stock";
            statusClass = "out-of-stock";

        } else if (quantity <= 5) {

            stockStatus = "Low Stock";
            statusClass = "low-stock";

        } else {

            stockStatus = "In Stock";
            statusClass = "in-stock";

        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.sku}</td>
            <td>${product.category}</td>
            <td>₦${Number(product.costPrice).toLocaleString("en-NG")}</td>
            <td>${quantity}</td>
            <td>
                <span class="stock-status ${statusClass}">
                    ${stockStatus}
                </span>
            </td>
        `;

        inventoryTableBody.appendChild(row);

    });

}


// 5. POPULATE CATEGORY FILTER

function populateInventoryCategories() {

    const products = getInventoryProducts();

    const categories = [...new Set(
        products.map(function(product) {
            return product.category;
        })
    )];

    inventoryCategoryFilter.innerHTML = `
        <option value="">All Categories</option>
    `;

    categories.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        inventoryCategoryFilter.appendChild(option);

    });

}


// 6. SEARCH AND FILTER INVENTORY

function filterInventory() {

    const products = getInventoryProducts();

    const searchValue = inventorySearch.value.toLowerCase().trim();

    const selectedCategory = inventoryCategoryFilter.value;

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.sku.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayInventoryRecords(filteredProducts);

}


// 7. CONNECT SEARCH AND FILTER EVENTS

inventorySearch.addEventListener("input", filterInventory);

inventoryCategoryFilter.addEventListener("change", filterInventory);


// 8. INITIALIZE INVENTORY

function initializeInventory() {

    displayInventorySummary();

    populateInventoryCategories();

    displayInventoryRecords();

}

initializeInventory();

// =====================================
// 9. STOCK ADJUSTMENT FUNCTIONALITY
// =====================================

// GET MODAL ELEMENTS

const stockModal = document.getElementById("stockModal");
const updateStockBtn = document.getElementById("updateStockBtn");
const closeStockModal = document.getElementById("closeStockModal");
const cancelStockBtn = document.getElementById("cancelStockBtn");

const stockAdjustmentForm = document.getElementById("stockAdjustmentForm");
const stockProduct = document.getElementById("stockProduct");
const stockAdjustmentType = document.getElementById("stockAdjustmentType");
const stockQuantity = document.getElementById("stockQuantity");
const stockReason = document.getElementById("stockReason");


// POPULATE PRODUCT DROPDOWN

function populateStockProducts() {

    const products = getInventoryProducts();

    stockProduct.innerHTML = `
        <option value="">Select a product</option>
    `;

    products.forEach(function(product) {

        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = `${product.name} (${product.quantity} available)`;

        stockProduct.appendChild(option);

    });

}


// OPEN MODAL

function openStockModal() {

    populateStockProducts();

    stockAdjustmentForm.reset();

    stockModal.classList.add("active");

}


// CLOSE MODAL

function closeStockAdjustmentModal() {

    stockModal.classList.remove("active");

    stockAdjustmentForm.reset();

}


// BUTTON EVENTS

updateStockBtn.addEventListener("click", openStockModal);

closeStockModal.addEventListener("click", closeStockAdjustmentModal);

cancelStockBtn.addEventListener("click", closeStockAdjustmentModal);


// CLOSE WHEN CLICKING OUTSIDE THE MODAL

stockModal.addEventListener("click", function(event) {

    if (event.target === stockModal) {
        closeStockAdjustmentModal();
    }

});


// SAVE STOCK ADJUSTMENT

stockAdjustmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const productId = Number(stockProduct.value);
    const adjustmentType = stockAdjustmentType.value;
    const quantity = Number(stockQuantity.value);

    if (!productId || !adjustmentType || !Number.isInteger(quantity) || quantity <= 0) {

        alert("Please provide valid stock adjustment details.");

        return;
    }

    const products = getInventoryProducts();

    const selectedProduct = products.find(function(product) {

        return Number(product.id) === productId;

    });

    if (!selectedProduct) {

        alert("Product not found.");

        return;
    }

    const currentQuantity = Number(selectedProduct.quantity) || 0;

    if (adjustmentType === "out" && quantity > currentQuantity) {

        alert("You cannot remove more stock than is currently available.");

        return;
    }

    if (adjustmentType === "in") {

        selectedProduct.quantity = currentQuantity + quantity;

    } else {

        selectedProduct.quantity = currentQuantity - quantity;

    }
// RECORD STOCK MOVEMENT

const stockHistory = getStockHistory();

const movementRecord = {
    id: Date.now(),
    productName: selectedProduct.name,
    sku: selectedProduct.sku,
    type: adjustmentType,
    previousStock: currentQuantity,
    quantity: quantity,
    newStock: Number(selectedProduct.quantity),
    reason: stockReason.value.trim(),
    date: new Date().toISOString()
};

stockHistory.unshift(movementRecord);

localStorage.setItem(
    "gabvaultStockHistory",
    JSON.stringify(stockHistory)
);




    // SAVE UPDATED PRODUCTS

    localStorage.setItem("gabvaultProducts", JSON.stringify(products));

    // REFRESH INVENTORY DISPLAY

    initializeInventory();
    
    displayStockHistory();



    // REFRESH PRODUCT TABLE IF ITS FUNCTION IS AVAILABLE

    if (typeof displayProducts === "function") {
        displayProducts();
    }

    alert("Stock adjustment saved successfully!");

    closeStockAdjustmentModal();

});


// =====================================
// 10. STOCK MOVEMENT HISTORY
// =====================================

// GET SAVED STOCK HISTORY

function getStockHistory() {

    const savedHistory = localStorage.getItem("gabvaultStockHistory");

    return savedHistory ? JSON.parse(savedHistory) : [];

}


// DISPLAY STOCK MOVEMENT HISTORY

function displayStockHistory() {

    const historyTableBody = document.getElementById("stockHistoryTableBody");

    const history = getStockHistory();

    if (!historyTableBody) return;

    historyTableBody.innerHTML = "";

    if (history.length === 0) {

        historyTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 20px;">
                    No stock movements recorded yet.
                </td>
            </tr>
        `;

        return;
    }

    history.forEach(function(record) {

        const row = document.createElement("tr");

        const movementClass = record.type === "in" ? "stock-in" : "stock-out";

        const movementLabel = record.type === "in" ? "Stock In" : "Stock Out";

        const quantityDisplay = record.type === "in"
            ? `+${record.quantity}`
            : `-${record.quantity}`;

        const formattedDate = new Date(record.date).toLocaleString("en-NG");

        row.innerHTML = `
            <td>${record.productName}</td>
            <td>${record.sku}</td>
            <td>
                <span class="stock-movement ${movementClass}">
                    ${movementLabel}
                </span>
            </td>
            <td>${record.previousStock}</td>
            <td>${quantityDisplay}</td>
            <td>${record.newStock}</td>
            <td>${record.reason || "Not specified"}</td>
            <td>${formattedDate}</td>
        `;

        historyTableBody.appendChild(row);

    });

}


// INITIAL DISPLAY

displayStockHistory();


