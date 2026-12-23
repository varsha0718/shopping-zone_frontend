const placeOrder = () => {
  if (cart.length === 0) return;

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);
  const newOrder = {
    id: `ORD-${Date.now()}`,
    items: cart,
    total,
    status: "Order Placed",
    date: new Date().toLocaleDateString("en-IN"),
  };

  setOrders((prev) => [newOrder, ...prev]);
  setCart([]);
  alert(`Order placed! Order ID: ${newOrder.id}`);
};
