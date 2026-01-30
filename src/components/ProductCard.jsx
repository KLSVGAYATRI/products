import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useContext(CartContext);

  const isInCart = cartItems.some(
    (item) => item.id === product.id
  );

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <p className="price">₹ {product.price}</p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button
          onClick={() => addToCart(product)}
          disabled={isInCart}
        >
          {isInCart ? "Added" : "Add to Cart"}
        </button>

        <Link to={`/products/${product.id}`}>
          <button>View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;




