import { useEffect, useState } from "react";
import ProductListing from "../../components/frontend/ProductListing";
import { getAllProducts } from "../../services/backend/productData";

const ProductPage = () => {
  const [products, setProduct] = useState([]);

  useEffect(() => {
    getAllProducts().then((response) => {
      setProduct(response);
    });
  }, []);

  const shuffled = products.slice().sort(() => 0.5 - Math.random());
  const popularPicks = shuffled.slice(0, 4);

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.type]) acc[product.type] = [];
    acc[product.type].push(product);
    return acc;
  }, {});

  return (
    <div className="product-section">
      {popularPicks.length > 0 && (
        <div className="popular-picks-section">
          <h2 className="section-title">Popular Picks</h2>
          <div className="product-grid">
            <ProductListing productData={popularPicks} />
          </div>
        </div>
      )}

      {Object.keys(groupedProducts).map((type) => (
        <div key={type} className="product-type-section">
          <h2 className="product-type-title">{type}</h2>
          <div className="product-grid">
            <ProductListing productData={groupedProducts[type]} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductPage;
