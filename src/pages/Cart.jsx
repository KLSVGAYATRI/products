import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
return (
  <div className="wrapper">
    <h2>Your Cart</h2>

    {cartItems.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <>
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-[20px] p-[15px] mb-[15px] bg-white rounded-[10px]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-[90px] h-[90px] object-contain"
            />

            <div className="flex-1">
              <h4>{item.title}</h4>
              <p>₹ {item.price}</p>

              <div className="flex items-center gap-[10px] mt-[8px]">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button
                className="mt-[10px] bg-[#ef4444]"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <h3 className="mt-[20px]">
          Total Price: ₹ {totalPrice}
        </h3>
      </>
    )}
  </div>
);
}

export default Cart;
