const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend/public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});



// Helper to generate guaranteed-working product visuals
function makeProductImage(title, emoji, bg1, bg2) {
  const svg = `<svg xmlns="http://w3.org" width="500" height="500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="44%" font-size="110" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
    <text x="50%" y="68%" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">${title}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// In-Memory Database (Products & Orders)
let products = [
  {
    id: 1,
    name: "Classic Leather Wallet",
    category: "Wallets",
    price: 699,
    image: makeProductImage("Leather Wallet", "👛", "#1e293b", "#475569")
  },
 
  {
    id: 3,
    name: "Pro Running Shoes",
    category: "Running Shoes",
    price: 1899,
    image: makeProductImage("Running Shoes", "🏃‍♂️", "#111827", "#dc2626")
  },
  {
    id: 4,
    name: "Aviator Sunglasses",
    category: "Sunglasses",
    price: 899,
    image: makeProductImage("Sunglasses", "🕶️", "#18181b", "#d97706")
  }
];

let orders = [];

// API: Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// API: Add a new product (Admin)
app.post("/api/products", (req, res) => {
  const { name, category, price, image } = req.body;
  if (!name || !category || !price) {
    return res.status(400).json({ error: "Name, category, and price are required" });
  }
  const newProduct = {
    id: Date.now(),
    name,
    category,
    price: Number(price),
    image: image && image.trim() !== "" ? image : makeProductImage(name, "🛍️", "#1e3a8a", "#3b82f6")
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// API: Delete a product (Admin)
app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "Product deleted" });
});

// API: Place an order
app.post("/api/orders", (req, res) => {
  const { items, total } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }
  const newOrder = {
    orderId: "ORD-" + Math.floor(100000 + Math.random() * 900000),
    items,
    total,
    status: "Order Placed",
    date: new Date().toLocaleString()
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// API: View all orders
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Shopping Zone running at http://localhost:${PORT}`);
});
