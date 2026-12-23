<div className="cart-footer">
  <h3>Total: Rs. {total}</h3>
  <button
    type="button"
    className="place-order-btn"
    onClick={placeOrder}
    disabled={cart.length === 0}
  >
    Place Order
  </button>
</div>




