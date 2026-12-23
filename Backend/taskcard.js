import React from "react";
import products from "./products";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Build a Shopping Cart Manager</h1>

      <div className="card-wrapper">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <div className="img-box">
              <img src={item.thumbnail} alt={item.title} />
            </div>

            <h3>{item.title}</h3>

            <h2>${item.price.toFixed(2)}</h2>

            <div className="rating">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <span className="rate-number">{item.rating}</span>
            </div>

            <span className="stock">{item.availabilityStatus}</span>

            <button>ADD TO CART</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;