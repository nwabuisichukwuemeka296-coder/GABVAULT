
// =========================================
// GABVAULT - PRODUCTS MODULE
// =========================================


// 1. PRODUCT DATA AND LOCAL STORAGE

const savedProducts = localStorage.getItem("gabvaultProducts");

const defaultProducts = [
    {
        id: 1,
        name: "HP Laptop",
        sku: "HP-001",
        category: "Electronics",
        costPrice: 250000,
        sellingPrice: 300000,
        quantity: 15
    },
    {
        id: 2,
        name: "Samsung Phone",
        sku: "SAM-002",
        category: "Electronics",
        costPrice: 180000,
        sellingPrice: 220000,
        quantity: 8
    },
    {
        id: 3,
        name: "Nike Sneakers",
        sku: "NK-003",
        category: "Fashion",
        costPrice: 45000,
        sellingPrice: 60000,
        quantity: 20
    },
    {
        id: 4,
        name: "Wireless Headset",
        sku: "WH-004",
        category: "Electronics",
        costPrice: 15000,
        sellingPrice: 22000,
        quantity: 3
    }
];

let products;

try {
    const parsedProducts = savedProducts
        ? JSON.parse(savedProducts)
        : null;

    products = Array.isArray(parsedProducts)
        ? parsedProducts
        : defaultProducts;

} catch (error) {
    products = defaultProducts;
}

function saveProducts() {
    localStorage.setItem(
        "gabvaultProducts",
        JSON.stringify(products)
    );
}

// Save initial sample products if no saved data exists.
if (savedProducts === null) {
    saveProducts();
}


// 2. SELECT HTML ELEMENTS

const productsTableBody =
    document.getElementById("productsTableBody");

const productSearch =
    document.getElementById("productSearch");

const categoryFilter =
    document.getElementById("categoryFilter");

const addProductBtn =
    document.getElementById("addProductBtn");

const productModal =
    document.getElementById("productModal");

const closeProductModal =
    document.getElementById("closeProductModal");

const cancelProduct =
    document.getElementById("cancelProduct");

const productForm =
    document.getElementById("productForm");


// 3. PRODUCT MODAL

let editingProductId = null;

function openProductModal(product = null) {

    if (!productModal || !productForm) return;

    productForm.reset();

    editingProductId = product ? product.id : null;

    if (product) {

        document.getElementById("productName").value =
            product.name;

        document.getElementById("productSKU").value =
            product.sku;

        document.getElementById("productCategory").value =
            product.category;

        document.getElementById("productCostPrice").value =
            product.costPrice;

        document.getElementById("productSellingPrice").value =
            product.sellingPrice;

        document.getElementById("productQuantity").value =
            product.quantity;
    }

    const modalHeading =
        productModal.querySelector(".modal-header h2");

    if (modalHeading) {
        modalHeading.textContent = product
            ? "Edit Product"
            : "Add New Product";
    }

    productModal.classList.add("show");

    document.getElementById("productName").focus();
}


function closeProductModalWindow() {

    if (!productModal) return;

    productModal.classList.remove("show");

    editingProductId = null;

    if (productForm) {
        productForm.reset();
    }
}


if (addProductBtn) {
    addProductBtn.addEventListener("click", function() {
        openProductModal();
    });
}

if (closeProductModal) {
    closeProductModal.addEventListener(
        "click",
        closeProductModalWindow
    );
}

if (cancelProduct) {
    cancelProduct.addEventListener(
        "click",
        closeProductModalWindow
    );
}

if (productModal) {
    productModal.addEventListener("click", function(event) {

        if (event.target === productModal) {
            closeProductModalWindow();
        }

    });
}


// 4. DISPLAY PRODUCTS

   

// 4. DISPLAY PRODUCTS

