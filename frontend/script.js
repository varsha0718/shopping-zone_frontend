// Sample Products Data
const products = [
  { id: 1, name: "Wireless Headphones", price: 1499, image: "https://placeholder.com" },
  { id: 2, name: "Smart Watch", price: 2999, image: "https://placeholder.com" },
  { id: 3, name: "Running Shoes", price: 1999, image: "https://placeholder.com" },
  { id: 4, name: "Laptop Backpack", price: 899, image: "https://placeholder.com" }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("shopping_cart")) || [];

// Render Products on Page
function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add Product to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveAndUpdateCart();
}

// Remove Item from Cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveAndUpdateCart();
}

// Save to localStorage & Refresh UI
function saveAndUpdateCart() {
  localStorage.setItem("shopping_cart", JSON.stringify(cart));
  updateCartUI();
}

// Update Cart Drawer UI
function updateCartUI() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = totalPrice;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Cart empty-aa irukku.</p>";
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br>
        ₹${item.price} x ${item.qty}
      </div>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");
}

// Open / Close Cart Sidebar
function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("hidden");
}

// Checkout Action
function placeOrder() {
  if (cart.length === 0) {
    alert("Cart-la edhuvum illa!");
    return;
  }
  alert("Order successfully placed! Total: ₹" + document.getElementById("cart-total").textContent);
  cart = [];
  saveAndUpdateCart();
  toggleCart();
}

// Initial Load
renderProducts();
updateCartUI();
