import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Header = ({
  search,
  setSearch,
  category,
  setCategory,
  sortOption,
  setSortOption,
  onLogout
}) => {
  const navigate = useNavigate();

 
  const { cartItems, clearCart } = useContext(CartContext);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="header">
      <div className="header-left">
        <h2>Product Listing App</h2>
      </div>

      <div className="header-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="header-right">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="az">Alphabetical (A-Z)</option>
        </select>

        <button className="cart-btn" onClick={() => navigate("/cart")}>
          Cart ({cartCount})
        </button>

        <button
          className="logout-btn"
          onClick={() => {
            clearCart();
            onLogout();
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
