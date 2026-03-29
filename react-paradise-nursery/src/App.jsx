import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  return (
    <div>
      <Navbar setShowCart={setShowCart} />

      {!showProductList ? (
        <>
          <h1>Paradise Nursery</h1>
          <button onClick={() => setShowProductList(true)}>
            Get Started
          </button>
        </>
      ) : showCart ? (
<Cart setShowCart={setShowCart} />      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;