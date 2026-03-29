import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="app-container">
      {!showProductList ? (
        <>
          <h1>Paradise Nursery</h1>
          <button onClick={() => setShowProductList(true)}>
            Get Started
          </button>
        </>
      ) : showCart ? (
        <Cart />
      ) : (
        <>
          <button onClick={() => setShowCart(true)}>Go to Cart</button>
          <ProductList />
        </>
      )}
    </div>
  );
}

export default App;