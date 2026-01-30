import { useEffect, useState } from "react";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Products = ({ setIsLoggedIn }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || p.category === category;

    return matchSearch && matchCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "low-high") return a.price - b.price;
    if (sortOption === "high-low") return b.price - a.price;
    if (sortOption === "az") return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortOption={sortOption}
        setSortOption={setSortOption}
        onLogout={handleLogout}
      />

      <div className="wrapper">
        <div className="products-container">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;




