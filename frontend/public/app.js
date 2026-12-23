const API_URL = 'http://localhost:5000/api';
let cart = [];

// Detect which page is currently open
const isAdminPage = document.getElementById('product-form') !== null;

// --- SHARED: FETCH PRODUCTS ---
async function loadProducts() {
  try {
    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();

    if (isAdminPage) {
      renderAdminProducts(products);
    } else {
      renderUserProducts(products);
    }
  } catch (err) {
    console.error('Error loading products:', err);
  }
}

// ==========================================
// USER STORE & ORDER TRACKING LOGIC
// ==========================================
function renderUserProducts(products) {
  const list = document.getElementById('product-list');
  if (!list) return;

  list.innerHTML = products
    .map(
      (p) => `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placeholder.com'" />
        <h3>${p.name}</h3>
        <p class="category">${p.category}</p>
        <p class="price">₹${p.price}</p>
        <button class="btn-primary" onclick="addToCart(${p.id}, '${p.name.replace(/'/g, "\\'")}', ${p.price})">
          Add to Cart
        </button>
      </div>
    `
    )
    .join('');
}

function addToCart(id, name, price) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartContainer = document.getElementById('cart-items');
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = totalPrice;

  if (cart.length === 0) {
    cartContainer.innerHTML = 'Your cart is empty.';
    return;
  }

  cartContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <span>${item.name} (x${item.qty}) - ₹${item.price * item.qty}</span>
        <button class="btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `
    )
    .join('');
}

// Place Order Form Submit
const orderForm = document.getElementById('order-form');
if (orderForm) {
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Please add at least one product to your cart!');
      return;
    }

    const customerName = document.getElementById('customer-name').value;
    const address = document.getElementById('customer-address').value;
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, address, items: cart, total })
    });

    const data = await res.json();
    if (res.ok) {
      document.getElementById('order-confirmation').innerHTML = `
        <p style="margin-top:15px; color:green; font-weight:bold;">
          Order placed successfully! Your Tracking ID is: <u>${data.orderId}</u>
        </p>
      `;
      cart = [];
      updateCartUI();
      orderForm.reset();
    }
  });
}

// Track Order Button
const trackBtn = document.getElementById('track-btn');
if (trackBtn) {
  trackBtn.addEventListener('click', async () => {
    const orderId = document.getElementById('track-id-input').value.trim();
    const resultDiv = document.getElementById('track-result');
    if (!orderId) return;

    const res = await fetch(`${API_URL}/orders/${orderId}`);
    const data = await res.json();

    if (!res.ok) {
      resultDiv.innerHTML = `<p style="color:red;">${data.message}</p>`;
    } else {
      const itemsList = data.items.map((i) => `${i.name} (x${i.qty})`).join(', ');
      resultDiv.innerHTML = `
        <div class="order-row">
          <div>
            <p><strong>Order ID:</strong> ${data.orderId}</p>
            <p><strong>Customer:</strong> ${data.customerName}</p>
            <p><strong>Items:</strong> ${itemsList}</p>
            <p><strong>Total:</strong> ₹${data.total}</p>
          </div>
          <span class="status-badge">${data.status}</span>
        </div>
      `;
    }
  });
}

// ==========================================
// ADMIN CONTROL PANEL LOGIC
// ==========================================
function renderAdminProducts(products) {
  const list = document.getElementById('admin-product-list');
  if (!list) return;

  list.innerHTML = products
    .map(
      (p) => `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <p class="category">${p.category}</p>
        <p class="price">₹${p.price}</p>
        <div class="btn-row">
          <button class="btn-secondary" onclick='startEditProduct(${JSON.stringify(p)})'>Edit</button>
          <button class="btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
        </div>
      </div>
    `
    )
    .join('');
}

const productForm = document.getElementById('product-form');
if (productForm) {
  productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-product-id').value;
    const productData = {
      name: document.getElementById('prod-name').value,
      price: Number(document.getElementById('prod-price').value),
      category: document.getElementById('prod-category').value,
      image: document.getElementById('prod-image').value
    };

    if (id) {
      // Edit existing product
      await fetch(`${API_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
    } else {
      // Add new product
      await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
    }

    resetAdminForm();
    loadProducts();
  });

  document.getElementById('cancel-edit-btn').addEventListener('click', resetAdminForm);
}

function startEditProduct(product) {
  document.getElementById('form-title').textContent = 'Edit Product';
  document.getElementById('edit-product-id').value = product.id;
  document.getElementById('prod-name').value = product.name;
  document.getElementById('prod-price').value = product.price;
  document.getElementById('prod-category').value = product.category;
  document.getElementById('prod-image').value = product.image;
  document.getElementById('save-btn').textContent = 'Update Product';
  document.getElementById('cancel-edit-btn').style.display = 'inline-block';
}

function resetAdminForm() {
  document.getElementById('form-title').textContent = 'Add New Product';
  document.getElementById('edit-product-id').value = '';
  document.getElementById('product-form').reset();
  document.getElementById('save-btn').textContent = 'Add Product';
  document.getElementById('cancel-edit-btn').style.display = 'none';
}

async function deleteProduct(id) {
  await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
  loadProducts();
}

async function loadAdminOrders() {
  const orderList = document.getElementById('admin-order-list');
  if (!orderList) return;

  const res = await fetch(`${API_URL}/orders`);
  const orders = await res.json();

  if (orders.length === 0) {
    orderList.innerHTML = '<p>No orders placed yet.</p>';
    return;
  }

  orderList.innerHTML = orders
    .map(
      (o) => `
      <div class="order-row">
        <div>
          <strong>${o.orderId}</strong> - ${o.customerName} (₹${o.total})
          <br /><small>Address: ${o.address}</small>
        </div>
        <select onchange="updateOrderStatus('${o.orderId}', this.value)">
          <option ${o.status === 'Order Placed' ? 'selected' : ''}>Order Placed</option>
          <option ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
          <option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </div>
    `
    )
    .join('');
}

async function updateOrderStatus(orderId, status) {
  await fetch(`${API_URL}/orders/${orderId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
}

// Initialize page
loadProducts();
if (isAdminPage) {
  loadAdminOrders();
}
