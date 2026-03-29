import React from "react";
import { useSelector } from "react-redux";

function Navbar({ setShowCart }) {
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="navbar">
      <h2>Paradise Nursery</h2>
      <button onClick={() => setShowCart(true)}>
        Cart ({totalQuantity})
      </button>
    </div>
  );
}

export default Navbar;