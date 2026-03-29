import React from "react";
import { useSelector } from "react-redux";
import CartItem from "./CartItem";

function Cart({ setShowCart }) {
  const cartItems = useSelector((state) => state.cart.items);

  // ✅ REQUIRED FUNCTION
  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* ✅ TOTAL CART AMOUNT */}
          <h2>Total Amount: ${calculateTotalAmount()}</h2>

          {/* ✅ BUTTONS */}
          <button onClick={() => alert("Proceeding to Checkout")}>
            Checkout
          </button>

          <button onClick={() => setShowCart(false)}>
            Continue Shopping
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;