function displayProducts(productList = products) {

    if (!productsTableBody) return;

    productsTableBody.innerHTML = "";

    if (productList.length === 0) {
        productsTableBody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 20px;">
                    No products found.
                </td>
            </tr>
        `;
        return;
    }

    productList.forEach(function(product) {

        const row = document.createElement("tr");

        const profit = product.sellingPrice - product.costPrice;

        let stockStatus = "";
        let statusClass = "";

        if (Number(product.quantity) === 0) {
            stockStatus = "Out of Stock";
            statusClass = "out-of-stock";
        } else if (Number(product.quantity) <= 5) {
            stockStatus = "Low Stock";
            statusClass = "low-stock";
        } else {
            stockStatus = "In Stock";
            statusClass = "in-stock";
        }

        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.sku}</td>
            <td>${product.category}</td>
            <td>₦${Number(product.costPrice).toLocaleString("en-NG")}</td>
            <td>₦${Number(product.sellingPrice).toLocaleString("en-NG")}</td>
            <td>₦${profit.toLocaleString("en-NG")}</td>
            <td>${product.quantity}</td>
            <td>
                <span class="stock-status ${statusClass}">
                    ${stockStatus}
                </span>
            </td>
            <td>
                <button class="edit-btn" onclick="editProduct(${product.id})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>
        `;

        productsTableBody.appendChild(row);

    });
}



// 5. SEARCH AND CATEGORY FILTER

function filterProducts() {

    const searchValue = productSearch
        ? productSearch.value.toLowerCase().trim()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "";

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.sku.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);
}


if (productSearch) {
    productSearch.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}


// 6. ADD AND EDIT PRODUCTS

if (productForm) {

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("productName").value.trim();

        const sku =
            document.getElementById("productSKU").value.trim();

        const category =
            document.getElementById("productCategory").value;

        const costPriceInput =
            document.getElementById("productCostPrice").value;

        const sellingPriceInput =
            document.getElementById("productSellingPrice").value;

        const quantityInput =
            document.getElementById("productQuantity").value;

        const costPrice = Number(costPriceInput);
        const sellingPrice = Number(sellingPriceInput);
        const quantity = Number(quantityInput);


        // Validate required fields

        if (!name || !sku || !category) {
            alert("Please complete all product details.");
            return;
        }


        // Validate numeric fields

        if (
            costPriceInput === "" ||
            sellingPriceInput === "" ||
            quantityInput === "" ||
            !Number.isFinite(costPrice) ||
            !Number.isFinite(sellingPrice) ||
            !Number.isInteger(quantity) ||
            costPrice < 0 ||
            sellingPrice < 0 ||
            quantity < 0
        ) {
            alert("Please enter valid prices and a whole-number quantity.");
            return;
        }


        // Check duplicate SKU

        const duplicateSKU = products.some(function(product) {

            return (
                product.sku.toLowerCase() === sku.toLowerCase() &&
                product.id !== editingProductId
            );

        });

        if (duplicateSKU) {
            alert("This SKU already exists. Please use a different SKU.");
            return;
        }


        // Prepare product details

        const productDetails = {
            name: name,
            sku: sku,
            category: category,
            costPrice: costPrice,
            sellingPrice: sellingPrice,
            quantity: quantity
        };


        if (editingProductId !== null) {

            // UPDATE EXISTING PRODUCT

            const productIndex = products.findIndex(function(product) {
                return product.id === editingProductId;
            });

            if (productIndex === -1) return;

            products[productIndex] = {
                ...products[productIndex],
                ...productDetails
            };

            alert("Product updated successfully!");

        } else {

            // ADD NEW PRODUCT

            const newProduct = {
                id: Date.now(),
                ...productDetails
            };

            products.push(newProduct);

            alert("Product added successfully!");

        }


        // Save changes permanently in browser storage

        saveProducts();

        // Refresh product table

        filterProducts();

        // Close modal

        closeProductModalWindow();

    });

}


// 7. DELETE PRODUCTS

function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    products = products.filter(function(product) {
        return product.id !== id;
    });

    saveProducts();

    filterProducts();

    alert("Product deleted successfully.");

}


// 8. EDIT PRODUCTS

function editProduct(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    openProductModal(product);

}


// 9. INITIAL DISPLAY

displayProducts();

console.log("GABVAULT Products Module Initialized Successfully!");
 