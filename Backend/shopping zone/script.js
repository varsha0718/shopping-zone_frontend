// 1. Direct, working Unsplash image URLs for the 4 categories
const categories = [
  {
    id: "wallets",
    name: "Wallets",
    image: "c:\Users\ADMIN\Downloads\Varsha\wallet.jpeg"
  },

  {
    id: "casual-shoes",
    name: "Casual Sneakers",
    image:"c:\Users\ADMIN\Downloads\Varsha\casual shoes"
  },
  {
    id: "sports-shoes",
    name: "Running Shoes",
    image: "c:\Users\ADMIN\Downloads\Varsha\running shoes"
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    image: "c:\Users\ADMIN\Downloads\Varsha\sunglasses.jpeg"
  }
];

// 2. Sample products under those categories
const products = [
  { id: 101, name: "Classic Black Leather Wallet", category: "Wallets", price: 699, image: categories[0].image },
  { id: 102, name: "Beige Knit Walking Sneakers", category: "Casual Sneakers", price: 1499, image: categories[1].image },
  { id: 103, name: "Black Air-Cushion Sport Shoes", category: "Running Shoes", price: 1899, image: categories[2].image },
  { id: 104, name: "Metal Frame Aviator Sunglasses", category: "Sunglasses", price: 899, image: categories[3].image }
];

let cart = JSON.parse(localStorage.getItem("shoppingZoneCart")) || [];

const categoryGrid = document.getElementById("category-grid");
const productGrid = document.getElementById("product-grid");
const productsHeading = document.getElementById("products-heading");
const resetFilterBtn = document.getElementById("reset-filter-btn");

// Render the 4 Trending Category cards
function renderCategories() {
  categoryGrid.innerHTML = "";
  categories.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "category-card";
    card.title = cat.name;
    card.innerHTML = `<img src="${cat.image}" alt="${cat.name}" />`;

    card.addEventListener("click", () => {
      filterByCategory(cat.name);
      document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
    });

    categoryGrid.appendChild(card);
  });
}

// Render Products
function renderProducts(items) {
  productGrid.innerHTML = "";
  if (items.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach((prod) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}" />
      <div class="product-info">
        <span class="product-category">${prod.category}</span>
        <div class="product-title">${prod.name}</div>
        <div class="product-price">₹${prod.price}</div>
        <button class="add-btn" onclick="addToCart(${prod.id})">Add to Bag</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function filterByCategory(categoryName) {
  const filtered = products.filter((p) => p.category === categoryName);
  productsHeading.textContent = categoryName;
  resetFilterBtn.style.display = "inline-block";
  renderProducts(filtered);
}

resetFilterBtn.addEventListener("click", () => {
  productsHeading.textContent = "All Featured Products";
  resetFilterBtn.style.display = "none";
  renderProducts(products);
});

// Cart Functions
function addToCart(productId) {
  const item = products.find((p) => p.id === productId);
  const existing = cart.find((c) => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((c) => c.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  localStorage.setItem("shoppingZoneCart", JSON.stringify(cart));
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("cart-total").textContent = totalPrice;

  const cartItemsEl = document.getElementById("cart-items");
  cartItemsEl.innerHTML = cart.length === 0 ? "<p>Your bag is empty.</p>" : "";

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>₹${item.price} x ${item.qty}</small>
      </div>
      <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:red;cursor:pointer;">Remove</button>
    `;
    cartItemsEl.appendChild(row);
  });
}

// Search & Drawer Events
document.getElementById("search-btn").addEventListener("click", () => {
  const box = document.getElementById("search-box");
  box.classList.toggle("active");
  document.getElementById("search-input").focus();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  );
  productsHeading.textContent = term ? `Search: "${e.target.value}"` : "All Featured Products";
  renderProducts(filtered);
});

document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.add("open");
});

document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.remove("open");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Your bag is empty!");
  alert("Order placed successfully!");
  cart = [];
  updateCartUI();
  document.getElementById("cart-drawer").classList.remove("open");
});

// Initialize
renderCategories();
renderProducts(products);
updateCartUI();
