import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useContext(CartContext);

  const isInCart = cartItems.some(
    (item) => item.id === product.id
  );

  return (
    <div className="bg-white p-4 rounded-[14px] shadow-[0_8px_20px_rgba(0,0,0,0.08)] flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-[180px] object-contain"
      />

      <h3 className="mt-[10px] mb-[4px]">
        {product.title}
      </h3>

      <p>{product.category}</p>

      <p className="font-bold text-[#2563eb]">
        ₹ {product.price}
      </p>

      <div className="flex gap-[10px] mt-[10px]">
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





