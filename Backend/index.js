const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
const path = require("path");

dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const orderSchema = new mongoose.Schema(
  {
    orderID: { type: String, required: true, unique: true },
    orderStatus: String,
    orderName: String,
    orderPay: String,
    orderLoc: String,
    orderPrice: String,
    orderContact: String,
    orderDate: String,
    orderTime: String,
    shippedDate: String,
    shippedTime: String,
    shipmentLocation: String,
    transitLocation: String,
    transitDate: String,
    transitTime: String,
    deliveryDate: String,
    deliveryTime: String,
    orderProductID: String,
    productImage: String
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

const initialOrders = [
  {
    orderID: "201",
    orderStatus: "Shipped",
    orderName: "Varsha",
    orderPay: "Online",
    orderLoc: "Salem",
    orderPrice: "18,500",
    orderContact: "9876511111",
    orderDate: "02.12.2026",
    orderTime: "09:15 AM",
    shippedDate: "03.12.2026",
    shippedTime: "11:40 AM",
    shipmentLocation: "Chennai",
    transitLocation: "Salem Hub",
    transitDate: "04.12.2026",
    transitTime: "03:20 PM",
    deliveryDate: "05.12.2026",
    deliveryTime: "10:30 AM",
    orderProductID: "Smart Watch",
    productImage: "https://placehold.co/300x200?text=Watch"
  },
  {
    orderID: "202",
    orderStatus: "In Transit",
    orderName: "Harini",
    orderPay: "COD",
    orderLoc: "Coimbatore",
    orderPrice: "9,200",
    orderContact: "9876522222",
    orderDate: "04.12.2026",
    orderTime: "01:05 PM",
    shippedDate: "05.12.2026",
    shippedTime: "05:00 PM",
    shipmentLocation: "Bengaluru",
    transitLocation: "Tiruppur Hub",
    transitDate: "06.12.2026",
    transitTime: "08:15 AM",
    deliveryDate: "08.12.2026",
    deliveryTime: "04:00 PM",
    orderProductID: "Backpack",
    productImage: "https://placehold.co/300x200?text=Bag"
  },
  {
    orderID: "203",
    orderStatus: "Delivered",
    orderName: "Praveen",
    orderPay: "Online",
    orderLoc: "Erode",
    orderPrice: "4,800",
    orderContact: "9876533333",
    orderDate: "01.12.2026",
    orderTime: "10:45 AM",
    shippedDate: "02.12.2026",
    shippedTime: "02:30 PM",
    shipmentLocation: "Hyderabad",
    transitLocation: "Erode Hub",
    transitDate: "03.12.2026",
    transitTime: "06:10 PM",
    deliveryDate: "04.12.2026",
    deliveryTime: "12:15 PM",
    orderProductID: "Running Shoes",
    productImage: "https://placehold.co/300x200?text=Shoes"
  },
  {
    orderID: "204",
    orderStatus: "Packed",
    orderName: "Dinesh",
    orderPay: "Online",
    orderLoc: "Madurai",
    orderPrice: "12,400",
    orderContact: "9876544444",
    orderDate: "07.12.2026",
    orderTime: "04:20 PM",
    shippedDate: "08.12.2026",
    shippedTime: "09:50 AM",
    shipmentLocation: "Chennai",
    transitLocation: "Trichy Hub",
    transitDate: "09.12.2026",
    transitTime: "01:45 PM",
    deliveryDate: "11.12.2026",
    deliveryTime: "05:00 PM",
    orderProductID: "Earbuds",
    productImage: "https://placehold.co/300x200?text=Earbuds"
  },
  {
    orderID: "205",
    orderStatus: "Pending",
    orderName: "Nandhini",
    orderPay: "COD",
    orderLoc: "Trichy",
    orderPrice: "1,450",
    orderContact: "9876555555",
    orderDate: "10.12.2026",
    orderTime: "11:30 AM",
    shippedDate: "11.12.2026",
    shippedTime: "03:00 PM",
    shipmentLocation: "Mumbai",
    transitLocation: "Trichy Hub",
    transitDate: "12.12.2026",
    transitTime: "07:20 PM",
    deliveryDate: "14.12.2026",
    deliveryTime: "02:00 PM",
    orderProductID: "Desk Lamp",
    productImage: "https://placehold.co/300x200?text=Lamp"
  }
];

async function seedOrders() {
  const count = await Order.countDocuments();
  if (count === 0) {
    await Order.insertMany(initialOrders);
    console.log("Initial orders seeded into MongoDB");
  }
}

// Get all orders
app.get("/contact", async (req, res) => {
  try {
    const allOrders = await Order.find();
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new order
app.post("/contact", async (req, res) => {
  try {
    const created = await Order.create(req.body);
    res.status(201).json({ message: "Saved to MongoDB", data: created });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Track single order by orderID
app.get("/track/:orderID", async (req, res) => {
  try {
    const order = await Order.findOne({ orderID: req.params.orderID });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update order status by orderID
app.put("/track/:orderID", async (req, res) => {
  try {
    const updated = await Order.findOneAndUpdate(
      { orderID: req.params.orderID },
      { orderStatus: req.body.orderStatus },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Status updated", data: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

if (!process.env.MONGO_URL) {
  console.error("ERROR CONNECTING: MONGO_URL is missing in backend/.env");
} else {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(async () => {
      console.log("MONGO DB IS CONNECTED");
      await seedOrders();
    })
    .catch((err) => console.log("ERROR CONNECTING:", err.message));
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('add/:id',async (req,res)=> {

  const users = await ClipboardItem.findOne({stud_id: req.params.id});
  res.send(users);
});

//app.put('/addProduct/:id',async (req,res) => {
  // const updateProduct = await Product.findOneAndUpdate{
  //
  // req.body,
  // { new:true}
  // }
  //res.json





  
