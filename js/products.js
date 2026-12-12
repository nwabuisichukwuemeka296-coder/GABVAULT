
// GABVAULT - PRODUCTS MODULE

// 1. PRODUCT DATA
let products = [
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


// 2. SELECT HTML ELEMENTS
const productsTableBody =
    document.getElementById("productsTableBody");

const productSearch =
    document.getElementById("productSearch");

const categoryFilter =
    document.getElementById("categoryFilter");


// 3. DISPLAY PRODUCTS
function displayProducts(productList = products) {

    if (!productsTableBody) return;

    productsTableBody.innerHTML = "";

    productList.forEach(function(product) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.sku}</td>
            <td>${product.category}</td>
            <td>₦${product.costPrice.toLocaleString()}</td>
            <td>₦${product.sellingPrice.toLocaleString()}</td>
            <td>${product.quantity}</td>
            <td>
                <button onclick="editProduct(${product.id})">
                    Edit
                </button>

                <button onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>
        `;

        productsTableBody.appendChild(row);
    });
}


// 4. SEARCH PRODUCTS
function searchProducts() {

    const searchValue = productSearch.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchValue) ||
               product.sku.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);
}


// 5. FILTER PRODUCTS BY CATEGORY
function filterProducts() {

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {

        return selectedCategory === "" ||
               product.category === selectedCategory;

    });

    displayProducts(filteredProducts);
}


// 6. DELETE PRODUCTS
function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    products = products.filter(function(product) {
        return product.id !== id;
    });

    displayProducts();

    console.log("Product deleted successfully.");
}


// 7. EDIT PRODUCTS
function editProduct(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    const newName = prompt("Enter product name:", product.name);

    if (newName === null || newName.trim() === "") return;

    product.name = newName.trim();

    displayProducts();

    console.log("Product updated successfully.");
}


// 8. EVENT LISTENERS
if (productSearch) {
    productSearch.addEventListener("input", searchProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}


// 9. INITIAL DISPLAY
displayProducts();
