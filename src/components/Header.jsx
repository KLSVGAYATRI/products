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
  <div className="bg-black px-[30px] py-[15px] flex items-center justify-between text-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
 
    <div>
      <h2 className="m-0 text-white text-xl font-semibold">
        Product Listing App
      </h2>
    </div>

    <div className="flex items-center gap-[90px]">
      <input
        type="text"
        placeholder="Search products..."
       className="h-[38px] px-1 rounded-md text-sm text-black
           w-[160px] sm:w-[200px] md:w-[260px] lg:w-[100px]"

        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>

    
    <div className="flex items-center gap-3">
      
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="h-[38px] px-3 rounded-md border border-gray-300 text-sm text-black focus:outline-none"
      >
        <option value="All">All</option>
        <option value="Mobiles">Mobiles</option>
        <option value="Laptops">Laptops</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="h-[38px] px-3 rounded-md border border-gray-300 text-sm text-black focus:outline-none"
      >
        <option value="">Sort By</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
        <option value="az">Alphabetical (A-Z)</option>
      </select>

      <button
        onClick={() => navigate("/cart")}
        className="ml-2 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition text-white text-sm font-medium"
      >
        Cart ({cartCount})
      </button>

      <button
        onClick={() => {
          clearCart();
          onLogout();
        }}
        className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 transition text-white text-sm font-medium"
      >
        Logout
      </button>
    </div>
  </div>
);
}

export default Header;
