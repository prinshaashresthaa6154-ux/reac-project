import { NavLink } from "react-router";

const Footer = () => {
  return (
    <div className="footer-section">
      <div className="user-footer-container">
        <div className="footer-logo">
          <span>MN</span>HARDWARES
        </div>
        <div className="footer-nav">
          <ul className="footer-nav-items">
            <NavLink to={`/`}>
              <li className="links">HOME</li>
            </NavLink>
            <NavLink to={`/product`}>
              <li className="links">PRODUCTS</li>
            </NavLink>
            <NavLink to={`/color`}>
              <li className="links">COLORS</li>
            </NavLink>
            <NavLink to={`/contact`}>
              <li className="links">CONTACT US</li>
            </NavLink>
          </ul>
        </div>
        <div className="footer-add">
          <p className="add-title">About Us</p>
          <span>Kirtipur-8, Kathmandu</span>
          <span>salivmrj@gmail.com</span>
          <span>+977 9866445340</span>
        </div>
      </div>
    </div>
  );
};
export default Footer;
