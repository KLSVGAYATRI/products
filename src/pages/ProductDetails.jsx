import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
   return <h2 className="text-center">Product not found</h2>;

  }

  return (
    <div className="wrapper">
      <div className="details-card">
        <img src={product.image} alt={product.title} />

        <div className="details-content">
          <h2>{product.title}</h2>
          <p className="category">Category: {product.category}</p>
          <p className="details-price">₹ {product.price}</p>
          <p className="description">{product.description}</p>

          <button onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

