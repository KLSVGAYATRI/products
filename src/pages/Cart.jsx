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
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                padding: "15px",
                marginBottom: "15px",
                background: "#fff",
                borderRadius: "10px"
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "contain"
                }}
              />

              <div style={{ flex: 1 }}>
                <h4>{item.title}</h4>
                <p>₹ {item.price}</p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "8px"
                  }}
                >
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <button
                  style={{
                    marginTop: "10px",
                    background: "#ef4444"
                  }}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: "20px" }}>
            Total Price: ₹ {totalPrice}
          </h3>
        </>
      )}
    </div>
  );
};

export default Cart;
