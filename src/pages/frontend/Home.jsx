import { NavLink } from "react-router";
import { useEffect, useState } from "react";
import ContactForm from "../../components/frontend/ContactForm";
import ProductListing from "../../components/frontend/ProductListing";
import { getAllProducts } from "../../services/backend/productData";

const Home = () => {
  const [products, setProduct] = useState([]);

  useEffect(() => {
    getAllProducts().then((response) => {
      setProduct(response);
    });
  }, []);

  const shuffled = products.slice().sort(() => 0.5 - Math.random());
  const popularPicks = shuffled.slice(0, 4);
  return (
    <div className="home-content">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2>
              <span>MN</span> HARDWARES
            </h2>
            <p>The best of the quality.</p>
          </div>
          <div className="hero-btn">
            <button className="pri-btn">Explore more</button>
            <NavLink>
              <button className="sec-btn">Shop now</button>
            </NavLink>
          </div>
        </div>
        <div className="hero-image">
          <img src="hero-img.png" />
        </div>
      </div>

      <div className="features" id="middle">
        <h2>WHY US?</h2>
        <div className="our-services">
          <div className="service">
            <img src="service1.png" alt="" />
            <div className="service-context">
              <h3>Fast Delivery</h3>
              <p>
                We provide most secure and reliable delivery all over the
                Country
              </p>
            </div>
          </div>
          <div className="service">
            <img src="service2.png" alt="" />
            <div className="service-context">
              <h3>Customer Care</h3>
              <p>
                Our customer care center will always be available and ready to
                help
              </p>
            </div>
          </div>
          <div className="service">
            <img src="service3.png" alt="" />
            <div className="service-context">
              <h3>E-Payment</h3>
              <p>
                We provide various methods of e-payment for the ease of the
                customers
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="product-section">
        {popularPicks.length > 0 && (
          <div className="popular-picks-section">
            <h2 className="section-title">Popular Picks</h2>
            <div className="product-grid">
              <ProductListing productData={popularPicks} />
            </div>
          </div>
        )}
      </div>
      <ContactForm />
    </div>
  );
};

export default Home;
