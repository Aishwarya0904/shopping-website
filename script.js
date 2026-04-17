let cart = [];
let wishlist = [];

const productList = document.getElementById("product-list");

// Load products
function loadProducts(data) {
    productList.innerHTML = "";
    data.forEach(p => {
        productList.innerHTML += `
        <div class="product">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>${p.category}</p>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="addToWishlist(${p.id})">❤️</button>
        </div>`;
    });
}

loadProducts(products);

// Filters
function filterCategory(cat) {
    const filtered = products.filter(p => p.category === cat);
    loadProducts(filtered);
}

function filterPrice(price) {
    if (price === "All") return loadProducts(products);
    const filtered = products.filter(p => p.price <= price);
    loadProducts(filtered);
}

// Search
function searchProducts() {
    const value = document.getElementById("search").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(value));
    loadProducts(filtered);
}

// Cart
function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    document.getElementById("cart-count").innerText = cart.length;
    showCart();
}

function showCart() {
    const box = document.getElementById("cart-box");
    const items = document.getElementById("cart-items");

    box.classList.add("active");
    items.innerHTML = "";

    cart.forEach(item => {
        items.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });
}

// Wishlist
function addToWishlist(id) {
    wishlist.push(products.find(p => p.id === id));
    document.getElementById("wishlist-count").innerText = wishlist.length;
}

// Dark mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Checkout
function checkout() {
    alert("Payment Successful 💳 (Demo)");
    cart = [];
    document.getElementById("cart-count").innerText = 0;
}

// Slider
const slides = [
    "https://via.placeholder.com/1200x400?text=Big+Sale",
    "https://via.placeholder.com/1200x400?text=Fashion+Deals",
    "https://via.placeholder.com/1200x400?text=New+Arrivals"
];

let index = 0;

setInterval(() => {
    index = (index + 1) % slides.length;
    document.getElementById("slide").src = slides[index];
}, 3000);

// User display
const user = localStorage.getItem("loggedInUser");
if (user) {
    document.getElementById("user-info").innerText = "👤 " + user;
}