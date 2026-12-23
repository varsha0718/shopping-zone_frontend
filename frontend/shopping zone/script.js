
const defaultProducts = [
    {
        id: 1,
        name: "Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Sports Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Camera",
        price: 5999,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"
    },
    {
        id: 5,
        name: "Wireless Earbuds",
        price: 999,
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500"
    },
    {
        id: 6,
        name: "Fashion Wear",
        price: 1299,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500"
    }
];

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
let cart = [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    localStorage.setItem("orders", JSON.stringify(orders));
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(page).style.display = "block";

    if (page === "wishlist") renderWishlist();
    if (page === "admin" && sessionStorage.getItem("adminLoggedIn")) {
        document.getElementById("adminLogin").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        renderAdmin();
    }
}

function renderProducts() {
    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(product => {
        const liked = wishlist.includes(product.id);

        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button class="like"
                    onclick="toggleLike(${product.id})">
                    ${liked ? "❤️" : "♡"}
                </button>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function toggleLike(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData();
    renderProducts();
    renderWishlist();
}

function renderWishlist() {
    const container = document.getElementById("wishlistProducts");
    container.innerHTML = "";

    const likedProducts = products.filter(p => wishlist.includes(p.id));

    if (!likedProducts.length) {
        container.innerHTML = "<p>No favourite products yet!</p>";
        return;
    }

    likedProducts.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
                <button onclick="toggleLike(${product.id})">Remove ❤️</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <span>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeCart(${item.id})">Remove</button>
                </span>
            </div>
        `;
    });

    document.getElementById("cartCount").innerText = count;
    document.getElementById("cartTotal").innerText = total;
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    renderCart();
}

function removeCart(id) {
    cart = cart.filter(p => p.id !== id);
    renderCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = prompt("Enter your name:");
    if (!name || !name.trim()) return;

    const phone = prompt("Enter your phone number:");
    if (!phone || !/^\d{10}$/.test(phone.trim())) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const address = prompt("Enter your delivery address:");
    if (!address || !address.trim()) return;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const orderId = "SZ" + Date.now().toString().slice(-8);

    const order = {
        id: orderId,
        customer: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: cart.map(item => ({...item})),
        total: total,
        status: "Order Placed",
        date: new Date().toLocaleString()
    };

    orders.push(order);
    saveData();

    cart = [];
    renderCart();

    alert("Order placed successfully!\nYour Order ID: " + orderId);
    document.getElementById("trackId").value = orderId;
    showPage("track");
    trackOrder();
}

function trackOrder() {
    const id = document.getElementById("trackId").value.trim();
    const result = document.getElementById("trackResult");

    const order = orders.find(o => o.id === id);

    if (!order) {
        result.innerHTML = "<p>Order not found!</p>";
        return;
    }

    const stages = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    const current = stages.indexOf(order.status);

    result.innerHTML = `
        <h3>Order ID: ${order.id}</h3>
        <p>Customer: ${order.customer}</p>
        <p>Total: ₹${order.total}</p>
        <h3>Status: ${order.status}</h3>
        <div class="tracking">
            ${stages.map((stage, index) => `
                <p style="color:${index <= current ? 'green' : '#999'}">
                    ${index <= current ? '✅' : '○'} ${stage}
                </p>
            `).join("")}
        </div>
    `;
}

// ADMIN LOGIN - DEMO ONLY
function adminLogin() {
    const password = document.getElementById("adminPassword").value;

    if (password === "admin123") {
        sessionStorage.setItem("adminLoggedIn", "true");
        document.getElementById("adminLogin").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        renderAdmin();
    } else {
        document.getElementById("loginMessage").innerText =
            "Incorrect password!";
    }
}

function adminLogout() {
    sessionStorage.removeItem("adminLoggedIn");
    document.getElementById("adminPanel").style.display = "none";
    document.getElementById("adminLogin").style.display = "block";
}

function addProduct() {
    const name = document.getElementById("newName").value.trim();
    const price = Number(document.getElementById("newPrice").value);
    const image = document.getElementById("newImage").value.trim();

    if (!name || !Number.isFinite(price) || price <= 0 || !image) {
        alert("Please enter valid product details!");
        return;
    }

    if (!/^https?:\/\//i.test(image)) {
        alert("Please enter a valid image URL!");
        return;
    }

    products.push({
        id: Date.now(),
        name: name,
        price: price,
        image: image
    });

    saveData();
    renderProducts();
    renderAdmin();

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newImage").value = "";

    alert("Product added successfully!");
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    wishlist = wishlist.filter(item => item !== id);
    cart = cart.filter(item => item.id !== id);

    saveData();
    renderProducts();
    renderWishlist();
    renderCart();
    renderAdmin();
}

function updateStatus(id, status) {
    const order = orders.find(o => o.id === id);

    if (order) {
        order.status = status;
        saveData();
        renderAdmin();
    }
}

function renderAdmin() {
    document.getElementById("totalProducts").innerText = products.length;
    document.getElementById("totalOrders").innerText = orders.length;

    document.getElementById("adminProducts").innerHTML =
        products.map(p => `
            <div class="admin-product">
                <b>${p.name}</b> - ₹${p.price}
                <button onclick="deleteProduct(${p.id})">Delete</button>
            </div>
        `).join("");

    document.getElementById("adminOrders").innerHTML =
        orders.map(o => `
            <div class="admin-order">
                <h3>Order: ${o.id}</h3>
                <p>Customer: ${o.customer}</p>
                <p>Phone: ${o.phone}</p>
                <p>Address: ${o.address}</p>
                <p>Total: ₹${o.total}</p>
                <p>Items: ${o.items.map(i => i.name + " x " + i.quantity).join(", ")}</p>
                <p>Current Status: ${o.status}</p>

                <select onchange="updateStatus('${o.id}', this.value)">
                    ${[
                        "Order Placed",
                        "Processing",
                        "Shipped",
                        "Out for Delivery",
                        "Delivered",
                        "Cancelled"
                    ].map(s => `
                        <option value="${s}" ${o.status === s ? "selected" : ""}>
                            ${s}
                        </option>
                    `).join("")}
                </select>
            </div>
        `).join("") || "<p>No orders yet!</p>";
}

renderProducts();
renderCart();
