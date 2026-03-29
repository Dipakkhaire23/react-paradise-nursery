import React from "react";
import { useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{item.name}</h3>
      <p>Price: ${item.price}</p>

      <p>Total: ${item.price * item.quantity}</p>

      <button onClick={() =>
        dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
      }>
        +
      </button>

      <button onClick={() =>
        dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
      }>
        -
      </button>

      <button onClick={() => dispatch(removeItem(item.id))}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;