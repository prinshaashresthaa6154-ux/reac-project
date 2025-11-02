import { toast } from "react-toastify";
import { addToCart } from "../../services/frontend/cartData";

const ProductListing = ({ productData }) => {
  const userId = localStorage.getItem("USER_ID");
  const userName = localStorage.getItem("USER_NAME");

  const handleAddToCart = (product) => {
    if (!userId) {
      toast.warn("Please login to add to cart", { position: "bottom-right" });
      return;
    }
    addToCart(userId, userName, product).then(() => {
      toast.success("Added to Cart", { position: "bottom-right" });
    });
  };

  if (!productData || productData.length === 0) {
    return <div>No products available</div>;
  }

  return (
    <div className="product-grid">
      {productData.map((data, index) => (
        <div key={index} className="product-card">
          <img
            src={data.productPicture || "default.jpg"}
            alt="Product"
            className="product-image"
          />
          <div className="product-info">
            <h3 className="product-name">{data.name}</h3>

            <p className="product-price">Rs. {data.price}</p>
            <p className="product-type">Type: {data.type}</p>
            <p className="product-date">{data.date}</p>
          </div>

          <div className="product-actions">
            <button
              className="btn btn-cart"
              onClick={() => handleAddToCart(data)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
